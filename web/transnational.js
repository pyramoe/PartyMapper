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
  // All-Ireland cross-border parties (IE + GB-NIR)
  ['epm-ie-np', 'transnational:irish-national-party'],
  ['gb-nir-np', 'transnational:irish-national-party'],
  ['ie-swn', 'transnational:irish-swn'],
  ['gb-nir-swn', 'transnational:irish-swn'],
  ['ie-rise', 'transnational:irish-rise'],
  ['gb-nir-rise', 'transnational:irish-rise'],
  ['ie-socialist-democracy', 'transnational:irish-socialist-democracy'],
  ['gb-nir-socialist-democracy', 'transnational:irish-socialist-democracy'],
  // Middle East cross-border parties (single transnational organizations / branches)
  ['sy-ssnp', 'transnational:ssnp'],
  ['lb-ssnp', 'transnational:ssnp'],
  ['sy-baath', 'transnational:baath'],
  ['lb-baath', 'transnational:baath'],
  ['ye-asbp', 'transnational:baath'],
  ['jo-jasbp', 'transnational:baath'],
  ['jo-abpp', 'transnational:baath'],
  ['lb-vanguard', 'transnational:baath'],
  ['ps-saiqa', 'transnational:baath'],
  ['ps-alf', 'transnational:baath'],
  ['dz-baath', 'transnational:baath'],
  ['tn-baath', 'transnational:baath'],
  ['ly-baath', 'transnational:baath'],
  ['sd-baath', 'transnational:baath'],
  ['sd-baath-iq', 'transnational:baath'],
  ['sd-baath-sy', 'transnational:baath'],
  ['mr-sawab', 'transnational:baath'],
  ['sy-sup-syriac', 'transnational:syriac-union'],
  ['lb-sul', 'transnational:syriac-union'],
  ['iq-kdp', 'transnational:kdp'],
  ['sy-kdps', 'transnational:kdp'],
  ['lb-kdp', 'transnational:kdp'],
  ['iq-dawa', 'transnational:islamic-dawa'],
  ['bh-dawa', 'transnational:islamic-dawa'],
  ['sy-mb', 'transnational:muslim-brotherhood'],
  ['eg-mb', 'transnational:muslim-brotherhood'],
  ['epm-am-ramgavar', 'transnational:ramgavar'],
  ['lb-ramgavar', 'transnational:ramgavar'],
  ['epm-am-sdhp', 'transnational:hunchak'],
  ['lb-hunchak', 'transnational:hunchak'],
  // Cross-strait China / Taiwan parties
  ['tw-kmt', 'transnational:kmt'],
  ['cn-kmt', 'transnational:kmt'],
  ['cn-ccp', 'transnational:ccp'],
  ['tw-ccp', 'transnational:ccp'],
  // Korean Peninsula cross-border party
  ['kp-wpk', 'transnational:wpk'],
  ['kr-wpk', 'transnational:wpk'],
]);

const NAME_GROUPS = [
  [/^volt(?:\s|$)/i, 'transnational:volt'],
  [/^sinn\s+f[eé]in$/i, 'transnational:sinn-fein'],
  [/^republican\s+sinn\s+f[eé]in$/i, 'transnational:republican-sinn-fein'],
  [/^aont[uú]$/i, 'transnational:aontu'],
  [/^people\s+before\s+profit$/i, 'transnational:people-before-profit'],
  [/^irish\s+republican\s+socialist\s+party$/i, 'transnational:irsp'],
  [/^communist\s+party\s+of\s+ireland$/i, 'transnational:cpi'],
  [/^[eé]ir[ií]g[ií]$/i, 'transnational:eirigi'],
  [/^fianna\s+f[aá]il$/i, 'transnational:fianna-fail'],
  [/^irish\s+freedom\s+party$/i, 'transnational:irish-freedom-party'],
  [/^republican\s+network\s+for\s+unity$/i, 'transnational:rnu'],
  [/^(?:m[eé]ra25|μέρα25|diem25)$/i, 'transnational:mera25'],
  [/^armenian\s+revolutionary\s+federation(?:\s|$)/i, 'transnational:arf'],
  [/^social\s+democrat\s+hunchakian\s+party$/i, 'transnational:hunchak'],
  [/^(?:international\s+communist\s+party|partito\s+comunista\s+internazionale)$/i, 'transnational:icp'],
  [/^syrian\s+social\s+nationalist\s+party$/i, 'transnational:ssnp'],
  [/^hizb\s+ut[- ]tahrir$/i, 'transnational:hizb-ut-tahrir'],
  [/^arab\s+socialist\s+ba['’]?ath\s+party(?:\s|[–—-]|$)/i, 'transnational:baath'],
  [/^muslim\s+brotherhood(?:\s|$)/i, 'transnational:muslim-brotherhood'],
  [/^syriac\s+union\s+party$/i, 'transnational:syriac-union'],
  [/^workers['’]?\s+party\s+of\s+korea$/i, 'transnational:wpk'],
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
