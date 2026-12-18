// Reviewed independently of party imports. Membership is never inferred from names.
const wiki = title => 'https://en.wikipedia.org/wiki/' + title;
const brazil = 'https://www.tse.jus.br/partidos/federacoes-registradas-no-tse';
const portugal = 'https://www.parlamento.pt/sites/EN/Parliament/Paginas/Election-results.aspx';
const slovenia = 'https://volitve.dvk-rs.si/dz2026/';
const sabah = 'https://prn.bernama.com/sabah/news-en.php?id=2621241';
const basque = 'https://ehbildu.eus/dokumentuak/gardentasuna/MEMORIA_EH%20BILDU%202024.pdf';
const costaRica = 'https://www.tse.go.cr/pdf/normativa/estatutos/coaliciones/DGRE-0150-DRPP-2025-Coalici%C3%B3n-AGENDA-CIUDADANA.pdf';
const udf = 'https://timesofindia.indiatimes.com/city/thiruvananthapuram/udf-finalises-seat-sharing-congress-to-contest-95-seats/articleshow/129660977.cms';
const ldf = 'https://thesouthfirst.com/keralam/keralas-quiet-churn-leaves-smaller-parties-either-back-in-play-or-off-the-map/';
const bn = 'https://www.bernama.com/en/news.php?id=2513797';

function record(id, nativeName, abbreviation, url, regions = [], color, englishName) {
  return { id, country: id.slice(0, 2).toUpperCase(), regions, nativeName, abbreviation,
    ...(color && { color }), ...(englishName && { englishName }),
    status: 'active', verifiedAt: '2026-12-18', sources: [{ label: 'Organization and activity', url }] };
}

const argentina = 'https://www.letrap.com.ar/politica/buenos-aires-los-partidos-y-apoderados-del-frente-peronista-fuerza-patria-n5417075';
const compromis = 'https://compromis.net/info/qui-som/';
const kenya = 'https://beta.nation.co.ke/kenya/news/politics/orengo-formally-dumps-sifuna-takes-ldp-to-kalonzos-ukombozi-alliance-5691952';
const kosovo = 'https://kossev.info/sq/cik-objavio-listu-partija-i-koalicija-za-izbore-7-juna/';
const barbados = 'https://www.cbc.bb/news/politics/three-political-parties-form-a-coalition/';
const armenia = 'https://hetq.am/en/article/180746';
const navarre = 'https://geroabai.eus/es/actualidad/geroa-bai-designa-a-uxue-barkos-candidata-a-la-presidencia-de-navarra-en-las-elecciones-forales-de-2027';
const extremadura = 'https://www.juntaelectoralcentral.es/cs/jec/documentos/comunicacion.pdf';
const bulgaria = 'https://akblok.bg/about-us/';
const angola = 'https://www.novojornal.co.ao/politica/detalhe/tres-pre-candidatos-concorrem-a-presidencia-do-partido-palma-coligado-na-casa-ce-67352.html';
const additions = [
  record('bb-upp', 'United Progressive Party', 'UPP', barbados),
  record('bb-nnp', 'New National Party', 'NNP', barbados),
  record('bb-cblp', 'Conservative Barbados Leadership Party', 'CBLP', barbados),
  record('am-araj', 'Առաջ աջակենտրոն կուսակցություն', 'ArAj', armenia, [], null, 'Forward Party'),
  record('es-geroa-socialverdes', 'Geroa Socialverdes', 'GSV', navarre, ['ES-NC']),
  record('es-atarrabia', 'Atarrabia Taldea', 'AT', navarre, ['ES-NC']),
  record('es-prex', 'Partido Regionalista Extremeño', 'PREx', extremadura, ['ES-EX']),
  record('es-crex', 'Convergencia Regionalista de Extremadura', 'CREx', extremadura, ['ES-EX']),
  record('bg-edinenie', 'Единение', 'Единение', bulgaria, [], null, 'Unity'),
  record('bg-ni', 'Ние идваме', 'НИ', bulgaria, [], null, 'We Are Coming'),
  record('bg-sek', 'Средна европейска класа', 'СЕК', bulgaria, [], null, 'Middle European Class'),
  record('ao-palma', 'Partido de Aliança Livre de Maioria Angolana', 'PALMA', angola),
  record('ao-ppa', 'Partido Pacífico Angolano', 'PPA', angola),
  record('ao-padda-ap', 'Partido de Apoio para Democracia e Desenvolvimento de Angola – Aliança Patriótica', 'PADDA-AP', angola),
  record('ao-pnsa', 'Partido Nacional de Salvação de Angola', 'PNSA', angola),
  { ...record('ke-tua', 'The Ukombozi Alliance', 'TUA', 'https://www.the-star.co.ke/news/2026-12-15-kalonzos-ukombozi-alliance-receives-registration-certificate-ahead-of-2027-polls'),
    formerNames: ['Azimio la Umoja One Kenya Coalition Party'] },
  record('ke-ldp', 'Liberal Democratic Party', 'LDP', kenya),
  record('ke-farmers', 'Farmers Party', 'FP', kenya),
  record('ke-kmm', 'Kenya Moja Movement Party', 'KMMP', kenya),
  record('ke-dep', 'Devolution Empowerment Party', 'DEP', kenya),
  record('ke-ppd', 'Party for Peace and Development', 'PPD', kenya),
  record('ke-tmp', 'The Mwananchi Party', 'TMP', kenya),
  record('ke-udp', 'United Democratic Party', 'UDP', kenya),
  record('xk-dsb', 'Demokratska Stranka Bošnjaka', 'DSB', kosovo),
  record('xk-vatan', 'Demokratska Stranka Vatan', 'DSV', kosovo),
  record('xk-pdshk-ashkali', 'Partia Demokratike e Ashkalinjve të Kosovës', 'PDAK', kosovo),
  record('xk-lvp', 'Lëvizja për Veprim të Përbashkët', 'LVP', kosovo),
  record('xk-ashkali-united', 'Ashkalinjtë e Bashkuar', 'AB', kosovo, [], null, 'United Ashkali'),
  record('xk-lvv-list', 'Lëvizja Vetëvendosje! · Guxo · Alternativa · PSHDK', 'LVV+', kosovo),
  record('es-verds-equo-pv', 'VerdsEquo del País Valencià', 'VerdsEquo', compromis, ['ES-VC']),
  record('ar-fuerza-patria', 'Fuerza Patria', 'FP', 'https://votaciones.hcdn.gob.ar/estadisticas/2026', [], '#31B8F0'),
  record('bd-11pa', '১১ দলীয় নির্বাচনী ঐক্য', '11PA', 'https://www.jamaat-e-islami.org/en/news-details.php?category=2&news=4639', [], '#009062', '11 Party Alliance'),
  record('my-ldp', 'Parti Liberal Demokratik', 'LDP', sabah, ['MY-12'], null, 'Liberal Democratic Party'),
  record('my-phrs', 'Parti Harapan Rakyat Sabah', 'PHRS', sabah, ['MY-12'], null, "Sabah People’s Hope Party"),
  record('cr-adn', 'Agenda Democrática Nacional', 'ADN', 'https://tse.go.cr/estructuras_agendaDemocraticaNacional.html'),
  record('es-alternatiba', 'Alternatiba Eraikitzen', 'Alternatiba', 'https://alternatiba.net/', ['ES-PV', 'ES-NC']),
  record('in-kcj', 'Kerala Congress (Jacob)', 'KC(Jacob)', udf, ['IN-KL']),
  record('in-kdp', 'Kerala Democratic Party', 'KDP', udf, ['IN-KL']),
  record('in-cmp', 'Communist Marxist Party', 'CMP', udf, ['IN-KL']),
  record('in-rmpi', 'Revolutionary Marxist Party of India', 'RMPI', udf, ['IN-KL', 'IN-PB']),
  record('in-isjd', 'Indian Socialist Janata Dal', 'ISJD', ldf, ['IN-KL']),
  record('in-kcb', 'Kerala Congress (B)', 'KC(B)', ldf, ['IN-KL']),
  record('in-jkc', 'Janadhipathya Kerala Congress', 'JKC', ldf, ['IN-KL']),
  record('in-inl', 'Indian National League', 'INL', ldf, ['IN-KL', 'IN-TN']),
  record('in-kkc', 'Kerala Kamaraj Congress', 'KKC', wiki('Kerala_Kamaraj_Congress'), ['IN-KL']),
  record('de-union', 'CDU/CSU', 'Union', 'https://www.cducsu.de/', [], '#151518', 'Christian Democratic Union / Christian Social Union'),
  { ...record('cz-spolu', 'SPOLU', 'SPOLU', wiki('SPOLU_(Czech_Republic)'), [], '#183663', 'Together'),
    status: 'defunct', dissolved: '2026-01-17' },
  record('au-coalition', 'Liberal–National Coalition', 'Coalition', 'https://www.liberal.org.au/our-plan/australians', [], '#0047AB'),
  record('ar-fit-u', 'Frente de Izquierda y de Trabajadores – Unidad', 'FIT-U', 'https://mst.org.ar/2026/07/04/la-izquierda-el-foro-del-fit-u-y-un-desafio-historico-que-perspectivas-que-partido-que-estrategia/', [], '#DC1921'),
  record('br-fe', 'Federação Brasil da Esperança', 'FE Brasil', brazil, [], '#DF1523'),
  record('br-psol-rede', 'Federação PSOL REDE', 'PSOL REDE', brazil, [], '#F7DA28'),
  record('br-psdb-cid', 'Federação PSDB Cidadania', 'PSDB Cidadania', brazil, [], '#1474B8'),
  record('br-up-federation', 'Federação União Progressista', 'União Progressista', brazil, [], '#1379B9'),
  record('br-renovacao', 'Federação Renovação Solidária', 'Renovação Solidária', brazil, [], '#EA7818'),
  record('my-ph', 'Pakatan Harapan', 'PH', 'https://www.bernama.com/en/politics/news.php?id=2649057', [], '#D7292F', 'Alliance of Hope'),
  record('my-bn', 'Barisan Nasional', 'BN', bn, [], '#003C87', 'National Front'),
  record('my-pn', 'Perikatan Nasional', 'PN', 'https://www.malaysiakini.com/news/781734', [], '#003F85', 'National Alliance'),
  record('my-grs', 'Gabungan Rakyat Sabah', 'GRS', sabah, ['MY-12'], '#468DC5'),
  record('my-gps', 'Gabungan Parti Sarawak', 'GPS', 'https://www.bernama.com/en/politics/news.php?id=2624603', ['MY-13'], '#D52129'),
  record('in-nda', 'National Democratic Alliance', 'NDA', wiki('National_Democratic_Alliance'), [], '#FF9933'),
  record('in-india', 'Indian National Developmental Inclusive Alliance', 'INDIA', wiki('Indian_National_Developmental_Inclusive_Alliance'), [], '#2496C5'),
  record('in-ldf', 'ഇടതുപക്ഷ ജനാധിപത്യ മുന്നണി', 'LDF', ldf, ['IN-KL'], '#CF232B', 'Left Democratic Front'),
  record('in-udf', 'ഐക്യ ജനാധിപത്യ മുന്നണി', 'UDF', udf, ['IN-KL'], '#168ACB', 'United Democratic Front'),
  record('in-mahayuti', 'महायुती', 'Mahayuti', wiki('Mahayuti'), ['IN-MH'], '#F68820'),
  record('in-mva', 'महा विकास आघाडी', 'MVA', wiki('Maha_Vikas_Aghadi'), ['IN-MH'], '#367DB7', 'Maha Vikas Aghadi'),
  record('tr-cumhur', 'Cumhur İttifakı', 'Cumhur', wiki("People%27s_Alliance_(Turkey)"), [], '#CF1827', "People’s Alliance"),
  record('ke-kenya-kwanza', 'Kenya Kwanza', 'KK', wiki('Kenya_Kwanza'), [], '#E9BE20', 'Kenya First'),
];

// The fourth field identifies election-specific lineups. Links can be partial.
const lineups = [
  ['am-armenia-alliance', 'am-arf am-araj', armenia, 2026],
  ['al-dzh', 'al-djathtas-1912 epm-al-lzhk', 'https://kqz.gov.al/media/documents/Vendim-KSHZ_2025_236_Per-Shqyrtimin-e-kerkeses-per-Regjistrimin-e-Koalicionit-Djathtas.pdf', 2025],
  ['al-alliance-for-a-great-albania', 'al-pd al-pr al-pl al-pbdnj al-pdiu al-legality-movement-party al-albanian-national-front-party al-environmentalist-agrarian-party al-liberal-democratic-union al-new-democratic-spirit', wiki('Alliance_for_a_Magnificent_Albania'), 2025],
  ['bg-party-2', 'bg-edinenie bg-ni epm-bg-zd bg-sek', bulgaria],
  ['rs-pes', 'epm-rs-ssp epm-rs-srce epm-rs-psg rs-solidarity', 'https://www.rts.rs/lat/vesti/politika/5977165/dogovor-cetiri-stranke-i-pokreta-o-zajednickom-delovanju-u-okviru-platforme-za-evropsku-srbiju.html', 2026],
  ['epm-es-gb', 'es-geroa-socialverdes es-pnv es-atarrabia', navarre],
  ['es-extremaduran-coalition', 'es-prex es-crex', extremadura, 2025],
  ['bb-people-s-coalition-for-progress', 'bb-upp bb-nnp bb-cblp', barbados, 2026],
  ['ao-casace', 'ao-palma ao-ppa ao-padda-ap ao-pnsa', angola, 2025],
  ['ke-tua', 'ke-wiper ke-jubilee ke-kanu ke-dapk ke-ccu ke-pnu ke-dp ke-dep ke-ppd ke-tmp ke-narc ke-udp ke-ldp ke-farmers ke-kmm', kenya],
  ['xk-vakat', 'xk-dsb xk-vatan', kosovo, 2026],
  ['xk-ashkali-united', 'xk-ashkali-party-for-integration xk-pdshk-ashkali xk-lvp', kosovo, 2026],
  ['xk-lvv-list', 'xk-lvv epm-xk-guxo epm-xk-alternativa xk-albanian-christian-democratic-party-of-k', kosovo, 2026],
  ['sg-par', 'sg-pv sg-dpp', 'https://www.channelnewsasia.com/singapore/peoples-alliance-reform-par-opposition-kenneth-jeyaretnam-lim-tean-5225051'],
  ['sg-sda', 'sg-pkms sg-sjp', 'https://www.channelnewsasia.com/singapore/ge2025-sda-pasir-ris-changi-grc-duty-residents-punggol-workers-party-5018776'],
  ['es-fa', 'es-sumar es-iu es-mm epm-es-comuns', 'https://efe.com/espana/2026-10-05/sumar-reunion-partidos/', 2026],
  ['ar-fuerza-patria', 'ar-pj ar-fr ar-fpg', argentina, 2025],
  ['bo-libre', 'bo-mds bo-fri', 'https://libre.com.bo/1982-2/', 2025],
  ['es-compromis', 'es-mes es-idpv es-verds-equo-pv', compromis],
  ['bd-11pa', 'bd-jamaat bd-ncp bd-bkm bd-bangladesh-nizam-e-islam-party bd-bangladesh-development-party bd-jatiya-ganotantrik-party bd-ldp bd-abp bd-bangladesh-labour-party', wiki('11_Party_Alliance')],
  ['il-hadash', 'il-maki', wiki('Hadash')],
  ['gr-antarsya', 'gr-okde-spartakos gr-sek gr-ka gr-revolutionary-communist-movement-of-gree', wiki('Anticapitalist_Left_Cooperation_for_the_Overthrow')],
  ['fr-epr', 'epm-fr-ren epm-fr-modem epm-fr-hor', 'https://www.touteleurope.eu/vie-politique-des-etats-membres/elections-legislatives-2024-quel-est-le-programme-de-la-majorite-presidentielle-sur-l-europe/', 2024],
  ['fr-new-people-s-front', 'fr-lfi fr-ps fr-pcf fr-le epm-fr-pp', wiki('New_Popular_Front'), 2024],
  ['de-union', 'de-cdu de-csu', wiki('CDU/CSU')],
  ['cz-spolu', 'cz-ods cz-top-09 cz-kdu-csl', wiki('SPOLU_(Czech_Republic)'), 2025],
  ['pt-ad', 'pt-ppd-psd pt-cds-pp', portugal, 2025],
  ['pt-cdu', 'pt-pcp pt-pev', portugal, 2025],
  ['es-eh-bildu', 'es-sortu es-ea es-alternatiba', basque],
  ['es-iu', 'es-pce', wiki('United_Left_(Spain)')],
  ['epm-gb-tusc', 'gb-socialist-party-england-and-wales', 'https://www.tusc.org.uk/about/'],
  ['ie-pbp-s', 'epm-ie-pbp ie-sol', wiki('People_Before_Profit–Solidarity')],
  ['si-coalition-of-nsi-sls-and-fokus', 'si-nsi si-sls si-fokus', slovenia, 2026],
  ['si-left-vesna', 'si-l si-v', slovenia, 2026],
  ['bg-gerb-sds', 'epm-bg-gerb epm-bg-sds', 'https://pace.coe.int/en/files/36054/html', 2026],
  ['bg-db', 'epm-bg-da epm-bg-dsb', wiki('Democratic_Bulgaria')],
  ['bg-pp-db', 'bg-pp bg-db', wiki('We_Continue_the_Change_–_Democratic_Bulgaria'), 2026],
  ['bg-bsp-ol', 'bg-bsp', wiki('BSP_–_United_Left'), 2026],
  ['hu-fidesz-kdnp', 'epm-hu-fidesz epm-hu-kdnp', wiki('Fidesz–KDNP'), 2026],
  ['me-zbcg', 'epm-me-nsd epm-me-dnp', wiki('For_the_Future_of_Montenegro'), 2023],
  ['ge-strong-georgia', 'ge-lelo-for-georgia ge-citizens epm-ge-fsq epm-ge-ftp', wiki('Strong_Georgia'), 2024],
  ['ge-coalition-for-change', 'ge-ahali ge-droa ge-girchi-mf ge-republican-party-of-georgia', wiki('Coalition_for_Change'), 2024],
  ['ge-u-nm', 'ge-unm ge-strategy-aghmashenebeli', wiki('Unity_–_National_Movement'), 2024],
  ['hr-hdz-coalition', 'hr-hdz epm-hr-hsls hr-hds hr-hsu hr-hns', wiki('2024_Croatian_parliamentary_election'), 2024],
  ['hr-dp-coalition', 'hr-dp', wiki('2024_Croatian_parliamentary_election'), 2024],
  ['hr-ids-coalition', 'hr-ids hr-pgs', wiki('2024_Croatian_parliamentary_election'), 2024],
  ['hr-restart-coalition', 'hr-sdp hr-hss epm-hr-glas', wiki('Restart_Coalition'), 2020],
  ['mk-european-front', 'mk-dui epm-mk-pdsh', wiki('European_Front_(North_Macedonia)'), 2024],
  ['mk-your-macedonia', 'mk-vmro-dpmne epm-mk-spm', wiki('2024_North_Macedonian_parliamentary_election'), 2024],
  ['mk-for-a-european-future', 'mk-sdsm epm-mk-ldp epm-mk-nsdp', wiki('2024_North_Macedonian_parliamentary_election'), 2024],
  ['au-coalition', 'au-lp au-np au-lnp au-clp', wiki('Coalition_(Australia)')],
  ['ar-fit-u', 'ar-pts ar-po ar-is ar-mst', 'https://es.wikipedia.org/wiki/Frente_de_Izquierda_y_de_Trabajadores_-_Unidad'],
  ['br-fe', 'br-pt br-pcdob br-pv', brazil],
  ['br-psol-rede', 'br-psol br-rede', brazil],
  ['br-psdb-cid', 'br-psdb br-cid', brazil],
  ['br-up-federation', 'br-uniao br-pp', brazil],
  ['br-renovacao', 'br-prd br-sd', brazil],
  ['uy-fa', 'uy-ps uy-pcu uy-mpp uy-pvp uy-au uy-ne uy-pdc uy-va', 'https://www.frenteamplio.uy/sectores/'],
  ['cr-cac', 'cr-pac cr-adn', costaRica, 2026],
  ['bw-udc', 'bw-ap bw-bnf bw-bpp', 'https://membership.udc.org.bw/apply'],
  ['ke-kenya-kwanza', 'ke-uda ke-ford-k ke-ccm ke-paa', wiki('Kenya_Kwanza')],
  ['my-ph', 'my-pkr my-dap my-amanah', wiki('Pakatan_Harapan')],
  ['my-bn', 'my-umno my-mca my-mic my-pbrs my-myppp', wiki('Barisan_Nasional')],
  ['my-pn', 'my-pas my-wawasan my-gerakan my-mipp my-pejuang my-bersatu', wiki('Perikatan_Nasional')],
  ['my-grs', 'my-pgrs my-pbs my-upko my-ldp my-phrs my-pcs', sabah],
  ['my-gps', 'my-pbb my-prs my-pdp my-supp', 'https://www.bernama.com/en/politics/news.php?id=2624603'],
  ['in-nda', 'in-bjp in-tdp in-ss in-jdu in-ljprv in-rld in-jsp in-jds in-ncp in-agp in-ajsu in-ads in-hams in-skm in-aiadmk in-rlm in-npp in-rpia in-pmk in-bpf in-ammk in-npf in-sbsp in-mgp in-ainrc in-bdjs in-twenty20 in-ipft in-rsp-mh in-hspdp in-kkc', wiki('National_Democratic_Alliance')],
  ['in-india', 'in-inc in-cpim in-sp in-maitc in-ssubt in-ncpsp in-rjd in-jmm in-jknc in-jkpdp in-tvk in-cpi in-cpiml-l in-rsp in-aifb in-pwpi in-vck in-iuml in-kc in-kcj in-kcm in-mdmk in-rlp in-bap', wiki('Indian_National_Developmental_Inclusive_Alliance')],
  ['in-ldf', 'in-cpim in-cpi in-kcm in-rjd in-ncpsp in-isjd in-kcb in-jkc in-inl', wiki('Left_Democratic_Front_(Kerala)'), 2026],
  ['in-udf', 'in-inc in-iuml in-kc in-rsp in-kcj in-rmpi in-cmp in-kdp in-aitc', udf, 2026],
  ['in-mahayuti', 'in-bjp in-ss in-ncp', wiki('Mahayuti')],
  ['in-mva', 'in-inc in-ssubt in-ncpsp', wiki('Maha_Vikas_Aghadi')],
  ['tr-cumhur', 'tr-ak-parti tr-mhp tr-bbp', wiki("People%27s_Alliance_(Turkey)")],
  ['il-utj', 'il-degel il-agudat', wiki('United_Torah_Judaism')],
  ['il-jointlist', 'il-hadash il-taal il-balad il-raam', wiki('Joint_List'), 2020],
  ['ph-makabayan', 'ph-bayanmuna ph-gabriela ph-act ph-kabataan', wiki('Makabayan')],
  ['lk-npp', 'lk-jvp', wiki("National_People%27s_Power")],
];

// The same organizations already had review IDs. Preserve saved selections and
// route directory enrichment to the reviewed entries, including their artwork.
const aliases = {
  'bb-upp': ['ppdb-bbUPP'],
  'bb-nnp': ['ppdb-bbNNP'],
  'bb-cblp': ['ppdb-bbCBLP'],
  'am-araj': ['candidate-e0f6b3adada0797a5a63e30b'],
  'es-geroa-socialverdes': ['candidate-2afe85377232d9a5032716e0'],
  'es-atarrabia': ['candidate-a7bcdf6b55e7ba7d48f0be9a'],
  'es-verds-equo-pv': ['candidate-4e4bde2d9c0cb9ceb1227809'],
  'bg-edinenie': ['candidate-d5bf6bf5f31f33e8f5cc76a4'],
  'bg-ni': ['candidate-429d30e9b029b79fe3248294'],
  'bg-sek': ['candidate-92273851c942b327ae488735'],
  'ar-fuerza-patria': ['ppdb-arFP'],
  'ar-fit-u': ['ppdb-arFITU'],
  'au-coalition': ['ppdb-auCoalition'],
  'bd-11pa': ['ppdb-bd11PA'],
  'bo-libre': ['ppdb-boLibre'],
  'br-fe': ['ppdb-brFEBrasil'],
  'br-psol-rede': ['ppdb-brPSOLREDE'],
  'br-psdb-cid': ['ppdb-brPSDBC'],
  'br-up-federation': ['ppdb-brUPB'],
  'cz-spolu': ['ppdb-czSPOLU', 'candidate-7d663ef8a51c51593074b3cb'],
  'de-union': ['candidate-bd99b8e486aad325d16a8a20', 'candidate-fe7148c1c244f7c40d0c4cd1'],
  'es-alternatiba': ['candidate-347e9f1ef3e2c1a904f98f78'],
  'es-compromis': ['candidate-feed5e241098441c6f6a5171'],
};

export function coalitionCatalog(imported, curated) {
  const rows = [...imported, ...curated, ...additions];
  const byId = new Map(rows.map(row => [row.id, row]));
  const patches = [];
  function patch(id, change, url) {
    const row = byId.get(id);
    if (!row) return;
    patches.push({ id, nativeName: row.nativeName, country: row.country, ...change,
      sources: [{ label: change.coalition ? 'Coalition membership' : 'Member activity', url }] });
  }
  patch('my-myppp', { status: 'active', verifiedAt: '2026-12-18' }, bn);
  for (const id of ['in-rjd', 'in-ncpsp', 'in-aitc']) {
    patch(id, { regions: ['IN-KL'] }, id === 'in-aitc' ? udf : ldf);
  }
  for (const [id, ids, url, year] of lineups) {
    const members = ids.split(' ');
    patch(id, { coalition: { members, year, url } }, url);
  }
  return [...additions, ...patches].map(row => aliases[row.id]
    ? { ...row, aliasIds: aliases[row.id] } : row);
}

// A directory label alone must never change map eligibility. Mixed types
// include individual parties that used to be alliances (e.g. SYRIZA).
export function coalitionLabel(party) {
  if (party.coalition) return 'Coalition';
  const types = party.ppdb?.types;
  if (types?.length === 1 && ['Coalition', 'Coaltion', 'Electoral bloc'].includes(types[0])) {
    return 'Coalition (PPDB)';
  }
  return null;
}
