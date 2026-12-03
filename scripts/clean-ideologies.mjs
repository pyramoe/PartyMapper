import fs from 'node:fs';

const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];

const DROP_RE = /^(?:\{\{nowrap|factions?|historical(?:ly)?|formerly|\(german wing\)|turkish\)|centre-left|centre-right|left-wing|right-wing|centrist to centre-left|none|n\/a|unknown)$/i;

const CANONICAL = new Map([
  ['conservatism}}', 'Conservatism'],
  ['social democracy', 'Social democracy'],
  ['democratic socialism', 'Democratic socialism'],
  ['eco-socialism', 'Eco-socialism'],
  ['anti-capitalism', 'Anti-capitalism'],
  ['decentralisation', 'Decentralization'],
  ['minority interests', 'Minority interests'],
  ['left-conservatism', 'Left conservatism'],
  ['anti-establishment', 'Anti-establishment'],
  ['national democracy', 'National democracy'],
  ['socialist feminism', 'Socialist feminism'],
  ['freedom of information', 'Freedom of information'],
  ['minority politics', 'Minority politics'],
  ['antiglobalism', 'Anti-globalism'],
  ['antimilitarism', 'Anti-militarism'],
  ['left-wing radicialism', 'Left-wing radicalism'],
  ['conservatism (german)', 'Conservatism'],
  ['conservatism (british)', 'Conservatism'],
  ['liberalism (british)', 'Liberalism'],
  ['liberalism (norwegian)', 'Liberalism'],
  ['liberalism (polish)', 'Liberalism'],
  ['liberalism (russian)', 'Liberalism'],
  ['liberalism (self-proclaimed)', 'Liberalism'],
  ['agrarianism (nordic)', 'Nordic agrarianism'],
  ['republicanism (after 1918)', 'Republicanism'],
  ['civic nationalism (romanian)', 'Civic nationalism'],
  ['civic nationalism (self-claim)', 'Civic nationalism'],
  ['direct-democracy (claimed)', 'Direct democracy'],
  ['pro-europeanism (claimed)', 'Pro-Europeanism'],
  ['pro-europeanism (self-claim)', 'Pro-Europeanism'],
  ['social conservatism (claimed)', 'Social conservatism'],
  ['centrism (official)', 'Centrism'],
  ['christian democracy (dfdr/fdgr and udscr)', 'Christian democracy'],
  ['conservative liberalism (dfdr/fdgr)', 'Conservative liberalism'],
  ['social democracy (prpe)', 'Social democracy'],
  ['ethnonationalism (since 2024)', 'Ethnonationalism'],
]);

let removed = 0;
let normalized = 0;
let deduped = 0;

for (const file of FILES) {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.records || raw.parties || []);
  for (const p of list) {
    if (!Array.isArray(p.ideologies) || !p.ideologies.length) continue;
    const out = [];
    const seen = new Set();
    for (let ideo of p.ideologies) {
      if (typeof ideo !== 'string') continue;
      let clean = ideo.replace(/\{\{|\}\}/g, '').trim();
      if (!clean || DROP_RE.test(ideo.trim()) || DROP_RE.test(clean)) {
        removed++;
        continue;
      }
      const mapped = CANONICAL.get(ideo.trim().toLowerCase()) ?? CANONICAL.get(clean.toLowerCase());
      if (mapped) {
        if (mapped !== ideo) normalized++;
        clean = mapped;
      } else if (clean !== ideo) {
        normalized++;
      }
      const key = clean.toLowerCase();
      if (seen.has(key)) {
        deduped++;
        continue;
      }
      seen.add(key);
      out.push(clean);
    }
    p.ideologies = out;
  }
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}

console.log(JSON.stringify({ removed, normalized, deduped }, null, 2));
