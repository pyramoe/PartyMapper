import fs from 'node:fs/promises';

const VERIFIED = '2026-12-03';

function makeParty(p) {
  return {
    id: p.id,
    country: p.country,
    regions: p.regions ?? [],
    nativeName: p.nativeName,
    englishName: p.englishName ?? p.nativeName,
    ...(p.abbreviation ? { abbreviation: p.abbreviation } : {}),
    ...(p.aliases?.length ? { aliases: p.aliases } : {}),
    ...(p.formerNames?.length ? { formerNames: p.formerNames } : {}),
    color: p.color,
    ...(p.founded ? { founded: String(p.founded) } : {}),
    ...(p.position ? { position: p.position } : {}),
    ideologies: p.ideologies ?? [],
    internationalAffiliations: p.internationalAffiliations ?? [],
    ...(p.governmentRole ? { governmentRole: p.governmentRole } : {}),
    ...(p.parliamentaryRepresentation?.length ? { parliamentaryRepresentation: p.parliamentaryRepresentation } : {}),
    ...(p.results?.length ? { results: p.results } : {}),
    ...(p.website ? { website: p.website } : {}),
    ...(p.wikipedia ? { wikipedia: p.wikipedia } : {}),
    ...(p.qid ? { qid: p.qid } : {}),
    sources: p.sources ?? (p.wikipedia ? [{ label: 'Wikipedia', url: p.wikipedia }] : []),
    status: 'active',
    verifiedAt: VERIFIED,
    quality: 'curated',
  };
}

// ============================================================================
// 1. UNITED STATES — NATIONAL PARTIES, CONGRESS & INTERNATIONAL AFFILIATES
// ============================================================================
const US_NATIONAL = [
  {
    id: 'us-gop', country: 'US', nativeName: 'Republican Party', abbreviation: 'GOP',
    aliases: ['Grand Old Party', 'Republicans'], color: '#E81B23', founded: '1854',
    position: 'right', ideologies: ['Conservatism', 'Right-wing populism', 'Economic liberalism', 'National conservatism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'United States House of Representatives', seats: 220, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/119th_United_States_Congress' },
      { chamber: 'United States Senate', seats: 53, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/119th_United_States_Congress' },
    ],
    results: [
      { election: '2024 United States presidential election', date: '2024-11-05', voteShare: 49.80, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' },
      { election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 49.8, seats: 220, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' },
    ],
    website: 'https://www.gop.com/', wikipedia: 'https://en.wikipedia.org/wiki/Republican_Party_(United_States)', qid: 'Q29468',
  },
  {
    id: 'us-dem', country: 'US', nativeName: 'Democratic Party', abbreviation: 'DEM',
    aliases: ['Democrats', 'DNC'], color: '#0015BC', founded: '1828',
    position: 'centre-left', ideologies: ['Modern liberalism', 'Social liberalism', 'Progressivism', 'Centrism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'United States House of Representatives', seats: 215, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/119th_United_States_Congress' },
      { chamber: 'United States Senate', seats: 45, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/119th_United_States_Congress' },
    ],
    results: [
      { election: '2024 United States presidential election', date: '2024-11-05', voteShare: 48.32, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' },
      { election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 47.2, seats: 215, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' },
    ],
    website: 'https://democrats.org/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_(United_States)', qid: 'Q29552',
  },
  {
    id: 'us-lp', country: 'US', nativeName: 'Libertarian Party', abbreviation: 'LP',
    color: '#FED105', founded: '1971', position: 'centre-right',
    ideologies: ['Libertarianism', 'Classical liberalism', 'Laissez-faire'],
    results: [{ election: '2024 United States presidential election', date: '2024-11-05', voteShare: 0.42, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' }],
    website: 'https://www.lp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Libertarian_Party_(United_States)', qid: 'Q279329',
  },
  {
    id: 'us-gpus', country: 'US', nativeName: 'Green Party of the United States', abbreviation: 'GPUS',
    aliases: ['Green Party'], color: '#17AA5C', founded: '2001', position: 'left',
    ideologies: ['Green politics', 'Eco-socialism', 'Progressivism', 'Pacifism'],
    internationalAffiliations: ['GG / Global Greens'],
    results: [{ election: '2024 United States presidential election', date: '2024-11-05', voteShare: 0.56, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' }],
    website: 'https://www.gp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_the_United_States', qid: 'Q504556',
  },
  {
    id: 'us-cp', country: 'US', nativeName: 'Constitution Party', abbreviation: 'CP',
    formerNames: ['U.S. Taxpayers Party'], color: '#A356DE', founded: '1991', position: 'far-right',
    ideologies: ['Paleoconservatism', 'Christian right', 'Constitutionalism', 'National conservatism'],
    results: [{ election: '2024 United States presidential election', date: '2024-11-05', voteShare: 0.04, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' }],
    website: 'https://constitutionparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Constitution_Party_(United_States)', qid: 'Q1128321',
  },
  {
    id: 'us-wfp', country: 'US', nativeName: 'Working Families Party', abbreviation: 'WFP',
    color: '#F59E0B', founded: '1998', position: 'left',
    ideologies: ['Progressivism', 'Social democracy', 'Democratic socialism', 'Labourism'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://workingfamilies.org/', wikipedia: 'https://en.wikipedia.org/wiki/Working_Families_Party', qid: 'Q8034901',
  },
  {
    id: 'us-dsa', country: 'US', nativeName: 'Democratic Socialists of America', abbreviation: 'DSA',
    color: '#EC1F27', founded: '1982', position: 'left',
    ideologies: ['Democratic socialism', 'Socialism', 'Anti-capitalism', 'Eco-socialism'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://www.dsausa.org/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Socialists_of_America', qid: 'Q3488635',
  },
  {
    id: 'us-fwd', country: 'US', nativeName: 'Forward Party', abbreviation: 'FWD',
    color: '#5E2CA5', founded: '2022', position: 'centre',
    ideologies: ['Centrism', 'Populism', 'Electoral reform'],
    website: 'https://www.forwardparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Forward_Party_(United_States)', qid: 'Q108806205',
  },
  {
    id: 'us-psl', country: 'US', nativeName: 'Party for Socialism and Liberation', abbreviation: 'PSL',
    color: '#C8102E', founded: '2004', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    results: [{ election: '2024 United States presidential election', date: '2024-11-05', voteShare: 0.11, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' }],
    website: 'https://pslweb.org/', wikipedia: 'https://en.wikipedia.org/wiki/Party_for_Socialism_and_Liberation', qid: 'Q7140844',
  },
  {
    id: 'us-asp', country: 'US', nativeName: 'American Solidarity Party', abbreviation: 'ASP',
    color: '#F37021', founded: '2011', position: 'syncretic',
    ideologies: ['Christian democracy', 'Distributism', 'Social conservatism', 'Communitarianism'],
    results: [{ election: '2024 United States presidential election', date: '2024-11-05', voteShare: 0.03, source: 'https://en.wikipedia.org/wiki/2024_United_States_presidential_election' }],
    website: 'https://www.solidarity-party.org/', wikipedia: 'https://en.wikipedia.org/wiki/American_Solidarity_Party', qid: 'Q25054116',
  },
  {
    id: 'us-nolabels', country: 'US', nativeName: 'No Labels', abbreviation: 'NL',
    color: '#0D9488', founded: '2010', position: 'centre',
    ideologies: ['Centrism', 'Bipartisanship', 'Moderation'],
    website: 'https://www.nolabels.org/', wikipedia: 'https://en.wikipedia.org/wiki/No_Labels', qid: 'Q7044225',
  },
  {
    id: 'us-reform', country: 'US', nativeName: 'Reform Party of the United States', abbreviation: 'RPUSA',
    aliases: ['Reform Party'], color: '#6A287E', founded: '1995', position: 'centre',
    ideologies: ['Centrism', 'Populism', 'Fiscal conservatism', 'Protectionism'],
    website: 'https://reformparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Reform_Party_of_the_United_States_of_America', qid: 'Q1414138',
  },
  {
    id: 'us-alliance', country: 'US', nativeName: 'Alliance Party', abbreviation: 'AP',
    color: '#2563EB', founded: '2019', position: 'centre',
    ideologies: ['Centrism', 'Electoral reform'],
    website: 'https://www.theallianceparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Alliance_Party_(United_States)', qid: 'Q60769386',
  },
  {
    id: 'us-sa', country: 'US', nativeName: 'Socialist Alternative', abbreviation: 'SA',
    color: '#D91E2A', founded: '1986', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ['ISA / International Socialist Alternative'],
    website: 'https://www.socialistalternative.org/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Alternative_(United_States)', qid: 'Q7551428',
  },
  {
    id: 'us-cpusa', country: 'US', nativeName: 'Communist Party USA', abbreviation: 'CPUSA',
    color: '#CC0000', founded: '1919', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    website: 'https://www.cpusa.org/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_USA', qid: 'Q623139',
  },
  {
    id: 'us-spusa', country: 'US', nativeName: 'Socialist Party USA', abbreviation: 'SPUSA',
    color: '#CD3700', founded: '1973', position: 'left',
    ideologies: ['Democratic socialism', 'Socialist feminism', 'Anti-capitalism'],
    website: 'https://www.socialistpartyusa.net/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Party_USA', qid: 'Q1856485',
  },
  {
    id: 'us-sep', country: 'US', nativeName: 'Socialist Equality Party', abbreviation: 'SEP',
    color: '#B91C1C', founded: '1966', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Orthodox Marxism'],
    internationalAffiliations: ['ICFI / International Committee of the Fourth International'],
    website: 'https://www.socialism.com/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Equality_Party_(United_States)', qid: 'Q2297051',
  },
  {
    id: 'us-swp', country: 'US', nativeName: 'Socialist Workers Party', abbreviation: 'SWP',
    color: '#AA0000', founded: '1938', position: 'far-left',
    ideologies: ['Communism', 'Castroism', 'Trotskyism'],
    website: 'https://themilitant.com/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Workers_Party_(United_States)', qid: 'Q1756503',
  },
  {
    id: 'us-wwp', country: 'US', nativeName: 'Workers World Party', abbreviation: 'WWP',
    color: '#B22222', founded: '1959', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    website: 'https://www.workers.org/', wikipedia: 'https://en.wikipedia.org/wiki/Workers_World_Party', qid: 'Q1933772',
  },
  {
    id: 'us-fsp', country: 'US', nativeName: 'Freedom Socialist Party', abbreviation: 'FSP',
    color: '#991B1B', founded: '1966', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialist feminism', 'Marxism'],
    website: 'https://socialism.com/', wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Socialist_Party', qid: 'Q5500643',
  },
  {
    id: 'us-rcp', country: 'US', nativeName: 'Revolutionary Communist Party, USA', abbreviation: 'RCP',
    aliases: ['Revcom'], color: '#B71C1C', founded: '1975', position: 'far-left',
    ideologies: ['Communism', 'Maoism'],
    website: 'https://revcom.us/', wikipedia: 'https://en.wikipedia.org/wiki/Revolutionary_Communist_Party,_USA', qid: 'Q2146960',
  },
  {
    id: 'us-acp', country: 'US', nativeName: 'American Communist Party', abbreviation: 'ACP',
    color: '#9E1B32', founded: '2024', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    website: 'https://acp.us/', wikipedia: 'https://en.wikipedia.org/wiki/American_Communist_Party',
  },
  {
    id: 'us-pirate', country: 'US', nativeName: 'United States Pirate Party', abbreviation: 'USPP',
    color: '#111827', founded: '2006', position: 'syncretic',
    ideologies: ['Pirate politics', 'Civil libertarianism', 'Direct democracy'],
    internationalAffiliations: ['PPI / Pirate Parties International'],
    website: 'https://uspirates.org/', wikipedia: 'https://en.wikipedia.org/wiki/United_States_Pirate_Party', qid: 'Q618171',
  },
  {
    id: 'us-prohibition', country: 'US', nativeName: 'Prohibition Party', abbreviation: 'PRO',
    color: '#FF00FF', founded: '1869', position: 'centre-right',
    ideologies: ['Temperance', 'Social conservatism', 'Christian democracy'],
    website: 'https://www.prohibitionparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Prohibition_Party', qid: 'Q1468356',
  },
  {
    id: 'us-unity', country: 'US', nativeName: 'Unity Party of America', abbreviation: 'UP',
    color: '#7C3AED', founded: '2004', position: 'centre',
    ideologies: ['Centrism'],
    website: 'https://unityparty.us/', wikipedia: 'https://en.wikipedia.org/wiki/Unity_Party_of_America', qid: 'Q7893787',
  },
  // Additional US affiliates of PartyMapper's international groups
  {
    id: 'us-rca', country: 'US', nativeName: 'Revolutionary Communists of America', abbreviation: 'RCA',
    formerNames: ['Socialist Revolution'], color: '#DA251D', founded: '2024', position: 'far-left',
    ideologies: ['Communism', 'Trotskyism', 'Marxism'],
    internationalAffiliations: ['RCI / Revolutionary Communist International'],
    website: 'https://communistusa.org/', wikipedia: 'https://en.wikipedia.org/wiki/Revolutionary_Communists_of_America',
  },
  {
    id: 'us-solidarity', country: 'US', nativeName: 'Solidarity', abbreviation: 'SOL',
    color: '#B91C1C', founded: '1986', position: 'far-left',
    ideologies: ['Socialism', 'Trotskyism', 'Socialist feminism', 'Anti-capitalism'],
    internationalAffiliations: ['FI / Fourth International'],
    website: 'https://solidarity-us.org/', wikipedia: 'https://en.wikipedia.org/wiki/Solidarity_(United_States)', qid: 'Q7558059',
  },
  {
    id: 'us-apl', country: 'US', nativeName: 'American Party of Labor', abbreviation: 'APL',
    color: '#A50021', founded: '2008', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Hoxhaism'],
    internationalAffiliations: ['CIPOML / International Conference of Marxist–Leninist Parties and Organizations'],
    website: 'https://www.americanpartyoflabor.com/', wikipedia: 'https://en.wikipedia.org/wiki/American_Party_of_Labor', qid: 'Q16146601',
  },
  {
    id: 'us-pcusa', country: 'US', nativeName: 'Party of Communists USA', abbreviation: 'PCUSA',
    color: '#B22222', founded: '2014', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    internationalAffiliations: ['WAP / World Anti-Imperialist Platform'],
    website: 'https://partyofcommunistsusa.net/', wikipedia: 'https://en.wikipedia.org/wiki/Party_of_Communists_USA',
  },
  {
    id: 'us-rol', country: 'US', nativeName: 'Revolutionary Organization of Labor', abbreviation: 'ROL',
    aliases: ['Ray O. Light'], color: '#991B1B', founded: '1970', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ['ICOR / International Coordination of Revolutionary Parties and Organizations'],
    website: 'https://rayolight.org/',
  },
  {
    id: 'us-marx21', country: 'US', nativeName: 'Marx21', abbreviation: 'M21',
    color: '#DC2626', founded: '2019', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ['IST / International Socialist Tendency'],
    website: 'https://marx21us.org/',
  },
  {
    id: 'us-sunrise', country: 'US', nativeName: 'Sunrise Movement', abbreviation: 'SUN',
    color: '#FACC15', founded: '2017', position: 'left',
    ideologies: ['Green politics', 'Progressivism', 'Climate justice'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://www.sunrisemovement.org/', wikipedia: 'https://en.wikipedia.org/wiki/Sunrise_Movement', qid: 'Q60519611',
  },
  {
    id: 'us-isg', country: 'US', nativeName: 'Independent Socialist Group', abbreviation: 'ISG',
    color: '#DC2626', founded: '2019', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ["CWI / Committee for a Workers' International"],
    website: 'https://independentsocialistgroup.org/',
  },
  {
    id: 'us-workers-voice', country: 'US', nativeName: "Workers' Voice", abbreviation: 'WV',
    aliases: ['La Voz de los Trabajadores'], color: '#C81E1E', founded: '2015', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ['ISL / International Socialist League'],
    website: 'https://workersvoiceus.org/',
  },
  {
    id: 'us-socialist-core', country: 'US', nativeName: 'Socialist Core', abbreviation: 'SC',
    color: '#B91C1C', founded: '2022', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism'],
    internationalAffiliations: ['IWL-FI / International Workers League – Fourth International'],
    website: 'https://socialistcore.org/',
  },
  {
    id: 'us-left-voice', country: 'US', nativeName: 'Left Voice', abbreviation: 'LV',
    color: '#D62828', founded: '2015', position: 'far-left',
    ideologies: ['Trotskyism', 'Marxism', 'Revolutionary socialism'],
    internationalAffiliations: ['FT-CI / Trotskyist Fraction – Fourth International'],
    website: 'https://www.leftvoice.org/', wikipedia: 'https://en.wikipedia.org/wiki/Left_Voice',
  },
  {
    id: 'us-iwg', country: 'US', nativeName: "Internationalist Workers' Group", abbreviation: 'IWG',
    color: '#991B1B', founded: '2012', position: 'far-left',
    ideologies: ['Left communism', 'Communism'],
    internationalAffiliations: ['ICT / Internationalist Communist Tendency'],
    website: 'https://www.leftcom.org/',
  },
  {
    id: 'us-wspus', country: 'US', nativeName: 'World Socialist Party of the United States', abbreviation: 'WSPUS',
    color: '#DC241F', founded: '1916', position: 'far-left',
    ideologies: ['Impossibilism', 'Classical Marxism', 'Socialism'],
    internationalAffiliations: ['WSM / World Socialist Movement'],
    website: 'https://www.wspus.org/', wikipedia: 'https://en.wikipedia.org/wiki/World_Socialist_Party_of_the_United_States', qid: 'Q8036222',
  },
  {
    id: 'us-workers-action', country: 'US', nativeName: 'Workers Action', abbreviation: 'WA',
    color: '#B91C1C', founded: '2018', position: 'far-left',
    ideologies: ['Trotskyism', 'Marxism'],
    internationalAffiliations: ['CRFI / Coordinating Committee for the Refoundation of the Fourth International'],
  },
  {
    id: 'us-spark', country: 'US', nativeName: 'Spark', abbreviation: 'SPK',
    color: '#C8102E', founded: '1971', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism'],
    internationalAffiliations: ['UCI / Internationalist Communist Union'],
    website: 'https://the-spark.net/', wikipedia: 'https://en.wikipedia.org/wiki/Spark_(organization)', qid: 'Q7573634',
  },
];

// ============================================================================
// 2. CANADA — NATIONAL PARTIES, PARLIAMENT & INTERNATIONAL AFFILIATES
// ============================================================================
const CA_NATIONAL = [
  {
    id: 'ca-lpc', country: 'CA', nativeName: 'Liberal Party of Canada', abbreviation: 'LPC',
    aliases: ['Parti libéral du Canada', 'Liberals', 'PLC'], color: '#D71920', founded: '1867',
    position: 'centre', ideologies: ['Liberalism', 'Social liberalism', 'Centrism'],
    internationalAffiliations: ['LI / Liberal International'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'House of Commons of Canada', seats: 169, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/45th_Canadian_Parliament' },
    ],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 43.7, seats: 169, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 32.62, seats: 160, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://liberal.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Liberal_Party_of_Canada', qid: 'Q138345',
  },
  {
    id: 'ca-cpc', country: 'CA', nativeName: 'Conservative Party of Canada', abbreviation: 'CPC',
    aliases: ['Parti conservateur du Canada', 'Conservatives', 'PCC'], color: '#1A4782', founded: '2003',
    position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism', 'Fiscal conservatism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Commons of Canada', seats: 144, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/45th_Canadian_Parliament' },
    ],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 41.3, seats: 144, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 33.74, seats: 119, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.conservative.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_Canada', qid: 'Q1127411',
  },
  {
    id: 'ca-bq', country: 'CA', regions: ['CA-QC'], nativeName: 'Bloc Québécois', abbreviation: 'BQ',
    color: '#33B2CC', founded: '1991', position: 'centre-left',
    ideologies: ['Quebec nationalism', 'Quebec sovereignty', 'Social democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Commons of Canada', seats: 22, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/45th_Canadian_Parliament' },
    ],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 6.3, seats: 22, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 7.64, seats: 32, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.blocquebecois.org/', wikipedia: 'https://en.wikipedia.org/wiki/Bloc_Qu%C3%A9b%C3%A9cois', qid: 'Q884692',
  },
  {
    id: 'ca-ndp', country: 'CA', nativeName: 'New Democratic Party', abbreviation: 'NDP',
    aliases: ['Nouveau Parti démocratique', 'NPD'], color: '#F37021', founded: '1961',
    position: 'centre-left', ideologies: ['Social democracy', 'Democratic socialism', 'Progressivism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Commons of Canada', seats: 7, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/45th_Canadian_Parliament' },
    ],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 6.3, seats: 7, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 17.82, seats: 25, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.ndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/New_Democratic_Party', qid: 'Q130765',
  },
  {
    id: 'ca-gpc', country: 'CA', nativeName: 'Green Party of Canada', abbreviation: 'GPC',
    aliases: ['Parti vert du Canada', 'PVC'], color: '#3D9B35', founded: '1983',
    position: 'centre-left', ideologies: ['Green politics', 'Environmentalism'],
    internationalAffiliations: ['GG / Global Greens'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Commons of Canada', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/45th_Canadian_Parliament' },
    ],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 1.2, seats: 1, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 2.33, seats: 2, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.greenparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Canada', qid: 'Q1155551',
  },
  {
    id: 'ca-ppc', country: 'CA', nativeName: "People's Party of Canada", abbreviation: 'PPC',
    aliases: ['Parti populaire du Canada'], color: '#442D7B', founded: '2018',
    position: 'right', ideologies: ['Right-wing populism', 'Conservatism', 'Libertarianism', 'Canadian nationalism'],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 0.7, seats: 0, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 4.94, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.peoplespartyofcanada.ca/', wikipedia: "https://en.wikipedia.org/wiki/People%27s_Party_of_Canada", qid: 'Q56611420',
  },
  {
    id: 'ca-chp', country: 'CA', nativeName: 'Christian Heritage Party of Canada', abbreviation: 'CHP',
    aliases: ['Parti de l’Héritage Chrétien du Canada'], color: '#800080', founded: '1987',
    position: 'right', ideologies: ['Social conservatism', 'Christian right'],
    website: 'https://www.chp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Christian_Heritage_Party_of_Canada', qid: 'Q1080054',
  },
  {
    id: 'ca-communist', country: 'CA', nativeName: 'Communist Party of Canada', abbreviation: 'CPC-PCC',
    aliases: ['Parti communiste du Canada'], color: '#CC0000', founded: '1921',
    position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    website: 'https://communist-party.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Canada', qid: 'Q1120545',
  },
  {
    id: 'ca-mlpc', country: 'CA', nativeName: 'Marxist–Leninist Party of Canada', abbreviation: 'MLPC',
    aliases: ['Parti marxiste-léniniste du Canada', 'CPC(M-L)'], color: '#A50021', founded: '1970',
    position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism', 'Anti-revisionism'],
    website: 'https://cpcml.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Marxist%E2%80%93Leninist_Party_of_Canada', qid: 'Q1780515',
  },
  {
    id: 'ca-libertarian', country: 'CA', nativeName: 'Libertarian Party of Canada', abbreviation: 'LPC-LIB',
    aliases: ['Parti libertarien du Canada'], color: '#F5C400', founded: '1973',
    position: 'centre-right', ideologies: ['Libertarianism', 'Classical liberalism'],
    website: 'https://www.libertarian.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Libertarian_Party_of_Canada', qid: 'Q1823015',
  },
  {
    id: 'ca-rhino', country: 'CA', nativeName: 'Rhinoceros Party', abbreviation: 'RHINO',
    aliases: ['Parti Rhinocéros'], color: '#D97706', founded: '2006',
    position: 'syncretic', ideologies: ['Political satire'],
    website: 'https://www.partyrhino.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Rhinoceros_Party', qid: 'Q3366647',
  },
  {
    id: 'ca-appc', country: 'CA', nativeName: 'Animal Protection Party of Canada', abbreviation: 'APPC',
    aliases: ['Parti pour la protection des animaux du Canada'], color: '#10B981', founded: '2005',
    position: 'centre-left', ideologies: ['Animal rights', 'Environmentalism'],
    website: 'https://www.animalprotectionparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Animal_Protection_Party_of_Canada', qid: 'Q4764917',
  },
  {
    id: 'ca-cfp', country: 'CA', nativeName: 'Canadian Future Party', abbreviation: 'CFP',
    aliases: ['Parti Avenir Canadien'], color: '#0284C7', founded: '2024',
    position: 'centre', ideologies: ['Centrism', 'Liberalism', 'Fiscal conservatism'],
    website: 'https://thecanadianfutureparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Canadian_Future_Party',
  },
  {
    id: 'ca-centrist', country: 'CA', nativeName: 'Centrist Party of Canada', abbreviation: 'CENT',
    color: '#0D9488', founded: '2020', position: 'centre',
    ideologies: ['Centrism'],
    website: 'https://centristcanada.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Centrist_Party_of_Canada',
  },
  {
    id: 'ca-upc', country: 'CA', nativeName: 'United Party of Canada', abbreviation: 'UP',
    color: '#2563EB', founded: '2024', position: 'centre-right',
    ideologies: ['Conservatism', 'Social conservatism'],
    website: 'https://unitedpartyofcanada.ca/', wikipedia: 'https://en.wikipedia.org/wiki/United_Party_of_Canada',
  },
  {
    id: 'ca-marijuana', country: 'CA', nativeName: 'Marijuana Party', abbreviation: 'MP',
    aliases: ['Parti Marijuana'], color: '#16A34A', founded: '2000',
    position: 'syncretic', ideologies: ['Cannabis legalization'],
    wikipedia: 'https://en.wikipedia.org/wiki/Marijuana_Party_(Canada)', qid: 'Q1897553',
  },
  {
    id: 'ca-pirate', country: 'CA', nativeName: 'Pirate Party of Canada', abbreviation: 'PPCA',
    aliases: ['Parti pirate du Canada'], color: '#111827', founded: '2009',
    position: 'syncretic', ideologies: ['Pirate politics', 'Civil libertarianism'],
    internationalAffiliations: ['PPI / Pirate Parties International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Pirate_Party_of_Canada', qid: 'Q1354840',
  },
  {
    id: 'ca-rcp', country: 'CA', nativeName: 'Revolutionary Communist Party', abbreviation: 'RCP-CA',
    aliases: ['Parti communiste révolutionnaire', 'Fightback', 'La Riposte socialiste'], color: '#DA251D', founded: '2024',
    position: 'far-left', ideologies: ['Communism', 'Trotskyism', 'Marxism'],
    internationalAffiliations: ['RCI / Revolutionary Communist International'],
    website: 'https://www.marxist.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Revolutionary_Communist_Party_(Canada,_2024)',
  },
  {
    id: 'ca-sa', country: 'CA', nativeName: 'Socialist Action', abbreviation: 'SA-CA',
    aliases: ['Ligue pour l’Action socialiste'], color: '#B91C1C', founded: '1994',
    position: 'far-left', ideologies: ['Trotskyism', 'Socialism', 'Eco-socialism'],
    internationalAffiliations: ['FI / Fourth International'],
    website: 'https://socialistaction.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Action_(Canada)', qid: 'Q7551412',
  },
  {
    id: 'ca-is', country: 'CA', nativeName: 'International Socialists', abbreviation: 'IS-CA',
    color: '#DC2626', founded: '1975', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ['IST / International Socialist Tendency'],
    website: 'https://socialist.ca/', wikipedia: 'https://en.wikipedia.org/wiki/International_Socialists_(Canada)', qid: 'Q6053445',
  },
  {
    id: 'ca-salt', country: 'CA', nativeName: 'Socialist Alternative Canada', abbreviation: 'SAlt-CA',
    color: '#D91E2A', founded: '1999', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    internationalAffiliations: ['ISA / International Socialist Alternative'],
    website: 'https://socialistalternative.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Alternative_(Canada)',
  },
  {
    id: 'ca-sep', country: 'CA', nativeName: 'Socialist Equality Party (Canada)', abbreviation: 'SEP-CA',
    aliases: ['Parti de l’égalité socialiste'], color: '#B91C1C', founded: '1996',
    position: 'far-left', ideologies: ['Trotskyism', 'Communism', 'Orthodox Marxism'],
    internationalAffiliations: ['ICFI / International Committee of the Fourth International'],
    website: 'https://www.wsws.org/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Equality_Party_(Canada)', qid: 'Q7551478',
  },
  {
    id: 'ca-spc', country: 'CA', nativeName: 'Socialist Party of Canada', abbreviation: 'SPC',
    color: '#DC241F', founded: '1931', position: 'far-left',
    ideologies: ['Impossibilism', 'Classical Marxism', 'Socialism'],
    internationalAffiliations: ['WSM / World Socialist Movement'],
    website: 'https://www.worldsocialism.org/canada/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Party_of_Canada_(WSM)', qid: 'Q7551672',
  },
  {
    id: 'ca-council', country: 'CA', nativeName: 'Council of Canadians', abbreviation: 'CoC',
    aliases: ['Le Conseil des Canadiens'], color: '#0369A1', founded: '1985',
    position: 'left', ideologies: ['Progressivism', 'Social justice', 'Environmentalism'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://canadians.org/', wikipedia: 'https://en.wikipedia.org/wiki/Council_of_Canadians', qid: 'Q370804',
  },
];

// ============================================================================
// 3. PUERTO RICO (SEPARATE-BALLOT TERRITORY)
// ============================================================================
const PR_PARTIES = [
  {
    id: 'pr-pnp', country: 'PR', nativeName: 'Partido Nuevo Progresista', englishName: 'New Progressive Party',
    abbreviation: 'PNP', color: '#0052A5', founded: '1967', position: 'centre-right',
    ideologies: ['Puerto Rican statehood', 'Big tent', 'Liberalism', 'Conservatism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives of Puerto Rico', seats: 36, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
      { chamber: 'Senate of Puerto Rico', seats: 19, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
    ],
    results: [{ election: '2024 Puerto Rican general election', date: '2024-11-05', voteShare: 41.22, seats: 36, source: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' }],
    website: 'https://pnppr.com/', wikipedia: 'https://en.wikipedia.org/wiki/New_Progressive_Party_(Puerto_Rico)', qid: 'Q1414189',
  },
  {
    id: 'pr-pip', country: 'PR', nativeName: 'Partido Independentista Puertorriqueño', englishName: 'Puerto Rican Independence Party',
    abbreviation: 'PIP', color: '#009900', founded: '1946', position: 'centre-left',
    ideologies: ['Puerto Rican independence', 'Social democracy', 'Environmentalism'],
    internationalAffiliations: ['SI / Socialist International', 'PA / Progressive Alliance'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives of Puerto Rico', seats: 3, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
      { chamber: 'Senate of Puerto Rico', seats: 2, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
    ],
    results: [{ election: '2024 Puerto Rican general election', date: '2024-11-05', voteShare: 30.77, seats: 3, source: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' }],
    website: 'https://www.independencia.net/', wikipedia: 'https://en.wikipedia.org/wiki/Puerto_Rican_Independence_Party', qid: 'Q1145781',
  },
  {
    id: 'pr-ppd', country: 'PR', nativeName: 'Partido Popular Democrático', englishName: 'Popular Democratic Party',
    abbreviation: 'PPD', color: '#DC2626', founded: '1938', position: 'centre',
    ideologies: ['Centrism', 'Social liberalism', 'Commonwealth status'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives of Puerto Rico', seats: 13, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
      { chamber: 'Senate of Puerto Rico', seats: 5, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
    ],
    results: [{ election: '2024 Puerto Rican general election', date: '2024-11-05', voteShare: 21.37, seats: 13, source: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' }],
    website: 'https://ppdpr.net/', wikipedia: 'https://en.wikipedia.org/wiki/Popular_Democratic_Party_(Puerto_Rico)', qid: 'Q1465830',
  },
  {
    id: 'pr-pd', country: 'PR', nativeName: 'Proyecto Dignidad', englishName: 'Project Dignity',
    abbreviation: 'PD', color: '#0097A7', founded: '2019', position: 'right',
    ideologies: ['Christian democracy', 'Social conservatism', 'Anti-corruption'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives of Puerto Rico', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
      { chamber: 'Senate of Puerto Rico', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' },
    ],
    results: [{ election: '2024 Puerto Rican general election', date: '2024-11-05', voteShare: 6.42, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Puerto_Rican_general_election' }],
    website: 'https://www.proyectodignidad.org/', wikipedia: 'https://en.wikipedia.org/wiki/Proyecto_Dignidad', qid: 'Q85876642',
  },
  {
    id: 'pr-mvc', country: 'PR', nativeName: 'Movimiento Victoria Ciudadana', englishName: "Citizens' Victory Movement",
    abbreviation: 'MVC', color: '#E8B800', founded: '2019', position: 'left',
    ideologies: ['Progressivism', 'Anti-corruption', 'Democratic socialism', 'Anti-colonialism'],
    website: 'https://www.mvcpr.org/', wikipedia: 'https://en.wikipedia.org/wiki/Movimiento_Victoria_Ciudadana', qid: 'Q85875231',
  },
  {
    id: 'pr-ppt', country: 'PR', nativeName: 'Partido del Pueblo Trabajador', englishName: "Working People's Party",
    abbreviation: 'PPT', color: '#7E22CE', founded: '2010', position: 'left',
    ideologies: ['Socialism', 'Progressivism', 'Labourism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Working_People%27s_Party_of_Puerto_Rico', qid: 'Q8034926',
  },
  {
    id: 'pr-mst', country: 'PR', nativeName: 'Movimiento Socialista de Trabajadores', englishName: "Socialist Workers' Movement",
    abbreviation: 'MST', color: '#B91C1C', founded: '1982', position: 'far-left',
    ideologies: ['Socialism', 'Puerto Rican independence', 'Marxism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Workers_Movement_(Puerto_Rico)', qid: 'Q7551756',
  },
  {
    id: 'pr-minh', country: 'PR', nativeName: 'Movimiento Independentista Nacional Hostosiano', englishName: 'Hostosian National Independence Movement',
    abbreviation: 'MINH', color: '#15803D', founded: '2004', position: 'left',
    ideologies: ['Puerto Rican independence', 'Left-wing nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Hostosian_National_Independence_Movement', qid: 'Q5909645',
  },
  {
    id: 'pr-pcpr', country: 'PR', nativeName: 'Partido Comunista de Puerto Rico', englishName: 'Communist Party of Puerto Rico',
    abbreviation: 'PCPR', color: '#CC0000', founded: '2010', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Puerto Rican independence'],
    wikipedia: 'https://en.wikipedia.org/wiki/Puerto_Rican_Communist_Party',
  },
  {
    id: 'pr-dem', country: 'PR', nativeName: 'Democratic Party of Puerto Rico', abbreviation: 'DPPR',
    color: '#0015BC', position: 'centre-left', ideologies: ['Modern liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_of_Puerto_Rico',
  },
  {
    id: 'pr-gop', country: 'PR', nativeName: 'Republican Party of Puerto Rico', abbreviation: 'RPPR',
    color: '#E81B23', position: 'right', ideologies: ['Conservatism', 'Puerto Rican statehood'],
    wikipedia: 'https://en.wikipedia.org/wiki/Republican_Party_of_Puerto_Rico',
  },
];

// ============================================================================
// 4. CANADIAN PROVINCIAL & TERRITORIAL PARTIES (ALL 13 PROVINCES & TERRITORIES)
// ============================================================================
const CA_PROVINCIAL = [
  // --- ALBERTA (CA-AB) ---
  { id: 'ca-ab-ucp', country: 'CA', regions: ['CA-AB'], nativeName: 'United Conservative Party', abbreviation: 'UCP', color: '#0C4A6E', founded: '2017', position: 'right', ideologies: ['Conservatism', 'Economic liberalism', 'Social conservatism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Alberta', seats: 49, checkedAt: VERIFIED }], results: [{ election: '2023 Alberta general election', date: '2023-05-29', voteShare: 52.63, seats: 49 }], website: 'https://www.unitedconservative.ca/', wikipedia: 'https://en.wikipedia.org/wiki/United_Conservative_Party', qid: 'Q33199562' },
  { id: 'ca-ab-ndp', country: 'CA', regions: ['CA-AB'], nativeName: 'Alberta New Democratic Party', abbreviation: 'ANDP', color: '#F37021', founded: '1962', position: 'centre-left', ideologies: ['Social democracy', 'Progressivism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Alberta', seats: 38, checkedAt: VERIFIED }], results: [{ election: '2023 Alberta general election', date: '2023-05-29', voteShare: 44.05, seats: 38 }], website: 'https://www.albertandp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Alberta_New_Democratic_Party', qid: 'Q2095515' },
  { id: 'ca-ab-green', country: 'CA', regions: ['CA-AB'], nativeName: 'Green Party of Alberta', abbreviation: 'GPA', color: '#3D9B35', founded: '2011', position: 'centre-left', ideologies: ['Green politics'], results: [{ election: '2023 Alberta general election', date: '2023-05-29', voteShare: 0.76, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Alberta' },
  { id: 'ca-ab-ap', country: 'CA', regions: ['CA-AB'], nativeName: 'Alberta Party', abbreviation: 'AP', color: '#0095D9', founded: '1985', position: 'centre', ideologies: ['Centrism', 'Social liberalism'], results: [{ election: '2023 Alberta general election', date: '2023-05-29', voteShare: 0.72, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Alberta_Party' },
  { id: 'ca-ab-lib', country: 'CA', regions: ['CA-AB'], nativeName: 'Alberta Liberal Party', abbreviation: 'ALP', color: '#D71920', founded: '1905', position: 'centre', ideologies: ['Liberalism'], results: [{ election: '2023 Alberta general election', date: '2023-05-29', voteShare: 0.24, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Alberta_Liberal_Party' },
  { id: 'ca-ab-ipa', country: 'CA', regions: ['CA-AB'], nativeName: 'Independence Party of Alberta', abbreviation: 'IPA', color: '#1E3A8A', founded: '2019', position: 'right', ideologies: ['Alberta separatism', 'Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Independence_Party_of_Alberta' },
  { id: 'ca-ab-wlc', country: 'CA', regions: ['CA-AB'], nativeName: 'Wildrose Loyalty Coalition', abbreviation: 'WLC', color: '#166534', founded: '2023', position: 'right', ideologies: ['Conservatism', 'Alberta separatism'], wikipedia: 'https://en.wikipedia.org/wiki/Wildrose_Loyalty_Coalition' },
  { id: 'ca-ab-sm', country: 'CA', regions: ['CA-AB'], nativeName: 'Solidarity Movement of Alberta', abbreviation: 'SMA', color: '#7C3AED', founded: '2023', position: 'right', ideologies: ['Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Solidarity_Movement_of_Alberta' },
  { id: 'ca-ab-rp', country: 'CA', regions: ['CA-AB'], nativeName: 'Republican Party of Alberta', abbreviation: 'RPA', color: '#991B1B', founded: '2022', position: 'right', ideologies: ['Alberta separatism', 'Conservatism'] },
  { id: 'ca-ab-comm', country: 'CA', regions: ['CA-AB'], nativeName: 'Communist Party – Alberta', abbreviation: 'CP-AB', color: '#CC0000', founded: '1930', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'], wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_%E2%80%93_Alberta' },
  { id: 'ca-ab-prolife', country: 'CA', regions: ['CA-AB'], nativeName: 'Pro-Life Alberta Political Association', abbreviation: 'PAPA', color: '#6B21A8', founded: '2017', position: 'right', ideologies: ['Social conservatism'] },

  // --- BRITISH COLUMBIA (CA-BC) ---
  { id: 'ca-bc-ndp', country: 'CA', regions: ['CA-BC'], nativeName: 'British Columbia New Democratic Party', abbreviation: 'BC NDP', color: '#F37021', founded: '1961', position: 'centre-left', ideologies: ['Social democracy', 'Progressivism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of British Columbia', seats: 47, checkedAt: VERIFIED }], results: [{ election: '2024 British Columbia general election', date: '2024-10-19', voteShare: 44.87, seats: 47 }], website: 'https://www.bcndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/British_Columbia_New_Democratic_Party', qid: 'Q1631090' },
  { id: 'ca-bc-con', country: 'CA', regions: ['CA-BC'], nativeName: 'Conservative Party of British Columbia', abbreviation: 'BC Con', color: '#1A4782', founded: '1903', position: 'right', ideologies: ['Conservatism', 'Right-wing populism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of British Columbia', seats: 44, checkedAt: VERIFIED }], results: [{ election: '2024 British Columbia general election', date: '2024-10-19', voteShare: 43.27, seats: 44 }], website: 'https://www.conservativebc.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_British_Columbia', qid: 'Q2994417' },
  { id: 'ca-bc-green', country: 'CA', regions: ['CA-BC'], nativeName: 'Green Party of British Columbia', abbreviation: 'BC Green', color: '#3D9B35', founded: '1983', position: 'centre-left', ideologies: ['Green politics', 'Environmentalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of British Columbia', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2024 British Columbia general election', date: '2024-10-19', voteShare: 8.24, seats: 2 }], website: 'https://www.bcgreens.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_British_Columbia', qid: 'Q1544711' },
  { id: 'ca-bc-freedom', country: 'CA', regions: ['CA-BC'], nativeName: 'Freedom Party of British Columbia', abbreviation: 'FPBC', color: '#4B5563', founded: '2001', position: 'right', ideologies: ['Right-libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Party_of_British_Columbia' },
  { id: 'ca-bc-lib', country: 'CA', regions: ['CA-BC'], nativeName: 'Libertarian Party of British Columbia', abbreviation: 'BC Lib', color: '#F5C400', founded: '1986', position: 'centre-right', ideologies: ['Libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/British_Columbia_Libertarian_Party' },
  { id: 'ca-bc-comm', country: 'CA', regions: ['CA-BC'], nativeName: 'Communist Party of British Columbia', abbreviation: 'CPBC', color: '#CC0000', founded: '1945', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'], wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_British_Columbia' },
  { id: 'ca-bc-chp', country: 'CA', regions: ['CA-BC'], nativeName: 'Christian Heritage Party of British Columbia', abbreviation: 'CHP-BC', color: '#800080', founded: '1991', position: 'right', ideologies: ['Social conservatism'] },
  { id: 'ca-bc-united', country: 'CA', regions: ['CA-BC'], nativeName: 'BC United', abbreviation: 'BCU', formerNames: ['British Columbia Liberal Party'], color: '#0284C7', founded: '1903', position: 'centre-right', ideologies: ['Liberalism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/BC_United' },

  // --- MANITOBA (CA-MB) ---
  { id: 'ca-mb-ndp', country: 'CA', regions: ['CA-MB'], nativeName: 'New Democratic Party of Manitoba', abbreviation: 'MB NDP', color: '#F37021', founded: '1961', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Manitoba', seats: 34, checkedAt: VERIFIED }], results: [{ election: '2023 Manitoba general election', date: '2023-10-03', voteShare: 45.63, seats: 34 }], website: 'https://www.mbndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/New_Democratic_Party_of_Manitoba' },
  { id: 'ca-mb-pc', country: 'CA', regions: ['CA-MB'], nativeName: 'Progressive Conservative Party of Manitoba', abbreviation: 'MB PC', color: '#1A4782', founded: '1882', position: 'centre-right', ideologies: ['Conservatism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Manitoba', seats: 22, checkedAt: VERIFIED }], results: [{ election: '2023 Manitoba general election', date: '2023-10-03', voteShare: 41.86, seats: 22 }], website: 'https://www.pcmanitoba.com/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_Manitoba' },
  { id: 'ca-mb-lib', country: 'CA', regions: ['CA-MB'], nativeName: 'Manitoba Liberal Party', abbreviation: 'MLP', color: '#D71920', founded: '1870', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Manitoba', seats: 1, checkedAt: VERIFIED }], results: [{ election: '2023 Manitoba general election', date: '2023-10-03', voteShare: 10.63, seats: 1 }], website: 'https://www.manitobaliberals.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Manitoba_Liberal_Party' },
  { id: 'ca-mb-green', country: 'CA', regions: ['CA-MB'], nativeName: 'Green Party of Manitoba', abbreviation: 'GPM', color: '#3D9B35', founded: '1998', position: 'centre-left', ideologies: ['Green politics'], results: [{ election: '2023 Manitoba general election', date: '2023-10-03', voteShare: 0.74, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Manitoba' },
  { id: 'ca-mb-keystone', country: 'CA', regions: ['CA-MB'], nativeName: 'Keystone Party of Manitoba', abbreviation: 'KP', color: '#047857', founded: '2022', position: 'right', ideologies: ['Conservatism', 'Right-libertarianism'], results: [{ election: '2023 Manitoba general election', date: '2023-10-03', voteShare: 0.76, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Keystone_Party' },
  { id: 'ca-mb-comm', country: 'CA', regions: ['CA-MB'], nativeName: 'Communist Party of Canada – Manitoba', abbreviation: 'CP-MB', color: '#CC0000', founded: '1921', position: 'far-left', ideologies: ['Communism'], wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Canada_%E2%80%93_Manitoba' },

  // --- NEW BRUNSWICK (CA-NB) ---
  { id: 'ca-nb-lib', country: 'CA', regions: ['CA-NB'], nativeName: 'New Brunswick Liberal Association', abbreviation: 'NB Lib', color: '#D71920', founded: '1883', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of New Brunswick', seats: 31, checkedAt: VERIFIED }], results: [{ election: '2024 New Brunswick general election', date: '2024-10-21', voteShare: 48.24, seats: 31 }], website: 'https://nbliberal.ca/', wikipedia: 'https://en.wikipedia.org/wiki/New_Brunswick_Liberal_Association' },
  { id: 'ca-nb-pc', country: 'CA', regions: ['CA-NB'], nativeName: 'Progressive Conservative Party of New Brunswick', abbreviation: 'NB PC', color: '#1A4782', founded: '1882', position: 'centre-right', ideologies: ['Conservatism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of New Brunswick', seats: 16, checkedAt: VERIFIED }], results: [{ election: '2024 New Brunswick general election', date: '2024-10-21', voteShare: 35.04, seats: 16 }], website: 'https://www.pcnb.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_New_Brunswick' },
  { id: 'ca-nb-green', country: 'CA', regions: ['CA-NB'], nativeName: 'Green Party of New Brunswick', abbreviation: 'NB Green', color: '#3D9B35', founded: '2008', position: 'centre-left', ideologies: ['Green politics'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of New Brunswick', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2024 New Brunswick general election', date: '2024-10-21', voteShare: 13.76, seats: 2 }], website: 'https://www.greenpartynb.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_New_Brunswick' },
  { id: 'ca-nb-ndp', country: 'CA', regions: ['CA-NB'], nativeName: 'New Brunswick New Democratic Party', abbreviation: 'NB NDP', color: '#F37021', founded: '1962', position: 'centre-left', ideologies: ['Social democracy'], results: [{ election: '2024 New Brunswick general election', date: '2024-10-21', voteShare: 1.31, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/New_Brunswick_New_Democratic_Party' },
  { id: 'ca-nb-pa', country: 'CA', regions: ['CA-NB'], nativeName: "People's Alliance of New Brunswick", abbreviation: 'PANB', color: '#442D7B', founded: '2010', position: 'right', ideologies: ['Populism', 'Conservatism'], results: [{ election: '2024 New Brunswick general election', date: '2024-10-21', voteShare: 0.89, seats: 0 }], wikipedia: "https://en.wikipedia.org/wiki/People%27s_Alliance_of_New_Brunswick" },
  { id: 'ca-nb-libt', country: 'CA', regions: ['CA-NB'], nativeName: 'Libertarian Party of New Brunswick', abbreviation: 'LPNB', color: '#F5C400', founded: '2024', position: 'centre-right', ideologies: ['Libertarianism'] },

  // --- NEWFOUNDLAND AND LABRADOR (CA-NL) ---
  { id: 'ca-nl-lib', country: 'CA', regions: ['CA-NL'], nativeName: 'Liberal Party of Newfoundland and Labrador', abbreviation: 'NL Lib', color: '#D71920', founded: '1949', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Newfoundland and Labrador House of Assembly', seats: 22, checkedAt: VERIFIED }], results: [{ election: '2021 Newfoundland and Labrador general election', date: '2021-03-25', voteShare: 48.24, seats: 22 }], website: 'https://nlliberals.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Liberal_Party_of_Newfoundland_and_Labrador' },
  { id: 'ca-nl-pc', country: 'CA', regions: ['CA-NL'], nativeName: 'Progressive Conservative Party of Newfoundland and Labrador', abbreviation: 'NL PC', color: '#1A4782', founded: '1949', position: 'centre-right', ideologies: ['Conservatism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Newfoundland and Labrador House of Assembly', seats: 13, checkedAt: VERIFIED }], results: [{ election: '2021 Newfoundland and Labrador general election', date: '2021-03-25', voteShare: 38.80, seats: 13 }], website: 'https://pcnl.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_Newfoundland_and_Labrador' },
  { id: 'ca-nl-ndp', country: 'CA', regions: ['CA-NL'], nativeName: 'Newfoundland and Labrador New Democratic Party', abbreviation: 'NL NDP', color: '#F37021', founded: '1961', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Newfoundland and Labrador House of Assembly', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2021 Newfoundland and Labrador general election', date: '2021-03-25', voteShare: 8.02, seats: 2 }], website: 'https://nlndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Newfoundland_and_Labrador_New_Democratic_Party' },
  { id: 'ca-nl-alliance', country: 'CA', regions: ['CA-NL'], nativeName: 'NL Alliance', abbreviation: 'NLA', color: '#0D9488', founded: '2018', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/NL_Alliance' },

  // --- NOVA SCOTIA (CA-NS) ---
  { id: 'ca-ns-pc', country: 'CA', regions: ['CA-NS'], nativeName: 'Progressive Conservative Association of Nova Scotia', abbreviation: 'NS PC', color: '#1A4782', founded: '1867', position: 'centre-right', ideologies: ['Red Toryism', 'Conservatism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Nova Scotia House of Assembly', seats: 43, checkedAt: VERIFIED }], results: [{ election: '2024 Nova Scotia general election', date: '2024-11-26', voteShare: 52.53, seats: 43 }], website: 'https://pcpartyns.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Association_of_Nova_Scotia' },
  { id: 'ca-ns-ndp', country: 'CA', regions: ['CA-NS'], nativeName: 'Nova Scotia New Democratic Party', abbreviation: 'NS NDP', color: '#F37021', founded: '1961', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Nova Scotia House of Assembly', seats: 9, checkedAt: VERIFIED }], results: [{ election: '2024 Nova Scotia general election', date: '2024-11-26', voteShare: 22.15, seats: 9 }], website: 'https://www.nsndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Nova_Scotia_New_Democratic_Party' },
  { id: 'ca-ns-lib', country: 'CA', regions: ['CA-NS'], nativeName: 'Nova Scotia Liberal Party', abbreviation: 'NS Lib', color: '#D71920', founded: '1867', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Nova Scotia House of Assembly', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2024 Nova Scotia general election', date: '2024-11-26', voteShare: 22.71, seats: 2 }], website: 'https://liberal.ns.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Nova_Scotia_Liberal_Party' },
  { id: 'ca-ns-green', country: 'CA', regions: ['CA-NS'], nativeName: 'Green Party of Nova Scotia', abbreviation: 'GPNS', color: '#3D9B35', founded: '2006', position: 'centre-left', ideologies: ['Green politics'], results: [{ election: '2024 Nova Scotia general election', date: '2024-11-26', voteShare: 0.77, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Nova_Scotia' },
  { id: 'ca-ns-atlantica', country: 'CA', regions: ['CA-NS'], nativeName: 'Atlantica Party', abbreviation: 'ATL', color: '#0369A1', founded: '2006', position: 'right', ideologies: ['Fiscal conservatism', 'Libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Atlantica_Party' },

  // --- ONTARIO (CA-ON) ---
  { id: 'ca-on-pc', country: 'CA', regions: ['CA-ON'], nativeName: 'Progressive Conservative Party of Ontario', abbreviation: 'ON PC', color: '#1A4782', founded: '1854', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Ontario', seats: 80, checkedAt: VERIFIED }], results: [{ election: '2025 Ontario general election', date: '2025-02-27', voteShare: 42.97, seats: 80 }], website: 'https://ontariopc.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_Ontario', qid: 'Q1856962' },
  { id: 'ca-on-ndp', country: 'CA', regions: ['CA-ON'], nativeName: 'Ontario New Democratic Party', abbreviation: 'ONDP', color: '#F37021', founded: '1961', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Ontario', seats: 27, checkedAt: VERIFIED }], results: [{ election: '2025 Ontario general election', date: '2025-02-27', voteShare: 18.55, seats: 27 }], website: 'https://www.ontariondp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Ontario_New_Democratic_Party', qid: 'Q1414184' },
  { id: 'ca-on-lib', country: 'CA', regions: ['CA-ON'], nativeName: 'Ontario Liberal Party', abbreviation: 'OLP', color: '#D71920', founded: '1857', position: 'centre', ideologies: ['Liberalism', 'Social liberalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Ontario', seats: 14, checkedAt: VERIFIED }], results: [{ election: '2025 Ontario general election', date: '2025-02-27', voteShare: 29.95, seats: 14 }], website: 'https://ontarioliberal.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Ontario_Liberal_Party', qid: 'Q1465827' },
  { id: 'ca-on-green', country: 'CA', regions: ['CA-ON'], nativeName: 'Green Party of Ontario', abbreviation: 'GPO', color: '#3D9B35', founded: '1983', position: 'centre-left', ideologies: ['Green politics'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Ontario', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2025 Ontario general election', date: '2025-02-27', voteShare: 4.83, seats: 2 }], website: 'https://gpo.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Ontario', qid: 'Q1544714' },
  { id: 'ca-on-newblue', country: 'CA', regions: ['CA-ON'], nativeName: 'New Blue Party of Ontario', abbreviation: 'NBPO', color: '#0284C7', founded: '2020', position: 'right', ideologies: ['Right-wing populism', 'Conservatism'], results: [{ election: '2025 Ontario general election', date: '2025-02-27', voteShare: 1.60, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/New_Blue_Party_of_Ontario' },
  { id: 'ca-on-ontarioparty', country: 'CA', regions: ['CA-ON'], nativeName: 'Ontario Party', abbreviation: 'OP', color: '#1E40AF', founded: '2018', position: 'right', ideologies: ['Social conservatism', 'Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Ontario_Party' },
  { id: 'ca-on-libt', country: 'CA', regions: ['CA-ON'], nativeName: 'Ontario Libertarian Party', abbreviation: 'OLib', color: '#F5C400', founded: '1975', position: 'centre-right', ideologies: ['Libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Ontario_Libertarian_Party' },
  { id: 'ca-on-freedom', country: 'CA', regions: ['CA-ON'], nativeName: 'Freedom Party of Ontario', abbreviation: 'FPO', color: '#4B5563', founded: '1984', position: 'right', ideologies: ['Objectivism', 'Right-libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Party_of_Ontario' },
  { id: 'ca-on-nota', country: 'CA', regions: ['CA-ON'], nativeName: 'None of the Above Direct Democracy Party', abbreviation: 'NOTA', color: '#64748B', founded: '2014', position: 'syncretic', ideologies: ['Direct democracy'], wikipedia: 'https://en.wikipedia.org/wiki/None_of_the_Above_Direct_Democracy_Party' },
  { id: 'ca-on-comm', country: 'CA', regions: ['CA-ON'], nativeName: 'Communist Party of Canada (Ontario)', abbreviation: 'CP-ON', color: '#CC0000', founded: '1940', position: 'far-left', ideologies: ['Communism'], wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Canada_(Ontario)' },
  { id: 'ca-on-northern', country: 'CA', regions: ['CA-ON'], nativeName: 'Northern Ontario Party', abbreviation: 'NOP', color: '#0F766E', founded: '1977', position: 'syncretic', ideologies: ['Regionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Northern_Ontario_Party' },
  { id: 'ca-on-fcp', country: 'CA', regions: ['CA-ON'], nativeName: 'Family Coalition Party of Ontario', abbreviation: 'FCP', color: '#6B21A8', founded: '1987', position: 'right', ideologies: ['Social conservatism'] },

  // --- PRINCE EDWARD ISLAND (CA-PE) ---
  { id: 'ca-pe-pc', country: 'CA', regions: ['CA-PE'], nativeName: 'Progressive Conservative Party of Prince Edward Island', abbreviation: 'PEI PC', color: '#1A4782', founded: '1851', position: 'centre-right', ideologies: ['Conservatism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Prince Edward Island', seats: 22, checkedAt: VERIFIED }], results: [{ election: '2023 Prince Edward Island general election', date: '2023-04-03', voteShare: 55.92, seats: 22 }], website: 'https://peipc.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_Prince_Edward_Island' },
  { id: 'ca-pe-lib', country: 'CA', regions: ['CA-PE'], nativeName: 'Liberal Party of Prince Edward Island', abbreviation: 'PEI Lib', color: '#D71920', founded: '1851', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Prince Edward Island', seats: 3, checkedAt: VERIFIED }], results: [{ election: '2023 Prince Edward Island general election', date: '2023-04-03', voteShare: 17.20, seats: 3 }], website: 'https://www.liberalpei.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Liberal_Party_of_Prince_Edward_Island' },
  { id: 'ca-pe-green', country: 'CA', regions: ['CA-PE'], nativeName: 'Green Party of Prince Edward Island', abbreviation: 'PEI Green', color: '#3D9B35', founded: '2005', position: 'centre-left', ideologies: ['Green politics'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Prince Edward Island', seats: 2, checkedAt: VERIFIED }], results: [{ election: '2023 Prince Edward Island general election', date: '2023-04-03', voteShare: 21.57, seats: 2 }], website: 'https://www.peigreens.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Prince_Edward_Island' },
  { id: 'ca-pe-ndp', country: 'CA', regions: ['CA-PE'], nativeName: 'New Democratic Party of Prince Edward Island', abbreviation: 'PEI NDP', color: '#F37021', founded: '1962', position: 'centre-left', ideologies: ['Social democracy'], results: [{ election: '2023 Prince Edward Island general election', date: '2023-04-03', voteShare: 4.50, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/New_Democratic_Party_of_Prince_Edward_Island' },
  { id: 'ca-pe-island', country: 'CA', regions: ['CA-PE'], nativeName: 'Island Party of Prince Edward Island', abbreviation: 'IP', color: '#0369A1', founded: '2022', position: 'right', ideologies: ['Populism'] },

  // --- QUEBEC (CA-QC) ---
  { id: 'ca-qc-caq', country: 'CA', regions: ['CA-QC'], nativeName: 'Coalition Avenir Québec', abbreviation: 'CAQ', color: '#00A6E2', founded: '2011', position: 'centre-right', ideologies: ['Quebec nationalism', 'Autonomism', 'Conservatism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'National Assembly of Quebec', seats: 90, checkedAt: VERIFIED }], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 40.98, seats: 90 }], website: 'https://coalitionavenirquebec.org/', wikipedia: 'https://en.wikipedia.org/wiki/Coalition_Avenir_Qu%C3%A9bec', qid: 'Q1104215' },
  { id: 'ca-qc-plq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti libéral du Québec', englishName: 'Quebec Liberal Party', abbreviation: 'PLQ', color: '#ED1B2E', founded: '1867', position: 'centre', ideologies: ['Federalism', 'Liberalism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'National Assembly of Quebec', seats: 21, checkedAt: VERIFIED }], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 14.37, seats: 21 }], website: 'https://plq.org/', wikipedia: 'https://en.wikipedia.org/wiki/Quebec_Liberal_Party', qid: 'Q1135886' },
  { id: 'ca-qc-qs', country: 'CA', regions: ['CA-QC'], nativeName: 'Québec solidaire', abbreviation: 'QS', color: '#FF5605', founded: '2006', position: 'left', ideologies: ['Democratic socialism', 'Quebec sovereignty', 'Eco-socialism', 'Feminism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'National Assembly of Quebec', seats: 11, checkedAt: VERIFIED }], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 15.43, seats: 11 }], website: 'https://quebecsolidaire.net/', wikipedia: 'https://en.wikipedia.org/wiki/Qu%C3%A9bec_solidaire', qid: 'Q1577807' },
  { id: 'ca-qc-pq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti Québécois', abbreviation: 'PQ', color: '#004C9D', founded: '1968', position: 'centre-left', ideologies: ['Quebec sovereignty', 'Quebec nationalism', 'Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'National Assembly of Quebec', seats: 3, checkedAt: VERIFIED }], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 14.61, seats: 3 }], website: 'https://pq.org/', wikipedia: 'https://en.wikipedia.org/wiki/Parti_Qu%C3%A9b%C3%A9cois', qid: 'Q951197' },
  { id: 'ca-qc-pcq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti conservateur du Québec', englishName: 'Conservative Party of Quebec', abbreviation: 'PCQ', color: '#1E3A8A', founded: '2009', position: 'right', ideologies: ['Conservatism', 'Right-libertarianism', 'Fiscal conservatism'], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 12.91, seats: 0 }], website: 'https://www.conservateur.quebec/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_Quebec', qid: 'Q3366341' },
  { id: 'ca-qc-pvq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti vert du Québec', englishName: 'Green Party of Quebec', abbreviation: 'PVQ', color: '#3D9B35', founded: '2001', position: 'left', ideologies: ['Green politics', 'Eco-socialism'], results: [{ election: '2022 Quebec general election', date: '2022-10-03', voteShare: 0.76, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Quebec' },
  { id: 'ca-qc-canadian', country: 'CA', regions: ['CA-QC'], nativeName: 'Canadian Party of Quebec', abbreviation: 'CaPQ', color: '#DC2626', founded: '2022', position: 'centre', ideologies: ['Federalism', 'Minority rights'], wikipedia: 'https://en.wikipedia.org/wiki/Canadian_Party_of_Quebec' },
  { id: 'ca-qc-climat', country: 'CA', regions: ['CA-QC'], nativeName: 'Climat Québec', abbreviation: 'CQ', color: '#15803D', founded: '2021', position: 'centre-left', ideologies: ['Green politics', 'Quebec sovereignty'], wikipedia: 'https://en.wikipedia.org/wiki/Climat_Qu%C3%A9bec' },
  { id: 'ca-qc-pcq-comm', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti communiste du Québec', englishName: 'Communist Party of Quebec', abbreviation: 'PCQ-C', color: '#CC0000', founded: '1965', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'], wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Quebec' },
  { id: 'ca-qc-pmlq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti marxiste-léniniste du Québec', englishName: 'Marxist–Leninist Party of Quebec', abbreviation: 'PMLQ', color: '#A50021', founded: '1970', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'], wikipedia: 'https://en.wikipedia.org/wiki/Marxist%E2%80%93Leninist_Party_of_Quebec' },
  { id: 'ca-qc-gs', country: 'CA', regions: ['CA-QC'], nativeName: 'Gauche socialiste', abbreviation: 'GS', color: '#B91C1C', founded: '1982', position: 'far-left', ideologies: ['Trotskyism', 'Eco-socialism', 'Quebec sovereignty'], internationalAffiliations: ['FI / Fourth International'], wikipedia: 'https://en.wikipedia.org/wiki/Gauche_socialiste_(Quebec)' },
  { id: 'ca-qc-klasbatalo', country: 'CA', regions: ['CA-QC'], nativeName: 'Klasbatalo', abbreviation: 'KLAS', color: '#991B1B', founded: '2014', position: 'far-left', ideologies: ['Left communism', 'Communism'], internationalAffiliations: ['ICT / Internationalist Communist Tendency'] },
  { id: 'ca-qc-blocmt', country: 'CA', regions: ['CA-QC'], nativeName: 'Bloc Montréal', abbreviation: 'BM', color: '#2563EB', founded: '2022', position: 'centre', ideologies: ['Federalism', 'Regionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Bloc_Montr%C3%A9al' },
  { id: 'ca-qc-un', country: 'CA', regions: ['CA-QC'], nativeName: 'Union Nationale', abbreviation: 'UN', color: '#1E3A8A', founded: '2020', position: 'right', ideologies: ['Quebec nationalism', 'Conservatism'] },

  // --- SASKATCHEWAN (CA-SK) ---
  { id: 'ca-sk-sask', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan Party', abbreviation: 'SKP', color: '#006837', founded: '1997', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Saskatchewan', seats: 34, checkedAt: VERIFIED }], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 52.27, seats: 34 }], website: 'https://www.saskparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_Party', qid: 'Q2146936' },
  { id: 'ca-sk-ndp', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan New Democratic Party', abbreviation: 'SK NDP', color: '#F37021', founded: '1967', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Saskatchewan', seats: 27, checkedAt: VERIFIED }], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 40.37, seats: 27 }], website: 'https://www.saskndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_New_Democratic_Party' },
  { id: 'ca-sk-united', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan United Party', abbreviation: 'SUP', color: '#0F766E', founded: '2022', position: 'right', ideologies: ['Right-wing populism', 'Social conservatism'], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 3.90, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_United_Party' },
  { id: 'ca-sk-green', country: 'CA', regions: ['CA-SK'], nativeName: 'Green Party of Saskatchewan', abbreviation: 'GPS', color: '#3D9B35', founded: '1998', position: 'centre-left', ideologies: ['Green politics'], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 1.80, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Saskatchewan' },
  { id: 'ca-sk-pc', country: 'CA', regions: ['CA-SK'], nativeName: 'Progressive Conservative Party of Saskatchewan', abbreviation: 'SK PC', color: '#1A4782', founded: '1912', position: 'centre-right', ideologies: ['Conservatism'], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 0.96, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Conservative_Party_of_Saskatchewan' },
  { id: 'ca-sk-buffalo', country: 'CA', regions: ['CA-SK'], nativeName: 'Buffalo Party of Saskatchewan', abbreviation: 'BPS', color: '#92400E', founded: '2020', position: 'right', ideologies: ['Western alienation', 'Right-wing populism'], results: [{ election: '2024 Saskatchewan general election', date: '2024-10-28', voteShare: 0.72, seats: 0 }], wikipedia: 'https://en.wikipedia.org/wiki/Buffalo_Party_of_Saskatchewan' },
  { id: 'ca-sk-progress', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan Progress Party', abbreviation: 'SPP', formerNames: ['Saskatchewan Liberal Party'], color: '#D71920', founded: '1905', position: 'centre', ideologies: ['Liberalism'], wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_Progress_Party' },

  // --- YUKON (CA-YT) ---
  { id: 'ca-yt-yp', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon Party', abbreviation: 'YP', color: '#1A4782', founded: '1978', position: 'centre-right', ideologies: ['Conservatism'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Yukon Legislative Assembly', seats: 8, checkedAt: VERIFIED }], results: [{ election: '2021 Yukon general election', date: '2021-04-12', voteShare: 39.32, seats: 8 }], website: 'https://www.yukonparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Yukon_Party' },
  { id: 'ca-yt-lib', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon Liberal Party', abbreviation: 'YLP', color: '#D71920', founded: '1978', position: 'centre', ideologies: ['Liberalism'], governmentRole: 'government', parliamentaryRepresentation: [{ chamber: 'Yukon Legislative Assembly', seats: 8, checkedAt: VERIFIED }], results: [{ election: '2021 Yukon general election', date: '2021-04-12', voteShare: 32.37, seats: 8 }], website: 'https://www.ylp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Yukon_Liberal_Party' },
  { id: 'ca-yt-ndp', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon New Democratic Party', abbreviation: 'YT NDP', color: '#F37021', founded: '1978', position: 'centre-left', ideologies: ['Social democracy'], governmentRole: 'opposition', parliamentaryRepresentation: [{ chamber: 'Yukon Legislative Assembly', seats: 3, checkedAt: VERIFIED }], results: [{ election: '2021 Yukon general election', date: '2021-04-12', voteShare: 28.17, seats: 3 }], website: 'https://www.yukonndp.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Yukon_New_Democratic_Party' },
  { id: 'ca-yt-freedom', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon Freedom Party', abbreviation: 'YFP', color: '#4B5563', founded: '2021', position: 'right', ideologies: ['Right-libertarianism'] },

  // --- NORTHWEST TERRITORIES & NUNAVUT (CA-NT, CA-NU) ---
  // Note: NT and NU legislatures operate on non-partisan consensus government, while federal parties contest federal ridings.
  { id: 'ca-nt-consensus', country: 'CA', regions: ['CA-NT'], nativeName: 'Consensus Government (NWT)', abbreviation: 'NWT-CG', color: '#0369A1', position: 'centre', ideologies: ['Non-partisan democracy', 'Consensus democracy'], parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of the Northwest Territories', seats: 19, checkedAt: VERIFIED }], wikipedia: 'https://en.wikipedia.org/wiki/Consensus_government_in_Canada' },
  { id: 'ca-nu-consensus', country: 'CA', regions: ['CA-NU'], nativeName: 'Consensus Government (Nunavut)', abbreviation: 'NU-CG', color: '#0284C7', position: 'centre', ideologies: ['Non-partisan democracy', 'Consensus democracy'], parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Nunavut', seats: 22, checkedAt: VERIFIED }], wikipedia: 'https://en.wikipedia.org/wiki/Consensus_government_in_Canada' },
];

// ============================================================================
// 5. DISTINCT US STATE-SPECIFIC PARTIES (ACROSS US STATES & DC)
//    Note: All 39 US national parties (regions: []) are ALSO available in every state!
// ============================================================================
const US_STATE_PARTIES = [
  // Alaska
  { id: 'us-ak-aip', country: 'US', regions: ['US-AK'], nativeName: 'Alaskan Independence Party', abbreviation: 'AIP', color: '#0369A1', founded: '1978', position: 'right', ideologies: ['Alaskan nationalism', 'Libertarian conservatism'], website: 'https://www.akip.org/', wikipedia: 'https://en.wikipedia.org/wiki/Alaskan_Independence_Party', qid: 'Q1434625' },
  // California
  { id: 'us-ca-aip', country: 'US', regions: ['US-CA'], nativeName: 'American Independent Party', abbreviation: 'AIP-CA', color: '#6D28D9', founded: '1967', position: 'far-right', ideologies: ['Paleoconservatism', 'Social conservatism'], website: 'https://www.aipca.org/', wikipedia: 'https://en.wikipedia.org/wiki/American_Independent_Party', qid: 'Q465067' },
  { id: 'us-ca-pfp', country: 'US', regions: ['US-CA'], nativeName: 'Peace and Freedom Party', abbreviation: 'PFP', color: '#DC2626', founded: '1967', position: 'far-left', ideologies: ['Socialism', 'Eco-socialism', 'Feminism'], website: 'https://www.peaceandfreedom.org/', wikipedia: 'https://en.wikipedia.org/wiki/Peace_and_Freedom_Party', qid: 'Q2586675' },
  { id: 'us-ca-cnp', country: 'US', regions: ['US-CA'], nativeName: 'California National Party', abbreviation: 'CNP', color: '#B45309', founded: '2015', position: 'centre-left', ideologies: ['Californian nationalism', 'Social democracy'], website: 'https://votecnp.org/', wikipedia: 'https://en.wikipedia.org/wiki/California_National_Party' },
  { id: 'us-ca-csp', country: 'US', regions: ['US-CA'], nativeName: 'Common Sense Party of California', abbreviation: 'CSP', color: '#0D9488', founded: '2019', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/Common_Sense_Party_of_California' },
  // Colorado
  { id: 'us-co-ac', country: 'US', regions: ['US-CO'], nativeName: 'Approval Voting Party', abbreviation: 'AVP', color: '#0284C7', founded: '2019', position: 'centre', ideologies: ['Electoral reform'], wikipedia: 'https://en.wikipedia.org/wiki/Approval_Voting_Party' },
  // Connecticut
  { id: 'us-ct-ind', country: 'US', regions: ['US-CT'], nativeName: 'Independent Party of Connecticut', abbreviation: 'IPC', color: '#475569', founded: '1999', position: 'centre', ideologies: ['Centrism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/Independent_Party_of_Connecticut' },
  // Delaware
  { id: 'us-de-ind', country: 'US', regions: ['US-DE'], nativeName: 'Independent Party of Delaware', abbreviation: 'IPOD', color: '#475569', founded: '2000', position: 'centre', ideologies: ['Centrism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/Independent_Party_of_Delaware' },
  // District of Columbia
  { id: 'us-dc-sgp', country: 'US', regions: ['US-DC'], nativeName: 'D.C. Statehood Green Party', abbreviation: 'DCSGP', color: '#17AA5C', founded: '1970', position: 'left', ideologies: ['Green politics', 'D.C. statehood', 'Progressivism'], website: 'https://www.dcstatehoodgreen.org/', wikipedia: 'https://en.wikipedia.org/wiki/D.C._Statehood_Green_Party' },
  // Florida
  { id: 'us-fl-ind', country: 'US', regions: ['US-FL'], nativeName: 'Independent Party of Florida', abbreviation: 'IPF', color: '#475569', founded: '1993', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/Independent_Party_of_Florida' },
  { id: 'us-fl-ecology', country: 'US', regions: ['US-FL'], nativeName: 'Ecology Party of Florida', abbreviation: 'EPF', color: '#15803D', founded: '2008', position: 'centre-left', ideologies: ['Environmentalism', 'Green politics'] },
  // Hawaii
  { id: 'us-hi-aloha', country: 'US', regions: ['US-HI'], nativeName: 'Aloha ʻĀina Party', abbreviation: 'AAP', color: '#0F766E', founded: '2015', position: 'syncretic', ideologies: ['Hawaiian sovereignty', 'Environmentalism'], wikipedia: 'https://en.wikipedia.org/wiki/Aloha_%CA%BB%C4%80ina_Party' },
  { id: 'us-hi-we', country: 'US', regions: ['US-HI'], nativeName: 'We the People (Hawaii)', abbreviation: 'WTP', color: '#7C3AED', founded: '2024', position: 'centre', ideologies: ['Populism'] },
  // Louisiana
  { id: 'us-la-ind', country: 'US', regions: ['US-LA'], nativeName: 'Independent Party of Louisiana', abbreviation: 'IPL', color: '#475569', founded: '2012', position: 'centre', ideologies: ['Centrism'] },
  // Maine
  { id: 'us-me-migp', country: 'US', regions: ['US-ME'], nativeName: 'Maine Green Independent Party', abbreviation: 'MGIP', color: '#17AA5C', founded: '1984', position: 'left', ideologies: ['Green politics', 'Progressivism'], website: 'https://www.mainegreens.org/', wikipedia: 'https://en.wikipedia.org/wiki/Maine_Green_Independent_Party' },
  // Maryland
  { id: 'us-md-bcp', country: 'US', regions: ['US-MD'], nativeName: 'Bread and Roses Party', abbreviation: 'BRP', color: '#DC2626', founded: '2018', position: 'left', ideologies: ['Democratic socialism'], wikipedia: 'https://en.wikipedia.org/wiki/Bread_and_Roses_Party' },
  // Massachusetts
  { id: 'us-ma-grp', country: 'US', regions: ['US-MA'], nativeName: 'Green-Rainbow Party', abbreviation: 'GRP', color: '#17AA5C', founded: '2002', position: 'left', ideologies: ['Green politics', 'Progressivism'], website: 'https://www.green-rainbow.org/', wikipedia: 'https://en.wikipedia.org/wiki/Green-Rainbow_Party' },
  { id: 'us-ma-uip', country: 'US', regions: ['US-MA'], nativeName: 'United Independent Party', abbreviation: 'UIP', color: '#2563EB', founded: '2014', position: 'centre', ideologies: ['Centrism', 'Social liberalism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/United_Independent_Party' },
  // Michigan
  { id: 'us-mi-wcp', country: 'US', regions: ['US-MI'], nativeName: 'Working Class Party', abbreviation: 'WCP', color: '#B91C1C', founded: '2016', position: 'far-left', ideologies: ['Socialism', 'Labourism'], website: 'https://www.workingclassfight.com/', wikipedia: 'https://en.wikipedia.org/wiki/Working_Class_Party_(United_States)' },
  { id: 'us-mi-ustp', country: 'US', regions: ['US-MI'], nativeName: 'U.S. Taxpayers Party of Michigan', abbreviation: 'USTPM', color: '#7E22CE', founded: '1992', position: 'far-right', ideologies: ['Paleoconservatism', 'Christian right'] },
  // Minnesota
  { id: 'us-mn-dfl', country: 'US', regions: ['US-MN'], nativeName: 'Minnesota Democratic–Farmer–Labor Party', abbreviation: 'DFL', color: '#0015BC', founded: '1944', position: 'centre-left', ideologies: ['Modern liberalism', 'Social liberalism', 'Agrarianism'], website: 'https://dfl.org/', wikipedia: 'https://en.wikipedia.org/wiki/Minnesota_Democratic%E2%80%93Farmer%E2%80%93Labor_Party', qid: 'Q1474623' },
  { id: 'us-mn-ip', country: 'US', regions: ['US-MN'], nativeName: 'Independence-Alliance Party of Minnesota', abbreviation: 'IPM', color: '#7C3AED', founded: '1992', position: 'centre', ideologies: ['Centrism', 'Populism'], wikipedia: 'https://en.wikipedia.org/wiki/Independence_Party_of_Minnesota' },
  { id: 'us-mn-lmn', country: 'US', regions: ['US-MN', 'US-NE', 'US-IA', 'US-NJ'], nativeName: 'Legal Marijuana Now Party', abbreviation: 'LMN', color: '#16A34A', founded: '1998', position: 'centre-left', ideologies: ['Cannabis legalization'], wikipedia: 'https://en.wikipedia.org/wiki/Legal_Marijuana_Now_Party' },
  { id: 'us-mn-glc', country: 'US', regions: ['US-MN'], nativeName: 'Grassroots–Legalize Cannabis Party', abbreviation: 'GLC', color: '#22C55E', founded: '2014', position: 'centre-left', ideologies: ['Cannabis legalization'], wikipedia: 'https://en.wikipedia.org/wiki/Grassroots%E2%80%93Legalize_Cannabis_Party' },
  // Nevada
  { id: 'us-nv-iap', country: 'US', regions: ['US-NV'], nativeName: 'Independent American Party of Nevada', abbreviation: 'IAPN', color: '#7E22CE', founded: '1967', position: 'right', ideologies: ['Paleoconservatism', 'Constitutionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Independent_American_Party_of_Nevada' },
  // New Hampshire
  { id: 'us-nh-fsp', country: 'US', regions: ['US-NH'], nativeName: 'Free State Project', abbreviation: 'FSP-NH', color: '#F59E0B', founded: '2001', position: 'right', ideologies: ['Libertarianism', 'Classical liberalism'], website: 'https://www.fsp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Free_State_Project' },
  // New Jersey
  { id: 'us-nj-mod', country: 'US', regions: ['US-NJ'], nativeName: 'Moderate Party of New Jersey', abbreviation: 'MPNJ', color: '#0284C7', founded: '2022', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/Moderate_Party_(New_Jersey)' },
  // New York
  { id: 'us-ny-con', country: 'US', regions: ['US-NY'], nativeName: 'Conservative Party of New York State', abbreviation: 'CPNYS', color: '#B91C1C', founded: '1962', position: 'right', ideologies: ['Conservatism', 'Social conservatism', 'Fiscal conservatism'], website: 'https://www.cpnys.org/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_New_York_State', qid: 'Q5163051' },
  { id: 'us-ny-ind', country: 'US', regions: ['US-NY'], nativeName: 'Independence Party of New York', abbreviation: 'IPNY', color: '#7C3AED', founded: '1991', position: 'centre', ideologies: ['Centrism', 'Populism'], wikipedia: 'https://en.wikipedia.org/wiki/Independence_Party_of_New_York' },
  // North Dakota
  { id: 'us-nd-demnpl', country: 'US', regions: ['US-ND'], nativeName: 'North Dakota Democratic–Nonpartisan League Party', abbreviation: 'Dem-NPL', color: '#0015BC', founded: '1956', position: 'centre-left', ideologies: ['Modern liberalism', 'Agrarianism'], website: 'https://demnpl.com/', wikipedia: 'https://en.wikipedia.org/wiki/North_Dakota_Democratic%E2%80%93Nonpartisan_League_Party', qid: 'Q7055066' },
  // Oregon
  { id: 'us-or-ipo', country: 'US', regions: ['US-OR'], nativeName: 'Independent Party of Oregon', abbreviation: 'IPO', color: '#475569', founded: '2007', position: 'centre', ideologies: ['Centrism', 'Populism'], website: 'https://www.indparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Independent_Party_of_Oregon' },
  { id: 'us-or-pgp', country: 'US', regions: ['US-OR'], nativeName: 'Pacific Green Party', abbreviation: 'PGP', color: '#17AA5C', founded: '1992', position: 'left', ideologies: ['Green politics', 'Progressivism'], website: 'https://www.pacificgreens.org/', wikipedia: 'https://en.wikipedia.org/wiki/Pacific_Green_Party' },
  { id: 'us-or-prog', country: 'US', regions: ['US-OR'], nativeName: 'Oregon Progressive Party', abbreviation: 'OPP', color: '#EA580C', founded: '2007', position: 'left', ideologies: ['Progressivism', 'Populism'], wikipedia: 'https://en.wikipedia.org/wiki/Oregon_Progressive_Party' },
  // Pennsylvania
  { id: 'us-pa-keystone', country: 'US', regions: ['US-PA'], nativeName: 'Keystone Party of Pennsylvania', abbreviation: 'KPP', color: '#0369A1', founded: '2021', position: 'centre-right', ideologies: ['Libertarianism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/Keystone_Party_of_Pennsylvania' },
  // Rhode Island
  { id: 'us-ri-mod', country: 'US', regions: ['US-RI'], nativeName: 'Moderate Party of Rhode Island', abbreviation: 'MPRI', color: '#0284C7', founded: '2007', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/Moderate_Party_of_Rhode_Island' },
  // South Carolina
  { id: 'us-sc-ucp', country: 'US', regions: ['US-SC'], nativeName: 'United Citizens Party', abbreviation: 'UCP-SC', color: '#1D4ED8', founded: '1969', position: 'centre-left', ideologies: ['Civil rights', 'Progressivism'], wikipedia: 'https://en.wikipedia.org/wiki/United_Citizens_Party' },
  { id: 'us-sc-wp', country: 'US', regions: ['US-SC'], nativeName: 'South Carolina Workers Party', abbreviation: 'SCWP', color: '#DC2626', founded: '2023', position: 'left', ideologies: ['Labourism', 'Socialism'], wikipedia: 'https://en.wikipedia.org/wiki/South_Carolina_Workers_Party' },
  // Texas
  { id: 'us-tx-tnm', country: 'US', regions: ['US-TX'], nativeName: 'Texas Nationalist Movement', abbreviation: 'TNM', color: '#991B1B', founded: '2005', position: 'right', ideologies: ['Texan nationalism', 'Conservatism'], website: 'https://tnm.me/', wikipedia: 'https://en.wikipedia.org/wiki/Texas_Nationalist_Movement' },
  // Utah
  { id: 'us-ut-uup', country: 'US', regions: ['US-UT'], nativeName: 'United Utah Party', abbreviation: 'UUP', color: '#7C3AED', founded: '2017', position: 'centre', ideologies: ['Centrism', 'Electoral reform'], website: 'https://www.unitedutah.org/', wikipedia: 'https://en.wikipedia.org/wiki/United_Utah_Party' },
  { id: 'us-ut-iap', country: 'US', regions: ['US-UT'], nativeName: 'Independent American Party of Utah', abbreviation: 'IAPU', color: '#6B21A8', founded: '1993', position: 'right', ideologies: ['Paleoconservatism', 'Constitutionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Independent_American_Party' },
  // Vermont
  { id: 'us-vt-vpp', country: 'US', regions: ['US-VT'], nativeName: 'Vermont Progressive Party', abbreviation: 'VPP', color: '#C62828', founded: '1999', position: 'left', ideologies: ['Progressivism', 'Democratic socialism', 'Social democracy'], parliamentaryRepresentation: [{ chamber: 'Vermont House of Representatives', seats: 4, checkedAt: VERIFIED }, { chamber: 'Vermont Senate', seats: 1, checkedAt: VERIFIED }], website: 'https://www.progressiveparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Vermont_Progressive_Party', qid: 'Q2517134' },
  { id: 'us-vt-lu', country: 'US', regions: ['US-VT'], nativeName: 'Green Mountain Peace and Justice Party', abbreviation: 'GMPJP', formerNames: ['Liberty Union Party'], color: '#15803D', founded: '1970', position: 'far-left', ideologies: ['Democratic socialism', 'Pacifism'], wikipedia: 'https://en.wikipedia.org/wiki/Green_Mountain_Peace_and_Justice_Party' },
  // West Virginia
  { id: 'us-wv-mp', country: 'US', regions: ['US-WV'], nativeName: 'Mountain Party', abbreviation: 'MP-WV', color: '#17AA5C', founded: '2000', position: 'left', ideologies: ['Green politics', 'Populism', 'Progressivism'], website: 'https://www.mountainpartywv.net/', wikipedia: 'https://en.wikipedia.org/wiki/Mountain_Party' },
];

// ============================================================================
// 6. US & EUROPEAN TERRITORIES IN NORTH AMERICA / CARIBBEAN / NORTH ATLANTIC
// ============================================================================
const NA_TERRITORY_PARTIES = [
  // --- U.S. VIRGIN ISLANDS (VI) ---
  {
    id: 'vi-dem', country: 'VI', nativeName: 'Democratic Party of the Virgin Islands', abbreviation: 'DPVI',
    color: '#0015BC', founded: '1950', position: 'centre-left', ideologies: ['Modern liberalism', 'Social liberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Legislature of the Virgin Islands', seats: 12, checkedAt: VERIFIED }],
    results: [{ election: '2024 United States Virgin Islands general election', date: '2024-11-05', voteShare: 68.0, seats: 12 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_of_the_Virgin_Islands',
  },
  {
    id: 'vi-icm', country: 'VI', nativeName: 'Independent Citizens Movement', abbreviation: 'ICM',
    color: '#0D9488', founded: '1968', position: 'centre', ideologies: ['Centrism', 'Regionalism'],
    governmentRole: 'main-opposition',
    wikipedia: 'https://en.wikipedia.org/wiki/Independent_Citizens_Movement',
  },
  {
    id: 'vi-gop', country: 'VI', nativeName: 'Republican Party of the Virgin Islands', abbreviation: 'RPVI',
    color: '#E81B23', founded: '1948', position: 'right', ideologies: ['Conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Republican_Party_of_the_Virgin_Islands',
  },

  // --- SAINT PIERRE AND MIQUELON (PM) ---
  {
    id: 'pm-ad', country: 'PM', nativeName: 'Archipel Demain', englishName: 'Archipelago Tomorrow', abbreviation: 'AD',
    color: '#0066CC', founded: '1985', position: 'centre-right', ideologies: ['Conservatism', 'Gaullism', 'Autonomism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Pierre and Miquelon', seats: 15, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 51.78, seats: 15 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Archipelago_Tomorrow',
  },
  {
    id: 'pm-csa', country: 'PM', nativeName: "Cap sur l'avenir", englishName: 'Course for the Future', abbreviation: 'CSA',
    color: '#E64A19', founded: '2000', position: 'centre-left', ideologies: ['Radicalism', 'Social liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Pierre and Miquelon', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 36.99, seats: 4 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Cap_sur_l%27avenir',
  },
  {
    id: 'pm-epc', country: 'PM', nativeName: 'Ensemble pour construire', englishName: 'Together to Build', abbreviation: 'EPC',
    color: '#E11D48', founded: '2006', position: 'centre-left', ideologies: ['Social democracy'],
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 11.23, seats: 0 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Together_to_Build',
  },

  // --- GUADELOUPE (GP) ---
  {
    id: 'gp-gusr', country: 'GP', nativeName: 'Guadeloupe unie, solidaire et responsable', englishName: 'Guadeloupe United, Solidary and Responsible', abbreviation: 'GUSR',
    color: '#16A34A', founded: '1991', position: 'centre-left', ideologies: ['Social democracy', 'Social liberalism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Regional Council of Guadeloupe', seats: 33, checkedAt: VERIFIED }],
    results: [{ election: '2021 Guadeloupe regional election', date: '2021-06-27', voteShare: 72.40, seats: 33 }],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Guadeloupe,_Solidary_and_Responsible',
  },
  {
    id: 'gp-ps', country: 'GP', nativeName: 'Fédération guadeloupéenne du Parti socialiste', englishName: 'Socialist Party of Guadeloupe', abbreviation: 'FGPS',
    color: '#E11D48', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Regional Council of Guadeloupe', seats: 8, checkedAt: VERIFIED }],
    results: [{ election: '2021 Guadeloupe regional election', date: '2021-06-27', voteShare: 27.60, seats: 8 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Party_(France)',
  },
  {
    id: 'gp-ppdg', country: 'GP', nativeName: 'Parti progressiste démocratique guadeloupéen', englishName: 'Progressive Democratic Party of Guadeloupe', abbreviation: 'PPDG',
    color: '#DC2626', founded: '1991', position: 'left', ideologies: ['Democratic socialism', 'Autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Democratic_Party_of_Guadeloupe',
  },
  {
    id: 'gp-pcg', country: 'GP', nativeName: 'Parti communiste guadeloupéen', englishName: 'Guadeloupean Communist Party', abbreviation: 'PCG',
    color: '#B91C1C', founded: '1958', position: 'far-left', ideologies: ['Communism', 'Autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Guadeloupean_Communist_Party',
  },
  {
    id: 'gp-uplg', country: 'GP', nativeName: 'Union populaire pour la libération de la Guadeloupe', englishName: "People's Union for the Liberation of Guadeloupe", abbreviation: 'UPLG',
    color: '#15803D', founded: '1978', position: 'left', ideologies: ['Guadeloupean independence', 'Left-wing nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/People%27s_Union_for_the_Liberation_of_Guadeloupe',
  },
  {
    id: 'gp-rn', country: 'GP', nativeName: 'Rassemblement National (Guadeloupe)', abbreviation: 'RN',
    color: '#0D378A', position: 'far-right', ideologies: ['Right-wing populism', 'National conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Rally',
  },
  {
    id: 'gp-lfi', country: 'GP', nativeName: 'La France Insoumise (Guadeloupe)', abbreviation: 'LFI',
    color: '#CC2443', position: 'left', ideologies: ['Democratic socialism', 'Left-wing populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/La_France_Insoumise',
  },

  // --- MARTINIQUE (MQ) ---
  {
    id: 'mq-ppm', country: 'MQ', nativeName: 'Parti progressiste martiniquais', englishName: 'Martinican Progressive Party', abbreviation: 'PPM',
    color: '#E11D48', founded: '1958', position: 'centre-left', ideologies: ['Democratic socialism', 'Autonomism', 'Social democracy'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 26, checkedAt: VERIFIED }],
    results: [{ election: '2021 Martinique territorial election', date: '2021-06-27', voteShare: 37.72, seats: 26 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Martinican_Progressive_Party',
  },
  {
    id: 'mq-mim', country: 'MQ', nativeName: 'Mouvement indépendantiste martiniquais', englishName: 'Martinican Independence Movement', abbreviation: 'MIM',
    color: '#15803D', founded: '1978', position: 'left', ideologies: ['Martinican independence', 'Left-wing nationalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 14, checkedAt: VERIFIED }],
    results: [{ election: '2021 Martinique territorial election', date: '2021-06-27', voteShare: 35.27, seats: 14 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Martinican_Independence_Movement',
  },
  {
    id: 'mq-peyia', country: 'MQ', nativeName: 'Péyi-A', abbreviation: 'PA',
    color: '#DC2626', founded: '2019', position: 'left', ideologies: ['Martinican independence', 'Eco-socialism'],
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 4, checkedAt: VERIFIED }],
    wikipedia: 'https://en.wikipedia.org/wiki/P%C3%A9yi-A',
  },
  {
    id: 'mq-bpm', country: 'MQ', nativeName: 'Bâtir le pays Martinique', englishName: 'Build the Martinique Country', abbreviation: 'BPM',
    color: '#B91C1C', founded: '1998', position: 'left', ideologies: ['Democratic socialism', 'Autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Build_the_Martinique_Country',
  },
  {
    id: 'mq-rdm', country: 'MQ', nativeName: 'Rassemblement démocratique martiniquais', englishName: 'Martinican Democratic Rally', abbreviation: 'RDM',
    color: '#EA580C', founded: '2006', position: 'centre-left', ideologies: ['Social democracy', 'Autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Martinican_Democratic_Rally',
  },
  {
    id: 'mq-pcm', country: 'MQ', nativeName: 'Parti communiste martiniquais', englishName: 'Martinican Communist Party', abbreviation: 'PCM',
    color: '#991B1B', founded: '1957', position: 'far-left', ideologies: ['Communism', 'Autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Martinican_Communist_Party',
  },

  // --- SAINT BARTHÉLEMY (BL) ---
  {
    id: 'bl-unis', country: 'BL', nativeName: 'Unis pour Saint-Barthélemy', englishName: 'United for Saint Barthélemy', abbreviation: 'USB',
    color: '#0284C7', founded: '2022', position: 'centre-right', ideologies: ['Conservatism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Barthélemy', seats: 13, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Barthélemy territorial election', date: '2022-03-27', voteShare: 50.84, seats: 13 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Barth%C3%A9lemy_territorial_election',
  },
  {
    id: 'bl-sbda', country: 'BL', nativeName: "Saint-Barth d'Abord!", englishName: 'Saint-Barth First!', abbreviation: 'SBA',
    color: '#1D4ED8', founded: '2007', position: 'centre-right', ideologies: ['Conservatism', 'Gaullism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Barthélemy', seats: 6, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Barthélemy territorial election', date: '2022-03-27', voteShare: 49.16, seats: 6 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Saint-Barth_First!',
  },

  // --- SAINT MARTIN (MF) ---
  {
    id: 'mf-rsm', country: 'MF', nativeName: 'Rassemblement Saint-Martinois', englishName: 'Saint-Martin Rally', abbreviation: 'RSM',
    color: '#0F766E', founded: '2022', position: 'centre', ideologies: ['Regionalism', 'Centrism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 16, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 49.11, seats: 16 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Martin_territorial_election',
  },
  {
    id: 'mf-tg', country: 'MF', nativeName: 'Team Gibbs', abbreviation: 'TG',
    color: '#1D4ED8', founded: '2012', position: 'centre-right', ideologies: ['Conservatism', 'Liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 5, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 33.42, seats: 5 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Martin_territorial_election',
  },
  {
    id: 'mf-gh', country: 'MF', nativeName: 'Generation Hope', abbreviation: 'GH',
    color: '#EA580C', founded: '2017', position: 'centre', ideologies: ['Regionalism'],
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 17.47, seats: 2 }],
  },

  // --- BERMUDA (BM) ---
  {
    id: 'bm-plp', country: 'BM', nativeName: 'Progressive Labour Party', abbreviation: 'PLP',
    color: '#15803D', founded: '1963', position: 'centre-left', ideologies: ['Social democracy', 'Labourism', 'Bermudian independence'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Bermuda', seats: 25, checkedAt: VERIFIED }],
    results: [{ election: '2025 Bermudian general election', date: '2025-02-18', voteShare: 49.64, seats: 25 }],
    website: 'https://www.plp.bm/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Labour_Party_(Bermuda)',
  },
  {
    id: 'bm-oba', country: 'BM', nativeName: 'One Bermuda Alliance', abbreviation: 'OBA',
    color: '#DC2626', founded: '2011', position: 'centre-right', ideologies: ['Liberal conservatism', 'Economic liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Bermuda', seats: 11, checkedAt: VERIFIED }],
    results: [{ election: '2025 Bermudian general election', date: '2025-02-18', voteShare: 36.86, seats: 11 }],
    website: 'https://www.oba.bm/', wikipedia: 'https://en.wikipedia.org/wiki/One_Bermuda_Alliance',
  },
  {
    id: 'bm-fdm', country: 'BM', nativeName: 'Free Democratic Movement', abbreviation: 'FDM',
    color: '#0284C7', founded: '2020', position: 'centre-right', ideologies: ['Economic liberalism', 'Populism'],
    results: [{ election: '2025 Bermudian general election', date: '2025-02-18', voteShare: 3.83, seats: 0 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Free_Democratic_Movement_(Bermuda)',
  },

  // --- CAYMAN ISLANDS (KY) ---
  {
    id: 'ky-ppm', country: 'KY', nativeName: "People's Progressive Movement", abbreviation: 'PPM',
    color: '#DC2626', founded: '2002', position: 'centre-left', ideologies: ['Social democracy', 'Social liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 7, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 27.35, seats: 7 }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Progressive_Movement_(Cayman_Islands)",
  },
  {
    id: 'ky-cinp', country: 'KY', nativeName: 'Cayman Islands National Party', abbreviation: 'CINP',
    color: '#1D4ED8', founded: '2024', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 19.50, seats: 4 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2025_Caymanian_general_election',
  },
  {
    id: 'ky-tccp', country: 'KY', nativeName: 'The Caymanian Community Party', abbreviation: 'TCCP',
    color: '#0F766E', founded: '2024', position: 'centre', ideologies: ['Centrism', 'Populism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 27.00, seats: 4 }],
  },
  {
    id: 'ky-udp', country: 'KY', nativeName: 'Cayman Democratic Party', abbreviation: 'CDP',
    formerNames: ['United Democratic Party'], color: '#15803D', founded: '2001', position: 'centre-right', ideologies: ['Conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Cayman_Democratic_Party',
  },

  // --- TURKS AND CAICOS ISLANDS (TC) ---
  {
    id: 'tc-pnp', country: 'TC', nativeName: 'Progressive National Party', abbreviation: 'PNP',
    color: '#EAB308', founded: '1976', position: 'centre-left', ideologies: ['Social liberalism', 'Centrism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the Turks and Caicos Islands', seats: 16, checkedAt: VERIFIED }],
    results: [{ election: '2025 Turks and Caicos Islands general election', date: '2025-02-07', voteShare: 58.56, seats: 16 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_National_Party_(Turks_and_Caicos_Islands)',
  },
  {
    id: 'tc-pdm', country: 'TC', nativeName: "People's Democratic Movement", abbreviation: 'PDM',
    color: '#1D4ED8', founded: '1975', position: 'centre-right', ideologies: ['Conservatism', 'Liberal conservatism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the Turks and Caicos Islands', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Turks and Caicos Islands general election', date: '2025-02-07', voteShare: 38.76, seats: 2 }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Democratic_Movement_(Turks_and_Caicos_Islands)",
  },

  // --- BRITISH VIRGIN ISLANDS (VG) ---
  {
    id: 'vg-vip', country: 'VG', nativeName: 'Virgin Islands Party', abbreviation: 'VIP',
    color: '#15803D', founded: '1971', position: 'centre', ideologies: ['Social liberalism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 6, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 31.90, seats: 6 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Virgin_Islands_Party',
  },
  {
    id: 'vg-pvim', country: 'VG', nativeName: 'Progressive Virgin Islands Movement', abbreviation: 'PVIM',
    color: '#EA580C', founded: '2018', position: 'centre', ideologies: ['Centrism', 'Reformism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 34.16, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Virgin_Islands_Movement',
  },
  {
    id: 'vg-ndp', country: 'VG', nativeName: 'National Democratic Party', abbreviation: 'NDP',
    color: '#DC2626', founded: '1999', position: 'centre-right', ideologies: ['Liberal conservatism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 26.11, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Democratic_Party_(British_Virgin_Islands)',
  },
  {
    id: 'vg-pu', country: 'VG', nativeName: 'Progressives United', abbreviation: 'PU',
    color: '#2563EB', founded: '2018', position: 'centre', ideologies: ['Centrism'],
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 4.55, seats: 1 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressives_United',
  },

  // --- ANGUILLA (AI) ---
  {
    id: 'ai-auf', country: 'AI', nativeName: 'Anguilla United Front', abbreviation: 'AUF',
    color: '#EAB308', founded: '2000', position: 'centre-right', ideologies: ['Conservatism', 'Liberal conservatism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Anguilla House of Assembly', seats: 8, checkedAt: VERIFIED }],
    results: [{ election: '2025 Anguillian general election', date: '2025-02-26', voteShare: 52.80, seats: 8 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Anguilla_United_Front',
  },
  {
    id: 'ai-apm', country: 'AI', nativeName: 'Anguilla Progressive Movement', abbreviation: 'APM',
    color: '#1D4ED8', founded: '2019', position: 'centre-left', ideologies: ['Social liberalism', 'Progressivism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Anguilla House of Assembly', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2025 Anguillian general election', date: '2025-02-26', voteShare: 44.30, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Anguilla_Progressive_Movement',
  },

  // --- MONTSERRAT (MS) ---
  {
    id: 'ms-ua', country: 'MS', nativeName: 'United Alliance', abbreviation: 'UA',
    color: '#0284C7', founded: '2024', position: 'centre', ideologies: ['Centrism', 'Social liberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 5, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 38.72, seats: 5 }],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Alliance_(Montserrat)',
  },
  {
    id: 'ms-pdm', country: 'MS', nativeName: "People's Democratic Movement", abbreviation: 'PDM',
    color: '#DC2626', founded: '2014', position: 'centre-right', ideologies: ['Conservatism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 28.91, seats: 3 }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Democratic_Movement_(Montserrat)",
  },
  {
    id: 'ms-mcap', country: 'MS', nativeName: 'Movement for Change and Prosperity', abbreviation: 'MCAP',
    color: '#15803D', founded: '2005', position: 'centre', ideologies: ['Centrism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 27.60, seats: 1 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Movement_for_Change_and_Prosperity',
  },

  // --- ARUBA (AW) ---
  {
    id: 'aw-avp', country: 'AW', nativeName: 'Arubaanse Volkspartij', englishName: "Aruban People's Party", abbreviation: 'AVP',
    color: '#16A34A', founded: '1942', position: 'centre-right', ideologies: ['Christian democracy', 'Conservatism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Aruba', seats: 9, checkedAt: VERIFIED }],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 32.21, seats: 9 }],
    wikipedia: "https://en.wikipedia.org/wiki/Aruban_People%27s_Party",
  },
  {
    id: 'aw-mep', country: 'AW', nativeName: 'Movimiento Electoral di Pueblo', englishName: "People's Electoral Movement", abbreviation: 'MEP',
    color: '#EAB308', founded: '1971', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Aruba', seats: 8, checkedAt: VERIFIED }],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 31.66, seats: 8 }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Electoral_Movement_(Aruba)",
  },
  {
    id: 'aw-futuro', country: 'AW', nativeName: 'FUTURO', abbreviation: 'FUT',
    color: '#0284C7', founded: '2024', position: 'centre', ideologies: ['Social liberalism', 'Reformism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Aruba', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 13.30, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2024_Aruban_general_election',
  },
  {
    id: 'aw-ppa', country: 'AW', nativeName: 'Partido Patriótico di Aruba', englishName: 'Aruban Patriotic Party', abbreviation: 'PPA',
    color: '#EA580C', founded: '1949', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Aruba', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 6.38, seats: 1 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Aruban_Patriotic_Party',
  },
  {
    id: 'aw-raiz', country: 'AW', nativeName: 'RAIZ', abbreviation: 'RAIZ',
    color: '#15803D', founded: '2017', position: 'centre-left', ideologies: ['Social democracy', 'Anti-corruption'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 4.19, seats: 0 }],
    wikipedia: 'https://en.wikipedia.org/wiki/RAIZ_(political_party)',
  },
  {
    id: 'aw-a21', country: 'AW', nativeName: 'Accion 21', abbreviation: 'A21',
    color: '#7C3AED', founded: '2020', position: 'centre-right', ideologies: ['Liberalism', 'Economic liberalism'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 4.00, seats: 0 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Accion_21',
  },

  // --- CURAÇAO (CW) ---
  {
    id: 'cw-mfk', country: 'CW', nativeName: 'Movementu Futuro Kòrsou', englishName: 'Movement for the Future of Curaçao', abbreviation: 'MFK',
    color: '#FFFFFF', founded: '2010', position: 'centre', ideologies: ['Populism', 'Autonomism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 13, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 55.20, seats: 13 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Movement_for_the_Future_of_Cura%C3%A7ao',
  },
  {
    id: 'cw-pnp', country: 'CW', nativeName: 'Partido Nashonal di Pueblo', englishName: "National People's Party", abbreviation: 'PNP',
    color: '#16A34A', founded: '1948', position: 'centre-right', ideologies: ['Christian democracy'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 16.30, seats: 4 }],
    wikipedia: "https://en.wikipedia.org/wiki/National_People%27s_Party_(Cura%C3%A7ao)",
  },
  {
    id: 'cw-par', country: 'CW', nativeName: 'Partido Alternativa Real', englishName: 'Real Alternative Party', abbreviation: 'PAR',
    color: '#EAB308', founded: '1993', position: 'centre', ideologies: ['Liberalism', 'Social liberalism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 10.00, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Real_Alternative_Party',
  },
  {
    id: 'cw-man', country: 'CW', nativeName: 'Partido MAN', abbreviation: 'MAN',
    color: '#1D4ED8', founded: '1971', position: 'centre-left', ideologies: ['Social democracy'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 8.50, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Partido_MAN',
  },
  {
    id: 'cw-tpk', country: 'CW', nativeName: 'Trabou pa Kòrsou', englishName: 'Work for Curaçao', abbreviation: 'TPK',
    color: '#EA580C', founded: '2020', position: 'centre', ideologies: ['Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Work_for_Cura%C3%A7ao',
  },

  // --- SINT MAARTEN (SX) ---
  {
    id: 'sx-na', country: 'SX', nativeName: 'National Alliance', abbreviation: 'NA',
    color: '#FFFFFF', founded: '1991', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 16.51, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Alliance_(Sint_Maarten)',
  },
  {
    id: 'sx-ursm', country: 'SX', nativeName: 'Unified Resilient St. Maarten Movement', abbreviation: 'URSM',
    color: '#0D9488', founded: '2021', position: 'centre', ideologies: ['Centrism', 'Reformism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 16.25, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Unified_Resilient_St._Maarten_Movement',
  },
  {
    id: 'sx-dp', country: 'SX', nativeName: 'Democratic Party of Sint Maarten', abbreviation: 'DP',
    color: '#DC2626', founded: '1954', position: 'centre', ideologies: ['Liberalism', 'Social liberalism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 15.10, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_(Sint_Maarten)',
  },
  {
    id: 'sx-up', country: 'SX', nativeName: "United People's Party", abbreviation: 'UP',
    color: '#16A34A', founded: '2010', position: 'centre-right', ideologies: ['Conservatism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 14.95, seats: 2 }],
    wikipedia: "https://en.wikipedia.org/wiki/United_People%27s_Party_(Sint_Maarten)",
  },
  {
    id: 'sx-pfp', country: 'SX', nativeName: 'Party for Progress', abbreviation: 'PFP',
    color: '#0284C7', founded: '2019', position: 'centre', ideologies: ['Progressivism', 'Anti-corruption'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 14.17, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Party_for_Progress',
  },
  {
    id: 'sx-sam', country: 'SX', nativeName: 'Soualiga Action Movement', abbreviation: 'SAM',
    color: '#EAB308', founded: '2024', position: 'centre', ideologies: ['Populism', 'Regionalism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 9.09, seats: 1 }],
  },
  {
    id: 'sx-now', country: 'SX', nativeName: 'Nation Opportunity Wealth', abbreviation: 'NOW',
    color: '#7C3AED', founded: '2023', position: 'centre', ideologies: ['Centrism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Sint Maarten', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 9.07, seats: 1 }],
  },

  // --- CARIBBEAN NETHERLANDS — BONAIRE, SINT EUSTATIUS & SABA (BQ) ---
  {
    id: 'bq-mpb', country: 'BQ', nativeName: 'Movementu di Pueblo Boneriano', englishName: 'Bonaire People’s Movement', abbreviation: 'MPB',
    color: '#16A34A', founded: '2013', position: 'centre-right', ideologies: ['Christian democracy', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 33.42, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_People%27s_Movement',
  },
  {
    id: 'bq-pdb', country: 'BQ', nativeName: 'Partido Demokrátiko Boneriano', englishName: 'Bonaire Democratic Party', abbreviation: 'PDB',
    color: '#DC2626', founded: '1954', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 26.80, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_Democratic_Party',
  },
  {
    id: 'bq-upb', country: 'BQ', nativeName: 'Union Patriótiko Boneriano', englishName: 'Bonaire Patriotic Union', abbreviation: 'UPB',
    color: '#1D4ED8', founded: '1969', position: 'centre-right', ideologies: ['Christian democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 20.66, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_Patriotic_Union',
  },
  {
    id: 'bq-plp', country: 'BQ', nativeName: 'Progressive Labour Party (Sint Eustatius)', abbreviation: 'PLP-SE',
    color: '#15803D', founded: '2001', position: 'centre-left', ideologies: ['Social democracy', 'Regionalism'],
    parliamentaryRepresentation: [{ chamber: 'Island Council of Sint Eustatius', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Sint Eustatius general election', date: '2023-03-15', voteShare: 57.53, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Labour_Party_(Sint_Eustatius)',
  },
  {
    id: 'bq-dp', country: 'BQ', nativeName: 'Democratic Party (Sint Eustatius)', abbreviation: 'DP-SE',
    color: '#DC2626', founded: '1948', position: 'centre', ideologies: ['Liberalism'],
    parliamentaryRepresentation: [{ chamber: 'Island Council of Sint Eustatius', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2023 Sint Eustatius general election', date: '2023-03-15', voteShare: 42.47, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_(Sint_Eustatius)',
  },
  {
    id: 'bq-wipm', country: 'BQ', nativeName: "Windward Islands People's Movement (Saba)", abbreviation: 'WIPM',
    color: '#EA580C', founded: '1970', position: 'centre', ideologies: ['Christian democracy', 'Regionalism'],
    parliamentaryRepresentation: [{ chamber: 'Island Council of Saba', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Saba general election', date: '2023-03-15', voteShare: 60.82, seats: 3 }],
    wikipedia: "https://en.wikipedia.org/wiki/Windward_Islands_People%27s_Movement",
  },
];

const all = [
  ...US_NATIONAL,
  ...CA_NATIONAL,
  ...PR_PARTIES,
  ...CA_PROVINCIAL,
  ...US_STATE_PARTIES,
  ...NA_TERRITORY_PARTIES,
].map(makeParty);

// Validate uniqueness
const seen = new Set();
for (const p of all) {
  if (seen.has(p.id)) throw new Error('Duplicate party id: ' + p.id);
  seen.add(p.id);
}

await fs.writeFile(
  new URL('../data/north-america-parties.json', import.meta.url),
  JSON.stringify(all, null, 2) + '\n',
);
console.log(`Wrote ${all.length} North American parties (US national: ${US_NATIONAL.length}, CA national: ${CA_NATIONAL.length}, PR: ${PR_PARTIES.length}, CA provincial/territorial: ${CA_PROVINCIAL.length}, US state-specific: ${US_STATE_PARTIES.length}, US/EU territories in NA: ${NA_TERRITORY_PARTIES.length}).`);
