import fs from 'node:fs/promises';

const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
  'data/north-america-parties.json',
];

const SYNONYMS = new Map([
  ['Opposition to immigration', 'Anti-immigration'],
  ['Marxism-Leninism', 'Marxism–Leninism'],
  ['Ecosocialism', 'Eco-socialism'],
  ['Ecofeminism', 'Eco-feminism'],
  ['Anarcho-Communism', 'Anarcho-communism'],
  ['Anarcho-Syndicalism', 'Anarcho-syndicalism'],
  ['Left Communism', 'Left communism'],
  ['Right-Libertarianism', 'Right-libertarianism'],
  ['Left-Libertarianism', 'Left-libertarianism'],
]);

const IMPLICATIONS = new Map([
  // Communist & Marxist currents
  ['Trotskyism', ['Communism', 'Marxism', 'Socialism']],
  ['Marxism–Leninism', ['Communism', 'Marxism', 'Socialism']],
  ['Maoism', ['Communism', 'Marxism', 'Socialism']],
  ['Hoxhaism', ['Communism', 'Marxism', 'Socialism']],
  ['Left communism', ['Communism', 'Marxism', 'Socialism']],
  ['Eurocommunism', ['Communism', 'Marxism', 'Socialism']],
  ['Castroism', ['Communism', 'Marxism', 'Socialism']],
  ['Titoism', ['Communism', 'Marxism', 'Socialism']],
  ['Leninism', ['Communism', 'Marxism', 'Socialism']],
  ['Stalinism', ['Communism', 'Marxism', 'Socialism']],
  ['Anti-revisionism', ['Communism', 'Marxism', 'Socialism']],
  ['Council communism', ['Communism', 'Marxism', 'Socialism']],
  ['Luxemburgism', ['Communism', 'Marxism', 'Socialism']],
  ['Bordigism', ['Communism', 'Marxism', 'Socialism']],
  ['Orthodox Marxism', ['Marxism', 'Socialism']],
  ['Classical Marxism', ['Marxism', 'Socialism']],
  ['Revolutionary Marxism', ['Marxism', 'Socialism']],
  ['Communism', ['Socialism']],
  // Socialist currents
  ['Democratic socialism', ['Socialism']],
  ['Revolutionary socialism', ['Socialism']],
  ['Libertarian socialism', ['Socialism']],
  ['Market socialism', ['Socialism']],
  ['Christian socialism', ['Socialism']],
  ['Arab socialism', ['Socialism']],
  ['Impossibilism', ['Marxism', 'Socialism']],
  ['Eco-socialism', ['Socialism', 'Green politics', 'Environmentalism']],
  ['Socialist feminism', ['Socialism', 'Feminism']],
  // Green & Environmental
  ['Green politics', ['Environmentalism']],
  ['Green liberalism', ['Liberalism', 'Green politics', 'Environmentalism']],
  ['Green conservatism', ['Conservatism', 'Environmentalism']],
  // Conservative currents
  ['Liberal conservatism', ['Conservatism']],
  ['National conservatism', ['Conservatism']],
  ['Social conservatism', ['Conservatism']],
  ['Fiscal conservatism', ['Conservatism']],
  ['Paleoconservatism', ['Conservatism']],
  ['Neoconservatism', ['Conservatism']],
  ['Libertarian conservatism', ['Conservatism', 'Libertarianism']],
  ['Red Toryism', ['Conservatism']],
  // Liberal currents
  ['Social liberalism', ['Liberalism']],
  ['Classical liberalism', ['Liberalism']],
  ['Economic liberalism', ['Liberalism']],
  ['Modern liberalism', ['Liberalism']],
  ['Conservative liberalism', ['Liberalism', 'Conservatism']],
  ['National liberalism', ['Liberalism']],
  ['Neoliberalism', ['Liberalism']],
  ['Ordoliberalism', ['Liberalism']],
  // Libertarian currents
  ['Right-libertarianism', ['Libertarianism']],
  ['Left-libertarianism', ['Libertarianism']],
  ['Civil libertarianism', ['Libertarianism']],
  ['Paleolibertarianism', ['Libertarianism']],
  ['Anarcho-capitalism', ['Libertarianism']],
  // Populist currents
  ['Right-wing populism', ['Populism']],
  ['Left-wing populism', ['Populism']],
  ['National populism', ['Populism']],
  ['Agrarian populism', ['Populism']],
  // Euroscepticism
  ['Hard Euroscepticism', ['Euroscepticism']],
  ['Soft Euroscepticism', ['Euroscepticism']],
  // Feminism
  ['Eco-feminism', ['Feminism', 'Environmentalism']],
  ['Liberal feminism', ['Feminism', 'Liberalism']],
  ['Radical feminism', ['Feminism']],
  // Anarchism
  ['Anarcho-communism', ['Anarchism', 'Communism', 'Socialism']],
  ['Anarcho-syndicalism', ['Anarchism', 'Syndicalism']],
  // Nationalism
  ['Left-wing nationalism', ['Nationalism']],
  ['Civic nationalism', ['Nationalism']],
  ['Ethnic nationalism', ['Nationalism']],
  ['Economic nationalism', ['Nationalism']],
  ['Ultranationalism', ['Nationalism']],
  ['Quebec nationalism', ['Nationalism']],
  ['Scottish nationalism', ['Nationalism']],
  ['Catalan nationalism', ['Nationalism']],
  ['Basque nationalism', ['Nationalism']],
  ['Irish nationalism', ['Nationalism']],
  ['Welsh nationalism', ['Nationalism']],
  ['Corsican nationalism', ['Nationalism']],
  ['Flemish nationalism', ['Nationalism']],
  ['Alaskan nationalism', ['Nationalism']],
  ['Texan nationalism', ['Nationalism']],
  ['Californian nationalism', ['Nationalism']],
  ['Canadian nationalism', ['Nationalism']],
]);

const AFFILIATION_IMPLICATIONS = [
  [/^(?:IMCWP|CIPOML|ICOR)\b/, ['Communism', 'Marxism', 'Socialism']],
  [/^(?:RCI|FI|IST|ISA|CWI|ISL|IWL-FI|FT-CI|ICFI|CRFI|UCI)\b/, ['Trotskyism', 'Communism', 'Marxism', 'Socialism']],
  [/^ICT\b/, ['Left communism', 'Communism', 'Marxism', 'Socialism']],
  [/^WSM\b/, ['Impossibilism', 'Marxism', 'Socialism']],
  [/^GG\b/, ['Green politics', 'Environmentalism']],
  [/^PPI\b/, ['Pirate politics']],
  [/^LI\b/, ['Liberalism']],
];

let totalPartiesChanged = 0;
let totalTagsAdded = 0;
let totalSynonymsFixed = 0;

for (const file of FILES) {
  const raw = JSON.parse(await fs.readFile(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.parties ?? []);
  let fileChanged = 0;

  for (const p of list) {
    if (!Array.isArray(p.ideologies)) continue;
    const orig = [...p.ideologies];
    const seenLower = new Map();
    const tags = [];
    const addTag = (tag) => {
      const canonical = SYNONYMS.get(tag) ?? tag;
      if (canonical !== tag) totalSynonymsFixed++;
      const key = canonical.toLowerCase();
      if (!seenLower.has(key)) {
        seenLower.set(key, canonical);
        tags.push(canonical);
      }
    };

    for (const t of orig) {
      if (typeof t === 'string' && t.trim()) addTag(t.trim());
    }

    // Add international affiliation implied tags
    for (const aff of (p.internationalAffiliations ?? [])) {
      for (const [re, implied] of AFFILIATION_IMPLICATIONS) {
        if (re.test(String(aff))) {
          for (const imp of implied) addTag(imp);
        }
      }
    }

    // Transitive closure of parent ideology tags
    let grew = true;
    while (grew) {
      grew = false;
      for (const t of [...tags]) {
        const implied = IMPLICATIONS.get(t);
        if (!implied) continue;
        for (const imp of implied) {
          if (!seenLower.has(imp.toLowerCase())) {
            addTag(imp);
            grew = true;
          }
        }
      }
    }

    if (tags.length !== orig.length || tags.some((t, i) => t !== orig[i])) {
      totalTagsAdded += Math.max(0, tags.length - orig.length);
      p.ideologies = tags;
      fileChanged++;
      totalPartiesChanged++;
    }
  }

  await fs.writeFile(file, JSON.stringify(raw, null, 2) + '\n');
  console.log(`${file}: updated ${fileChanged} parties`);
}

console.log(`Done! Updated ${totalPartiesChanged} parties (+${totalTagsAdded} implied parent tags, ${totalSynonymsFixed} synonyms normalized).`);
