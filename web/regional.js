// Positive catalog signals for discovery and border detail. Never grant eligibility here.
// Additional legislative candidacies documented in COVERAGE.md, including alliance tickets.
const legislativeCampaigns = new Set(['epm-fr-ehbai', 'epm-fr-unser', 'fr-udb',
  'epm-gb-yorks', 'gb-north-east-party', 'gb-mk', 'es-cup', 'epm-pl-mn', 'epm-nl-fnp']);
const selfRuleCampaigns = new Set(['epm-it-patt', 'us-tx-tnm', 'us-ca-cnp', 'fr-poc']);
const nationalElection = /\b(?:parliamentary|federal|general|legislative|house of representatives|house party-list|lok sabha) elections?\b/i;
const otherElection = /\b(?:municipal|local|region(?:al)?|provincial|state|county|district|city|territorial|presidential|european|assembly of|bougainvillean|bonaire|saba|sint eustatius|abkhazian|south ossetian)\b/i;
const movement = /\b(?:separatism|independence|independentism|self[- ]determination|autonomism|autonomist|autonomy|sovereignty|secessionism|democratic confederalism)\b/i;

export function regionalFocus(party) {
  if (!party.regions?.length) return '';
  const ballot = legislativeCampaigns.has(party.id) || party.results?.some(result =>
    !result?.assembly && nationalElection.test(result?.election) && !otherElection.test(result?.election));
  const represented = party.parliamentaryRepresentation?.some(entry => entry?.seats > 0 &&
    /^(?:House of Commons|House of Councillors of Japan|Bundestag|Nationalrat|National Assembly|Congress of Deputies|Congreso de los Diputados|Lok Sabha|Chamber of Deputies|Dáil Éireann|Council of Representatives)(?:$| \()/i.test(entry.chamber));
  const autonomy = selfRuleCampaigns.has(party.id) || party.ideologies?.some(tag => movement.test(tag) && !/^local autonomy$/i.test(tag));
  if (ballot && autonomy) return 'National election · Self-rule';
  if (ballot) return 'National election';
  if (represented) return autonomy ? 'National seats · Self-rule' : 'National seats';
  return autonomy ? 'Self-rule' : '';
}

// Equal lists imply no political boundary on an unfilled map. Compute once per
// catalog, independently of picks, visibility, filters and rendering order.
export function regionalSignatures(parties, selectable) {
  const members = new Map();
  for (const party of new Set(parties.values())) {
    if (!party || !regionalFocus(party) || !selectable(party)) continue;
    for (const code of party.regions) {
      if (!members.has(code)) members.set(code, new Set());
      members.get(code).add(party.id);
    }
  }
  return new Map([...members].map(([id, ids]) => [id, [...ids].sort().join('|')]));
}
