import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { sanitizeLogoSVG } from '../web/svg-sanitize.js';

const UA = 'PartyMapper/1.0 (https://github.com/pyramoe/PartyMapper)';

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (res.status === 429) { await new Promise(r => setTimeout(r, 2500 * (attempt + 1))); continue; }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise(r => setTimeout(r, 800));
    }
  }
  return null;
}

const NEW_PARTIES = [
  {
    id: 'az-haqiqat',
    country: 'AZ',
    nativeName: 'HAQİQAT',
    englishName: 'HAQİQAT',
    abbreviation: 'HAQİQAT',
    aliases: ['Haqiqat', 'Həqiqət'],
    color: '#C8102E',
    position: 'left',
    ideologies: ['Socialism', 'Anti-capitalism'],
    status: 'active',
    legalStatus: 'unregistered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [],
  },
  {
    id: 'az-akp',
    country: 'AZ',
    qid: 'Q2049664',
    nativeName: 'Azərbaycan Kommunist Partiyası',
    englishName: 'Azerbaijan Communist Party',
    abbreviation: 'AKP',
    aliases: ['Communist Party of Azerbaijan', 'ACP'],
    founded: '1993',
    color: '#CC0000',
    position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ['IMCWP / International Meeting of Communist and Workers\' Parties'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Azerbaijan_Communist_Party_(1993)' },
    status: 'active',
    legalStatus: 'registered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Azerbaijan_Communist_Party_(1993)' }],
  },
  {
    id: 'by-fair-world',
    country: 'BY',
    qid: 'Q1061508',
    nativeName: 'Беларуская партыя левых «Справядлівы свет»',
    englishName: 'Belarusian Left Party "A Just World"',
    transliteration: 'Biełaruskaja partyja levych "Spraviadlivy sviet"',
    abbreviation: 'БПЛ',
    englishAbbreviation: 'BLP',
    aliases: ['Belarusian Left Party – Fair World', 'A Just World', 'Fair World'],
    formerNames: ['Party of Communists of Belarus'],
    founded: '1991',
    color: '#D40000',
    position: 'left',
    ideologies: ['Democratic socialism', 'Socialism', 'Anti-capitalism'],
    europeanAffiliations: ['PEL / Party of the European Left'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Belarusian_Left_Party_%22A_Just_World%22' },
    status: 'active',
    legalStatus: 'banned',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Belarusian_Left_Party_%22A_Just_World%22' }],
  },
  {
    id: 'by-greens',
    country: 'BY',
    qid: 'Q2363206',
    nativeName: 'Беларуская партыя «Зялёныя»',
    englishName: 'Belarusian Green Party',
    transliteration: 'Biełaruskaja partyja "Zialonyja"',
    abbreviation: 'БПЗ',
    englishAbbreviation: 'BGP',
    aliases: ['Belarusian Greens'],
    founded: '1994',
    color: '#2E8B57',
    position: 'centre-left',
    ideologies: ['Green politics', 'Eco-socialism', 'Anti-nuclear'],
    europeanAffiliations: ['EGP / European Green Party'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Belarusian_Green_Party' },
    status: 'active',
    legalStatus: 'banned',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Belarusian_Green_Party' }],
  },
  {
    id: 'ba-rkp-bih',
    country: 'BA',
    qid: 'Q3440196',
    nativeName: 'Radničko-komunistička partija Bosne i Hercegovine',
    englishName: "Workers' Communist Party of Bosnia and Herzegovina",
    abbreviation: 'RKP BiH',
    aliases: ['Radničko-komunistička partija BiH'],
    founded: '2000',
    color: '#CC0000',
    position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Yugoslavism', 'Anti-nationalism'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Workers%27_Communist_Party_of_Bosnia_and_Herzegovina' },
    status: 'active',
    legalStatus: 'unregistered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Workers%27_Communist_Party_of_Bosnia_and_Herzegovina' }],
  },
  {
    id: 'bg-skb',
    country: 'BG',
    qid: 'Q12295922',
    nativeName: 'Съюз на комунистите в България',
    englishName: 'Union of Communists in Bulgaria',
    transliteration: 'Sayuz na komunistite v Balgariya',
    abbreviation: 'СКБ',
    englishAbbreviation: 'UCB',
    aliases: ['Sayuz na komunistite v Balgariya', 'SKB'],
    founded: '1995',
    color: '#C80000',
    position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ['IMCWP / International Meeting of Communist and Workers\' Parties'],
    wikipedia: { bg: 'https://bg.wikipedia.org/wiki/%D0%A1%D1%8A%D1%8E%D0%B7_%D0%BD%D0%B0_%D0%BA%D0%BE%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%82%D0%B5_%D0%B2_%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D0%B8%D1%8F' },
    status: 'active',
    legalStatus: 'registered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia (BG)', url: 'https://bg.wikipedia.org/wiki/%D0%A1%D1%8A%D1%8E%D0%B7_%D0%BD%D0%B0_%D0%BA%D0%BE%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%82%D0%B5_%D0%B2_%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D0%B8%D1%8F' }],
  },
  {
    id: 'ge-msd',
    country: 'GE',
    nativeName: 'მოძრაობა სოციალური დემოკრატიისთვის',
    englishName: 'Movement for Social Democracy',
    transliteration: 'Modzraoba sotsialuri demokratiistvis',
    abbreviation: 'MSD',
    aliases: ['For Social Democracy'],
    founded: '2025',
    color: '#E11D48',
    position: 'centre-left',
    ideologies: ['Social democracy', 'Democratic socialism', 'Progressivism'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Movement_for_Social_Democracy_(Georgia)' },
    status: 'active',
    legalStatus: 'registered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Movement_for_Social_Democracy_(Georgia)' }],
  },
  {
    id: 'it-possibile',
    country: 'IT',
    qid: 'Q20650599',
    nativeName: 'Possibile',
    englishName: 'Possible',
    abbreviation: 'Pos',
    founded: '2015',
    color: '#E4007C',
    position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism', 'Eco-socialism', 'Pro-Europeanism'],
    website: 'https://www.possibile.com/',
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Possible_(Italy)' },
    status: 'active',
    legalStatus: 'registered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [
      { label: 'Official site', url: 'https://www.possibile.com/' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Possible_(Italy)' },
    ],
  },
  {
    id: 'lt-slf',
    country: 'LT',
    qid: 'Q2641902',
    nativeName: 'Socialistinis liaudies frontas',
    englishName: "Socialist People's Front",
    abbreviation: 'SLF',
    founded: '2009-12-19',
    dissolved: '2023-07-12',
    color: '#CC0000',
    position: 'far-left',
    ideologies: ['Democratic socialism', 'Communism', 'Euroscepticism'],
    wikipedia: ['https://en.wikipedia.org/wiki/Socialist_People%27s_Front', 'https://lt.wikipedia.org/wiki/Socialistinis_liaudies_frontas'],
    status: 'dissolved',
    legalStatus: 'deregistered',
    mapSelectable: true,
    historicalEvents: ['International Communist Seminar (ICS) · participant'],
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Socialist_People%27s_Front' },
      { label: 'Rekvizitai · legal form and deregistration', url: 'https://rekvizitai.vz.lt/imone/socialistinis_liaudies_frontas/juridinis-asmuo/' },
      { label: 'International Communist Seminar · historical roster (participant)', url: 'https://en.wikipedia.org/w/index.php?oldid=1392122764' },
    ],
  },
  {
    id: 'me-rks',
    country: 'ME',
    nativeName: 'Revolucionarni komunistički savez',
    englishName: 'Revolutionary Communist League (Montenegro)',
    abbreviation: 'RKS',
    founded: '2024',
    color: '#CC0000',
    position: 'far-left',
    ideologies: ['Communism', 'Marxism', 'Trotskyism'],
    internationalAffiliations: ['RCI / Revolutionary Communist International'],
    website: 'https://crvenakritika.org/',
    status: 'active',
    legalStatus: 'unregistered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Crvena Kritika', url: 'https://crvenakritika.org/' }],
  },
  {
    id: 'ro-mdl',
    country: 'RO',
    nativeName: 'Mâna de Lucru',
    englishName: 'Mâna de Lucru',
    abbreviation: 'MdL',
    aliases: ['Grupul de Acțiune Socialistă', 'GAS'],
    founded: '2016',
    color: '#D61F26',
    position: 'far-left',
    ideologies: ['Socialism', 'Trotskyism', 'Marxism'],
    internationalAffiliations: ['Internationalist Standpoint'],
    website: 'https://manadelucru.net/',
    status: 'active',
    legalStatus: 'unregistered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Official site', url: 'https://manadelucru.net/' }],
  },
  {
    id: 'ru-rrp',
    country: 'RU',
    qid: 'Q4391880',
    nativeName: 'Революционная рабочая партия',
    englishName: "Revolutionary Workers' Party",
    transliteration: 'Revolyutsionnaya rabochaya partiya',
    abbreviation: 'РРП',
    englishAbbreviation: 'RRP',
    founded: '1999',
    color: '#C80000',
    position: 'far-left',
    ideologies: ['Communism', 'Marxism', 'Trotskyism'],
    wikipedia: { en: 'https://en.wikipedia.org/wiki/Revolutionary_Workers%27_Party_(Russia)' },
    status: 'active',
    legalStatus: 'unregistered',
    quality: 'curated',
    verifiedAt: '2026-12-03',
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Revolutionary_Workers%27_Party_(Russia)' }],
  },
];

// Targeted patches for the 26 matched parties that had gaps
const PATCHES = {
  'al-pksh': { founded: '1991', qid: 'Q1120693' },
  'at-rkp': { founded: '2024', color: '#CC0000' },
  'epm-az-ayp': { founded: '2006', qid: 'Q16364964' },
  'az-azerbaijan-communist-party-marxism-leninism-plat': { founded: '2008' },
  'hr-rks': { founded: '2024', color: '#CC0000' },
  'cy-neda': { founded: '1989', website: 'https://neda.cy/' },
  'cz-vanguard': { founded: '2024', aliases: ['Komunistická avantgarda'] },
  'fi-revolution': { founded: '2024', color: '#CC0000' },
  'ge-girchi-mf': { position: 'centre-right' },
  'de-rkp': { founded: '2024', color: '#CC0000' },
  'gr-ka': { founded: '2024' },
  'ie-rci': { founded: '2024', color: '#CC0000' },
  'it-pcr': { founded: '2024', color: '#CC0000' },
  'kz-qsq': { founded: '2011' },
  'me-jkp-cg': { founded: '2009' },
  'nl-revolutionary-communists': { founded: '2024', color: '#CC0000' },
  'mk-kpm': { founded: '1992', qid: 'Q4230445' },
  'mk-rks': { founded: '2024', color: '#CC0000' },
  'no-revolution': { founded: '2024', color: '#CC0000' },
  'pl-red-front': { founded: '2024', color: '#CC0000' },
  'ro-psr': { founded: '2003', website: 'https://psr.org.ro/' },
  'rs-rks': { founded: '2024', color: '#CC0000' },
  'sk-vanguard': { founded: '2024', color: '#CC0000' },
  'si-rkz': { founded: '2024', color: '#CC0000' },
  'ch-rkp-pcr': { founded: '2024', color: '#CC0000' },
  'ua-usl': { founded: '2022', website: 'https://usl.org.ua/' },
  'gb-rcp': { founded: '2024', color: '#CC0000' },
};

const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];
const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { file, raw, list: Array.isArray(raw) ? raw : (raw.records || raw.parties || []) };
});

const curatedList = datasets[1].list;
const existingIds = new Set(datasets.flatMap(d => d.list.map(p => p.id)));

let addedCount = 0;
for (const np of NEW_PARTIES) {
  if (!existingIds.has(np.id)) {
    curatedList.push(np);
    existingIds.add(np.id);
    addedCount++;
  }
}

let patchedCount = 0;
for (const { list } of datasets) {
  for (const p of list) {
    const patch = PATCHES[p.id];
    if (!patch) continue;
    for (const [k, v] of Object.entries(patch)) {
      if (k === 'aliases') {
        p.aliases = [...new Set([...(p.aliases || []), ...v])];
      } else if (!p[k]) {
        p[k] = v;
      }
    }
    patchedCount++;
  }
}

// Fetch Wikidata P154 logos & missing websites for all new & patched parties that have a QID
const logoFile = JSON.parse(fs.readFileSync('data/logo-index.json', 'utf8'));
const logoMap = logoFile.logos ?? logoFile;

const targetIds = new Set([...NEW_PARTIES.map(p => p.id), ...Object.keys(PATCHES)]);
const targets = datasets.flatMap(d => d.list).filter(p => targetIds.has(p.id));
const qids = [...new Set(targets.map(p => p.qid).filter(Boolean))];

const entMap = new Map();
for (let i = 0; i < qids.length; i += 40) {
  const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${qids.slice(i, i + 40).join('|')}&props=claims|sitelinks&format=json`);
  for (const [qid, ent] of Object.entries(data?.entities || {})) entMap.set(qid, ent);
}

let logosAdded = 0;
for (const p of targets) {
  const ent = p.qid ? entMap.get(p.qid) : null;
  if (ent) {
    if (!p.website) {
      const site = ent.claims?.P856?.[0]?.mainsnak?.datavalue?.value;
      if (typeof site === 'string' && /^https?:\/\//i.test(site)) p.website = site;
    }
    if (!logoMap[p.id]?.logo || String(logoMap[p.id]?.evidence || '').includes('Generated vector monogram')) {
      const fileTitle = ent.claims?.P154?.[0]?.mainsnak?.datavalue?.value;
      if (typeof fileTitle === 'string' && /\.(svg|png|webp|jpe?g)$/i.test(fileTitle)) {
        const info = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(fileTitle)}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json`);
        const page = info?.query?.pages ? Object.values(info.query.pages)[0] : null;
        const ii = page?.imageinfo?.[0];
        if (ii?.url) {
          try {
            const r = await fetch(ii.url, { headers: { 'User-Agent': UA } });
            if (r.ok) {
              let buf = Buffer.from(await r.arrayBuffer());
              const isSvg = /\.svg$/i.test(fileTitle) || /svg/i.test(ii.mime || '');
              const ext = isSvg ? 'svg' : (/png/i.test(ii.mime || '') ? 'png' : (/webp/i.test(ii.mime || '') ? 'webp' : 'jpg'));
              if (isSvg) buf = Buffer.from(sanitizeLogoSVG(buf.toString('utf8')), 'utf8');
              const hash = crypto.createHash('sha256').update(buf).digest('hex');
              fs.writeFileSync(path.join('data', 'logos', `${hash}.${ext}`), buf);
              logoMap[p.id] = {
                logo: `/data/logos/${hash}.${ext}`,
                logoSource: ii.descriptionurl || ii.url,
                sha256: hash,
                acquiredAt: new Date().toISOString(),
                evidence: `Wikimedia Commons P154 (${fileTitle})`,
                format: ext,
                license: ii.extmetadata?.LicenseShortName?.value || null,
                licenseUrl: ii.extmetadata?.LicenseUrl?.value || null,
                author: null,
                logoVariants: [],
              };
              logosAdded++;
            }
          } catch { /* ignore */ }
        }
      }
    }
  }
}

// Share RCI logo for me-rks & hr-rks if rs-rks has a real logo
if (logoMap['rs-rks']?.logo && !String(logoMap['rs-rks'].evidence || '').includes('Generated vector monogram')) {
  for (const id of ['me-rks', 'hr-rks']) {
    if (!logoMap[id]?.logo || String(logoMap[id]?.evidence || '').includes('Generated vector monogram')) {
      logoMap[id] = { ...logoMap['rs-rks'] };
      logosAdded++;
    }
  }
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}
fs.writeFileSync('data/logo-index.json', JSON.stringify(logoFile, null, 2) + '\n');
console.log(JSON.stringify({ addedCount, patchedCount, logosAdded }, null, 2));
