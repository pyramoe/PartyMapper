import { allianceDetails } from './alliance-details.js';
import { alliances, newAlliances } from './alliances.js';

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
const israel = wiki('2026_Israeli_legislative_election');
const croatia = wiki('2024_Croatian_parliamentary_election');
const bsp = 'https://www.cik.bg/bg/decisions/4526/2026-03-03';
const pb = 'https://www.cik.bg/bg/decisions/4528/2026-03-03';
const republics = 'https://www.esquerra.cat/esquerra-erc-bildu-bng-ara-mes-coalicio-ara-republiques/';
const venezuela = wiki('2025_Venezuelan_parliamentary_election');
const venezuelanBallot = 'https://efectococuyo.com/politica/partidos-nacionales-para-el-25-de-mayo-reinan-tarjetas-judicializadas-y-de-aprobacion-expres/';
const apnu = 'https://newsroom.gy/2025/06/26/new-parties-join-apnu-coalition/';

const egyptMovement = 'https://masr360.net/2026/09/20/%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9-%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%AF%D9%8A%D9%85%D9%82%D8%B1%D8%A7%D8%B7%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D8%B6%D8%A9/';

function ballot(id, nativeName, abbreviation, url, color, englishName) {
  return { ...record(id, nativeName, abbreviation, url, [], color, englishName),
    verifiedAt: '2026-12-20', distinctOrganization: true };
}

const additions = [
  { ...ballot('il-together', 'ביחד', 'Together', israel, '#275392', 'Together'),
    aliases: ['Beyachad', "Be’Yahad", 'Together list'] },
  ballot('il-rzp-zehut', 'הציונות הדתית – זהות', 'RZP–Zehut', israel, '#277BB0', 'Religious Zionism – Zehut'),
  ballot('il-reservists-nep', 'המילואימניקים – המפלגה הכלכלית החדשה', 'Reservists–NEP', israel, '#285A77', 'The Reservists – New Economic Party'),
  ballot('il-israelfirst-aleyarok', 'ישראל תחילה – עלה ירוק', 'IF–AY', israel, '#388A50', 'Israel First – Ale Yarok'),
  ballot('ve-unt-unica', 'Un Nuevo Tiempo – Unión y Cambio', 'UNT–UNICA', venezuela, '#186DB2'),
  ballot('ve-gpp', 'Gran Polo Patriótico Simón Bolívar', 'GPPSB', venezuelanBallot, '#C62231', 'Great Patriotic Pole'),
  ballot('ve-alianza-democratica', 'Alianza Democrática', 'Alianza Democrática', venezuelanBallot, '#256799', 'Democratic Alliance'),
  record('ve-futuro', 'Futuro Venezuela', 'Futuro', venezuelanBallot),
  record('ve-enamorate', 'Enamórate Venezuela', 'Enamórate', venezuelanBallot),
  record('ve-uvv', 'Unidad Visión Venezuela', 'UVV', venezuelanBallot),
  record('ve-mr', 'Movimiento Republicano', 'MR', venezuelanBallot),
  record('ve-vu', 'Venezuela Unida', 'VU', venezuelanBallot),
  record('gy-lc', 'Legalize Cannabis', 'LC', apnu),
  record('gy-amfi', 'A Movement for Improvement', 'AMFI', apnu),
  record('gy-klm', 'Kingdom Liberation Movement', 'KLM', apnu),
  record('es-ara-mes', 'Ara Més', 'Ara Més', republics, ['ES-IB'], undefined, 'Ara Més (Now More)'),
  { ...record('bg-sdp', 'Социалдемократическа партия', 'СДП', pb, [], null, 'Social Democratic Party'),
    color: '#007BB6', colorSource: 'Approximate map color sampled from local artwork · 5fd852a25a5c38d02c69873116564c69c71f0d09858623d83fe58e7b02f32ee8.webp' },
  { ...record('bg-dnn', 'Движение Нашият народ', 'ДНН', pb, [], null, 'Our People Movement'),
    color: '#015136', colorSource: 'Approximate map color sampled from local artwork · b99482b174180926800cd7ff9e9c71081c9d309da9b4625ac0f0e01fb4170221.webp' },
  record('bg-dsh', 'Движение за социален хуманизъм', 'ДСХ', bsp, [], null, 'Movement for Social Humanism'),
  record('bg-eg', 'Политически клуб „Екогласност“', 'ЕГ', bsp, [], null, 'Political Club Ekoglasnost'),
  { ...record('bg-trakiya', 'Политически клуб Тракия', 'Тракия', bsp, [], null, 'Political Club Trakiya'),
    color: '#018B00', colorSource: 'Approximate map color sampled from local artwork · 02b205de83a2928539a18c2999c382fbe3b91884aa2c9c5079166f65b00d22b7.webp' },
  { ...record('bg-so', 'Съюз за отечеството', 'СО', bsp, [], null, 'Union for the Fatherland'),
    color: '#3E55C9', colorSource: 'Approximate map color sampled from local artwork · 11b9223d67efc386e91bba47edb5a96636d5dbe5880d645ed249c6faec6eb11b.webp' },
  record('bg-podem', 'Подем', 'Подем', bsp, [], null, 'Podem'),
  { ...record('bb-upp', 'United Progressive Party', 'UPP', barbados),
    color: '#F05826', colorSource: 'Approximate map color sampled from local artwork · 87c507cffbf8c10c83551f5a9b1e5c7e7318bf5f75214767786eb5cbb47e9aa5.webp' },
  { ...record('bb-nnp', 'New National Party', 'NNP', barbados),
    color: '#EA8D26', colorSource: 'Approximate map color sampled from local artwork · 39b9873068d044ef3bb8f7f69b7786f8bb368f6357f8ea24b8b22b0689623e40.webp' },
  { ...record('bb-cblp', 'Conservative Barbados Leadership Party', 'CBLP', barbados),
    color: '#5D17E7', colorSource: 'Approximate map color sampled from local artwork · a1a89a12c2c2e1fcfed784c44a774877a08349a8fb616232ead826fa5031d01b.webp' },
  { ...record('am-araj', 'Առաջ աջակենտրոն կուսակցություն', 'ArAj', armenia, [], null, 'Forward Party'),
    color: '#302F8B', colorSource: 'Approximate map color sampled from local artwork · c7df699365c9dca0ec6f7339a8da79b19e014ae1857f4fde6068f3371144539c.webp' },
  record('es-geroa-socialverdes', 'Geroa Socialverdes', 'GSV', navarre, ['ES-NC']),
  record('es-atarrabia', 'Atarrabia Taldea', 'AT', navarre, ['ES-NC']),
  record('es-prex', 'Partido Regionalista Extremeño', 'PREx', extremadura, ['ES-EX']),
  record('es-crex', 'Convergencia Regionalista de Extremadura', 'CREx', extremadura, ['ES-EX']),
  { ...record('bg-edinenie', 'Единение', 'Единение', bulgaria, [], null, 'Unity'),
    color: '#00976C', colorSource: 'Approximate map color sampled from local artwork · 3e15d501390cf1ab270cfce61a71b2a274711688b1c621795ebd9bec1c63a79a.webp' },
  { ...record('bg-ni', 'Ние идваме', 'НИ', bulgaria, [], null, 'We Are Coming'),
    color: '#EF1923', colorSource: 'Approximate map color sampled from local artwork · a665c295e10a7fcf24439f50b640862a9408b5724ec5bc386d339e0f074a000a.webp' },
  { ...record('bg-sek', 'Средна европейска класа', 'СЕК', bulgaria, [], null, 'Middle European Class'),
    color: '#FFF200', colorSource: 'Approximate map color sampled from local artwork · 1721b415e1a4b65fd8e05010062bac1639b58386e1b637573500d13b570bb3bb.png' },
  record('ao-palma', 'Partido de Aliança Livre de Maioria Angolana', 'PALMA', angola),
  record('ao-ppa', 'Partido Pacífico Angolano', 'PPA', angola),
  record('ao-padda-ap', 'Partido de Apoio para Democracia e Desenvolvimento de Angola – Aliança Patriótica', 'PADDA-AP', angola),
  record('ao-pnsa', 'Partido Nacional de Salvação de Angola', 'PNSA', angola),
  { ...record('ke-tua', 'The Ukombozi Alliance', 'TUA', 'https://www.the-star.co.ke/news/2026-12-15-kalonzos-ukombozi-alliance-receives-registration-certificate-ahead-of-2027-polls'),
    formerNames: ['Azimio la Umoja One Kenya Coalition Party'] },
  record('ke-ldp', 'Liberal Democratic Party', 'LDP', kenya),
  { ...record('ke-farmers', 'Farmers Party', 'FP', kenya),
    color: '#3BB34A', colorSource: 'Approximate map color sampled from local artwork · fc740252bbf57a3c69b1de9cc6f44bedc77fe5d4aee2cc71cec69d4271f26740.jpg' },
  { ...record('ke-kmm', 'Kenya Moja Movement Party', 'KMMP', kenya),
    color: '#F2EA30', colorSource: 'Approximate map color sampled from local artwork · 622af22c296fa087d51510e64305adcaa2973d523e11c73c70e1c96e9d0d45ea.jpg' },
  { ...record('ke-dep', 'Devolution Empowerment Party', 'DEP', kenya),
    color: '#FDBC1A', colorSource: 'Approximate map color sampled from local artwork · 8a48bc697cbf87035acb83c83312685de19302e0b1ca9199e5b5a1e23304684c.jpg' },
  { ...record('ke-ppd', 'Party for Peace and Development', 'PPD', kenya),
    color: '#EE1A26', colorSource: 'Approximate map color sampled from local artwork · 9f39fd8a732970b9630c477148b6d6090862975b96e1f568e187d504e78c021d.jpg' },
  record('ke-tmp', 'The Mwananchi Party', 'TMP', kenya),
  record('ke-udp', 'United Democratic Party', 'UDP', kenya),
  record('xk-dsb', 'Demokratska Stranka Bošnjaka', 'DSB', kosovo),
  record('xk-vatan', 'Demokratska Stranka Vatan', 'DSV', kosovo),
  record('xk-pdshk-ashkali', 'Partia Demokratike e Ashkalinjve të Kosovës', 'PDAK', kosovo),
  record('xk-lvp', 'Lëvizja për Veprim të Përbashkët', 'LVP', kosovo),
  record('xk-ashkali-united', 'Ashkalinjtë e Bashkuar', 'AB', kosovo, [], null, 'United Ashkali'),
  record('xk-lvv-list', 'Lëvizja Vetëvendosje! · Guxo · Alternativa · PSHDK', 'LVV+', kosovo, [], undefined,
    'Self-Determination Movement · Guxo · Alternative · Albanian Christian Democratic Party of Kosovo'),
  record('es-verds-equo-pv', 'VerdsEquo del País Valencià', 'VerdsEquo', compromis, ['ES-VC']),
  record('ar-fuerza-patria', 'Fuerza Patria', 'FP', 'https://votaciones.hcdn.gob.ar/estadisticas/2026', [], '#31B8F0'),
  record('bd-11pa', '১১ দলীয় নির্বাচনী ঐক্য', '11PA', 'https://www.jamaat-e-islami.org/en/news-details.php?category=2&news=4639', [], '#009062', '11 Party Alliance'),
  { ...record('my-ldp', 'Parti Liberal Demokratik', 'LDP', sabah, ['MY-12'], null, 'Liberal Democratic Party'),
    color: '#FF6600', colorSource: 'Approximate map color sampled from local artwork · d7b253fec3933b02f3362d62b96c4e83418a4dbf0f12c005312bb0bbb460b07e.png' },
  { ...record('my-phrs', 'Parti Harapan Rakyat Sabah', 'PHRS', sabah, ['MY-12'], null, "Sabah People’s Hope Party"),
    color: '#6F91BE', colorSource: 'Approximate map color sampled from local artwork · 0be2d8969e635c4fc40a55b55db26b11654fbe55eabc1a8032e70b5173bb7be4.png' },
  record('cr-adn', 'Agenda Democrática Nacional', 'ADN', 'https://tse.go.cr/estructuras_agendaDemocraticaNacional.html'),
  record('es-alternatiba', 'Alternatiba Eraikitzen', 'Alternatiba', 'https://alternatiba.net/', ['ES-PV', 'ES-NC'], '#CE010C', 'Alternatiba (Alternative)'),
  record('in-kcj', 'Kerala Congress (Jacob)', 'KC(Jacob)', udf, ['IN-KL']),
  { ...record('in-kdp', 'Kerala Democratic Party', 'KDP', udf, ['IN-KL']),
    founded: '2021', founders: ['Mani C. Kappan'], splitFrom: ['Nationalist Congress Party'],
    formerNames: ['Nationalist Congress Kerala', 'Democratic Congress Kerala'],
    position: 'centre', organizationType: 'political party',
    wikipedia: ['https://en.wikipedia.org/wiki/Kerala_Democratic_Party'] },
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
  record('br-psol-rede', 'Federação PSOL REDE', 'PSOL REDE', brazil, [], '#F7DA28', 'Socialism and Liberty Party – Sustainability Network Federation'),
  record('br-psdb-cid', 'Federação PSDB Cidadania', 'PSDB Cidadania', brazil, [], '#1474B8', 'Brazilian Social Democracy Party – Cidadania Federation'),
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

// Only shared ballots get the list marker. Seat-sharing agreements and
// parliamentary alliances can have a lineup and year without a joint ballot.
const lineups = [
  ['am-armenia-alliance', 'am-arf am-araj', armenia, 2026, 'list'],
  ['al-dzh', 'al-djathtas-1912 epm-al-lzhk', 'https://kqz.gov.al/media/documents/Vendim-KSHZ_2025_236_Per-Shqyrtimin-e-kerkeses-per-Regjistrimin-e-Koalicionit-Djathtas.pdf', 2025, 'list'],
  ['al-alliance-for-a-great-albania', 'al-pd al-pr al-pl al-pbdnj al-pdiu al-legality-movement-party al-albanian-national-front-party al-environmentalist-agrarian-party al-liberal-democratic-union al-new-democratic-spirit', wiki('Alliance_for_a_Magnificent_Albania'), 2025, 'list'],
  ['bg-party-2', 'bg-edinenie bg-ni epm-bg-zd bg-sek', bulgaria, undefined, 'list'],
  ['rs-pes', 'epm-rs-ssp epm-rs-srce epm-rs-psg rs-solidarity', 'https://www.rts.rs/lat/vesti/politika/5977165/dogovor-cetiri-stranke-i-pokreta-o-zajednickom-delovanju-u-okviru-platforme-za-evropsku-srbiju.html', 2026],
  ['epm-es-gb', 'es-geroa-socialverdes es-pnv es-atarrabia', navarre],
  ['es-extremaduran-coalition', 'es-prex es-crex', extremadura, 2025, 'list'],
  ['bb-people-s-coalition-for-progress', 'bb-upp bb-nnp bb-cblp', barbados, 2026],
  ['ao-casace', 'ao-palma ao-ppa ao-padda-ap ao-pnsa', angola, 2025],
  ['ke-tua', 'ke-wiper ke-jubilee ke-kanu ke-dapk ke-ccu ke-pnu ke-dp ke-dep ke-ppd ke-tmp ke-narc ke-udp ke-ldp ke-farmers ke-kmm', kenya],
  ['xk-vakat', 'xk-dsb xk-vatan', kosovo, 2026, 'list'],
  ['xk-ashkali-united', 'xk-ashkali-party-for-integration xk-pdshk-ashkali xk-lvp', kosovo, 2026, 'list'],
  ['xk-lvv-list', 'xk-lvv epm-xk-guxo epm-xk-alternativa xk-albanian-christian-democratic-party-of-k', kosovo, 2026, 'list'],
  ['sg-par', 'sg-pv sg-dpp', 'https://www.channelnewsasia.com/singapore/peoples-alliance-reform-par-opposition-kenneth-jeyaretnam-lim-tean-5225051'],
  ['sg-sda', 'sg-pkms sg-sjp', 'https://www.channelnewsasia.com/singapore/ge2025-sda-pasir-ris-changi-grc-duty-residents-punggol-workers-party-5018776'],
  ['es-fa', 'es-sumar es-iu es-mm epm-es-comuns', 'https://efe.com/espana/2026-10-05/sumar-reunion-partidos/', 2026],
  ['ar-fuerza-patria', 'ar-pj ar-fr ar-fpg', argentina, 2025, 'list'],
  ['bo-libre', 'bo-mds bo-fri', 'https://libre.com.bo/1982-2/', 2025, 'list'],
  ['es-compromis', 'es-mes es-idpv es-verds-equo-pv', compromis],
  ['bd-11pa', 'bd-jamaat bd-ncp bd-bkm bd-bangladesh-nizam-e-islam-party bd-bangladesh-development-party bd-jatiya-ganotantrik-party bd-ldp bd-abp bd-bangladesh-labour-party', wiki('11_Party_Alliance')],
  ['il-hadash', 'il-maki', wiki('Hadash')],
  ['gr-antarsya', 'gr-okde-spartakos gr-sek gr-ka gr-revolutionary-communist-movement-of-gree', wiki('Anticapitalist_Left_Cooperation_for_the_Overthrow'), undefined, 'list'],
  ['fr-epr', 'epm-fr-ren epm-fr-modem epm-fr-hor', 'https://www.touteleurope.eu/vie-politique-des-etats-membres/elections-legislatives-2024-quel-est-le-programme-de-la-majorite-presidentielle-sur-l-europe/', 2024],
  ['fr-new-people-s-front', 'fr-lfi fr-ps fr-pcf fr-le epm-fr-pp', wiki('New_Popular_Front'), 2024],
  ['de-union', 'de-cdu de-csu', wiki('CDU/CSU')],
  ['cz-spolu', 'cz-ods cz-top-09 cz-kdu-csl', wiki('SPOLU_(Czech_Republic)'), 2025, 'list'],
  ['pt-ad', 'pt-ppd-psd pt-cds-pp', portugal, 2025, 'list'],
  ['pt-cdu', 'pt-pcp pt-pev', portugal, 2025, 'list'],
  ['es-eh-bildu', 'es-sortu es-ea es-alternatiba', basque],
  ['es-iu', 'es-pce', wiki('United_Left_(Spain)')],
  ['cf-bekou', 'cf-urca cf-mlpc', 'https://data.ipu.org/parliament/CF/CF-LC01/', 2026],
  ['epm-gb-tusc', 'gb-socialist-party-england-and-wales', 'https://www.tusc.org.uk/about/'],
  ['ie-pbp-s', 'epm-ie-pbp ie-sol', wiki('People_Before_Profit–Solidarity')],
  ['si-coalition-of-nsi-sls-and-fokus', 'si-nsi si-sls si-fokus', slovenia, 2026, 'list'],
  ['si-left-vesna', 'si-l si-v', slovenia, 2026, 'list'],
  ['bg-gerb-sds', 'epm-bg-gerb epm-bg-sds', 'https://pace.coe.int/en/files/36054/html', 2026, 'list'],
  ['bg-db', 'epm-bg-da epm-bg-dsb', wiki('Democratic_Bulgaria')],
  ['bg-pp-db', 'bg-pp bg-db', wiki('We_Continue_the_Change_–_Democratic_Bulgaria'), 2026, 'list'],
  ['bg-bsp-ol', 'bg-bsp bg-abv bg-bulgarian-social-democracy-euroleft bg-dsh bg-civil-union-roma bg-kpb bg-eg bg-trakiya bg-so bg-podem', bsp, 2026, 'list'],
  ['bg-pb', 'bg-political-movement-social-democrats bg-sdp bg-dnn', pb, 2026, 'list'],
  ['se-enad-rost', 'epm-se-fi se-solidaritet', 'https://enadrost.se/', 2026, 'list'],
  ['it-avs', 'epm-it-ev it-sinistra-italiana', wiki('Greens_and_Left_Alliance'), undefined, 'list'],
  ['epm-es-ar', 'es-erc es-eh-bildu es-bng es-ara-mes', republics, 2024, 'list'],
  ['ve-unt-unica', 've-unt ve-unica', venezuela, 2025, 'list'],
  // Only link identifiable organizations. Some ballot cards were controlled
  // by court-appointed boards separate from the catalogued leadership.
  ['ve-gpp', 've-psuv ve-tupamaro ve-ppt ve-mep ve-podemos ve-ora ve-upv ve-msv ve-apc ve-pvv ve-futuro ve-enamorate', venezuelanBallot, 2025, 'list'],
  ['ve-alianza-democratica', 've-elcambio ve-ap ve-uvv ve-cambiemos ve-mr ve-vu', venezuelanBallot, 2025, 'list'],
  ['gy-apnu', 'gy-pncr gy-lc gy-amfi gy-klm', apnu, 2025, 'list'],
  ['hu-fidesz-kdnp', 'epm-hu-fidesz epm-hu-kdnp', wiki('Fidesz–KDNP'), 2026, 'list'],
  ['me-zbcg', 'epm-me-nsd epm-me-dnp', wiki('For_the_Future_of_Montenegro'), 2023, 'list'],
  ['ge-strong-georgia', 'ge-lelo-for-georgia ge-citizens epm-ge-fsq epm-ge-ftp', wiki('Strong_Georgia'), 2024, 'list'],
  ['ge-coalition-for-change', 'ge-ahali ge-droa ge-girchi-mf ge-republican-party-of-georgia', wiki('Coalition_for_Change'), 2024, 'list'],
  ['ge-u-nm', 'ge-unm ge-strategy-aghmashenebeli', wiki('Unity_–_National_Movement'), 2024, 'list'],
  ['hr-hdz-coalition', 'hr-hdz epm-hr-hsls hr-hds hr-hsu hr-hns hr-milan-bandic-365-the-party-of-labour-and hr-hdssb', croatia, 2024, 'list'],
  ['hr-dp-coalition', 'hr-dp hr-pip epm-hr-blok', croatia, 2024, 'list'],
  ['hr-most-hrvatski-suverenisti', 'hr-most hr-hs hr-nezavisna-lista-mladih-stranka', croatia, 2024, 'list'],
  ['hr-ids-coalition', 'hr-ids hr-pgs', wiki('2024_Croatian_parliamentary_election'), 2024, 'list'],
  ['hr-restart-coalition', 'hr-sdp hr-hss epm-hr-glas', wiki('Restart_Coalition'), 2020],
  ['mk-european-front', 'mk-dui mk-people-s-movement-north-macedonia', wiki('European_Front'), 2024, 'list'],
  ['mk-your-macedonia', 'mk-vmro-dpmne epm-mk-spm', wiki('2024_North_Macedonian_parliamentary_election'), 2024, 'list'],
  ['mk-for-a-european-future', 'mk-sdsm epm-mk-ldp epm-mk-nsdp', wiki('2024_North_Macedonian_parliamentary_election'), 2024, 'list'],
  ['au-coalition', 'au-lp au-np', wiki('Coalition_(Australia)')],
  ['ar-fit-u', 'ar-pts ar-po ar-is ar-mst', 'https://es.wikipedia.org/wiki/Frente_de_Izquierda_y_de_Trabajadores_-_Unidad', undefined, 'list'],
  ['br-fe', 'br-pt br-pcdob br-pv', brazil, 2026, 'list'],
  ['br-psol-rede', 'br-psol br-rede', brazil, 2026, 'list'],
  ['br-psdb-cid', 'br-psdb br-cid', brazil, 2026, 'list'],
  ['br-up-federation', 'br-uniao br-pp', brazil, 2026, 'list'],
  ['br-renovacao', 'br-prd br-sd br-avante', brazil, 2026, 'list'],
  ['uy-fa', 'uy-ps uy-pcu uy-mpp uy-pvp uy-au uy-ne uy-pdc uy-va', 'https://www.frenteamplio.uy/sectores/'],
  ['cr-cac', 'cr-pac cr-adn', costaRica, 2026, 'list'],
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
  ['il-utj', 'il-degel il-agudat', israel, 2026, 'list'],
  ['il-jointlist', 'il-hadash il-taal il-balad', 'https://en.idi.org.il/israeli-elections-and-parties/parties/the-joint-list', 2026, 'list'],
  ['il-together', 'il-bennett il-yeshatid', israel, 2026, 'list'],
  ['il-rzp-zehut', 'il-rzp il-zehut', israel, 2026, 'list'],
  ['il-reservists-nep', 'il-reservists il-nep', israel, 2026, 'list'],
  ['il-israelfirst-aleyarok', 'il-israelfirst il-aleyarok', israel, 2026, 'list'],
  ['ph-makabayan', 'ph-bayanmuna ph-gabriela ph-act ph-kabataan', wiki('Makabayan')],
  ['lk-npp', 'lk-jvp', wiki("National_People%27s_Power")],
  ['eg-cdm', 'eg-karama eg-spap eg-bread-freedom eg-esp eg-ncp eg-dostour', egyptMovement],
  ['eg-cdm', 'eg-ecp-comm', 'https://manassa.news/stories/32207'],
  ['eg-cdm', 'eg-democratic-front', 'https://soulta4.net/?p=136733'],
  ['eg-popular-front', 'eg-karama eg-esp eg-spap eg-ecp-comm eg-adnp eg-bread-freedom eg-ncp', 'https://www.vetogate.com/5215614'],
  ['eg-peoples-right', 'eg-popular-front eg-hope-current eg-rs eg-democratic-front', 'https://manassa.news/news/26995', 2025],
];

// The same organizations already had review IDs. Preserve saved selections and
// route directory enrichment to the reviewed entries, including their artwork.
const aliases = {
  'il-together': ['ppdb-ilTogether'],
  'il-reservists-nep': ['ppdb-ilMiluKal'],
  'es-ara-mes': ['candidate-1bc7e9917d3b98f1c2abd4cb'],
  'bg-sdp': ['candidate-ccf9f32ad361d22ab3b3fe8a'],
  'bg-dnn': ['candidate-3bcd45335cc3cbbac5fe93cb'],
  'bg-dsh': ['candidate-a1aa11e50a4ad7377745f6ae'],
  'bg-eg': ['candidate-776713b2834c2894ef6904bf'],
  'bg-trakiya': ['candidate-81c7bd7410361da813844611'],
  'bg-so': ['candidate-55ff1729663b2233f7024eb9'],
  'bg-podem': ['candidate-1e496d677d8ff668e1050ca6'],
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
  've-gpp': ['ve-great-patriotic-pole'],
};

// Ideologies of the alliances and members above, from the article revision that lists them. Labels an article
// gives only to factions are left out.
const ideologies = [
  ['in-mahayuti', 1389038449, 'National conservatism|Right-wing populism'],
  ['es-prex', 1389041992, 'Regionalism'],
  ['es-crex', 1389041998, 'Regionalism'],
  ['es-upc-canarias', 1389041933, 'Canarian nationalism|Progressivism|Green politics|Federalism'],
  ['am-upf', 1389037896, 'Liberalism|Pro-Europeanism|Pro-Western|Anti-Russian sentiment'],
  ['ba-troika', 1391026805, 'Liberalism|Secularism|Anti-corruption|Multiculturalism|Pro-Europeanism'],
  ['fr-fgr', 1389276488, 'Democratic socialism'],
  ['ge-opposition-alliance', 1389040857, 'Georgian nationalism|Pro-Western|Pro-Europeanism|Atlanticism'],
  ['hr-our-croatia', 1389037189, 'Social democracy|Social liberalism|Regionalism'],
  ['it-aea', 1386065773, 'Regionalism|Green politics'],
  ['rs-ivica-dacic', 1390447305, 'Populism'],
  ['sk-olano-friends', 1389036044, 'Conservatism|Populism|Christian right|Liberal conservatism'],
  ['tr-lfa', 1389034185, 'Left-wing populism|Anti-capitalism|Minority rights'],
  ['tr-hdk', 1389020543, 'Democratic socialism|Anti-capitalism|Minority rights'],
  ['tr-hbdh', 1392385176, 'Revolutionary socialism|Communism|Marxism–Leninism|Anti-fascism|Libertarian socialism|Anti-capitalism'],
  ['tr-kfda', 1389035314, 'Kurdish minority interests'],
  ['iq-kurdistan-alliance', 1388977783, 'Kurdish nationalism'],
  ['ba-hns', 1392016023, 'Federalism'],
  ['in-india', 1391568721, 'Big tent'],
  ['tw-pan-green', 1389704576, 'Taiwanese nationalism|Progressivism|Anti-communism|Anti-imperialism'],
  ['tw-pan-blue', 1389280398, 'Conservatism|Three Principles of the People|Chinese nationalism'],
  ['in-ldf', 1389013417, 'Socialism|Marxism|Secularism'],
  ['in-inl', 1392431657, 'Secularism|Social justice'],
  ['sy-ndr', 1388987933, 'Arab nationalism|Democratic socialism|Social democracy|Nasserism|Scientific socialism|Communism|Marxism'],
  ['in-kcj', 1388017850, 'Secularism|Socialism|Democracy'],
  ['lb-march8', 1392604488, 'Anti-Zionism'],
  ['in-kcb', 1388134030, 'Democratic socialism'],
  ['cl-chile-vamos', 1389021471, 'Conservatism|Liberal conservatism|Economic liberalism'],
  ['in-jkc', 1355372656, 'Socialism'],
  ['in-kdp', 1387772626, 'Liberalism'],
  ['ve-alianza-democratica', 1389825038, 'Liberal democracy'],
  ['bg-sek', 1389032313, 'Economic liberalism|Burgas regionalism|Pro-Europeanism'],
  ['cl-socialismo-democratico', 1389033340, 'Progressivism'],
  ['xk-dsb', 1389033495, 'Bosniak minority interests'],
  ['mr-cpm', 1389034486, 'Populism|Liberal conservatism'],
  ['bd-lda', 1391876514, 'Communism|Marxism–Leninism|Anti-imperialism'],
  ['bd-duf', 1389040675, 'Communism|Marxism–Leninism|Anti-imperialism|Secularism'],
  ['kh-atf', 1389036475, 'Liberal democracy|Liberalism'],
  ['my-ipr', 1389560972, 'Big tent|Populism'],
  ['in-isjd', 1388010933, 'Democratic socialism'],
  ['ma-left-alliance', 1389041202, 'Democratic socialism|Progressivism|Anti-imperialism'],
  ['za-tripartite', 1388988383, 'Social democracy|African nationalism'],
  ['lk-tamil-progressive-alliance', 1389020735, 'Indian Tamil interests'],
  ['tr-cumhur', 1389026670, 'National conservatism|Conservatism'],
  ['ve-apr', 1389030334, 'Revolutionary socialism|Anti-imperialism|Bolivarianism|Chavismo'],
  ['mx-shh', 1389036379, 'Left-wing nationalism|Progressivism|Green politics|Democratic socialism'],
  ['zm-upnd-alliance', 1389038249, 'Social democracy|Liberalism'],
  ['ni-unida-triunfa', 1389039855, 'Sandinismo'],
  ['tw-go-go', 1392045021, 'Taiwanese independence|Progressivism'],
  ['iq-coordination-framework', 1390559613, 'Shia interests'],
  ['ir-cpfik', 1385060392, 'Kurdish minority interests'],
  ['ps-apf', 1374562811, 'Palestinian nationalism'],
];

export function coalitionCatalog(imported, curated) {
  const added = [...additions, ...newAlliances.map(([id, nativeName, abbreviation, englishName, color, founded, url, , regions]) =>
    ({ ...record(id, nativeName, abbreviation || undefined, url, regions, color, englishName), verifiedAt: '2026-12-23', ...(founded && { founded }), distinctOrganization: true }))];
  const rows = [...imported, ...curated, ...added];
  const byId = new Map(rows.map(row => [row.id, row]));
  const patches = [];
  function patch(id, change, url, label = change.coalition ? 'Coalition membership' : 'Member activity') {
    const row = byId.get(id);
    if (!row) return;
    patches.push({ id, nativeName: row.nativeName, country: row.country, ...change,
      sources: [row.sources?.find(source => source.url === url) ??
        { label, url }] });
  }
  // The two sides sit as separate groups since the 2026 election.
  patch('bg-pp-db', { status: 'defunct', dissolved: '2026-04-30' }, wiki('We_Continue_the_Change_–_Democratic_Bulgaria'));
  patch('si-left-vesna', { status: 'defunct', dissolved: '2026-07-23' }, 'https://sl.wikipedia.org/w/index.php?oldid=6718321');
  patch('my-myppp', { status: 'active', verifiedAt: '2026-12-18' }, bn);
  patch('ve-pvv', { status: 'active', verifiedAt: '2026-12-20' }, venezuelanBallot);
  patch('bg-civil-union-roma', { englishName: 'European Security and Integration',
    aliases: ['Civil Union "Roma"'] }, bsp);
  for (const id of ['in-rjd', 'in-ncpsp', 'in-aitc']) {
    patch(id, { regions: ['IN-KL'] }, id === 'in-aitc' ? udf : ldf);
  }
  for (const [id, revision, tags] of ideologies) {
    patch(id, { ideologies: tags.split('|') }, 'https://en.wikipedia.org/w/index.php?oldid=' + revision, 'English Wikipedia (CC BY-SA 4.0) · ideologies');
  }
  for (const [id, language, revision, title, fields] of allianceDetails) {
    patch(id, fields, `https://${language}.wikipedia.org/w/index.php?oldid=${revision}`, title + ' · Wikipedia infobox');
  }
  patch('lk-tamil-progressive-alliance', { leader: 'Mano Ganesan', leaderAsOf: '2026-08-06',
    wikipedia: ['https://en.wikipedia.org/wiki/Tamil_Progressive_Alliance'] },
    'https://www.newswire.lk/2026/08/06/mano-clarifies-concerns-over-new-constitution-during-talks-with-indian-foreign-secretary/',
    'NewsWire · Tamil Progressive Alliance leader');
  patch('lk-tamil-progressive-alliance', { headquarters: ['Kohuwala'] },
    'https://elections.gov.lk/web/wp-content/uploads/2026/01/Party_List_2026_01_26_E_2.pdf#page=4',
    'Election Commission of Sri Lanka · registered party office, 26 January 2026, entry 36');
  // Roles of alliances and small members that no other record holds, as in the seat charts.
  patch('in-kdp', {}, 'https://en.wikipedia.org/wiki/Kerala_Democratic_Party', 'Kerala Democratic Party · Wikipedia (CC BY-SA 4.0)');
  const role = (ids, governmentRole, url) => { for (const id of ids.split(' ')) patch(id, { governmentRole }, url, 'Role in parliament'); };
  role('ke-tua ke-udp', 'opposition', 'https://allafrica.com/stories/202612140052.html');
  role('ar-fuerza-patria ar-fit-u', 'opposition', 'https://www.diputados.gov.ar/diputados/');
  role('br-fe', 'government', 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_(Brazil)');
  role('br-psdb-cid', 'opposition', 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_(Brazil)');
  role('my-grs', 'government', 'https://en.wikipedia.org/wiki/Dewan_Rakyat');
  patch('am-araj', { founded: '2024', leader: 'Sevak Khachatryan', leaderAsOf: '2026-05-22', position: 'centre-right' },
    'https://evnreport.com/elections/election-primer-whos-who/', 'EVN Report · formation, leadership and position');
  patch('am-araj', { website: 'https://arajpoliticalparty.com/', headquarters: ['Yerevan'] },
    'https://arajpoliticalparty.com/', 'Forward Party · contact location');
  patch('am-araj', { aliases: ['ԱՌԱՋ', 'Araj'] },
    'https://www.arfd.am/new/news/86442/', 'Armenian Revolutionary Federation · alliance partner and executive committee chair');
  role('am-araj', 'opposition', 'https://en.wikipedia.org/wiki/National_Assembly_(Armenia)');
  role('bg-sdp bg-dnn', 'government', 'https://www.cik.bg/bg/decisions/4528/2026-03-03');
  // One alliance can be read from several pages: the first row gives the year and
  // kind, later ones add members, and every page is kept as a source.
  const reviewed = new Map();
  for (const [id, ids, url, year, kind] of [...lineups, ...newAlliances.map(row => [row[0], row[7], row[6]]), ...alliances]) {
    const known = reviewed.get(id) ?? reviewed.set(id, { members: [], year, url, jointList: kind === 'list', pages: [] }).get(id);
    known.members.push(...ids.split(' '));
    known.pages.push(url);
  }
  for (const [id, { pages, ...coalition }] of reviewed) {
    patch(id, { coalition }, coalition.url);
    if (byId.has(id)) patches.at(-1).sources.push(...[...new Set(pages.slice(1))].filter(url => url !== coalition.url).map(url => ({ label: 'Coalition membership', url })));
  }
  return [...added, ...patches].map(row => aliases[row.id]
    ? { ...row, aliasIds: aliases[row.id] } : row);
}

// Alliances and members that only the ruling-parties list adds are linked once it has
// been read. A lineup already on the record stays as it is.
export function linkAlliances({ parties, lookup }) {
  const added = new Map();
  for (const [id, ids, url] of alliances) {
    const party = lookup(id);
    if (!party || party.coalition && !added.has(id)) continue;
    const members = [...added.get(id)?.coalition.members ?? [], ...ids.split(' ')];
    const sources = [...added.get(id)?.sources ?? party.sources ?? []];
    if (!sources.some(source => source.url === url)) sources.push({ label: 'Coalition membership', url });
    added.set(id, { ...party, sources, coalition: { members, url: added.get(id)?.coalition.url ?? url, jointList: false } });
  }
  for (const party of added.values()) parties.set(party.id, party);
}

// A directory label alone must never change map eligibility. Mixed types
// include individual parties that used to be alliances (e.g. SYRIZA).
export function coalitionLabel(party) {
  if (party.coalition?.jointList) return 'Joint election list';
  if (party.coalition) return 'Coalition';
  const types = party.ppdb?.types;
  if (types?.length === 1 && ['Coalition', 'Coaltion', 'Electoral bloc'].includes(types[0])) {
    return 'Coalition (PPDB)';
  }
  return null;
}
