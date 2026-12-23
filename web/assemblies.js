/**
 * Parliaments that represent a people or community inside a country rather than
 * one of its regions. Each is an optional layer over ordinary territory: it has
 * its own pick, never changes the national or regional pick beneath it, and is
 * drawn only when the map's "assemblies" setting is on.
 *
 * `areas` holds ISO 3166-2 codes, region IDs of the country, or `<ISO3>:<name>`
 * for a geoBoundaries unit. To add one: add an entry here, run
 *   node scripts/build-geography.mjs --party-regions <Natural Earth admin1_10m.json> [geoBoundaries files]
 * then give its own parties `regions: ["<id>"]`. A nationwide party that also
 * contests it keeps its normal scope and gets `assemblies: ["<id>"]`.
 */
export const ASSEMBLIES = [
  {
    id: 'SE-SAMI', country: 'SE', name: 'Sámi Parliament of Sweden',
    areas: ['SE-BD', 'SE-AC', 'SE-Z'],
    note: 'Approximate area: Norrbotten, Västerbotten and Jämtland. Sápmi has no official boundary, and Sámi voters are registered across Sweden.',
    source: 'https://en.wikipedia.org/wiki/S%C3%A1pmi',
  },
  {
    id: 'NO-SAMI', country: 'NO', name: 'Sámi Parliament of Norway',
    areas: ['NO-20', 'NO-19', 'NO-18', 'NO-17', 'NO-16'],
    note: 'Approximate area: Finnmark, Troms, Nordland and Trøndelag. Sápmi has no official boundary, and Sámi voters are registered across Norway.',
    source: 'https://en.wikipedia.org/wiki/S%C3%A1pmi',
  },
  {
    id: 'FI-SWE', country: 'FI', name: 'Swedish Assembly of Finland',
    areas: ['FI-12', 'FI-18', 'FI-19'],
    note: 'Approximate area: Ostrobothnia, Uusimaa and Finland Proper, where most Swedish speakers live. The assembly represents Swedish speakers across Finland; seven of its 75 members come from the Åland Parliament.',
    source: 'https://folktinget.fi/fortroendevalda/',
  },
  {
    id: 'BE-FWB', country: 'BE', name: 'Parliament of the French Community of Belgium',
    areas: ['BE-WAL', 'BE-BRU'],
    note: 'Covers French-language matters in Wallonia, without the German-speaking municipalities, and in Brussels.',
    source: 'https://en.wikipedia.org/wiki/Parliament_of_the_French_Community',
  },
  {
    id: 'BE-COCOF', country: 'BE', name: 'French-speaking Brussels Parliament',
    areas: ['BE-BRU'],
    note: 'Assembly of the French Community Commission: the 72 French-speaking members of the Brussels Parliament.',
    source: 'https://en.wikipedia.org/wiki/French_Community_Commission',
  },
  {
    id: 'BE-VGC', country: 'BE', name: 'Council of the Flemish Community Commission',
    areas: ['BE-BRU'],
    note: 'The 17 Dutch-speaking members of the Brussels Parliament.',
    source: 'https://nl.wikipedia.org/wiki/Raad_van_de_Vlaamse_Gemeenschapscommissie',
  },
  {
    id: 'ES-ARAN', country: 'ES', name: 'General Council of Aran',
    areas: ['ESP:Naut Aran', 'ESP:Arres', 'ESP:Bausen', 'ESP:Es Bòrdes', 'ESP:Bossòst', 'ESP:Canejan', 'ESP:Les', 'ESP:Vielha e Mijaran', 'ESP:Vilamòs'],
    note: 'Governs the Val d’Aran, the Aranese-speaking valley in Catalonia.',
    source: 'https://en.wikipedia.org/wiki/Conselh_Generau_d%27Aran',
  },
  {
    id: 'IN-BTC', country: 'IN', name: 'Bodoland Territorial Council',
    areas: ['IND:Kokrajhar', 'IND:Chirang', 'IND:Baksa', 'IND:Udalguri'],
    note: 'Covers the Bodoland districts of Assam. The map source predates Tamulpur, which was split from Baksa.',
    source: 'https://en.wikipedia.org/wiki/Bodoland_Territorial_Council',
  },
  {
    id: 'IN-KAAC', country: 'IN', name: 'Karbi Anglong Autonomous Council',
    areas: ['IND:Karbi Anglong East', 'IND:Karbi Anglong West'],
    note: 'Covers the two Karbi Anglong districts of Assam.',
    source: 'https://en.wikipedia.org/wiki/Karbi_Anglong_Autonomous_Council',
  },
  {
    id: 'IN-DHAC', country: 'IN', name: 'Dima Hasao Autonomous Council',
    areas: ['IND:Dima Hasao'],
    note: 'Covers Dima Hasao district in Assam. Also called the North Cachar Hills Autonomous Council.',
    source: 'https://en.wikipedia.org/wiki/Dima_Hasao_Autonomous_Council',
  },
  {
    id: 'IN-RHAC', country: 'IN', name: 'Rabha Hasong Autonomous Council',
    areas: ['IND:Goalpara', 'IND:Kamrup'],
    note: 'Approximate area: the council covers parts of Goalpara and Kamrup districts in Assam.',
    source: 'https://en.wikipedia.org/wiki/Rabha_Hasong_Autonomous_Council',
  },
  {
    id: 'IN-TIWA', country: 'IN', name: 'Tiwa Autonomous Council',
    areas: ['IND:Morigaon', 'IND:Nagaon'],
    note: 'Approximate area: the council covers scattered villages in central Assam. Its members were elected in 2020.',
    source: 'https://en.wikipedia.org/wiki/Tiwa_Autonomous_Council',
  },
  {
    id: 'IN-DEORI', country: 'IN', name: 'Deori Autonomous Council',
    areas: ['IND:Lakhimpur'],
    note: 'Approximate area: the council covers Deori villages, chiefly in Lakhimpur district, Assam.',
    source: 'https://en.wikipedia.org/wiki/Deori_Autonomous_Council',
  },
  {
    id: 'IN-TKAC', country: 'IN', name: 'Thengal Kachari Autonomous Council',
    areas: ['IND:Jorhat', 'IND:Golaghat'],
    note: 'Approximate area: the council covers Thengal Kachari villages in upper Assam.',
    source: 'https://en.wikipedia.org/wiki/Thengal_Kachari_Autonomous_Council',
  },
  {
    id: 'IN-KHADC', country: 'IN', name: 'Khasi Hills Autonomous District Council',
    areas: ['IND:East Khasi Hills', 'IND:West Khasi Hills', 'IND:South West Khasi Hills', 'IND:Ribhoi'],
    note: 'Covers the Khasi Hills and Ri-Bhoi districts of Meghalaya.',
    source: 'https://en.wikipedia.org/wiki/Khasi_Hills_Autonomous_District_Council',
  },
  {
    id: 'IN-JHADC', country: 'IN', name: 'Jaintia Hills Autonomous District Council',
    areas: ['IND:East Jaintia Hills', 'IND:West Jaintia Hills'],
    note: 'Covers the Jaintia Hills districts of Meghalaya.',
    source: 'https://en.wikipedia.org/wiki/Jaintia_Hills_Autonomous_District_Council',
  },
  {
    id: 'IN-GHADC', country: 'IN', name: 'Garo Hills Autonomous District Council',
    areas: ['IND:South Garo Hills', 'IND:West Garo Hills', 'IND:South West Garo Hills', 'IND:East Garo Hills', 'IND:North Garo Hills'],
    note: 'Covers the Garo Hills districts of Meghalaya. Its term was extended to April 2027; a new council is due to be elected on 29 January 2027.',
    source: 'https://en.wikipedia.org/wiki/Garo_Hills_Autonomous_District_Council',
  },
  {
    id: 'IN-TTADC', country: 'IN', name: 'Tripura Tribal Areas Autonomous District Council',
    areas: ['IN-TR'],
    note: 'Approximate area: the council covers about two thirds of Tripura, spread through every district.',
    source: 'https://en.wikipedia.org/wiki/Tripura_Tribal_Areas_Autonomous_District_Council',
  },
  {
    id: 'IN-CADC', country: 'IN', name: 'Chakma Autonomous District Council',
    areas: ['IND:Lawngtlai'],
    note: 'Approximate area: the western part of Lawngtlai district in Mizoram.',
    source: 'https://en.wikipedia.org/wiki/Chakma_Autonomous_District_Council',
  },
  {
    id: 'IN-LADC', country: 'IN', name: 'Lai Autonomous District Council',
    areas: ['IND:Lawngtlai'],
    note: 'Approximate area: the eastern part of Lawngtlai district in Mizoram.',
    source: 'https://en.wikipedia.org/wiki/Lai_Autonomous_District_Council',
  },
  {
    id: 'IN-MADC', country: 'IN', name: 'Mara Autonomous District Council',
    areas: ['IND:Saiha'],
    note: 'Covers most of Siaha district in Mizoram.',
    source: 'https://en.wikipedia.org/wiki/Mara_Autonomous_District_Council',
  },
  {
    id: 'RS-ALB', country: 'RS', name: 'Albanian National Council of Serbia',
    areas: ['RS-24'],
    note: 'Approximate area: Pčinja, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/759/Izvestaj%20Albanci.pdf',
  },
  {
    id: 'RS-ASH', country: 'RS', name: 'Ashkali National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/300/Izvestaj%20Askalije.pdf',
  },
  {
    id: 'RS-BOS', country: 'RS', name: 'Bosniak National Council of Serbia',
    areas: ['RS-16', 'RS-18'],
    note: 'Approximate area: Zlatibor and Raška, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/303/Izvestaj%20Bosnjaci.pdf',
  },
  {
    id: 'RS-BUL', country: 'RS', name: 'Bulgarian National Council of Serbia',
    areas: ['RS-22', 'RS-24'],
    note: 'Approximate area: Pirot and Pčinja, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/306/Izvestaj%20Bugari.pdf',
  },
  {
    id: 'RS-BUN', country: 'RS', name: 'Bunjevac National Council of Serbia',
    areas: ['RS-01', 'RS-05'],
    note: 'Approximate area: North Bačka and West Bačka, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/762/Izvestaj%20Bunjevci.pdf',
  },
  {
    id: 'RS-CRO', country: 'RS', name: 'Croat National Council of Serbia',
    areas: ['RS-01', 'RS-05', 'RS-07'],
    note: 'Approximate area: North Bačka, West Bačka and Syrmia, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/321/Izvestaj%20Hrvati.pdf',
  },
  {
    id: 'RS-CZE', country: 'RS', name: 'Czech National Council of Serbia',
    areas: ['RS-04'],
    note: 'Approximate area: South Banat, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/309/Izvestaj%20Cesi.pdf',
  },
  {
    id: 'RS-EGY', country: 'RS', name: 'Egyptian National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/315/Izvestaj%20Egipcani.pdf',
  },
  {
    id: 'RS-GER', country: 'RS', name: 'German National Council of Serbia',
    areas: ['RS-01', 'RS-05', 'RS-06'],
    note: 'Approximate area: North Bačka, West Bačka and South Bačka, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/327/Izvestaj%20Nemci.pdf',
  },
  {
    id: 'RS-GOR', country: 'RS', name: 'Gorani National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia. Chosen by an assembly of electors.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/822/929/Goranci.pdf',
  },
  {
    id: 'RS-GRE', country: 'RS', name: 'Greek National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/318/Izvestaj%20Grci.pdf',
  },
  {
    id: 'RS-HUN', country: 'RS', name: 'Hungarian National Council of Serbia',
    areas: ['RS-01', 'RS-03', 'RS-05', 'RS-06', 'RS-02'],
    note: 'Approximate area: North Bačka, North Banat, West Bačka, South Bačka and Central Banat, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/765/Izvestaj%20Madjari.pdf',
  },
  {
    id: 'RS-MAC', country: 'RS', name: 'Macedonian National Council of Serbia',
    areas: ['RS-00', 'RS-04'],
    note: 'Approximate area: Belgrade and South Banat, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/324/Izvestaj%20Makedonci.pdf',
  },
  {
    id: 'RS-MON', country: 'RS', name: 'Montenegrin National Council of Serbia',
    areas: ['RS-01', 'RS-05', 'RS-06'],
    note: 'Approximate area: North Bačka, West Bačka and South Bačka, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/312/Izvestaj%20Crnogorci.pdf',
  },
  {
    id: 'RS-POL', country: 'RS', name: 'Polish National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/330/Izvestaj%20Poljaci.pdf',
  },
  {
    id: 'RS-ROM', country: 'RS', name: 'Roma National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/333/Izvestaj%20Romi.pdf',
  },
  {
    id: 'RS-ROU', country: 'RS', name: 'Romanian National Council of Serbia',
    areas: ['RS-02', 'RS-04'],
    note: 'Approximate area: Central Banat and South Banat, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/336/Izvestaj%20Rumuni.pdf',
  },
  {
    id: 'RS-RSN', country: 'RS', name: 'Rusyn National Council of Serbia',
    areas: ['RS-05', 'RS-06'],
    note: 'Approximate area: West Bačka and South Bačka, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/339/Izvestaj%20Rusini.pdf',
  },
  {
    id: 'RS-RUS', country: 'RS', name: 'Russian National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia. Chosen by an assembly of electors.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/822/926/Rusi.pdf',
  },
  {
    id: 'RS-SVK', country: 'RS', name: 'Slovak National Council of Serbia',
    areas: ['RS-04', 'RS-06'],
    note: 'Approximate area: South Banat and South Bačka, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/342/Izvestaj%20Slovaci.pdf',
  },
  {
    id: 'RS-SVN', country: 'RS', name: 'Slovene National Council of Serbia',
    areas: ['RS-00'],
    note: 'Symbolic position in Belgrade: this minority has no compact home area. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/345/Izvestaj%20Slovenci.pdf',
  },
  {
    id: 'RS-UKR', country: 'RS', name: 'Ukrainian National Council of Serbia',
    areas: ['RS-05', 'RS-06', 'RS-07'],
    note: 'Approximate area: West Bačka, South Bačka and Syrmia, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/348/Izvestaj%20Ukrajinci.pdf',
  },
  {
    id: 'RS-VLA', country: 'RS', name: 'Vlach National Council of Serbia',
    areas: ['RS-11', 'RS-14', 'RS-15'],
    note: 'Approximate area: Braničevo, Bor and Zaječar, where the community is concentrated. Members represent voters registered with this minority anywhere in Serbia.',
    source: 'https://www.rik.parlament.gov.rs/extfile/sr/files/additionalDocuments/824/351/Izvestaj%20Vlasi.pdf',
  },
  {
    id: 'HU-ARM', country: 'HU', name: 'National Armenian Self-Government of Hungary',
    areas: ['HU-BU'],
    note: 'Symbolic position in Budapest: this minority has no compact home area. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-BUL', country: 'HU', name: 'National Bulgarian Self-Government of Hungary',
    areas: ['HU-BU'],
    note: 'Symbolic position in Budapest: this minority has no compact home area. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-CRO', country: 'HU', name: 'National Croat Self-Government of Hungary',
    areas: ['HU-BA', 'HU-PS', 'HU-ZA', 'HU-ZE', 'HU-NK'],
    note: 'Approximate area: Baranya and Zala, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-GER', country: 'HU', name: 'National German Self-Government of Hungary',
    areas: ['HU-BA', 'HU-PS', 'HU-TO', 'HU-SS'],
    note: 'Approximate area: Baranya and Tolna, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-GRE', country: 'HU', name: 'National Greek Self-Government of Hungary',
    areas: ['HU-FE', 'HU-DU', 'HU-SF'],
    note: 'Approximate area: Fejér, around Beloiannisz, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-POL', country: 'HU', name: 'National Polish Self-Government of Hungary',
    areas: ['HU-BU'],
    note: 'Symbolic position in Budapest: this minority has no compact home area. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-ROM', country: 'HU', name: 'National Roma Self-Government of Hungary',
    areas: ['HU-BZ', 'HU-MI', 'HU-SZ', 'HU-NY'],
    note: 'Approximate area: Borsod-Abaúj-Zemplén and Szabolcs-Szatmár-Bereg, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-ROU', country: 'HU', name: 'National Romanian Self-Government of Hungary',
    areas: ['HU-BE', 'HU-BC', 'HU-HB', 'HU-DE'],
    note: 'Approximate area: Békés and Hajdú-Bihar, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-RSN', country: 'HU', name: 'National Rusyn Self-Government of Hungary',
    areas: ['HU-BZ', 'HU-MI'],
    note: 'Approximate area: Borsod-Abaúj-Zemplén, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-SRB', country: 'HU', name: 'National Serb Self-Government of Hungary',
    areas: ['HU-CS', 'HU-SD', 'HU-HV'],
    note: 'Approximate area: Csongrád, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-SVK', country: 'HU', name: 'National Slovak Self-Government of Hungary',
    areas: ['HU-BE', 'HU-BC', 'HU-NO', 'HU-ST'],
    note: 'Approximate area: Békés and Nógrád, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-SVN', country: 'HU', name: 'National Slovene Self-Government of Hungary',
    areas: ['HU-VA', 'HU-SH'],
    note: 'Approximate area: Vas, around Szentgotthárd, one of the community’s home areas. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
  {
    id: 'HU-UKR', country: 'HU', name: 'National Ukrainian Self-Government of Hungary',
    areas: ['HU-BU'],
    note: 'Symbolic position in Budapest: this minority has no compact home area. Members represent voters registered with this minority anywhere in Hungary.',
    source: 'https://vtr.valasztas.hu/nemz2024',
  },
];

const ids = new Set(ASSEMBLIES.map(assembly => assembly.id));
export const isAssembly = item => ids.has(typeof item === 'string' ? item : item?.id);

// Seats carry the parliament's name and results its ID, so neither is mistaken
// for national strength.
const byName = new Map(ASSEMBLIES.map(assembly => [assembly.name, assembly.id]));
export const assemblyOf = entry => entry?.assembly ?? byName.get(entry?.chamber);
export const assemblySeats = (party, id) =>
  Math.max(0, ...(party?.parliamentaryRepresentation ?? []).filter(entry => assemblyOf(entry) === id).map(entry => entry.seats));

// A nationwide party's role in the national government says nothing about this parliament.
export const roleIn = (party, territory) => isAssembly(territory) && !party.regions?.includes(territory.id) ? undefined : party.governmentRole;
