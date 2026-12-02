import fs from 'node:fs';

const FILES = ['data/parties.json', 'data/curated-left.json', 'data/territory-parties.json'];

// Verified late-2026 European governments & main oppositions:
// mainGov: Prime Minister's / leading governing party ID(s)
// gov: coalition partner ID(s)
// mainOpp: largest / official parliamentary opposition party ID
const GOVERNMENTS = {
  AL: { mainGov: ['al-ps'], gov: [], mainOpp: 'al-pd' },
  AD: { mainGov: ['ad-da'], gov: ['ad-cc'], mainOpp: 'ad-concordia' },
  AM: { mainGov: ['am-kp'], gov: [], mainOpp: 'am-armenia-alliance' },
  AT: { mainGov: ['at-ovp'], gov: ['at-spo', 'at-neos'], mainOpp: 'at-fpo' },
  AZ: { mainGov: ['az-yap'], gov: [], mainOpp: 'az-vhp' },
  BY: { mainGov: ['by-br'], gov: ['by-kpb', 'by-rpts'], mainOpp: null },
  BE: { mainGov: ['be-n-va'], gov: ['be-mr', 'be-le', 'be-vooruit', 'be-cd-v'], mainOpp: 'be-vb' },
  BA: { mainGov: ['ba-sdp-bih'], gov: ['ba-hdz-bih', 'ba-snsd'], mainOpp: 'ba-sda' },
  BG: { mainGov: ['bg-pb'], gov: [], mainOpp: 'bg-gerb-sds' },
  HR: { mainGov: ['hr-hdz'], gov: ['hr-dp'], mainOpp: 'hr-sdp' },
  CY: { mainGov: ['cy-diko'], gov: ['cy-edek', 'cy-depa'], mainOpp: 'cy-disy' },
  NC: { mainGov: ['cy-nc-ubp', 'nc-ubp'], gov: ['cy-nc-dp', 'nc-dp', 'cy-nc-ydp', 'nc-ydp'], mainOpp: 'cy-nc-ctp' },
  CZ: { mainGov: ['cz-ano'], gov: ['cz-spd', 'cz-motoriste'], mainOpp: 'cz-stan' },
  DK: { mainGov: ['dk-a'], gov: ['dk-f', 'dk-m', 'dk-b'], mainOpp: 'dk-v' },
  FO: { mainGov: ['dk-jf', 'fo-javnadarflokkurin'], gov: ['dk-fo-t', 'fo-tjodveldi', 'dk-fo-fr', 'fo-framsokn'], mainOpp: 'dk-fo-f' },
  GL: { mainGov: ['dk-gl-d', 'gl-demokraatit'], gov: ['dk-ia', 'gl-inuit-ataqatigiit', 'dk-gl-s', 'gl-siumut', 'dk-gl-a', 'gl-atassut'], mainOpp: 'dk-naleraq' },
  EE: { mainGov: ['ee-ref'], gov: ['ee-e200'], mainOpp: 'ee-ekre' },
  FI: { mainGov: ['fi-kok'], gov: ['fi-ps', 'fi-sfp', 'fi-kd'], mainOpp: 'fi-sdp' },
  AX: { mainGov: ['ax-liberalerna'], gov: ['ax-center', 'ax-s'], mainOpp: 'ax-moderat' },
  FR: { mainGov: ['fr-epr', 'epm-fr-ren'], gov: ['epm-fr-modem', 'epm-fr-hor'], mainOpp: 'fr-rn' },
  GE: { mainGov: ['ge-gd'], gov: [], mainOpp: 'ge-coalition-for-change' },
  DE: { mainGov: ['de-cdu'], gov: ['de-csu', 'de-spd'], mainOpp: 'de-afd' },
  GR: { mainGov: ['gr-nd'], gov: [], mainOpp: 'gr-pasok' },
  HU: { mainGov: ['hu-tisza'], gov: [], mainOpp: 'hu-fidesz-kdnp' },
  IS: { mainGov: ['is-s'], gov: ['is-c', 'is-f'], mainOpp: 'is-d' },
  IE: { mainGov: ['ie-ff'], gov: ['ie-fg'], mainOpp: 'ie-sf' },
  IT: { mainGov: ['it-fdi'], gov: ['it-lega', 'it-fi', 'it-nm'], mainOpp: 'it-pd' },
  KZ: { mainGov: ['kz-amanat'], gov: [], mainOpp: 'kz-auyl-people-s-democratic-patriotic-party' },
  XK: { mainGov: ['xk-lvv'], gov: [], mainOpp: 'xk-pdk' },
  LV: { mainGov: ['lv-as'], gov: ['lv-na'], mainOpp: 'lv-lpv' },
  LI: { mainGov: ['li-vu'], gov: ['li-fbp'], mainOpp: 'li-dpl' },
  LT: { mainGov: ['lt-lsdp'], gov: ['lt-dsvl'], mainOpp: 'lt-ts-lkd' },
  LU: { mainGov: ['lu-csv'], gov: ['lu-dp'], mainOpp: 'lu-lsap' },
  MT: { mainGov: ['mt-pl'], gov: [], mainOpp: 'mt-pn' },
  MD: { mainGov: ['md-pas'], gov: [], mainOpp: 'md-psrm' },
  PMR: { mainGov: ['pmr-obnovlenie'], gov: [], mainOpp: 'epm-md-pcp' },
  MC: { mainGov: ['mc-unm'], gov: [], mainOpp: null },
  ME: { mainGov: ['me-pes'], gov: ['me-zbcg', 'me-dcg'], mainOpp: 'me-dps' },
  NL: { mainGov: ['nl-d66'], gov: ['nl-vvd', 'nl-cda'], mainOpp: 'nl-pro' },
  MK: { mainGov: ['mk-vmro-dpmne'], gov: [], mainOpp: 'mk-sdsm' },
  NO: { mainGov: ['no-ap'], gov: [], mainOpp: 'no-frp' },
  PL: { mainGov: ['pl-ko'], gov: ['pl-psl', 'pl-pl2050', 'pl-nl'], mainOpp: 'pl-pis' },
  PT: { mainGov: ['pt-ppd-psd', 'pt-ad'], gov: ['pt-cds-pp'], mainOpp: 'pt-ch' },
  RO: { mainGov: ['ro-psd'], gov: ['ro-pnl', 'ro-udmr'], mainOpp: 'ro-aur' },
  RU: { mainGov: ['ru-ur'], gov: [], mainOpp: 'ru-cprf' },
  SM: { mainGov: ['sm-pdcs'], gov: ['epm-sm-libera', 'sm-psd'], mainOpp: 'sm-rf' },
  RS: { mainGov: ['rs-sns'], gov: ['rs-sps'], mainOpp: 'rs-spn' },
  SK: { mainGov: ['sk-smer'], gov: ['sk-hlas', 'sk-sns'], mainOpp: 'sk-ps' },
  SI: { mainGov: ['si-sds'], gov: ['si-nsi', 'si-dem', 'si-fokus'], mainOpp: 'si-gs' },
  ES: { mainGov: ['es-psoe'], gov: ['es-sumar'], mainOpp: 'es-pp' },
  SE: { mainGov: ['se-m'], gov: ['se-c', 'se-kd', 'se-l'], mainOpp: 'se-s' },
  CH: { mainGov: ['ch-svp'], gov: ['ch-sp', 'ch-mitte', 'ch-fdp'], mainOpp: 'ch-gps' },
  TR: { mainGov: ['tr-ak-parti'], gov: ['tr-mhp'], mainOpp: 'tr-chp' },
  UA: { mainGov: ['ua-sn'], gov: [], mainOpp: 'ua-yes' },
  GB: { mainGov: ['gb-lab'], gov: [], mainOpp: 'gb-con' },
  GI: { mainGov: ['gi-gslp'], gov: ['gi-liberal'], mainOpp: 'gi-gsd' },
  JE: { mainGov: ['je-reform'], gov: [], mainOpp: 'epm-je-aj' },
  GG: { mainGov: ['gg-forward'], gov: [], mainOpp: null },
  IM: { mainGov: ['im-labour'], gov: [], mainOpp: null },
};

const NON_NAT = /municipal|local|councillor|city council|city assembl|town council|county|district council|borough council|parish|regional|regions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|european parliament|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|benelux/i;

const hasNatSeats = p => (p.parliamentaryRepresentation || []).some(r => r.seats > 0 && !NON_NAT.test(r.chamber || ''));

const datasets = FILES.map(file => {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { file, raw, list: Array.isArray(raw) ? raw : (raw.records || raw.parties || []) };
});

const counts = { 'main-government': 0, government: 0, 'main-opposition': 0, opposition: 0 };

for (const { list } of datasets) {
  for (const p of list) {
    if (p.status !== 'active') continue;
    // 1. Progressief Nederland: both S&D and Greens/EFA
    if (p.id === 'nl-pro') {
      p.epGroup = 'S&D';
      p.epGroups = ['S&D', 'Greens/EFA'];
      p.europeanAffiliations = ['PES / Party of European Socialists', 'EGP / European Green Party'];
    }
    // 2. Assign governmentRole
    const scope = p.country === 'DK' && p.regions?.[0] === 'DK-FO' ? 'FO'
      : p.country === 'DK' && p.regions?.[0] === 'DK-GL' ? 'GL'
      : p.country === 'CY' && p.regions?.[0] === 'CY-NC' ? 'NC'
      : p.country === 'MD' && p.regions?.[0] === 'MD-PMR' ? 'PMR'
      : p.country;
    const cfg = GOVERNMENTS[scope];
    if (!cfg) continue;
    if (cfg.mainGov.includes(p.id)) {
      p.governmentRole = 'main-government';
      counts['main-government']++;
    } else if (cfg.gov.includes(p.id)) {
      p.governmentRole = 'government';
      counts.government++;
    } else if (cfg.mainOpp === p.id) {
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
