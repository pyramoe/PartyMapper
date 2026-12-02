const UK_BRANCH_GROUPS = new Map([
  ['gb-lab', 'transnational:uk-labour'],
  ['epm-gb-slab', 'transnational:uk-labour'],
  ['epm-gb-wlab', 'transnational:uk-labour'],
  ['epm-gb-lpni', 'transnational:uk-labour'],
  ['gb-con', 'transnational:uk-conservative'],
  ['epm-gb-scon', 'transnational:uk-conservative'],
  ['epm-gb-wcon', 'transnational:uk-conservative'],
  ['epm-gb-nicon', 'transnational:uk-conservative'],
  ['gb-ld', 'transnational:uk-libdem'],
  ['epm-gb-sld', 'transnational:uk-libdem'],
  ['epm-gb-wld', 'transnational:uk-libdem'],
  ['epm-gb-nild', 'transnational:uk-libdem'],
  ['gb-grn', 'transnational:uk-green-ew'],
  ['epm-gb-wgreen', 'transnational:uk-green-ew'],
]);

const NAME_GROUPS = [
  [/^volt(?:\s|$)/i, 'transnational:volt'],
  [/^sinn\s+f[eé]in$/i, 'transnational:sinn-fein'],
  [/^aont[uú]$/i, 'transnational:aontu'],
  [/^people\s+before\s+profit$/i, 'transnational:people-before-profit'],
  [/^(?:m[eé]ra25|μέρα25|diem25)$/i, 'transnational:mera25'],
  [/^armenian\s+revolutionary\s+federation$/i, 'transnational:arf'],
  [/^(?:international\s+communist\s+party|partito\s+comunista\s+internazionale)$/i, 'transnational:icp'],
];

export function transnationalPartyKey(party) {
  if (!party) return null;
  if (party.transnationalId) return party.transnationalId;
  if (UK_BRANCH_GROUPS.has(party.id)) return UK_BRANCH_GROUPS.get(party.id);
  const names = [party.nativeName, party.englishName, party.name]
    .filter(Boolean)
    .map(value => String(value).trim());
  for (const name of names) {
    for (const [pattern, key] of NAME_GROUPS) {
      if (pattern.test(name)) return key;
    }
  }
  return party.id ?? null;
}
