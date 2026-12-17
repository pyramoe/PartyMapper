const NON_NATIONAL_CHAMBER = /chamber of senators|senatul|seanad|council of states|federal council|HoP |HoR FBiH|NA RS|PACE:|presidential leadership|kurdistan region|heads of state|grand council of geneva|executive council|town assembly|parliament of (wallonia|galicia|navarre|andalusia)|basque parliament|departmental council|french citizens abroad|commissioners|district presidents|city presidents|gmina|bosniak national council|sicilian assembly|kurultai|äkims|sámi parliament|powiat|voivodes|assembly of madeira|ministers|vermont house|2016–2020|i=no|municipal|local|councillor|councilor|council led|councils led|city council|city assembl|town council|council seats|county|district council|borough council|parish|regional|\bregions\b|provinc|canton|prefect|parlament.*catal|scottish|senedd|northern ireland|london assembly|european parliament|senate|senat\b|bundesrat|house of lords|upper house|ständerat|eerste kamer|federation council|council of the republic|house of councillors|conseil de|asamblea|cortes de|parlamento de|consiglio regionale|conseil régional|assemblea|mayor|alcalde|burgomaster|kommun|regionfullmäktige|fylkesting|amtsråd|byråd|gemeinderat|stadtrat|bezirk|voivodeship|sejmik|oblast|krai|okrug|governor|juntas generales|zagreb|budapest|prague|sofia|ward|commune|dept|département|departamental|metropolitan|assembly of vojvod|general assembly of|flemish parliament|walloon parliament|brussels parliament|parliament of the french community|parliament of the german-speaking community|state parliament|landtage|landtag seats|landtag of (?!liechtenstein)|corsican|canarian|cabildo|island councils|water board|states-provincial|benelux|pccs and pfccs/i;
const NATIONAL_LOWER_CHAMBER = /^(?:parliament|national assembly|chamber of deputies|chamber of representatives|congress of deputies|house of commons|house of representatives|national council|general council|grand and general council|supreme council|assembly|sabor|sejm|seimas|saeima|riigikogu|riksdag|folketing|storting|eduskunta|bundestag|tweede kamer|nationalrat|dáil éireann|alþingi|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|conseil national|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|türkiye büyük millet|grand national assembly|landtag)|(?:riksdag|folketing|storting|eduskunta|bundestag|house of commons|national assembly|chamber of deputies|chamber of representatives|congress of deputies|sejm|tweede kamer|house of representatives|nationalrat|national council|dáil éireann|alþingi|seimas|saeima|riigikogu|sabor|verkhovna rada|state duma|mazhilis|hellenic parliament|assembly of the republic|assembleia da república|camera deputaților|parlamentul|grand and general council|landtag of liechtenstein|conseil national|general council|lagtinget|løgting|inatsisartut|states assembly|states of guernsey|house of keys|supreme council|parliament of |assembly of kosovo|türkiye büyük millet|grand national assembly|national parliament|seats in parliament)/i;

export function partySeats(party) {
  const reps = Array.isArray(party?.parliamentaryRepresentation) ? party.parliamentaryRepresentation : [];
  const valid = reps.filter(r => r?.chamber && Number.isFinite(r?.seats) && r.seats > 0);
  if (!valid.length) return 0;
  const exact = valid.filter(r => NATIONAL_LOWER_CHAMBER.test(r.chamber || '') && !NON_NATIONAL_CHAMBER.test(r.chamber || ''));
  if (exact.length) return Math.max(...exact.map(r => r.seats));
  const nonLocal = valid.filter(r => !NON_NATIONAL_CHAMBER.test(r.chamber || ''));
  if (nonLocal.length) return Math.max(...nonLocal.map(r => r.seats));
  return 0;
}

// Regional fallbacks ONLY for regions where the country's largest party is NOT voteable
// and nationwide seat totals of other parties would otherwise outrank the true regional leader (e.g. CSU in Bavaria).
const REGIONAL_FALLBACK_LEADERS = {
  'DE-BY': ['de-csu', 'de-afd'],
};

// Authorities and royal houses remain available for manual maps.
const authorities = new Set([
  'va-holy-see', 'af-taliban', 'ml-transition', 'bf-mpsr', 'ne-cnsp',
  'mm-sac', 'sy-hts', 'sd-saf', 'ly-gnu', 'ye-plc',
]);

function isParty(p) {
  return !authorities.has(p.id) && !p.id.includes('-house-of-')
    && !/^non-?partisan\b|^independents?$/i.test(p.englishName ?? p.nativeName ?? '');
}

export function pickMainGovernment(list, territory) {
  if (territory?.id === 'DE-BY') return list.find(p => p.id === 'de-csu') ?? null;
  const main = list.filter(p => p.governmentRole === 'main-government');
  return main.length === 1 && isParty(main[0]) ? main[0] : null;
}

function uniqueRank(list, seats, index) {
  const ranked = list.filter(p => seats(p) > 0).sort((a,b) => seats(b) - seats(a));
  const pick = ranked[index];
  if (!pick || [ranked[index-1], ranked[index+1]].some(p => p && seats(p) === seats(pick))) return null;
  return pick;
}

export function pickRankedForTerritory(list, territory, rankIndex) {
  list = list.filter(isParty);
  const fallbackIds = REGIONAL_FALLBACK_LEADERS[territory?.id];
  if (fallbackIds?.[rankIndex]) {
    const hit = list.find(p => p.id === fallbackIds[rankIndex]);
    if (hit) return hit;
  }
  if (territory?.id === 'IQ-KR') {
    const krgSeats = p => {
      const reps = Array.isArray(p?.parliamentaryRepresentation) ? p.parliamentaryRepresentation : [];
      const hit = reps.find(r => /kurdistan region parliament/i.test(String(r?.chamber || '')) && Number.isFinite(r?.seats) && r.seats > 0);
      return hit ? hit.seats : 0;
    };
    return uniqueRank(list, krgSeats, rankIndex);
  }
  return uniqueRank(list, partySeats, rankIndex);
}
