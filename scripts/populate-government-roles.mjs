import fs from 'node:fs';

const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];

// Verified December 2026 European governments & main oppositions.
// Strictly ONE canonical main-government party and at most ONE canonical main-opposition party per country/territory.
// For separate territories with paired IDs across parties.json & territory-parties.json that merge at runtime into one party,
// we list both IDs only where they are the SAME party record (merged by mergeCatalog).
const GOVERNMENTS = {
  AL: { mainGov: ['al-ps'], gov: [], mainOpp: ['al-pd'] },
  AD: { mainGov: ['ad-da'], gov: ['ad-cc'], mainOpp: ['ad-concordia'] },
  AM: { mainGov: ['am-kp'], gov: [], mainOpp: ['am-uzh'] },
  AT: { mainGov: ['at-ovp'], gov: ['at-spo', 'at-neos'], mainOpp: ['at-fpo'] },
  AZ: { mainGov: ['az-yap'], gov: [], mainOpp: ['az-vhp'] },
  BY: { mainGov: ['by-br'], gov: ['by-kpb', 'by-rpts'], mainOpp: [] },
  BE: { mainGov: ['be-n-va'], gov: ['be-mr', 'be-le', 'be-vooruit', 'be-cd-v'], mainOpp: ['be-vb'] },
  BA: { mainGov: ['ba-hdz-bih'], gov: ['ba-sdp-bih', 'ba-snsd'], mainOpp: ['ba-sda'] },
  BG: { mainGov: ['bg-pb'], gov: [], mainOpp: ['bg-gerb-sds'] },
  HR: { mainGov: ['hr-hdz'], gov: ['hr-dp'], mainOpp: ['hr-sdp'] },
  CY: { mainGov: ['cy-diko'], gov: ['cy-depa'], mainOpp: ['cy-disy'] },
  NC: { mainGov: ['cy-nc-ubp', 'nc-ubp'], gov: ['cy-nc-dp', 'nc-dp', 'cy-nc-ydp', 'nc-ydp'], mainOpp: ['cy-nc-ctp', 'nc-ctp'] },
  CZ: { mainGov: ['cz-ano'], gov: ['cz-spd', 'cz-motoriste'], mainOpp: ['cz-ods'] },
  DK: { mainGov: ['dk-a'], gov: ['dk-f', 'dk-m', 'dk-b'], mainOpp: ['dk-v'] },
  FO: { mainGov: ['dk-fo-f', 'fo-folkaflokkurin'], gov: ['dk-sb', 'fo-sambandsflokkurin', 'dk-jf', 'fo-javnadarflokkurin'], mainOpp: ['dk-fo-t', 'fo-tjodveldi'] },
  GL: { mainGov: ['dk-gl-d', 'gl-demokraatit'], gov: ['dk-ia', 'gl-inuit-ataqatigiit', 'dk-gl-s', 'gl-siumut', 'dk-gl-a', 'gl-atassut'], mainOpp: ['dk-naleraq', 'gl-naleraq'] },
  EE: { mainGov: ['ee-ref'], gov: ['ee-e200'], mainOpp: ['ee-ekre'] },
  FI: { mainGov: ['fi-kok'], gov: ['fi-ps', 'fi-sfp', 'fi-kd'], mainOpp: ['fi-sdp'] },
  AX: { mainGov: ['ax-liberalerna'], gov: ['ax-center', 'ax-s'], mainOpp: ['ax-obunden'] },
  FR: { mainGov: ['epm-fr-ren'], gov: ['fr-epr', 'epm-fr-modem', 'epm-fr-hor'], mainOpp: ['fr-rn'] },
  GE: { mainGov: ['ge-gd'], gov: [], mainOpp: ['ge-coalition-for-change'] },
  DE: { mainGov: ['de-cdu'], gov: ['de-csu', 'de-spd'], mainOpp: ['de-afd'] },
  GR: { mainGov: ['gr-nd'], gov: [], mainOpp: ['gr-pasok'] },
  HU: { mainGov: ['hu-tisza'], gov: [], mainOpp: ['hu-fidesz-kdnp'] },
  IS: { mainGov: ['is-s'], gov: ['is-c', 'is-f'], mainOpp: ['is-d'] },
  IE: { mainGov: ['ie-ff'], gov: ['ie-fg'], mainOpp: ['ie-sf'] },
  IT: { mainGov: ['it-fdi'], gov: ['it-lega', 'it-fi', 'it-nm'], mainOpp: ['it-pd'] },
  KZ: { mainGov: ['kz-adilet'], gov: [], mainOpp: ['kz-auyl-people-s-democratic-patriotic-party'] },
  XK: { mainGov: ['xk-lvv'], gov: [], mainOpp: ['xk-pdk'] },
  LV: { mainGov: ['lv-as'], gov: ['lv-na'], mainOpp: ['lv-lpv'] },
  LI: { mainGov: ['li-vu'], gov: ['li-fbp'], mainOpp: ['li-dpl'] },
  LT: { mainGov: ['lt-lsdp'], gov: ['lt-dsvl'], mainOpp: ['lt-ts-lkd'] },
  LU: { mainGov: ['lu-csv'], gov: ['lu-dp'], mainOpp: ['lu-lsap'] },
  MT: { mainGov: ['mt-pl'], gov: [], mainOpp: ['mt-pn'] },
  MD: { mainGov: ['md-pas'], gov: [], mainOpp: ['md-psrm'] },
  PMR: { mainGov: ['pmr-obnovlenie'], gov: [], mainOpp: ['epm-md-pcp'] },
  MC: { mainGov: ['mc-unm'], gov: [], mainOpp: [] },
  ME: { mainGov: ['me-pes'], gov: ['me-zbcg', 'me-dcg'], mainOpp: ['me-dps'] },
  NL: { mainGov: ['nl-d66'], gov: ['nl-vvd', 'nl-cda'], mainOpp: ['nl-pro'] },
  MK: { mainGov: ['mk-vmro-dpmne'], gov: ['mk-your-macedonia'], mainOpp: ['mk-sdsm'] },
  NO: { mainGov: ['no-ap'], gov: [], mainOpp: ['no-frp'] },
  PL: { mainGov: ['pl-ko'], gov: ['pl-psl', 'pl-pl2050', 'pl-nl'], mainOpp: ['pl-pis'] },
  PT: { mainGov: ['pt-ppd-psd'], gov: ['pt-ad', 'pt-cds-pp'], mainOpp: ['pt-ch'] },
  RO: { mainGov: ['ro-psd'], gov: ['ro-pnl', 'ro-udmr'], mainOpp: ['ro-aur'] },
  RU: { mainGov: ['ru-ur'], gov: [], mainOpp: ['ru-cprf', 'ru-kprf'] },
  SM: { mainGov: ['sm-pdcs'], gov: ['epm-sm-libera', 'sm-psd'], mainOpp: ['sm-rf'] },
  RS: { mainGov: ['epm-rs-studlist'], gov: [], mainOpp: ['rs-sns'] },
  SK: { mainGov: ['sk-smer'], gov: ['sk-hlas', 'sk-sns'], mainOpp: ['sk-ps'] },
  SI: { mainGov: ['si-sds'], gov: ['si-nsi', 'si-dem', 'si-fokus', 'si-coalition-of-nsi-sls-and-fokus'], mainOpp: ['si-gs'] },
  ES: { mainGov: ['es-pp'], gov: ['es-vox'], mainOpp: ['es-psoe'] },
  SE: { mainGov: ['se-m'], gov: ['se-c', 'se-kd', 'se-l'], mainOpp: ['se-s'] },
  CH: { mainGov: ['ch-svp'], gov: ['ch-sp', 'ch-mitte', 'ch-fdp'], mainOpp: ['ch-gps'] },
  TR: { mainGov: ['tr-ak-parti'], gov: ['tr-mhp'], mainOpp: ['tr-yeni-parti'] },
  UA: { mainGov: ['ua-sn'], gov: [], mainOpp: ['ua-yes'] },
  GB: { mainGov: ['gb-lab'], gov: [], mainOpp: ['gb-con'] },
  GI: { mainGov: ['gi-gslp'], gov: ['gi-liberal'], mainOpp: ['gi-gsd'] },
  JE: { mainGov: ['je-reform'], gov: [], mainOpp: ['epm-je-aj'] },
  GG: { mainGov: ['gg-forward'], gov: [], mainOpp: [] },
  IM: { mainGov: ['im-labour'], gov: [], mainOpp: [] },
};

const NON_NAT = /municipal|local|councillor|city council|city assembl|town council|council seats|county|district council|borough council|parish|regional|regions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|european parliament|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|federation council|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|parliament of the french community|parliament of the german-speaking community|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|island councils|water board|states-provincial|benelux/i;

const hasNatSeats = p => (p.parliamentaryRepresentation || []).some(r => r.seats > 0 && !NON_NAT.test(r.chamber || ''));

const mainGovIds = new Set(Object.values(GOVERNMENTS).flatMap(c => c.mainGov));
const govIds = new Set(Object.values(GOVERNMENTS).flatMap(c => c.gov));
const mainOppIds = new Set(Object.values(GOVERNMENTS).flatMap(c => c.mainOpp));

// Targeted parliamentary seat updates
const SEAT_UPDATES = {
  'be-n-va': { chamber: 'Chamber of Representatives', seats: 24, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election' },
  'be-vb': { chamber: 'Chamber of Representatives', seats: 20, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election' },
  'be-mr': { chamber: 'Chamber of Representatives', seats: 20, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election' },
  'be-le': { chamber: 'Chamber of Representatives', seats: 14, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election' },
  'be-cd-v': { chamber: 'Chamber of Representatives', seats: 11, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election' },
  'cz-ods': { chamber: 'Chamber of Deputies', seats: 27, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election' },
  'cz-kdu-csl': { chamber: 'Chamber of Deputies', seats: 16, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election' },
  'cz-top-09': { chamber: 'Chamber of Deputies', seats: 9, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election' },
  'es-pp': { chamber: 'Congress of Deputies', seats: 133, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election' },
  'es-psoe': { chamber: 'Congress of Deputies', seats: 116, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election' },
  'es-vox': { chamber: 'Congress of Deputies', seats: 52, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election' },
  'hu-fidesz-kdnp': { chamber: 'National Assembly', seats: 52, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election' },
  'am-kp': { chamber: 'National Assembly', seats: 61, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Armenian_parliamentary_election' },
  'am-uzh': { chamber: 'National Assembly', seats: 28, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Armenian_parliamentary_election' },
  'am-armenia-alliance': { chamber: 'National Assembly', seats: 11, checkedAt: '2026-12-02', url: 'https://en.wikipedia.org/wiki/2026_Armenian_parliamentary_election' },
};

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { file, raw, list: Array.isArray(raw) ? raw : (raw.records || raw.parties || []) };
});

const counts = { 'main-government': 0, government: 0, 'main-opposition': 0, opposition: 0 };

for (const { list } of datasets) {
  for (const p of list) {
    delete p.governmentRole;
    if (p.status !== 'active') continue;

    // 1. Progressief Nederland: both S&D and Greens/EFA
    if (p.id === 'nl-pro') {
      p.epGroup = 'S&D';
      p.epGroups = ['S&D', 'Greens/EFA'];
      p.europeanAffiliations = ['PES / Party of European Socialists', 'EGP / European Green Party'];
    }

    // 2. Belgian federal Walloon-ballot parties (MR, LE) are also voteable in BE-DE (Liège constituency)
    if ((p.id === 'be-mr' || p.id === 'be-le') && Array.isArray(p.regions) && !p.regions.includes('BE-DE')) {
      p.regions.push('BE-DE');
    }

    // 3. Apply targeted parliamentary seat updates
    const seatUpdate = SEAT_UPDATES[p.id];
    if (seatUpdate) {
      p.parliamentaryRepresentation = Array.isArray(p.parliamentaryRepresentation) ? p.parliamentaryRepresentation : [];
      const idx = p.parliamentaryRepresentation.findIndex(r => (r.chamber || '').toLowerCase() === seatUpdate.chamber.toLowerCase());
      if (idx >= 0) p.parliamentaryRepresentation[idx] = seatUpdate;
      else p.parliamentaryRepresentation.unshift(seatUpdate);
    }

    // 4. Assign governmentRole strictly by ID first, then remaining national-parliament parties as opposition
    if (mainGovIds.has(p.id)) {
      p.governmentRole = 'main-government';
      counts['main-government']++;
    } else if (govIds.has(p.id)) {
      p.governmentRole = 'government';
      counts.government++;
    } else if (mainOppIds.has(p.id)) {
      p.governmentRole = 'main-opposition';
      counts['main-opposition']++;
    } else if (hasNatSeats(p)) {
      p.governmentRole = 'opposition';
      counts.opposition++;
    }
  }
}

for (const { file, raw } of datasets) {
  fs.writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
}
console.log('Government roles populated:', JSON.stringify(counts, null, 2));
