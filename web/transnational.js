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
  ['ie-sp', 'transnational:irish-sp'],
  ['gb-nir-sp', 'transnational:irish-sp'],
  // French national parties across Metropolitan & Overseas France
  ['epm-fr-ren', 'transnational:fr-renaissance'],
  ['yt-re', 'transnational:fr-renaissance'],
  ['wf-re', 'transnational:fr-renaissance'],
  ['fr-le', 'transnational:fr-ecologistes'],
  ['re-eelv', 'transnational:fr-ecologistes'],
  ['gp-eelv', 'transnational:fr-ecologistes'],
  ['fr-lfi', 'transnational:fr-lfi'],
  ['gf-lfi', 'transnational:fr-lfi'],
  ['re-lfi', 'transnational:fr-lfi'],
  ['gp-lfi', 'transnational:fr-lfi'],
  ['fr-lr', 'transnational:fr-lr'],
  ['yt-lr', 'transnational:fr-lr'],
  ['wf-lr', 'transnational:fr-lr'],
  ['gp-lr', 'transnational:fr-lr'],
  ['fr-ps', 'transnational:fr-ps'],
  ['re-ps', 'transnational:fr-ps'],
  ['yt-ps', 'transnational:fr-ps'],
  ['wf-ps', 'transnational:fr-ps'],
  ['gp-ps', 'transnational:fr-ps'],
  ['fr-rn', 'transnational:fr-rn'],
  ['gf-rn', 'transnational:fr-rn'],
  ['re-rn', 'transnational:fr-rn'],
  ['yt-rn', 'transnational:fr-rn'],
  ['ncl-national-rally', 'transnational:fr-rn'],
  ['gp-rn', 'transnational:fr-rn'],
  // Middle East cross-border parties (single transnational organizations / branches)
  ['sy-ssnp', 'transnational:ssnp'],
  ['lb-ssnp', 'transnational:ssnp'],
  ['sy-baath', 'transnational:baath'],
  ['lb-baath', 'transnational:baath'],
  ['ye-asbp', 'transnational:baath'],
  ['ye-nasbp', 'transnational:baath'],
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
  [/^(?:m[eé]ra25|μέρα25|diem25)(?:\s|$)/i, 'transnational:mera25'],
  [/^armenian\s+revolutionary\s+federation(?:\s|$)/i, 'transnational:arf'],
  [/^social\s+democrat\s+hunchakian\s+party$/i, 'transnational:hunchak'],
  [/^syrian\s+social\s+nationalist\s+party$/i, 'transnational:ssnp'],
  [/^hizb\s+ut[- ]tahrir(?:\s|$)/i, 'transnational:hizb-ut-tahrir'],
  [/^all[- ]african\s+people['’]?s\s+revolutionary\s+party(?:\s|$)/i, 'transnational:aaprp'],
  [/^international\s+communist\s+current(?:\s|$)/i, 'transnational:icc'],
  [/^europe[–—-]democracy[–—-]esperanto(?:\s|$)/i, 'transnational:ede'],
  [/^arab\s+socialist\s+ba['’]?ath\s+party(?:\s|[–—-]|$)/i, 'transnational:baath'],
  [/^muslim\s+brotherhood(?:\s|$)/i, 'transnational:muslim-brotherhood'],
  [/^syriac\s+union\s+party$/i, 'transnational:syriac-union'],
  [/^workers['’]?\s+party\s+of\s+korea$/i, 'transnational:wpk'],
  [/^jama['’]?at\s+nusrat\s+al[- ]islam\s+wal[- ]muslimin(?:\s|$)/i, 'transnational:jnim'],
  [/^islamic\s+state\s*[–—-]\s*sahel\s+province(?:\s|$)/i, 'transnational:issp'],
  [/^(?:nordic\s+resistance\s+movement|nordiska\s+motst[aå]ndsr[öo]relsen|den\s+nordiske\s+mo[td]standsbevegelsen|den\s+nordiske\s+modstandsbev[æa]gelse|norr[æa]na\s+m[óo]tst[öo][ðd]uhreyfingin|pohjoismainen\s+vastarintaliike|suomen\s+vastarintaliike)(?:\s|$)/i, 'transnational:nmr'],
];

const AFFILIATION_GROUPS = new Map([
  ['Volt / Volt Europa', 'transnational:volt'],
  ['HT / Hizb ut-Tahrir', 'transnational:hizb-ut-tahrir'],
  ['A-APRP / All-African People\'s Revolutionary Party', 'transnational:aaprp'],
  ['ICC / International Communist Current', 'transnational:icc'],
  ['EDE / Europe–Democracy–Esperanto', 'transnational:ede'],
  ['IPU / International Paneuropean Union', 'transnational:paneuropa'],
  ['NMR / Nordic Resistance Movement', 'transnational:nmr'],
]);

export function transnationalPartyKey(party) {
  if (!party) return null;
  if (party.transnationalId) return party.transnationalId;
  if (UK_BRANCH_GROUPS.has(party.id)) return UK_BRANCH_GROUPS.get(party.id);
  const affiliations = [
    ...(Array.isArray(party.europeanAffiliations) ? party.europeanAffiliations : []),
    ...(Array.isArray(party.internationalAffiliations) ? party.internationalAffiliations : []),
  ];
  for (const aff of affiliations) {
    if (AFFILIATION_GROUPS.has(aff)) return AFFILIATION_GROUPS.get(aff);
  }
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
