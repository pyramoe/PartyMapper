// Reads chamber compositions out of a Wikipedia legislature infobox.
const entities = { nbsp: ' ', amp: '&', quot: '"', lt: '<', gt: '>', ndash: '–', mdash: '—', '#160': ' ' };
export const decode = value => value
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
  .replace(/&(\w+);/g, (all, name) => entities[name] ?? all);
export const plain = html => decode(html
  .replace(/<(style|sup|script)\b[^>]*>.*?<\/\1>/gs, '').replace(/<[^>]+>/g, ''))
  .replace(/[\s\u00a0\u200b\u200e\u2060\u00ad]+/g, ' ').trim();

export function infoboxRows(html) {
  const start = html.search(/<table class="infobox/);
  if (start < 0) return [];
  const table = html.slice(start), rows = [];
  let depth = 0, open = 0;
  for (const tag of table.matchAll(/<(\/?)(table|tr)\b[^>]*>/g)) {
    if (tag[2] === 'table') {
      depth += tag[1] ? -1 : 1;
      if (!depth) break;
    } else if (depth === 1) {
      if (!tag[1]) open = tag.index;
      else rows.push(table.slice(open, tag.index));
    }
  }
  return rows.map(row => ({
    label: plain(row.match(/<th[^>]*>(.*?)<\/th>/s)?.[1] ?? ''),
    html: row.match(/<td[^>]*>(.*)<\/td>/s)?.[1] ?? '',
  }));
}

function sideOf(heading, current) {
  if (/vacan/i.test(heading)) return 'vacant';
  if (/confidence|support|external|c&s|^all(y|ies|ied)\b/i.test(heading)) return 'support';
  if (/opposition|minority/i.test(heading)) return 'opposition';
  if (/government|majority|cabinet|ruling/i.test(heading)) return 'government';
  // “Coalition” is also the name of some opposition alliances.
  if (/coalition/i.test(heading)) return current === 'opposition' ? current : 'government';
  if (/cross-?bench|other|neutral|independent|non-|speaker|presid|unaffil|abstention|appointed|spiritual/i.test(heading)) return 'other';
  return current;
}

// Some articles put a color on the section headings too.
const HEADING = /^(supported by|supporting|confidence and supply|critical support|allies|((main|official|other|parliamentary) )?opposition|(regional )?government|(ruling )?(majority|minority)|cross-?bench|independents?|others?|other parties|non-attached|unaffiliated|unclassified|vacant)\b[^()]*$/i;

// Each colored line is one group of seats. Lines without a color are headings or subtotals.
// A line with an indented breakdown below it is an alliance: its members carry the seats.
// With `loose`, linked list items without a color count too.
export function compositionOf(html, { loose = false } = {}) {
  const clean = html.replace(/<(style|sup|script)\b[^>]*>.*?<\/\1>/gs, '').replace(/<link[^>]*>/g, '');
  const entries = [];
  const sections = [];
  let side = 'other', depth = 0, item = false;
  for (const piece of clean.split(/(?=<\/?(?:li|ul|ol|p|br|dd|dl|dt|div|td|tr|table|tbody|hr)\b)/)) {
    const tag = piece.match(/^<(\/?)(ul|ol|dl)\b/);
    if (tag) depth += tag[1] ? -1 : 1;
    if (tag || /^<\/?li\b/.test(piece)) item = /^<li\b/.test(piece);
    const label = plain(piece).replace(/\((\d+) \+ (\d+)\)/, (_, a, b) => `(${Number(a) + Number(b)})`);
    if (!label) continue;
    const swatch = piece.match(/<span[^>]*background(?:-color)?:\s*([^;"]+)/)?.[1]?.trim();
    const counts = [...label.matchAll(/[([]\s*(\d[\d,]*)(?:\s*(?:seats?|members?|MPs?)|\/[^)]*)?\s*[)\]]|[:–-]\s*(\d[\d,]*)(?:\s*seats?)?$/g)];
    const seats = counts.length ? Number((counts.at(-1)[1] ?? counts.at(-1)[2]).replace(/,/g, '')) : null;
    const bold = /<b>/.test(piece) || /font-weight:\s*bold/.test(piece);
    const listed = depth > 0 && !bold && (item || (loose && /<a href="\/wiki\//.test(piece)));
    // A colored section heading, and a bold “Vacant (4)” that stands alone.
    const heading = depth === 0 && bold && HEADING.test(label.replace(/\s*[([].*$/, ''));
    const alone = !swatch && !listed && seats !== null && /^(vacan|no party)/i.test(label);
    if (seats === null || (heading && !/^vacan/i.test(label)) || (!swatch && !listed && !alone)) {
      // Some chambers have only “Government (10)” and “Opposition (6)”, with no groups below.
      if (heading && swatch) sections.push({ name: label.replace(/\s*[([].*$/, ''), color: swatch, seats, depth, side: sideOf(label, side) });
      side = sideOf(label, side);
      continue;
    }
    if (entries.length && entries.at(-1).alone && /^vacan/i.test(label)) entries.pop();
    const link = [...piece.matchAll(/<a href="\/wiki\/([^"#]+)[^"]*"/g)].map(match => decodeURIComponent(decode(match[1])).replaceAll('_', ' '))
      .find(title => !/^(File|Category|Help|Template):/.test(title));
    const name = label.slice(0, counts.at(-1).index).replace(/[\s:–-]+$/, '').trim();
    const vacant = /^vacan/i.test(name);
    entries.push({ name, ...(link && { page: link }), ...(swatch && { color: swatch }), seats, depth, ...(alone && { alone }),
      side: vacant ? 'vacant' : side === 'vacant' ? 'other' : side });
  }
  if (!entries.length) entries.push(...sections);
  const leaves = [], parents = [];
  entries.forEach((entry, index) => {
    while (parents.length && parents.at(-1).depth >= entry.depth) parents.pop();
    const children = [];
    for (let next = index + 1; next < entries.length && entries[next].depth > entry.depth; next++) {
      if (entries[next].depth === entry.depth + 1) children.push(entries[next]);
    }
    const covered = children.reduce((total, child) => total + child.seats, 0);
    const alliance = parents[0];
    const { depth: _, alone: __, ...row } = entry;
    if (alliance) Object.assign(row, { alliance: alliance.name, ...(alliance.page && { alliancePage: alliance.page }) });
    if (!children.length) leaves.push(row);
    else {
      parents.push(entry);
      if (covered < entry.seats) leaves.push({ ...row, seats: entry.seats - covered, remainder: true });
    }
  });
  return leaves.filter(entry => entry.seats > 0);
}

export function seatCount(rows) {
  const row = rows.find(item => /^(seats|members|number of (?:seats|members)|total seats)/i.test(item.label));
  const match = row && plain(row.html.replace(/<(?:br|li|p|div)\b[^>]*>/g, ' ')).match(/\d[\d,]*/);
  return match ? Number(match[0].replace(/,/g, '')) : null;
}
