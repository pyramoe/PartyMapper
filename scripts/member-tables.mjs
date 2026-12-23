// Reads tables out of rendered Wikipedia articles, for the member lists of
// legislatures. Cells keep their text, article links and party colour.
import { createHash } from 'node:crypto';
import { decode, plain } from './parliament-infobox.mjs';

export const memberCache = 'data/reference-cache/members/';
export const memberFile = page => {
  const name = encodeURIComponent(page).replaceAll('*', '%2A');
  // Titles outside the Latin script outgrow the file system once encoded.
  return memberCache + (name.length < 200 ? name : page.split(':')[0] + '-' + createHash('sha256').update(page).digest('hex').slice(0, 32)) + '.json';
};

const linksIn = html => [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)].flatMap(([, href, label]) => {
  const wiki = /^\/wiki\/([^#?]+)/.exec(href), red = /[?&;]title=([^&]+)&(?:amp;)?[^"]*redlink=1/.exec(href);
  const title = decodeURIComponent((wiki ?? red)?.[1] ?? '').replaceAll('_', ' ');
  if (!title || /^(File|Image|Datei|Fichier|Archivo|Ficheiro|Fil|Tiedosto|Category|Special|Help|Template|Wikipedia):/.test(decode(title))) return [];
  return [{ title: decode(title), label: plain(label), ...(red && { red: true }) }];
});
const cellOf = (html, head) => {
  const color = /background(?:-color)?:\s*(#[0-9a-f]{3,6}|rgb\([^)]+\)|[a-z]+)/i.exec(html.slice(0, 600))?.[1];
  const sort = /data-sort-value="([^"]*)"/.exec(html)?.[1];
  const body = html.replace(/<sup\b.*?<\/sup>/gs, '').replace(/<br\s*\/?>/g, ' ');
  return { text: plain(body), links: linksIn(body), ...(color && { color: color.toLowerCase() }), ...(sort && { sort: decode(sort) }), ...(head && { head: true }) };
};

// Every table that is not nested inside another, with row and column spans filled in.
export function tablesOf(html) {
  const text = html.replace(/<(style|script)\b[^>]*>.*?<\/\1>/gs, '').replace(/<link[^>]*>/g, '');
  const tables = [];
  let depth = 0, rows = null, cell = null, heading = '';
  const close = end => { if (cell) { rows.at(-1).push({ from: cell.from, open: cell.open, html: text.slice(cell.from, end), head: cell.head }); cell = null; } };
  for (const tag of text.matchAll(/<(\/?)(table|tr|td|th|h[2-6])\b[^>]*>/g)) {
    const [whole, end, name] = tag;
    if (/^h/.test(name)) { if (!depth && !end) heading = plain(text.slice(tag.index, text.indexOf('</h', tag.index))); continue; }
    if (name === 'table') {
      if (end) { if (depth === 1) { close(tag.index); if (rows) tables.push({ heading, rows }); rows = null; } depth = Math.max(0, depth - 1); }
      else if (++depth === 1) rows = [];
      continue;
    }
    if (depth !== 1 || !rows) continue;
    if (name === 'tr') { close(tag.index); if (!end) rows.push([]); continue; }
    close(tag.index);
    if (!end) { if (!rows.length) rows.push([]); cell = { from: tag.index + whole.length, open: whole, head: name === 'th' }; }
  }
  return tables.map(table => {
    const spans = [];
    const grid = table.rows.filter(row => row.length).map(row => {
      const line = [];
      let column = 0;
      const fill = () => { while (spans[column]?.left > 0) { spans[column].left--; line[column] = spans[column].cell; column++; } };
      for (const raw of row) {
        fill();
        const down = Number(/rowspan="?(\d+)/.exec(raw.open)?.[1] ?? 1), across = Math.min(30, Number(/colspan="?(\d+)/.exec(raw.open)?.[1] ?? 1));
        const cell = cellOf(raw.open + raw.html, raw.head);
        for (let i = 0; i < across; i++, column++) { line[column] = cell; spans[column] = { left: down - 1, cell }; }
      }
      fill();
      return line;
    });
    return { heading: table.heading, rows: grid };
  }).filter(table => table.rows.length > 1);
}

// Bulleted lists under a heading, for articles that do not use tables.
export function listsOf(html) {
  const text = html.replace(/<(style|script)\b[^>]*>.*?<\/\1>/gs, '').replace(/<table\b.*?<\/table>/gs, '');
  const lists = [];
  let heading = '', rows = [];
  for (const part of text.matchAll(/<h[2-6]\b[^>]*>(.*?)<\/h[2-6]>|<li\b[^>]*>(.*?)(?=<\/li>|<ul|<ol|<li\b)/gs)) {
    if (part[1] !== undefined) { if (rows.length) lists.push({ heading, rows }); heading = plain(part[1]); rows = []; }
    else if (part[2].includes('<a ')) rows.push(linksIn(part[2]).map(link => ({ text: link.label, links: [link] })));
  }
  if (rows.length) lists.push({ heading, rows });
  return lists.map(list => ({ ...list, bullets: true })).filter(list => list.rows.length > 1);
}
