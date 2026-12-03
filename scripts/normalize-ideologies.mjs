import fs from 'node:fs/promises';

const FILES = [
  'data/parties.json',
  'data/curated-left.json',
  'data/territory-parties.json',
  'data/north-america-parties.json',
];

// Canonical tag replacements (synonyms, typos, foreign-language duplicates, broken Wikipedia scrapes)
// Maps raw tag -> array of canonical tags (empty array drops broken fragments)
const REPLACEMENTS = new Map([
  ['Opposition to immigration', ['Anti-immigration']],
  ['Marxism-Leninism', ['Marxism–Leninism']],
  ['Ecosocialism', ['Eco-socialism']],
  ['Ecofeminism', ['Eco-feminism']],
  ['Anarcho-Communism', ['Anarcho-communism']],
  ['Anarcho-Syndicalism', ['Anarcho-syndicalism']],
  ['Left Communism', ['Left communism']],
  ['Right-Libertarianism', ['Right-libertarianism']],
  ['Right-wing libertarianism', ['Right-libertarianism']],
  ['Left-Libertarianism', ['Left-libertarianism']],
  ['Conservative libertarianism', ['Libertarian conservatism']],
  ['Souverainism', ['Sovereigntism']],
  ['Sovereignism', ['Sovereigntism']],
  ['Ecologism', ['Environmentalism']],
  ['Political ecology', ['Environmentalism']],
  ['Green socialism', ['Eco-socialism']],
  ['Faroese independence movement', ['Faroese independence']],
  ['Catalan independentism', ['Catalan independence']],
  ['Anti-abortion movement', ['Anti-abortion']],
  ['Anti-globalization movement', ['Anti-globalization']],
  ['Anti-globalism', ['Anti-globalization']],
  ['Alter-globalism', ['Alter-globalization']],
  ['Single-issue party', ['Single-issue politics']],
  ['Vaccine hesitancy', ['Anti-vaccination']],
  ['Islamophobia', ['Anti-Islam']],
  ['Serb nationalism', ['Serbian nationalism']],
  ['Abkhazian nationalism', ['Abkhaz nationalism']],
  ['Ethnonationalism', ['Ethnic nationalism']],
  ['Left nationalism', ['Left-wing nationalism']],
  ['German Ultranationalism', ['German ultranationalism']],
  ['Federalisation of the European Union', ['European federalism']],
  ['Conservativism', ['Conservatism']],
  ['Konservatorizmi liberal', ['Liberal conservatism']],
  ['Centrizmi', ['Centrism']],
  ['Popullizmi', ['Populism']],
  // Broken Wikipedia infobox scrapes
  ['Eco-socialism Ecofeminism', ['Eco-socialism', 'Eco-feminism']],
  ['Social liberalismPro-Europeanism', ['Social liberalism', 'Pro-Europeanism']],
  ['Right-wing populism Social conservatism', ['Right-wing populism', 'Social conservatism']],
  ['Euroscepticism Russophilia', ['Euroscepticism', 'Russophilia']],
  ['Social democracy Progressivism Environmentalism', ['Social democracy', 'Progressivism', 'Environmentalism']],
  ['Democratic&nbsp', ['Democratic socialism']],
  ['Christian&nbsp', ['Christian democracy']],
  ["Pensioners'&nbsp", ["Pensioners' interests"]],
  ['Liberal&nbsp', ['Liberalism']],
  ['National&nbsp', []],
]);

const IMPLICATIONS = new Map([
  // Communist & Marxist currents
  ['Trotskyism', ['Communism', 'Marxism', 'Socialism']],
  ['Cliffite Trotskyism', ['Trotskyism']],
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
  ['Parliamentary communism', ['Communism', 'Marxism', 'Socialism']],
  ['Revolutionary communism', ['Communism', 'Marxism', 'Socialism']],
  ['National communism', ['Communism', 'Marxism', 'Socialism', 'Nationalism']],
  ['Communist alliance', ['Communism', 'Marxism', 'Socialism']],
  ['Communist-green electoral alliance', ['Communism', 'Marxism', 'Socialism', 'Green politics']],
  ['National Bolshevism', ['Communism', 'Nationalism']],
  ['Orthodox Marxism', ['Marxism', 'Socialism']],
  ['Classical Marxism', ['Marxism', 'Socialism']],
  ['Revolutionary Marxism', ['Marxism', 'Socialism']],
  ['Neo-Marxism', ['Marxism', 'Socialism']],
  ['Austromarxism', ['Marxism', 'Socialism']],
  ['Parliamentary Marxism', ['Marxism', 'Socialism']],
  ['Pluralist Marxism', ['Marxism', 'Socialism']],
  ['Democratic Marxism', ['Marxism', 'Socialism']],
  ['Autonomous Marxism', ['Marxism', 'Socialism']],
  ['Proletarian internationalism', ['Marxism', 'Socialism']],
  ['Communism', ['Socialism']],
  // Socialist & Social Democratic currents
  ['Social democracy', ['Socialism']],
  ['Nominal social democracy', ['Social democracy', 'Socialism']],
  ['Labourism', ['Socialism']],
  ['Democratic socialism', ['Socialism']],
  ['Left-wing socialism', ['Socialism']],
  ['Revolutionary socialism', ['Socialism']],
  ['Revolutionary socialist alliance', ['Revolutionary socialism', 'Socialism']],
  ['Libertarian socialism', ['Socialism']],
  ['Market socialism', ['Socialism']],
  ['Christian socialism', ['Socialism']],
  ['Catholic socialism', ['Christian socialism', 'Socialism']],
  ['Arab socialism', ['Socialism']],
  ['Agrarian socialism', ['Socialism', 'Agrarianism']],
  ['Patriotic socialism', ['Socialism']],
  ['Socialist patriotism', ['Socialism']],
  ['Socialist republicanism', ['Socialism', 'Republicanism']],
  ['Irish republican socialism', ['Socialism', 'Irish republicanism']],
  ['Popular socialism (Nordic countries)', ['Socialism']],
  ['Anti-Stalinist left', ['Socialism']],
  ['Impossibilism', ['Marxism', 'Socialism']],
  ['Eco-socialism', ['Socialism', 'Green politics', 'Environmentalism']],
  ['Green left', ['Socialism', 'Green politics', 'Environmentalism']],
  ['Green-left electoral alliance', ['Socialism', 'Green politics', 'Environmentalism']],
  ['Socialist feminism', ['Socialism', 'Feminism']],
  // Green & Environmental
  ['Green politics', ['Environmentalism']],
  ['Green municipalism', ['Green politics', 'Environmentalism']],
  ['Green liberalism', ['Liberalism', 'Green politics', 'Environmentalism']],
  ['Green conservatism', ['Conservatism', 'Environmentalism']],
  // Conservative currents
  ['Liberal conservatism', ['Conservatism']],
  ['National conservatism', ['Conservatism']],
  ['Social conservatism', ['Conservatism']],
  ['Fiscal conservatism', ['Conservatism']],
  ['Cultural conservatism', ['Conservatism']],
  ['Religious conservatism', ['Conservatism']],
  ['Ultraconservatism', ['Conservatism']],
  ['Minority conservatism', ['Conservatism']],
  ['Left conservatism', ['Conservatism']],
  ['Moderate conservatism', ['Conservatism']],
  ['Regional conservatism', ['Conservatism']],
  ['Right-wing conservatism', ['Conservatism']],
  ['Traditionalist conservatism', ['Conservatism']],
  ['Russian conservatism', ['Conservatism']],
  ['Christian conservatism', ['Conservatism']],
  ['Populist conservatism', ['Conservatism', 'Populism']],
  ['Conservative nationalism', ['Conservatism', 'Nationalism']],
  ['Conservative populism', ['Conservatism', 'Populism']],
  ['Conservative statism', ['Conservatism']],
  ['Conservative alliance', ['Conservatism']],
  ['Conservative coalition', ['Conservatism']],
  ['Liberal-conservative alliance', ['Liberal conservatism', 'Liberalism', 'Conservatism']],
  ['Centrist-conservative alliance', ['Centrism', 'Conservatism']],
  ['Left-conservative populism', ['Left conservatism', 'Conservatism', 'Populism']],
  ['Paleoconservatism', ['Conservatism']],
  ['Neoconservatism', ['Conservatism']],
  ['Libertarian conservatism', ['Conservatism', 'Libertarianism']],
  ['Red Toryism', ['Conservatism']],
  ['Christian right', ['Conservatism']],
  ['Gaullism', ['Conservatism']],
  ['Social Gaullism', ['Gaullism', 'Conservatism']],
  // Liberal currents
  ['Social liberalism', ['Liberalism']],
  ['Classical liberalism', ['Liberalism']],
  ['Economic liberalism', ['Liberalism']],
  ['Modern liberalism', ['Liberalism']],
  ['Conservative liberalism', ['Liberalism', 'Conservatism']],
  ['National liberalism', ['Liberalism']],
  ['Neoliberalism', ['Liberalism']],
  ['Ordoliberalism', ['Liberalism']],
  ['Liberal reformism', ['Liberalism']],
  ['Liberal centrism', ['Liberalism', 'Centrism']],
  ['Liberal republicanism', ['Liberalism', 'Republicanism']],
  ['Laissez-faire', ['Liberalism']],
  ['Liberism', ['Liberalism']],
  ['Technoliberalism', ['Liberalism']],
  ['Secular liberalism', ['Liberalism']],
  ['Market liberalism', ['Liberalism']],
  ['Business liberalism', ['Liberalism']],
  ['Liberal alliance', ['Liberalism']],
  ['Liberal electoral alliance', ['Liberalism']],
  ['Liberal centre-left', ['Liberalism']],
  // Centrist currents
  ['Radical centrism', ['Centrism']],
  ['Centrist coalition', ['Centrism']],
  ['Centrist alliance', ['Centrism']],
  ['Authoritarian centrism', ['Centrism']],
  ['Agrarian centrism', ['Centrism', 'Agrarianism']],
  // Christian democracy & Agrarianism
  ['Regional Christian democracy', ['Christian democracy']],
  ['Agrarian Christian democracy', ['Christian democracy', 'Agrarianism']],
  ['Nordic agrarianism', ['Agrarianism']],
  ['Nordic agrarian parties', ['Agrarianism']],
  // Libertarian currents
  ['Right-libertarianism', ['Libertarianism']],
  ['Left-libertarianism', ['Libertarianism']],
  ['Civil libertarianism', ['Libertarianism']],
  ['Paleolibertarianism', ['Libertarianism']],
  ['Anarcho-capitalism', ['Libertarianism']],
  ['Minarchism', ['Libertarianism']],
  ['Austro-libertarianism', ['Libertarianism']],
  // Populist currents
  ['Right-wing populism', ['Populism']],
  ['Left-wing populism', ['Populism']],
  ['National populism', ['Populism', 'Nationalism']],
  ['Nationalist populism', ['Populism', 'Nationalism']],
  ['Agrarian populism', ['Populism', 'Agrarianism']],
  ['Welfare populism', ['Populism']],
  ['Statist populism', ['Populism']],
  ['Regionalist populism', ['Populism', 'Regionalism']],
  ['Regionalist right-wing populism', ['Right-wing populism', 'Populism', 'Regionalism']],
  ['Techno-populism', ['Populism']],
  ['Rural populism', ['Populism']],
  ['Economic populism', ['Populism']],
  // European integration / Euroscepticism
  ['European federalism', ['Pro-Europeanism']],
  ['Pan-Europeanism', ['Pro-Europeanism']],
  ['Europeanism', ['Pro-Europeanism']],
  ['Hard Euroscepticism', ['Euroscepticism']],
  ['Soft Euroscepticism', ['Euroscepticism']],
  // Feminism
  ['Eco-feminism', ['Feminism', 'Environmentalism']],
  ['Liberal feminism', ['Feminism', 'Liberalism']],
  ['Radical feminism', ['Feminism']],
  ['Equity feminism', ['Feminism']],
  // Monarchism
  ['Constitutional monarchism', ['Monarchism']],
  ['Far-right monarchism', ['Monarchism']],
  // Anarchism
  ['Anarcho-communism', ['Anarchism', 'Communism', 'Socialism']],
  ['Anarcho-syndicalism', ['Anarchism', 'Syndicalism']],
  // Nationalism & Far-right
  ['Left-wing nationalism', ['Nationalism']],
  ['Civic nationalism', ['Nationalism']],
  ['Ethnic nationalism', ['Nationalism']],
  ['Economic nationalism', ['Nationalism']],
  ['Ultranationalism', ['Nationalism']],
  ['Finnish ultranationalism', ['Ultranationalism', 'Nationalism']],
  ['German ultranationalism', ['Ultranationalism', 'Nationalism']],
  ['Pan-Turkism', ['Nationalism']],
  ['Irredentism', ['Nationalism']],
  ['Nationalist statism', ['Nationalism']],
  ['Neo-Nazism', ['Neo-fascism', 'Ultranationalism', 'Nationalism']],
  ['Ecofascism', ['Fascism', 'Environmentalism']],
]);

const PATTERN_IMPLICATIONS = [
  // Any regional/national/ideological "* nationalism" tag implies Nationalism
  // (excluding Anti-nationalism and Internationalism)
  [/\bnationalism$/i, (tag) => (/^(?:anti-nationalism|internationalism)$/i.test(tag) ? [] : ['Nationalism'])],
  // Any "<Region> independence", "<Region> separatism", or "<Region> sovereignty" tag implies Separatism
  [/ (?:independence|separatism|sovereignty)$/i, () => ['Separatism']],
];

const AFFILIATION_IMPLICATIONS = [
  [/^(?:IMCWP|CIPOML|ICOR)\b/, ['Communism', 'Marxism', 'Socialism']],
  [/^(?:RCI|FI|IST|ISA|CWI|ISL|IWL-FI|FT-CI|ICFI|CRFI|UCI)\b/, ['Trotskyism', 'Communism', 'Marxism', 'Socialism']],
  [/^ICT\b/, ['Left communism', 'Communism', 'Marxism', 'Socialism']],
  [/^WSM\b/, ['Impossibilism', 'Marxism', 'Socialism']],
  [/^(?:SI|PA)\b/, ['Social democracy', 'Socialism']],
  [/^(?:GG|EGP)\b/, ['Green politics', 'Environmentalism']],
  [/^PPI\b/, ['Pirate politics']],
  [/^LI\b/, ['Liberalism']],
  [/^IDU\b/, ['Conservatism']],
  [/^CDI\b/, ['Christian democracy']],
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
    const addTag = (rawTag) => {
      const cleaned = rawTag.replace(/&nbsp;/gi, ' ').trim();
      if (!cleaned) return;
      const replaced = REPLACEMENTS.get(cleaned);
      if (replaced !== undefined) {
        totalSynonymsFixed++;
        for (const r of replaced) addTag(r);
        return;
      }
      if (cleaned !== rawTag) totalSynonymsFixed++;
      const key = cleaned.toLowerCase();
      if (!seenLower.has(key)) {
        seenLower.set(key, cleaned);
        tags.push(cleaned);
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
        const implied = [...(IMPLICATIONS.get(t) ?? [])];
        for (const [re, fn] of PATTERN_IMPLICATIONS) {
          if (re.test(t)) implied.push(...fn(t));
        }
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
