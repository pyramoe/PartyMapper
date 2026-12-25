import fs from 'node:fs/promises';
import { normalizeProfile } from './normalize-catalog.mjs';
import { completeIdeologies } from '../web/ideologies.js';

const VERIFIED = '2026-12-03';

function makeParty(p) {
  // The Haitian mandates in this snapshot have expired.
  if (p.country === 'HT') p = { ...p, formerGovernmentRole: p.governmentRole,
    historicalRepresentation: p.parliamentaryRepresentation, governmentRole: undefined, parliamentaryRepresentation: undefined };
  return {
    ...(p.historicalRepresentation?.length ? { historicalRepresentation: p.historicalRepresentation } : {}),
    ...(p.formerGovernmentRole ? { formerGovernmentRole: p.formerGovernmentRole } : {}),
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
    ideologies: completeIdeologies(p.ideologies),
    internationalAffiliations: p.internationalAffiliations ?? [],
    ...(p.governmentRole ? { governmentRole: p.governmentRole } : {}),
    ...(p.parliamentaryRepresentation?.length ? { parliamentaryRepresentation: p.parliamentaryRepresentation } : {}),
    ...(p.results?.length ? { results: p.results } : {}),
    ...(p.website ? { website: p.website } : {}),
    ...(p.wikipedia ? { wikipedia: p.wikipedia } : {}),
    ...(p.qid ? { qid: p.qid } : {}),
    sources: p.sources ?? (p.wikipedia ? [{ label: 'Wikipedia', url: p.wikipedia }] : []),
    status: 'active',
    verifiedAt: p.verifiedAt ?? VERIFIED,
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
      { chamber: 'United States House of Representatives', seats: 217, checkedAt: '2026-12-23', url: 'https://en.wikipedia.org/w/index.php?oldid=1392876970' },
    ],
    results: [
      { election: '2026 United States House of Representatives elections', date: '2026-11-03', voteShare: 42.1, seats: 175, source: 'https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections' },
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
      { chamber: 'United States House of Representatives', seats: 213, checkedAt: '2026-12-23', url: 'https://en.wikipedia.org/w/index.php?oldid=1392876970' },
    ],
    results: [
      { election: '2026 United States House of Representatives elections', date: '2026-11-03', voteShare: 56.3, seats: 260, source: 'https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections' },
      { election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 47.2, seats: 215, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' },
    ],
    website: 'https://democrats.org/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_(United_States)', qid: 'Q29552',
  },
  {
    id: 'us-lp', country: 'US', nativeName: 'Libertarian Party', abbreviation: 'LP',
    color: '#FED105', founded: '1971', position: 'centre-right',
    ideologies: ['Libertarianism', 'Classical liberalism', 'Laissez-faire'],
    results: [{ election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 0.62, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' }],
    website: 'https://www.lp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Libertarian_Party_(United_States)', qid: 'Q558334',
  },
  {
    id: 'us-gpus', country: 'US', nativeName: 'Green Party of the United States', abbreviation: 'GPUS',
    aliases: ['Green Party'], color: '#17AA5C', founded: '2001', position: 'left',
    ideologies: ['Green politics', 'Eco-socialism', 'Progressivism', 'Pacifism'],
    internationalAffiliations: ['GG / Global Greens'],
    results: [{ election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 0.26, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' }],
    website: 'https://www.gp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_the_United_States', qid: 'Q504556',
  },
  {
    id: 'us-cp', country: 'US', nativeName: 'Constitution Party', abbreviation: 'CP',
    formerNames: ['U.S. Taxpayers Party'], color: '#A356DE', founded: '1991', position: 'far-right',
    ideologies: ['Paleoconservatism', 'Christian right', 'Constitutionalism', 'National conservatism'],
    results: [{ election: '2024 United States House of Representatives elections', date: '2024-11-05', voteShare: 0.06, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_United_States_House_of_Representatives_elections' }],
    website: 'https://constitutionparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Constitution_Party_(United_States)', qid: 'Q1128321',
  },
  {
    id: 'us-wfp', country: 'US', nativeName: 'Working Families Party', abbreviation: 'WFP',
    color: '#F59E0B', founded: '1998', position: 'left',
    ideologies: ['Progressivism', 'Social democracy', 'Democratic socialism', 'Labourism'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://workingfamilies.org/', wikipedia: 'https://en.wikipedia.org/wiki/Working_Families_Party', qid: 'Q2741156',
  },
  {
    id: 'us-dsa', country: 'US', nativeName: 'Democratic Socialists of America', abbreviation: 'DSA',
    color: '#EC1F27', founded: '1982', position: 'left',
    ideologies: ['Democratic socialism', 'Socialism', 'Anti-capitalism', 'Eco-socialism'],
    internationalAffiliations: ['PI / Progressive International'],
    parliamentaryRepresentation: [
      { chamber: 'United States House of Representatives', seats: 2, checkedAt: '2026-12-03', url: 'https://en.wikipedia.org/wiki/Democratic_Socialists_of_America' },
    ],
    website: 'https://www.dsausa.org/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Socialists_of_America', qid: 'Q164182',
  },
  {
    id: 'us-fwd', country: 'US', nativeName: 'Forward Party', abbreviation: 'FWD',
    color: '#5E2CA5', founded: '2022', position: 'centre',
    ideologies: ['Centrism', 'Populism', 'Electoral reform'],
    website: 'https://www.forwardparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Forward_Party_(United_States)', qid: 'Q108816586',
  },
  {
    id: 'us-psl', country: 'US', nativeName: 'Party for Socialism and Liberation', abbreviation: 'PSL',
    color: '#C8102E', founded: '2004', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    website: 'https://pslweb.org/', wikipedia: 'https://en.wikipedia.org/wiki/Party_for_Socialism_and_Liberation', qid: 'Q4026915',
  },
  {
    id: 'us-asp', country: 'US', nativeName: 'American Solidarity Party', abbreviation: 'ASP',
    color: '#F37021', founded: '2011', position: 'syncretic',
    ideologies: ['Christian democracy', 'Distributism', 'Social conservatism', 'Communitarianism'],
    website: 'https://www.solidarity-party.org/', wikipedia: 'https://en.wikipedia.org/wiki/American_Solidarity_Party', qid: 'Q24263796',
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
    website: 'https://reformparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Reform_Party_of_the_United_States_of_America', qid: 'Q1893430',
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
    website: 'https://www.socialistalternative.org/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Alternative_(United_States)', qid: 'Q289193',
  },
  {
    id: 'us-cpusa', country: 'US', nativeName: 'Communist Party USA', abbreviation: 'CPUSA',
    color: '#CC0000', founded: '1919', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    website: 'https://www.cpusa.org/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_USA', qid: 'Q308714',
  },
  {
    id: 'us-spusa', country: 'US', nativeName: 'Socialist Party USA', abbreviation: 'SPUSA',
    color: '#CD3700', founded: '1973', position: 'left',
    ideologies: ['Democratic socialism', 'Socialist feminism', 'Anti-capitalism'],
    website: 'https://www.socialistpartyusa.net/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Party_USA', qid: 'Q581259',
  },
  {
    id: 'us-sep', country: 'US', nativeName: 'Socialist Equality Party', abbreviation: 'SEP',
    color: '#B91C1C', founded: '1966', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Orthodox Marxism'],
    internationalAffiliations: ['ICFI / International Committee of the Fourth International'],
    website: 'https://www.socialism.com/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Equality_Party_(United_States)', qid: 'Q356944',
  },
  {
    id: 'us-swp', country: 'US', nativeName: 'Socialist Workers Party', abbreviation: 'SWP',
    color: '#AA0000', founded: '1938', position: 'far-left',
    ideologies: ['Communism', 'Castroism', 'Trotskyism'],
    website: 'https://themilitant.com/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Workers_Party_(United_States)', qid: 'Q581177',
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
    website: 'https://revcom.us/', wikipedia: 'https://en.wikipedia.org/wiki/Revolutionary_Communist_Party,_USA', qid: 'Q3181825',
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
    website: 'https://uspirates.org/', wikipedia: 'https://en.wikipedia.org/wiki/United_States_Pirate_Party', qid: 'Q50571',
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
    website: 'https://solidarity-us.org/', wikipedia: 'https://en.wikipedia.org/wiki/Solidarity_(United_States)', qid: 'Q7557978',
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
    website: 'https://www.sunrisemovement.org/', wikipedia: 'https://en.wikipedia.org/wiki/Sunrise_Movement', qid: 'Q60709546',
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
    website: 'https://www.wspus.org/', wikipedia: 'https://en.wikipedia.org/wiki/World_Socialist_Party_of_the_United_States', qid: 'Q8036232',
  },
  {
    id: 'us-workers-action', country: 'US', nativeName: 'Workers Action', abbreviation: 'WA',
    color: '#B91C1C', founded: '2018', position: 'far-left',
    ideologies: ['Trotskyism', 'Marxism'],
  },
  {
    id: 'us-spark', country: 'US', nativeName: 'Spark', abbreviation: 'SPK',
    color: '#C8102E', founded: '1971', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism'],
    internationalAffiliations: ['UCI / Internationalist Communist Union'],
    website: 'https://the-spark.net/', wikipedia: 'https://en.wikipedia.org/wiki/Spark_(organization)', qid: 'Q7573634',
  },
  {
    id: 'us-frso', country: 'US', nativeName: 'Freedom Road Socialist Organization', abbreviation: 'FRSO',
    aliases: ['OSCL'], color: '#B91C1C', founded: '1985', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    website: 'https://frso.org/', wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Road_Socialist_Organization',
  },
  {
    id: 'us-plp', country: 'US', nativeName: 'Progressive Labor Party', abbreviation: 'PLP',
    color: '#CC0000', founded: '1961', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-revisionism'],
    website: 'https://www.plp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Labor_Party_(United_States)',
  },
  {
    id: 'us-socact', country: 'US', nativeName: 'Socialist Action', abbreviation: 'SA-US',
    color: '#DC2626', founded: '1983', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Eco-socialism'],
    internationalAffiliations: ['FI / Fourth International'],
    website: 'https://socialistaction.org/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Action_(United_States)',
  },
  {
    id: 'us-sdusa', country: 'US', nativeName: 'Social Democrats, USA', abbreviation: 'SDUSA',
    color: '#E11D48', founded: '1972', position: 'centre-left',
    ideologies: ['Social democracy', 'Democratic socialism', 'Labourism'],
    website: 'https://socialistcurrents.org/', wikipedia: 'https://en.wikipedia.org/wiki/Social_Democrats,_USA',
  },
  {
    id: 'us-ccds', country: 'US', nativeName: 'Committees of Correspondence for Democracy and Socialism', abbreviation: 'CCDS',
    color: '#C81E1E', founded: '1991', position: 'left',
    ideologies: ['Democratic socialism', 'Marxism', 'Socialism'],
    website: 'https://www.cc-ds.org/', wikipedia: 'https://en.wikipedia.org/wiki/Committees_of_Correspondence_for_Democracy_and_Socialism',
  },
  {
    id: 'us-wsb', country: 'US', nativeName: 'Workers Strike Back', abbreviation: 'WSB',
    color: '#D91E2A', founded: '2023', position: 'far-left',
    ideologies: ['Socialism', 'Labourism', 'Anti-capitalism'],
    website: 'https://www.workersstrikeback.org/', wikipedia: 'https://en.wikipedia.org/wiki/Workers_Strike_Back',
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
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 43.76, seats: 169, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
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
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 41.31, seats: 144, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 33.74, seats: 119, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.conservative.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_Canada', qid: 'Q488523',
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
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 6.29, seats: 22, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 7.64, seats: 32, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.blocquebecois.org/', wikipedia: 'https://en.wikipedia.org/wiki/Bloc_Qu%C3%A9b%C3%A9cois', qid: 'Q735105',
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
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 6.29, seats: 7, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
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
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 1.22, seats: 1, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
      { election: '2021 Canadian federal election', date: '2021-09-20', voteShare: 2.33, seats: 2, source: 'https://en.wikipedia.org/wiki/2021_Canadian_federal_election' },
    ],
    website: 'https://www.greenparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Green_Party_of_Canada', qid: 'Q691730',
  },
  {
    id: 'ca-ppc', country: 'CA', nativeName: "People's Party of Canada", abbreviation: 'PPC',
    aliases: ['Parti populaire du Canada'], color: '#442D7B', founded: '2018',
    position: 'right', ideologies: ['Right-wing populism', 'Conservatism', 'Libertarianism', 'Canadian nationalism'],
    results: [
      { election: '2025 Canadian federal election', date: '2025-04-28', voteShare: 0.70, seats: 0, source: 'https://en.wikipedia.org/wiki/2025_Canadian_federal_election' },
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
    id: 'ca-mlpc', country: 'CA', nativeName: 'Marxist–Leninist Party of Canada', abbreviation: 'CPC-ML',
    aliases: ['Communist Party of Canada (Marxist-Leninist)', 'Parti marxiste-léniniste du Canada', 'CPC(M-L)', 'MLPC'], color: '#A50021', founded: '1970',
    position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism', 'Anti-revisionism'],
    website: 'https://cpcml.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Marxist%E2%80%93Leninist_Party_of_Canada', qid: 'Q2344321',
  },
  {
    id: 'ca-libertarian', country: 'CA', nativeName: 'Libertarian Party of Canada', abbreviation: 'LPC-LIB',
    aliases: ['Parti libertarien du Canada'], color: '#F5C400', founded: '1973',
    position: 'centre-right', ideologies: ['Libertarianism', 'Classical liberalism'],
    website: 'https://www.libertarian.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Libertarian_Party_of_Canada', qid: 'Q3366481',
  },
  {
    id: 'ca-rhino', country: 'CA', nativeName: 'Rhinoceros Party', abbreviation: 'RHINO',
    aliases: ['Parti Rhinocéros'], color: '#D97706', founded: '2006',
    position: 'syncretic', ideologies: ['Political satire'],
    website: 'https://www.partyrhino.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Rhinoceros_Party', qid: 'Q3024104',
  },
  {
    id: 'ca-appc', country: 'CA', nativeName: 'Animal Protection Party of Canada', abbreviation: 'APPC',
    aliases: ['Parti pour la protection des animaux du Canada'], color: '#10B981', founded: '2005',
    position: 'centre-left', ideologies: ['Animal rights', 'Environmentalism'],
    website: 'https://www.animalprotectionparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Animal_Protection_Party_of_Canada', qid: 'Q2849999',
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
    id: 'ca-upc', country: 'CA', nativeName: 'Reforge Party', aliases: ['United Party of Canada', 'UP'], abbreviation: 'Reforge',
    color: '#2563EB', founded: '2024', position: 'centre-right',
    ideologies: ['Conservatism', 'Social conservatism'],
    website: 'https://reforgeparty.ca', wikipedia: 'https://en.wikipedia.org/wiki/United_Party_of_Canada',
  },
  {
    id: 'ca-marijuana', country: 'CA', nativeName: 'Marijuana Party', abbreviation: 'MP',
    aliases: ['Parti Marijuana'], color: '#16A34A', founded: '2000',
    position: 'syncretic', ideologies: ['Cannabis legalization'],
    wikipedia: 'https://en.wikipedia.org/wiki/Marijuana_Party_(Canada)', qid: 'Q512498',
  },
  {
    id: 'ca-pirate', country: 'CA', nativeName: 'Pirate Party of Canada', abbreviation: 'PPCA',
    aliases: ['Parti pirate du Canada'], color: '#111827', founded: '2009',
    position: 'syncretic', ideologies: ['Pirate politics', 'Civil libertarianism'],
    internationalAffiliations: ['PPI / Pirate Parties International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Pirate_Party_of_Canada', qid: 'Q50572',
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
    website: 'https://www.worldsocialism.org/canada/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Party_of_Canada_(WSM)', qid: 'Q17093118',
  },
  {
    id: 'ca-council', country: 'CA', nativeName: 'Council of Canadians', abbreviation: 'CoC',
    aliases: ['Le Conseil des Canadiens'], color: '#0369A1', founded: '1985',
    position: 'left', ideologies: ['Progressivism', 'Social justice', 'Environmentalism'],
    internationalAffiliations: ['PI / Progressive International'],
    website: 'https://canadians.org/', wikipedia: 'https://en.wikipedia.org/wiki/Council_of_Canadians', qid: 'Q2993810',
  },
  {
    id: 'ca-ssn', country: 'CA', nativeName: 'Spring Socialist Network', abbreviation: 'SSN',
    aliases: ['Spring Magazine'], color: '#DC2626', founded: '2018',
    position: 'far-left', ideologies: ['Socialism', 'Eco-socialism', 'Marxism'],
    website: 'https://springmag.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Spring_Socialist_Network',
  },
  {
    id: 'ca-sp', country: 'CA', nativeName: 'Socialist Project', abbreviation: 'SP',
    aliases: ['The Bullet'], color: '#B91C1C', founded: '2004',
    position: 'far-left', ideologies: ['Socialism', 'Anti-capitalism', 'Marxism'],
    website: 'https://socialistproject.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Project',
  },
  {
    id: 'ca-cl', country: 'CA', nativeName: 'Communist League', abbreviation: 'CL',
    aliases: ['Ligue communiste'], color: '#AA0000', founded: '1977',
    position: 'far-left', ideologies: ['Communism', 'Castroism', 'Trotskyism'],
    website: 'https://themilitant.com/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_League_(Canada)',
  },
  {
    id: 'ca-ndpsc', country: 'CA', nativeName: 'New Democratic Party Socialist Caucus', abbreviation: 'NDPSC',
    color: '#EA580C', founded: '1998',
    position: 'left', ideologies: ['Democratic socialism', 'Eco-socialism', 'Socialism'],
    website: 'https://ndpsocialists.ca/', wikipedia: 'https://en.wikipedia.org/wiki/New_Democratic_Party_Socialist_Caucus',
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
    website: 'https://www.independencia.net/', wikipedia: 'https://en.wikipedia.org/wiki/Puerto_Rican_Independence_Party', qid: 'Q19683',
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
    website: 'https://www.proyectodignidad.org/', wikipedia: 'https://en.wikipedia.org/wiki/Proyecto_Dignidad', qid: 'Q97356249',
  },
  {
    id: 'pr-mvc', country: 'PR', nativeName: 'Movimiento Victoria Ciudadana', englishName: "Citizens' Victory Movement",
    abbreviation: 'MVC', color: '#E8B800', founded: '2019', position: 'left',
    ideologies: ['Progressivism', 'Anti-corruption', 'Democratic socialism', 'Anti-colonialism'],
    website: 'https://www.mvcpr.org/', wikipedia: 'https://en.wikipedia.org/wiki/Movimiento_Victoria_Ciudadana', qid: 'Q85786787',
  },
  {
    id: 'pr-ppt', country: 'PR', nativeName: 'Partido del Pueblo Trabajador', englishName: "Working People's Party",
    abbreviation: 'PPT', color: '#7E22CE', founded: '2010', position: 'left',
    ideologies: ['Socialism', 'Progressivism', 'Labourism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Working_People%27s_Party_of_Puerto_Rico', qid: 'Q3847555',
  },
  {
    id: 'pr-mst', country: 'PR', nativeName: 'Movimiento Socialista de Trabajadores', englishName: "Socialist Workers' Movement",
    abbreviation: 'MST', color: '#B91C1C', founded: '1982', position: 'far-left',
    ideologies: ['Socialism', 'Puerto Rican independence', 'Marxism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Workers_Movement_(Puerto_Rico)', qid: 'Q8034750',
  },
  {
    id: 'pr-minh', country: 'PR', nativeName: 'Movimiento Independentista Nacional Hostosiano', englishName: 'Hostosian National Independence Movement',
    abbreviation: 'MINH', color: '#15803D', founded: '2004', position: 'left',
    ideologies: ['Puerto Rican independence', 'Left-wing nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Hostosian_National_Independence_Movement', qid: 'Q5909482',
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
// 4. DISTINCT CANADIAN PROVINCIAL & TERRITORIAL PARTIES (NON-BRANCH PARTIES ONLY)
//    Regional branches of national parties (LPC, CPC, NDP, GPC, Communist, etc.)
//    are represented by the national party with its national election results.
// ============================================================================
const CA_PROVINCIAL = [
  // --- ALBERTA (CA-AB) ---
  { id: 'ca-ab-ucp', country: 'CA', regions: ['CA-AB'], nativeName: 'United Conservative Party', abbreviation: 'UCP', color: '#0C4A6E', founded: '2017', position: 'right', ideologies: ['Conservatism', 'Economic liberalism', 'Social conservatism'], website: 'https://www.unitedconservative.ca/', wikipedia: 'https://en.wikipedia.org/wiki/United_Conservative_Party', qid: 'Q34930858' },
  { id: 'ca-ab-ap', country: 'CA', regions: ['CA-AB'], nativeName: 'Alberta Party', abbreviation: 'AP', color: '#0095D9', founded: '1985', position: 'centre', ideologies: ['Centrism', 'Social liberalism'], wikipedia: 'https://en.wikipedia.org/wiki/Alberta_Party' },
  { id: 'ca-ab-ipa', country: 'CA', regions: ['CA-AB'], nativeName: 'Independence Party of Alberta', abbreviation: 'IPA', color: '#1E3A8A', founded: '2019', position: 'right', ideologies: ['Alberta separatism', 'Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Independence_Party_of_Alberta' },
  { id: 'ca-ab-wlc', country: 'CA', regions: ['CA-AB'], nativeName: 'Wildrose Loyalty Coalition', abbreviation: 'WLC', color: '#166534', founded: '2023', position: 'right', ideologies: ['Conservatism', 'Alberta separatism'], wikipedia: 'https://en.wikipedia.org/wiki/Wildrose_Loyalty_Coalition' },
  { id: 'ca-ab-sm', country: 'CA', regions: ['CA-AB'], nativeName: 'Solidarity Movement of Alberta', abbreviation: 'SMA', color: '#7C3AED', founded: '2023', position: 'right', ideologies: ['Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Solidarity_Movement_of_Alberta' },
  { id: 'ca-ab-rp', country: 'CA', regions: ['CA-AB'], nativeName: 'Republican Party of Alberta', abbreviation: 'RPA', color: '#991B1B', founded: '2022', position: 'right', ideologies: ['Alberta separatism', 'Conservatism'] },
  { id: 'ca-ab-prolife', country: 'CA', regions: ['CA-AB'], nativeName: 'Pro-Life Alberta Political Association', abbreviation: 'PAPA', color: '#6B21A8', founded: '2017', position: 'right', ideologies: ['Social conservatism'] },

  // --- BRITISH COLUMBIA (CA-BC) ---
  { id: 'ca-bc-united', country: 'CA', regions: ['CA-BC'], nativeName: 'BC United', abbreviation: 'BCU', formerNames: ['British Columbia Liberal Party'], color: '#0284C7', founded: '1903', position: 'centre-right', ideologies: ['Liberalism', 'Fiscal conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/BC_United' },
  { id: 'ca-bc-freedom', country: 'CA', regions: ['CA-BC'], nativeName: 'Freedom Party of British Columbia', abbreviation: 'FPBC', color: '#4B5563', founded: '2001', position: 'right', ideologies: ['Right-libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Party_of_British_Columbia' },
  { id: 'ca-bc-cope', country: 'CA', regions: ['CA-BC'], nativeName: 'Coalition of Progressive Electors', abbreviation: 'COPE', color: '#DC2626', founded: '1968', position: 'left', ideologies: ['Democratic socialism', 'Progressivism', 'Municipalism'], website: 'https://www.copevancouver.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Coalition_of_Progressive_Electors' },
  { id: 'ca-bc-dsov', country: 'CA', regions: ['CA-BC'], nativeName: 'Democratic Socialists of Vancouver', abbreviation: 'DSOV', color: '#E11D48', founded: '2020', position: 'left', ideologies: ['Democratic socialism', 'Socialism', 'Eco-socialism'], website: 'https://dsov.ca/' },
  { id: 'ca-bc-onecity', country: 'CA', regions: ['CA-BC'], nativeName: 'OneCity Vancouver', abbreviation: 'OneCity', color: '#14B8A6', founded: '2014', position: 'centre-left', ideologies: ['Progressivism', 'Social democracy', 'Urbanism'], website: 'https://www.onecityvancouver.ca/', wikipedia: 'https://en.wikipedia.org/wiki/OneCity_Vancouver' },

  // --- MANITOBA (CA-MB) ---
  { id: 'ca-mb-keystone', country: 'CA', regions: ['CA-MB'], nativeName: 'Keystone Party of Manitoba', abbreviation: 'KP', color: '#047857', founded: '2022', position: 'right', ideologies: ['Conservatism', 'Right-libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Keystone_Party' },

  // --- NEW BRUNSWICK (CA-NB) ---
  { id: 'ca-nb-pa', country: 'CA', regions: ['CA-NB'], nativeName: "People's Alliance of New Brunswick", abbreviation: 'PANB', color: '#442D7B', founded: '2010', position: 'right', ideologies: ['Populism', 'Conservatism'], wikipedia: "https://en.wikipedia.org/wiki/People%27s_Alliance_of_New_Brunswick" },

  // --- NEWFOUNDLAND AND LABRADOR (CA-NL) ---
  { id: 'ca-nl-alliance', country: 'CA', regions: ['CA-NL'], nativeName: 'NL Alliance', abbreviation: 'NLA', color: '#0D9488', founded: '2018', position: 'centre', ideologies: ['Centrism'], wikipedia: 'https://en.wikipedia.org/wiki/NL_Alliance' },

  // --- NOVA SCOTIA (CA-NS) ---
  { id: 'ca-ns-atlantica', country: 'CA', regions: ['CA-NS'], nativeName: 'Atlantica Party', abbreviation: 'ATL', color: '#0369A1', founded: '2006', position: 'right', ideologies: ['Fiscal conservatism', 'Libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Atlantica_Party' },

  // --- ONTARIO (CA-ON) ---
  { id: 'ca-on-newblue', country: 'CA', regions: ['CA-ON'], nativeName: 'New Blue Party of Ontario', abbreviation: 'NBPO', color: '#0284C7', founded: '2020', position: 'right', ideologies: ['Right-wing populism', 'Conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/New_Blue_Party_of_Ontario' },
  { id: 'ca-on-ontarioparty', country: 'CA', regions: ['CA-ON'], nativeName: 'Ontario Party', abbreviation: 'OP', color: '#1E40AF', founded: '2018', position: 'right', ideologies: ['Social conservatism', 'Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Ontario_Party' },
  { id: 'ca-on-freedom', country: 'CA', regions: ['CA-ON'], nativeName: 'Freedom Party of Ontario', abbreviation: 'FPO', color: '#4B5563', founded: '1984', position: 'right', ideologies: ['Objectivism', 'Right-libertarianism'], wikipedia: 'https://en.wikipedia.org/wiki/Freedom_Party_of_Ontario' },
  { id: 'ca-on-nota', country: 'CA', regions: ['CA-ON'], nativeName: 'None of the Above Direct Democracy Party', abbreviation: 'NOTA', color: '#64748B', founded: '2014', position: 'syncretic', ideologies: ['Direct democracy'], wikipedia: 'https://en.wikipedia.org/wiki/None_of_the_Above_Direct_Democracy_Party' },
  { id: 'ca-on-northern', country: 'CA', regions: ['CA-ON'], nativeName: 'Northern Ontario Party', abbreviation: 'NOP', color: '#0F766E', founded: '1977', position: 'syncretic', ideologies: ['Regionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Northern_Ontario_Party' },
  { id: 'ca-on-fcp', country: 'CA', regions: ['CA-ON'], nativeName: 'Family Coalition Party of Ontario', abbreviation: 'FCP', color: '#6B21A8', founded: '1987', position: 'right', ideologies: ['Social conservatism'] },

  // --- PRINCE EDWARD ISLAND (CA-PE) ---
  { id: 'ca-pe-island', country: 'CA', regions: ['CA-PE'], nativeName: 'Island Party of Prince Edward Island', abbreviation: 'IP', color: '#0369A1', founded: '2010-03-05', position: 'right', ideologies: ['Populism'] },

  // --- QUEBEC (CA-QC) ---
  { id: 'ca-qc-caq', country: 'CA', regions: ['CA-QC'], nativeName: 'Coalition Avenir Québec', abbreviation: 'CAQ', color: '#00A6E2', founded: '2011', position: 'centre-right', ideologies: ['Quebec nationalism', 'Autonomism', 'Conservatism'], website: 'https://coalitionavenirquebec.org/', wikipedia: 'https://en.wikipedia.org/wiki/Coalition_Avenir_Qu%C3%A9bec', qid: 'Q2348226' },
  { id: 'ca-qc-plq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti libéral du Québec', englishName: 'Quebec Liberal Party', abbreviation: 'PLQ', color: '#ED1B2E', founded: '1867', position: 'centre', ideologies: ['Federalism', 'Liberalism'], website: 'https://plq.org/', wikipedia: 'https://en.wikipedia.org/wiki/Quebec_Liberal_Party', qid: 'Q1631384' },
  { id: 'ca-qc-qs', country: 'CA', regions: ['CA-QC'], nativeName: 'Québec solidaire', abbreviation: 'QS', color: '#FF5605', founded: '2006', position: 'left', ideologies: ['Democratic socialism', 'Quebec sovereignty', 'Eco-socialism', 'Feminism'], website: 'https://quebecsolidaire.net/', wikipedia: 'https://en.wikipedia.org/wiki/Qu%C3%A9bec_solidaire', qid: 'Q1577807' },
  { id: 'ca-qc-pq', country: 'CA', regions: ['CA-QC'], nativeName: 'Parti Québécois', abbreviation: 'PQ', color: '#004C9D', founded: '1968', position: 'centre-left', ideologies: ['Quebec sovereignty', 'Quebec nationalism', 'Social democracy'], website: 'https://pq.org/', wikipedia: 'https://en.wikipedia.org/wiki/Parti_Qu%C3%A9b%C3%A9cois', qid: 'Q951197' },
  { id: 'ca-qc-canadian', country: 'CA', regions: ['CA-QC'], nativeName: 'Canadian Party of Quebec', abbreviation: 'CaPQ', color: '#DC2626', founded: '2022', position: 'centre', ideologies: ['Federalism', 'Minority rights'], wikipedia: 'https://en.wikipedia.org/wiki/Canadian_Party_of_Quebec' },
  { id: 'ca-qc-climat', country: 'CA', regions: ['CA-QC'], nativeName: 'Climat Québec', abbreviation: 'CQ', color: '#15803D', founded: '2021', position: 'centre-left', ideologies: ['Green politics', 'Quebec sovereignty'], wikipedia: 'https://en.wikipedia.org/wiki/Climat_Qu%C3%A9bec' },
  // Gauche socialiste is already recorded under ca-qs-gs with ca-qc-gs as a supplement.
  { id: 'ca-qc-klasbatalo', country: 'CA', regions: ['CA-QC'], nativeName: 'Klasbatalo', abbreviation: 'KLAS', color: '#991B1B', founded: '2014', position: 'far-left', ideologies: ['Left communism', 'Communism'], internationalAffiliations: ['ICT / Internationalist Communist Tendency'] },
  { id: 'ca-qc-blocmt', country: 'CA', regions: ['CA-QC'], nativeName: 'Bloc Montréal', abbreviation: 'BM', color: '#2563EB', founded: '2022', position: 'centre', ideologies: ['Federalism', 'Regionalism'], wikipedia: 'https://en.wikipedia.org/wiki/Bloc_Montr%C3%A9al' },
  { id: 'ca-qc-un', country: 'CA', regions: ['CA-QC'], nativeName: 'Union Nationale', abbreviation: 'UN', color: '#1E3A8A', founded: '2020', position: 'right', ideologies: ['Quebec nationalism', 'Conservatism'] },

  // --- SASKATCHEWAN (CA-SK) ---
  { id: 'ca-sk-sask', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan Party', abbreviation: 'SKP', color: '#006837', founded: '1997', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'], website: 'https://www.saskparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_Party', qid: 'Q2225652' },
  { id: 'ca-sk-united', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan United Party', abbreviation: 'SUP', color: '#0F766E', founded: '2022', position: 'right', ideologies: ['Right-wing populism', 'Social conservatism'], wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_United_Party' },
  { id: 'ca-sk-buffalo', country: 'CA', regions: ['CA-SK'], nativeName: 'Buffalo Party of Saskatchewan', abbreviation: 'BPS', color: '#92400E', founded: '2020', position: 'right', ideologies: ['Western alienation', 'Right-wing populism'], wikipedia: 'https://en.wikipedia.org/wiki/Buffalo_Party_of_Saskatchewan' },
  { id: 'ca-sk-progress', country: 'CA', regions: ['CA-SK'], nativeName: 'Saskatchewan Progress Party', abbreviation: 'SPP', formerNames: ['Saskatchewan Liberal Party'], color: '#D71920', founded: '1905', position: 'centre', ideologies: ['Liberalism'], wikipedia: 'https://en.wikipedia.org/wiki/Saskatchewan_Progress_Party' },

  // --- YUKON (CA-YT) ---
  { id: 'ca-yt-yp', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon Party', abbreviation: 'YP', color: '#1A4782', founded: '1978', position: 'centre-right', ideologies: ['Conservatism'], website: 'https://www.yukonparty.ca/', wikipedia: 'https://en.wikipedia.org/wiki/Yukon_Party' },
  { id: 'ca-yt-freedom', country: 'CA', regions: ['CA-YT'], nativeName: 'Yukon Freedom Party', abbreviation: 'YFP', color: '#4B5563', founded: '2021', position: 'right', ideologies: ['Right-libertarianism'] },

  // --- NORTHWEST TERRITORIES & NUNAVUT (CA-NT, CA-NU) ---
  { id: 'ca-nt-consensus', country: 'CA', regions: ['CA-NT'], nativeName: 'Consensus Government (NWT)', abbreviation: 'NWT-CG', color: '#0369A1', position: 'centre', ideologies: ['Non-partisan democracy', 'Consensus democracy'], wikipedia: 'https://en.wikipedia.org/wiki/Consensus_government_in_Canada' },
  { id: 'ca-nu-consensus', country: 'CA', regions: ['CA-NU'], nativeName: 'Consensus Government (Nunavut)', abbreviation: 'NU-CG', color: '#0284C7', position: 'centre', ideologies: ['Non-partisan democracy', 'Consensus democracy'], wikipedia: 'https://en.wikipedia.org/wiki/Consensus_government_in_Canada' },
];

// ============================================================================
// 5. DISTINCT US STATE-SPECIFIC PARTIES (ACROSS US STATES & DC)
//    Note: All 39 US national parties (regions: []) are ALSO available in every state!
// ============================================================================
const US_STATE_PARTIES = [
  // Alaska
  { id: 'us-ak-aip', country: 'US', regions: ['US-AK'], nativeName: 'Alaskan Independence Party', abbreviation: 'AIP', color: '#0369A1', founded: '1978', position: 'right', ideologies: ['Alaskan nationalism', 'Libertarian conservatism'], website: 'https://www.akip.org/', wikipedia: 'https://en.wikipedia.org/wiki/Alaskan_Independence_Party', qid: 'Q1515182' },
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
  { id: 'us-mn-dfl', country: 'US', regions: ['US-MN'], nativeName: 'Minnesota Democratic–Farmer–Labor Party', abbreviation: 'DFL', color: '#0015BC', founded: '1944', position: 'centre-left', ideologies: ['Modern liberalism', 'Social liberalism', 'Agrarianism'], website: 'https://dfl.org/', wikipedia: 'https://en.wikipedia.org/wiki/Minnesota_Democratic%E2%80%93Farmer%E2%80%93Labor_Party', qid: 'Q1937395' },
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
  { id: 'us-ny-con', country: 'US', regions: ['US-NY'], nativeName: 'Conservative Party of New York State', abbreviation: 'CPNYS', color: '#B91C1C', founded: '1962', position: 'right', ideologies: ['Conservatism', 'Social conservatism', 'Fiscal conservatism'], website: 'https://www.cpnys.org/', wikipedia: 'https://en.wikipedia.org/wiki/Conservative_Party_of_New_York_State', qid: 'Q5163079' },
  { id: 'us-ny-ind', country: 'US', regions: ['US-NY'], nativeName: 'Independence Party of New York', abbreviation: 'IPNY', color: '#7C3AED', founded: '1991', position: 'centre', ideologies: ['Centrism', 'Populism'], wikipedia: 'https://en.wikipedia.org/wiki/Independence_Party_of_New_York' },
  // North Dakota
  { id: 'us-nd-demnpl', country: 'US', regions: ['US-ND'], nativeName: 'North Dakota Democratic–Nonpartisan League Party', abbreviation: 'Dem-NPL', color: '#0015BC', founded: '1956', position: 'centre-left', ideologies: ['Modern liberalism', 'Agrarianism'], website: 'https://demnpl.com/', wikipedia: 'https://en.wikipedia.org/wiki/North_Dakota_Democratic%E2%80%93Nonpartisan_League_Party', qid: 'Q7055001' },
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
  { id: 'us-vt-vpp', country: 'US', regions: ['US-VT'], nativeName: 'Vermont Progressive Party', abbreviation: 'VPP', color: '#C62828', founded: '1999', position: 'left', ideologies: ['Progressivism', 'Democratic socialism', 'Social democracy'], parliamentaryRepresentation: [{ chamber: 'Vermont House of Representatives', seats: 3, checkedAt: '2026-12-23', url: 'https://en.wikipedia.org/w/index.php?oldid=1392910847' }, { chamber: 'Vermont Senate', seats: 1, checkedAt: '2026-12-23', url: 'https://en.wikipedia.org/w/index.php?oldid=1389156044' }], website: 'https://www.progressiveparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Vermont_Progressive_Party', qid: 'Q2120957' },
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
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 51.78, seats: 15, source: 'https://outremers360.com/bassin-atlantique-appli/territoriales-2022-a-saint-pierre-et-miquelon-la-liste-archipel-demain-garde-la-tete-de-la-collectivite' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Archipelago_Tomorrow',
  },
  {
    id: 'pm-csa', country: 'PM', nativeName: "Cap sur l'avenir", englishName: 'Course for the Future', abbreviation: 'CSA',
    color: '#E64A19', founded: '2000', position: 'centre-left', ideologies: ['Radicalism', 'Social liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Pierre and Miquelon', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 38.13, seats: 4, source: 'https://outremers360.com/bassin-atlantique-appli/territoriales-2022-a-saint-pierre-et-miquelon-la-liste-archipel-demain-garde-la-tete-de-la-collectivite' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Cap_sur_l%27avenir',
  },
  {
    id: 'pm-epc', country: 'PM', nativeName: 'Ensemble pour construire', englishName: 'Together to Build', abbreviation: 'EPC',
    color: '#E11D48', founded: '2006', position: 'centre-left', ideologies: ['Social democracy'],
    results: [{ election: '2022 Saint Pierre and Miquelon territorial election', date: '2022-03-27', voteShare: 10.09, seats: 0, source: 'https://outremers360.com/bassin-atlantique-appli/territoriales-2022-a-saint-pierre-et-miquelon-la-liste-archipel-demain-garde-la-tete-de-la-collectivite' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Together_to_Build',
  },

  // --- GUADELOUPE (GP) ---
  {
    id: 'gp-gusr', country: 'GP', nativeName: 'Guadeloupe unie, solidaire et responsable', englishName: 'Guadeloupe United, Solidary and Responsible', abbreviation: 'GUSR',
    color: '#16A34A', founded: '1991', position: 'centre-left', ideologies: ['Social democracy', 'Social liberalism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Regional Council of Guadeloupe', seats: 33, checkedAt: VERIFIED }],
    results: [{ election: '2021 Guadeloupe regional election', date: '2021-06-27', voteShare: 72.40, seats: 33, source: 'https://en.wikipedia.org/w/index.php?oldid=1360329266' }],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Guadeloupe,_Solidary_and_Responsible',
  },
  {
    id: 'gp-ps', country: 'GP', nativeName: 'Fédération guadeloupéenne du Parti socialiste', englishName: 'Socialist Party of Guadeloupe', abbreviation: 'FGPS',
    color: '#E11D48', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Regional Council of Guadeloupe', seats: 8, checkedAt: VERIFIED }],
    results: [{ election: '2021 Guadeloupe regional election', date: '2021-06-27', voteShare: 27.60, seats: 8, source: 'https://en.wikipedia.org/w/index.php?oldid=1360329266' }],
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
  {
    id: 'gp-lr', country: 'GP', nativeName: 'Les Républicains (Guadeloupe)', abbreviation: 'LR',
    color: '#0066CC', position: 'centre-right', ideologies: ['Conservatism', 'Gaullism'],
    wikipedia: 'https://en.wikipedia.org/wiki/The_Republicans_(France)',
  },
  {
    id: 'gp-eelv', country: 'GP', nativeName: 'Les Écologistes (Guadeloupe)', abbreviation: 'EELV',
    color: '#00A86B', position: 'centre-left', ideologies: ['Green politics'],
    wikipedia: 'https://en.wikipedia.org/wiki/The_Ecologists_(France)',
  },
  {
    id: 'gp-co', country: 'GP', nativeName: 'Combat ouvrier (Guadeloupe)', abbreviation: 'CO',
    color: '#B91C1C', founded: '1971', position: 'far-left', ideologies: ['Trotskyism', 'Communism'],
    internationalAffiliations: ['UCI / Internationalist Communist Union'],
    wikipedia: 'https://en.wikipedia.org/wiki/Combat_Ouvrier',
  },

  // --- MARTINIQUE (MQ) ---
  {
    id: 'mq-ppm', country: 'MQ', nativeName: 'Parti progressiste martiniquais', englishName: 'Martinican Progressive Party', abbreviation: 'PPM',
    color: '#E11D48', founded: '1958', position: 'centre-left', ideologies: ['Democratic socialism', 'Autonomism', 'Social democracy'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 26, checkedAt: VERIFIED }],
    results: [{ election: '2021 Martinique territorial election', date: '2021-06-27', voteShare: 37.72, seats: 26, source: 'https://en.wikipedia.org/w/index.php?oldid=1360329266' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Martinican_Progressive_Party',
  },
  {
    id: 'mq-mim', country: 'MQ', nativeName: 'Mouvement indépendantiste martiniquais', englishName: 'Martinican Independence Movement', abbreviation: 'MIM',
    color: '#15803D', founded: '1978', position: 'left', ideologies: ['Martinican independence', 'Left-wing nationalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 14, checkedAt: VERIFIED }],
    results: [{ election: '2021 Martinique territorial election', date: '2021-06-27', voteShare: 35.27, seats: 14, source: 'https://en.wikipedia.org/w/index.php?oldid=1360329266' }],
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
  {
    id: 'mq-lme', country: 'MQ', nativeName: 'La Martinique Ensemble', abbreviation: 'LME',
    color: '#0066CC', founded: '2021', position: 'centre-right', ideologies: ['Conservatism', 'Regionalism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Assembly of Martinique', seats: 11, checkedAt: VERIFIED }],
    results: [{ election: '2021 Martinique territorial election', date: '2021-06-27', voteShare: 27.01, seats: 11 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2021_Martinique_territorial_election',
  },
  {
    id: 'mq-fsm', country: 'MQ', nativeName: 'Fédération socialiste de la Martinique', englishName: 'Socialist Federation of Martinique', abbreviation: 'FSM',
    color: '#E11D48', position: 'centre-left', ideologies: ['Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Federation_of_Martinique',
  },
  {
    id: 'mq-co', country: 'MQ', nativeName: 'Combat ouvrier (Martinique)', abbreviation: 'CO',
    color: '#B91C1C', founded: '1971', position: 'far-left', ideologies: ['Trotskyism', 'Communism'],
    internationalAffiliations: ['UCI / Internationalist Communist Union'],
    wikipedia: 'https://en.wikipedia.org/wiki/Combat_Ouvrier',
  },
  {
    id: 'mq-rn', country: 'MQ', nativeName: 'Rassemblement National (Martinique)', abbreviation: 'RN',
    color: '#0D378A', position: 'far-right', ideologies: ['Right-wing populism', 'National conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Rally',
  },

  // --- SAINT BARTHÉLEMY (BL) ---
  {
    id: 'bl-unis', country: 'BL', nativeName: 'Unis pour Saint-Barthélemy', englishName: 'United for Saint Barthélemy', abbreviation: 'USB',
    color: '#0284C7', founded: '2022', position: 'centre-right', ideologies: ['Conservatism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Barthélemy', seats: 13, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Barthélemy territorial election', date: '2022-03-27', voteShare: 50.84, seats: 13, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640562' }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Barth%C3%A9lemy_territorial_election',
  },
  {
    id: 'bl-sbda', country: 'BL', nativeName: "Saint-Barth d'Abord!", englishName: 'Saint-Barth First!', abbreviation: 'SBA',
    color: '#1D4ED8', founded: '2007', position: 'centre-right', ideologies: ['Conservatism', 'Gaullism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Barthélemy', seats: 6, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Barthélemy territorial election', date: '2022-03-27', voteShare: 49.16, seats: 6, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640562' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Saint-Barth_First!',
  },
  {
    id: 'bl-sbae', country: 'BL', nativeName: 'Saint-Barth Action Équilibre', abbreviation: 'SBAE',
    color: '#0F766E', founded: '2022', position: 'centre', ideologies: ['Centrism', 'Regionalism'],
    results: [{ election: '2022 Saint Barthélemy territorial election', date: '2022-03-20', voteShare: 27.07, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640562' }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Barth%C3%A9lemy_territorial_election',
  },

  // --- SAINT MARTIN (MF) ---
  {
    id: 'mf-rsm', country: 'MF', nativeName: 'Rassemblement Saint-Martinois', englishName: 'Saint-Martin Rally', abbreviation: 'RSM',
    color: '#0F766E', founded: '2022', position: 'centre', ideologies: ['Regionalism', 'Centrism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 16, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 49.11, seats: 16, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640597' }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Martin_territorial_election',
  },
  {
    id: 'mf-tg', country: 'MF', nativeName: 'Team Gibbs', abbreviation: 'TG',
    color: '#1D4ED8', founded: '2012', position: 'centre-right', ideologies: ['Conservatism', 'Liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 5, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 33.31, seats: 5, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640597' }],
    wikipedia: 'https://en.wikipedia.org/wiki/2022_Saint_Martin_territorial_election',
  },
  {
    id: 'mf-gh', country: 'MF', nativeName: 'Generation Hope', abbreviation: 'GH',
    color: '#EA580C', founded: '2017', position: 'centre', ideologies: ['Regionalism'],
    parliamentaryRepresentation: [{ chamber: 'Territorial Council of Saint Martin', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-27', voteShare: 17.58, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640597' }],
  },
  {
    id: 'mf-alt', country: 'MF', nativeName: 'Alternative (Saint Martin)', abbreviation: 'ALT',
    color: '#7C3AED', founded: '2022', position: 'centre', ideologies: ['Regionalism', 'Reformism'],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-20', voteShare: 11.15, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640597' }],
  },
  {
    id: 'mf-asm', country: 'MF', nativeName: 'Avenir Saint-Martin', abbreviation: 'ASM',
    color: '#0284C7', founded: '2022', position: 'centre', ideologies: ['Regionalism'],
    results: [{ election: '2022 Saint Martin territorial election', date: '2022-03-20', voteShare: 7.47, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640597' }],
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
  {
    id: 'bm-emp', country: 'BM', nativeName: 'Emperial Group', abbreviation: 'EG',
    color: '#7C3AED', founded: '2024', position: 'centre', ideologies: ['Populism'],
    results: [{ election: '2025 Bermudian general election', date: '2025-02-18', voteShare: 0.43, seats: 0 }],
  },

  // --- CAYMAN ISLANDS (KY) ---
  {
    id: 'ky-ppm', country: 'KY', nativeName: "People's Progressive Movement", abbreviation: 'PPM',
    color: '#DC2626', founded: '2002', position: 'centre-left', ideologies: ['Social democracy', 'Social liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 7, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 27.37, seats: 7, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536695' }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Progressive_Movement_(Cayman_Islands)",
  },
  {
    id: 'ky-cinp', country: 'KY', nativeName: 'Cayman Islands National Party', abbreviation: 'CINP',
    color: '#1D4ED8', founded: '2024', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 19.50, seats: 4, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536695' }],
    wikipedia: 'https://en.wikipedia.org/wiki/2025_Caymanian_general_election',
  },
  {
    id: 'ky-tccp', country: 'KY', nativeName: 'The Caymanian Community Party', abbreviation: 'TCCP',
    color: '#0F766E', founded: '2024', position: 'centre', ideologies: ['Centrism', 'Populism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of the Cayman Islands', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Caymanian general election', date: '2025-04-30', voteShare: 27.00, seats: 4, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536695' }],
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
    results: [{ election: '2025 Turks and Caicos Islands general election', date: '2025-02-07', voteShare: 58.56, seats: 16, source: 'https://en.wikipedia.org/w/index.php?oldid=1372834252' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_National_Party_(Turks_and_Caicos_Islands)',
  },
  {
    id: 'tc-pdm', country: 'TC', nativeName: "People's Democratic Movement", abbreviation: 'PDM',
    color: '#1D4ED8', founded: '1975', position: 'centre-right', ideologies: ['Conservatism', 'Liberal conservatism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the Turks and Caicos Islands', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Turks and Caicos Islands general election', date: '2025-02-07', voteShare: 38.14, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1372834252' }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Democratic_Movement_(Turks_and_Caicos_Islands)",
  },
  {
    id: 'tc-pda', country: 'TC', nativeName: 'Progressive Democratic Alliance', abbreviation: 'PDA',
    color: '#0F766E', founded: '2016', position: 'centre', ideologies: ['Centrism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Democratic_Alliance_(Turks_and_Caicos_Islands)',
  },

  // --- BRITISH VIRGIN ISLANDS (VG) ---
  {
    id: 'vg-vip', country: 'VG', nativeName: 'Virgin Islands Party', abbreviation: 'VIP',
    color: '#15803D', founded: '1971', position: 'centre', ideologies: ['Social liberalism', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 6, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 31.90, seats: 6, source: 'https://en.wikipedia.org/w/index.php?oldid=1382296471' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Virgin_Islands_Party',
  },
  {
    id: 'vg-pvim', country: 'VG', nativeName: 'Progressive Virgin Islands Movement', abbreviation: 'PVIM',
    color: '#EA580C', founded: '2018', position: 'centre', ideologies: ['Centrism', 'Reformism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 34.18, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1382296471' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Virgin_Islands_Movement',
  },
  {
    id: 'vg-ndp', country: 'VG', nativeName: 'National Democratic Party', abbreviation: 'NDP',
    color: '#DC2626', founded: '1999', position: 'centre-right', ideologies: ['Liberal conservatism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of the British Virgin Islands', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 British Virgin Islands general election', date: '2023-04-24', voteShare: 26.08, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1382296471' }],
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
    results: [{ election: '2025 Anguillian general election', date: '2025-02-26', voteShare: 48.92, seats: 8, source: 'https://en.wikipedia.org/w/index.php?oldid=1378187214' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Anguilla_United_Front',
  },
  {
    id: 'ai-apm', country: 'AI', nativeName: 'Anguilla Progressive Movement', abbreviation: 'APM',
    color: '#1D4ED8', founded: '2019', position: 'centre-left', ideologies: ['Social liberalism', 'Progressivism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Anguilla House of Assembly', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2025 Anguillian general election', date: '2025-02-26', voteShare: 47.44, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1378187214' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Anguilla_Progressive_Movement',
  },
  {
    id: 'ai-app', country: 'AI', nativeName: 'Anguilla Progressive Party', abbreviation: 'APP',
    color: '#0D9488', founded: '2008', position: 'centre', ideologies: ['Social liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Anguilla_Progressive_Party',
  },

  // --- MONTSERRAT (MS) ---
  {
    id: 'ms-ua', country: 'MS', nativeName: 'United Alliance', abbreviation: 'UA',
    color: '#0284C7', founded: '2024', position: 'centre', ideologies: ['Centrism', 'Social liberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 5, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 38.72, seats: 5, source: 'https://en.wikipedia.org/w/index.php?oldid=1354489585' }],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Alliance_(Montserrat)',
  },
  {
    id: 'ms-pdm', country: 'MS', nativeName: "People's Democratic Movement", abbreviation: 'PDM',
    color: '#DC2626', founded: '2014', position: 'centre-right', ideologies: ['Conservatism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 28.95, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1354489585' }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Democratic_Movement_(Montserrat)",
  },
  {
    id: 'ms-mcap', country: 'MS', nativeName: 'Movement for Change and Prosperity', abbreviation: 'MCAP',
    color: '#15803D', founded: '2005', position: 'centre', ideologies: ['Centrism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Legislative Assembly of Montserrat', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 27.68, seats: 1, source: 'https://en.wikipedia.org/w/index.php?oldid=1354489585' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Movement_for_Change_and_Prosperity',
  },
  {
    id: 'ms-plm', country: 'MS', nativeName: 'Positive Leadership Movement', abbreviation: 'PLM',
    color: '#EA580C', founded: '2024', position: 'centre', ideologies: ['Reformism'],
    results: [{ election: '2024 Montserratian general election', date: '2024-10-24', voteShare: 2.81, seats: 0 }],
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
  {
    id: 'aw-mas', country: 'AW', nativeName: 'Movimiento Arubano Soberano', englishName: 'Aruban Sovereignty Movement', abbreviation: 'MAS',
    color: '#0F766E', founded: '2017', position: 'centre', ideologies: ['Social liberalism', 'Regionalism'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 3.10, seats: 0 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Aruban_Sovereignty_Movement',
  },
  {
    id: 'aw-lpr', country: 'AW', nativeName: 'Lucha pa Reforma', abbreviation: 'LPR',
    color: '#2563EB', founded: '2024', position: 'centre', ideologies: ['Reformism'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 2.42, seats: 0 }],
  },
  {
    id: 'aw-htc', country: 'AW', nativeName: 'Hubentud Treciendo Cambio', abbreviation: 'HTC',
    color: '#F59E0B', founded: '2021', position: 'centre', ideologies: ['Centrism'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 0.91, seats: 0 }],
  },
  {
    id: 'aw-curpa', country: 'AW', nativeName: 'Cristiannan Uni Reforsando Potencial di Aruba', abbreviation: 'CURPA',
    color: '#6B21A8', founded: '2008', position: 'right', ideologies: ['Christian right', 'Social conservatism'],
    results: [{ election: '2024 Aruban general election', date: '2024-12-06', voteShare: 0.76, seats: 0 }],
  },

  // --- CURAÇAO (CW) ---
  {
    id: 'cw-mfk', country: 'CW', nativeName: 'Movementu Futuro Kòrsou', englishName: 'Movement for the Future of Curaçao', abbreviation: 'MFK',
    color: '#FFFFFF', founded: '2010', position: 'centre', ideologies: ['Populism', 'Autonomism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 13, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 55.20, seats: 13, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536518' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Movement_for_the_Future_of_Cura%C3%A7ao',
  },
  {
    id: 'cw-pnp', country: 'CW', nativeName: 'Partido Nashonal di Pueblo', englishName: "National People's Party", abbreviation: 'PNP',
    color: '#16A34A', founded: '1948', position: 'centre-right', ideologies: ['Christian democracy'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 4, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 16.30, seats: 4, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536518' }],
    wikipedia: "https://en.wikipedia.org/wiki/National_People%27s_Party_(Cura%C3%A7ao)",
  },
  {
    id: 'cw-par', country: 'CW', nativeName: 'Partido Alternativa Real', englishName: 'Real Alternative Party', abbreviation: 'PAR',
    color: '#EAB308', founded: '1993', position: 'centre', ideologies: ['Liberalism', 'Social liberalism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 10.00, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536518' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Real_Alternative_Party',
  },
  {
    id: 'cw-man', country: 'CW', nativeName: 'Partido MAN', abbreviation: 'MAN',
    color: '#1D4ED8', founded: '1971', position: 'centre-left', ideologies: ['Social democracy'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Parliament of Curaçao', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Curaçao general election', date: '2025-03-21', voteShare: 8.50, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536518' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Partido_MAN',
  },
  {
    id: 'cw-tpk', country: 'CW', nativeName: 'Trabou pa Kòrsou', englishName: 'Work for Curaçao', abbreviation: 'TPK',
    color: '#EA580C', founded: '2020', position: 'centre', ideologies: ['Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Work_for_Cura%C3%A7ao',
  },
  {
    id: 'cw-kem', country: 'CW', nativeName: 'Kòrsou Esun Miho', abbreviation: 'KEM',
    color: '#0D9488', founded: '2019', position: 'centre-left', ideologies: ['Populism', 'Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/K%C3%B2rsou_Esun_Miho',
  },
  {
    id: 'cw-pin', country: 'CW', nativeName: 'Partido Inovashon Nashonal', englishName: 'National Innovation Party', abbreviation: 'PIN',
    color: '#7C3AED', founded: '2017', position: 'centre', ideologies: ['Christian democracy', 'Social liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Innovation_Party',
  },
  {
    id: 'cw-mkp', country: 'CW', nativeName: 'Movementu Kousa Promé', abbreviation: 'MKP',
    color: '#B91C1C', founded: '2015', position: 'left', ideologies: ['Socialism', 'Anti-colonialism'],
  },
  {
    id: 'cw-ukp', country: 'CW', nativeName: 'Un Kambio pa Kòrsou', abbreviation: 'UKP',
    color: '#0284C7', founded: '2020', position: 'centre', ideologies: ['Reformism'],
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
  {
    id: 'sx-usp', country: 'SX', nativeName: 'United St. Maarten Party', abbreviation: 'USP',
    color: '#1E3A8A', founded: '2013', position: 'centre-left', ideologies: ['Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/United_St._Maarten_Party',
  },
  {
    id: 'sx-ece', country: 'SX', nativeName: 'Empire Culture Empowerment', abbreviation: 'ECE',
    color: '#B45309', founded: '2023', position: 'centre', ideologies: ['Regionalism'],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 0.55, seats: 0 }],
  },
  {
    id: 'sx-omc', country: 'SX', nativeName: 'Oualichi Movement for Change', abbreviation: 'OMC',
    color: '#0F766E', founded: '2023', position: 'centre', ideologies: ['Reformism'],
    results: [{ election: '2024 Sint Maarten general election (August)', date: '2024-08-19', voteShare: 0.52, seats: 0 }],
  },

  // --- CARIBBEAN NETHERLANDS — BONAIRE (BQ-BO), SINT EUSTATIUS (BQ-SE) & SABA (BQ-SA) ---
  {
    id: 'bq-mpb', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Movementu di Pueblo Boneriano', englishName: 'Bonaire People’s Movement', abbreviation: 'MPB',
    color: '#16A34A', founded: '2013', position: 'centre-right', ideologies: ['Christian democracy', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 33.42, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_People%27s_Movement',
  },
  {
    id: 'bq-pdb', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Partido Demokrátiko Boneriano', englishName: 'Bonaire Democratic Party', abbreviation: 'PDB',
    color: '#DC2626', founded: '1954', position: 'centre-left', ideologies: ['Social democracy'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 26.80, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_Democratic_Party',
  },
  {
    id: 'bq-upb', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Union Patriótiko Boneriano', englishName: 'Bonaire Patriotic Union', abbreviation: 'UPB',
    color: '#1D4ED8', founded: '1969', position: 'centre-right', ideologies: ['Christian democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 20.66, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Bonaire_Patriotic_Union',
  },
  {
    id: 'bq-bo-m21', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Movementu 21', abbreviation: 'M21',
    color: '#0284C7', founded: '2020', position: 'centre', ideologies: ['Reformism', 'Regionalism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Bonaire', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 8.94, seats: 1 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2023_Bonaire_general_election',
  },
  {
    id: 'bq-bo-fsp', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Frente Sosial Progresivo', abbreviation: 'FSP',
    color: '#EA580C', founded: '2018', position: 'centre-left', ideologies: ['Progressivism'],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 3.88, seats: 0 }],
  },
  {
    id: 'bq-bo-1upp', country: 'BQ', regions: ['BQ-BO'], nativeName: '1 Union pa Pueblo', abbreviation: '1UPP',
    color: '#7C3AED', founded: '2022', position: 'centre', ideologies: ['Regionalism'],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 3.55, seats: 0 }],
  },
  {
    id: 'bq-bo-ba', country: 'BQ', regions: ['BQ-BO'], nativeName: 'Boneiru Awor', abbreviation: 'BA',
    color: '#0F766E', founded: '2022', position: 'centre', ideologies: ['Regionalism'],
    results: [{ election: '2023 Bonaire general election', date: '2023-03-15', voteShare: 2.75, seats: 0 }],
  },
  {
    id: 'bq-plp', country: 'BQ', regions: ['BQ-SE'], nativeName: 'Progressive Labour Party (Sint Eustatius)', abbreviation: 'PLP-SE',
    color: '#15803D', founded: '2001', position: 'centre-left', ideologies: ['Social democracy', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Sint Eustatius', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Sint Eustatius general election', date: '2023-03-15', voteShare: 57.53, seats: 3 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Labour_Party_(Sint_Eustatius)',
  },
  {
    id: 'bq-dp', country: 'BQ', regions: ['BQ-SE'], nativeName: 'Democratic Party (Sint Eustatius)', abbreviation: 'DP-SE',
    color: '#DC2626', founded: '1948', position: 'centre', ideologies: ['Liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Sint Eustatius', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2023 Sint Eustatius general election', date: '2023-03-15', voteShare: 42.47, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Party_(Sint_Eustatius)',
  },
  {
    id: 'bq-se-upc', country: 'BQ', regions: ['BQ-SE'], nativeName: "United People's Coalition (Sint Eustatius)", abbreviation: 'UPC-SE',
    color: '#2563EB', founded: '2010', position: 'centre', ideologies: ['Regionalism'],
  },
  {
    id: 'bq-wipm', country: 'BQ', regions: ['BQ-SA'], nativeName: "Windward Islands People's Movement (Saba)", abbreviation: 'WIPM',
    color: '#EA580C', founded: '1970', position: 'centre', ideologies: ['Christian democracy', 'Regionalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Saba', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2023 Saba general election', date: '2023-03-15', voteShare: 60.82, seats: 3 }],
    wikipedia: "https://en.wikipedia.org/wiki/Windward_Islands_People%27s_Movement",
  },
  {
    id: 'bq-sa-pep', country: 'BQ', regions: ['BQ-SA'], nativeName: 'Party for Equality and Progress', abbreviation: 'PEP',
    color: '#0284C7', founded: '2023', position: 'centre-left', ideologies: ['Progressivism', 'Regionalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'Island Council of Saba', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2023 Saba general election', date: '2023-03-15', voteShare: 39.18, seats: 2 }],
    wikipedia: 'https://en.wikipedia.org/wiki/2023_Saba_general_election',
  },
  {
    id: 'bq-sa-slp', country: 'BQ', regions: ['BQ-SA'], nativeName: 'Saba Labour Party', abbreviation: 'SLP',
    color: '#DC2626', founded: '1991', position: 'centre-left', ideologies: ['Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/Saba_Labour_Party',
  },
];

// ============================================================================
// 7. MEXICO — CURRENT & PREVIOUS PARLIAMENT, EXTRA-PARLIAMENTARY,
//    SOCIALIST, COMMUNIST & INTERNATIONAL AFFILIATES
// ============================================================================
const MX_PARTIES = [
  // --- CURRENT & PREVIOUS PARLIAMENT (LXVI & LXV Legislatures) ---
  {
    id: 'mx-morena', country: 'MX', nativeName: 'Morena', englishName: 'National Regeneration Movement',
    aliases: ['Movimiento Regeneración Nacional'], abbreviation: 'MORENA',
    color: '#B5261E', founded: '2011', position: 'left',
    ideologies: ['Left-wing populism', 'Social democracy', 'Left-wing nationalism', 'Anti-neoliberalism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 257, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 67, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 42.49, seats: 257, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 34.10, seats: 198, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://morena.org/', wikipedia: 'https://en.wikipedia.org/wiki/Morena_(political_party)', qid: 'Q15717618',
  },
  {
    id: 'mx-pan', country: 'MX', nativeName: 'Partido Acción Nacional', englishName: 'National Action Party',
    abbreviation: 'PAN', color: '#00569C', founded: '1939', position: 'centre-right',
    ideologies: ['Christian democracy', 'Conservatism', 'Liberal conservatism', 'Economic liberalism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 71, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 21, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 17.56, seats: 71, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 18.24, seats: 114, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://www.pan.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/National_Action_Party_(Mexico)', qid: 'Q851087',
  },
  {
    id: 'mx-pvem', country: 'MX', nativeName: 'Partido Verde Ecologista de México', englishName: 'Ecologist Green Party of Mexico',
    abbreviation: 'PVEM', color: '#50B747', founded: '1986', position: 'centre',
    ideologies: ['Green politics', 'Environmentalism', 'Centrism'],
    internationalAffiliations: ['GG / Global Greens'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 60, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 14, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 8.72, seats: 60, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 5.43, seats: 43, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://www.partidoverde.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Ecologist_Green_Party_of_Mexico', qid: 'Q1570921',
  },
  {
    id: 'mx-pt', country: 'MX', nativeName: 'Partido del Trabajo', englishName: 'Labor Party',
    abbreviation: 'PT', color: '#DA251D', founded: '1990', position: 'left',
    ideologies: ['Democratic socialism', 'Left-wing populism', 'Labourism', 'Socialism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 47, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 6, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 5.69, seats: 47, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 3.25, seats: 37, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://partidodeltrabajo.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Labor_Party_(Mexico)', qid: 'Q540320',
  },
  {
    id: 'mx-pri', country: 'MX', nativeName: 'Partido Revolucionario Institucional', englishName: 'Institutional Revolutionary Party',
    abbreviation: 'PRI', color: '#00923F', founded: '1929', position: 'centre',
    ideologies: ['Centrism', 'Social democracy', 'Corporatism', 'Neoliberalism'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 36, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 14, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 11.57, seats: 36, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 17.73, seats: 70, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://pri.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Institutional_Revolutionary_Party', qid: 'Q682969',
  },
  {
    id: 'mx-mc', country: 'MX', nativeName: 'Movimiento Ciudadano', englishName: "Citizens' Movement",
    abbreviation: 'MC', color: '#FF8300', founded: '1999', position: 'centre-left',
    ideologies: ['Social democracy', 'Social liberalism', 'Progressivism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies of Mexico', seats: 27, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
      { chamber: 'Senate of the Republic of Mexico', seats: 5, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/LXVI_Legislature_of_the_Mexican_Congress' },
    ],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 11.35, seats: 27, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 7.02, seats: 23, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://movimientociudadano.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Citizens%27_Movement_(Mexico)', qid: 'Q10920094',
  },
  {
    id: 'mx-prd', country: 'MX', nativeName: 'Partido de la Revolución Democrática', englishName: 'Party of the Democratic Revolution',
    abbreviation: 'PRD', color: '#FFCB05', founded: '1989', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism', 'Social liberalism'],
    internationalAffiliations: ['SI / Socialist International', 'PA / Progressive Alliance'],
    results: [
      { election: '2024 Mexican legislative election', date: '2024-06-02', voteShare: 2.53, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Mexican_general_election' },
      { election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 3.65, seats: 15, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' },
    ],
    website: 'https://www.prd.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Party_of_the_Democratic_Revolution', qid: 'Q829892',
  },

  // --- EXTRA-PARLIAMENTARY & REGIONAL PARTIES (12) ---
  {
    id: 'mx-pes', country: 'MX', nativeName: 'Partido Encuentro Solidario', englishName: 'Solidarity Encounter Party',
    abbreviation: 'PES', color: '#6E267B', founded: '2020', position: 'right',
    ideologies: ['Social conservatism', 'Christian right', 'Conservatism'],
    results: [{ election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 2.75, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Solidarity_Encounter_Party',
  },
  {
    id: 'mx-fxm', country: 'MX', nativeName: 'Fuerza por México', englishName: 'Force for Mexico',
    abbreviation: 'FxM', color: '#EC4899', founded: '2020', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism', 'Centrism'],
    results: [{ election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 2.47, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Force_for_Mexico',
  },
  {
    id: 'mx-rsp', country: 'MX', nativeName: 'Redes Sociales Progresistas', englishName: 'Progressive Social Networks',
    abbreviation: 'RSP', color: '#E11D48', founded: '2020', position: 'centre',
    ideologies: ['Centrism', 'Progressivism', 'Liberalism'],
    results: [{ election: '2021 Mexican legislative election', date: '2021-06-06', voteShare: 1.77, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Mexican_legislative_election' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Social_Networks',
  },
  {
    id: 'mx-panal', country: 'MX', nativeName: 'Nueva Alianza', englishName: 'New Alliance Party',
    abbreviation: 'PANAL', color: '#00A8B5', founded: '2005', position: 'centre',
    ideologies: ['Liberalism', 'Centrism', 'Social liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/New_Alliance_Party_(Mexico)', qid: 'Q2080372',
  },
  {
    id: 'mx-somos', country: 'MX', nativeName: 'Somos México', aliases: ['Somos MX', 'Frente Cívico Nacional'], abbreviation: 'SMX',
    color: '#EC4899', founded: '2025', position: 'centre',
    ideologies: ['Liberalism', 'Social democracy', 'Centrism'],
    website: 'https://somosmx.org.mx/',
  },
  {
    id: 'mx-mv', country: 'MX', nativeName: 'Movimiento Viva México', abbreviation: 'MVM',
    color: '#1E3A8A', founded: '2024', position: 'far-right',
    ideologies: ['National conservatism', 'Social conservatism', 'Christian right', 'Right-wing populism'],
    website: 'https://movimientovivamexico.org/',
  },
  {
    id: 'mx-mlm', country: 'MX', nativeName: 'Movimiento Libertario de México', englishName: 'Libertarian Movement of Mexico', abbreviation: 'MLM',
    color: '#F5C400', founded: '2016', position: 'right',
    ideologies: ['Libertarianism', 'Classical liberalism', 'Right-libertarianism'],
  },
  {
    id: 'mx-pirate', country: 'MX', nativeName: 'Partido Pirata Mexicano', englishName: 'Mexican Pirate Party', abbreviation: 'PPM',
    color: '#111827', founded: '2009', position: 'syncretic',
    ideologies: ['Pirate politics', 'Civil libertarianism', 'Direct democracy'],
    internationalAffiliations: ['PPI / Pirate Parties International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Mexican_Pirate_Party',
  },
  {
    id: 'mx-hagamos', country: 'MX', nativeName: 'Hagamos', abbreviation: 'HAG',
    color: '#7C3AED', founded: '2020', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism', 'Regionalism'],
    website: 'https://hagamosjalisco.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Hagamos_(political_party)',
  },
  {
    id: 'mx-futuro', country: 'MX', nativeName: 'Futuro', abbreviation: 'FUT',
    color: '#2563EB', founded: '2020', position: 'centre-left',
    ideologies: ['Progressivism', 'Social democracy', 'Feminism', 'Environmentalism'],
    website: 'https://futurojalisco.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Futuro_(political_party)',
  },
  {
    id: 'mx-pas', country: 'MX', nativeName: 'Partido Sinaloense', englishName: 'Sinaloan Party', abbreviation: 'PAS',
    color: '#7E22CE', founded: '2012', position: 'centre',
    ideologies: ['Regionalism', 'Social liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Sinaloan_Party',
  },
  {
    id: 'mx-uns', country: 'MX', nativeName: 'Unión Nacional Sinarquista', englishName: 'National Synarchist Union', abbreviation: 'UNS',
    color: '#991B1B', founded: '1937', position: 'far-right',
    ideologies: ['Christian right', 'National conservatism', 'Social conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Synarchist_Union', qid: 'Q3236662',
  },

  // --- SOCIALIST, COMMUNIST & INTERNATIONAL AFFILIATE PARTIES (20) ---
  {
    id: 'mx-pcm', country: 'MX', nativeName: 'Partido Comunista de México', englishName: 'Communist Party of Mexico',
    abbreviation: 'PCM', color: '#CC0000', founded: '1994', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    website: 'https://comunistas-mexicanos.org/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Mexico_(2011)',
  },
  {
    id: 'mx-pcmlm', country: 'MX', nativeName: 'Partido Comunista de México (Marxista-Leninista)', englishName: 'Communist Party of Mexico (Marxist–Leninist)',
    abbreviation: 'PCM-ML', color: '#A50021', founded: '1978', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Hoxhaism'],
    internationalAffiliations: ['CIPOML / International Conference of Marxist–Leninist Parties and Organizations'],
    website: 'https://vanguardiaproletaria.org/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Mexico_(Marxist%E2%80%93Leninist)',
  },
  {
    id: 'mx-ppsm', country: 'MX', nativeName: 'Partido Popular Socialista de México', englishName: "Popular Socialist Party of Mexico",
    abbreviation: 'PPSM', color: '#B91C1C', founded: '1997', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Socialism', 'Anti-imperialism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    website: 'https://ppsmexico.org/', wikipedia: 'https://en.wikipedia.org/wiki/Popular_Socialist_Party_of_Mexico',
  },
  {
    id: 'mx-pps', country: 'MX', nativeName: 'Partido Popular Socialista', englishName: 'Popular Socialist Party',
    abbreviation: 'PPS', color: '#D91E2A', founded: '1948', position: 'left',
    ideologies: ['Socialism', 'Marxism', 'Left-wing nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Popular_Socialist_Party_(Mexico)', qid: 'Q753446',
  },
  {
    id: 'mx-ocr', country: 'MX', nativeName: 'Organización Comunista Revolucionaria', englishName: 'Revolutionary Communist Organization',
    formerNames: ['La Izquierda Socialista'], abbreviation: 'OCR', color: '#DA251D', founded: '2024', position: 'far-left',
    ideologies: ['Communism', 'Trotskyism', 'Marxism'],
    internationalAffiliations: ['RCI / Revolutionary Communist International'],
    website: 'https://marxismo.mx/',
  },
  {
    id: 'mx-mts', country: 'MX', nativeName: 'Movimiento de los Trabajadores Socialistas', englishName: 'Socialist Workers Movement',
    abbreviation: 'MTS', color: '#DC2626', founded: '2004', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism', 'Revolutionary socialism'],
    internationalAffiliations: ['FT-CI / Trotskyist Fraction – Fourth International'],
    website: 'https://www.laizquierdadiario.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Socialist_Workers_Movement_(Mexico)',
  },
  {
    id: 'mx-prt', country: 'MX', nativeName: 'Partido Revolucionario de los Trabajadores', englishName: "Revolutionary Workers' Party",
    abbreviation: 'PRT', color: '#C8102E', founded: '1976', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism', 'Eco-socialism'],
    internationalAffiliations: ['FI / Fourth International'],
    website: 'https://prt.org.mx/', wikipedia: 'https://en.wikipedia.org/wiki/Revolutionary_Workers%27_Party_(Mexico)', qid: 'Q3227945',
  },
  {
    id: 'mx-pos', country: 'MX', nativeName: 'Movimiento al Socialismo', formerNames: ['Partido Obrero Socialista'],
    abbreviation: 'MAS-MX', color: '#B91C1C', founded: '1980', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism', 'Socialism'],
    internationalAffiliations: ['ISL / International Socialist League'],
    website: 'https://masmexico.org/',
  },
  {
    id: 'mx-as', country: 'MX', nativeName: 'Alternativa Socialista', englishName: 'Socialist Alternative (Mexico)',
    abbreviation: 'AS-MX', color: '#D91E2A', founded: '2019', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism', 'Socialism'],
    internationalAffiliations: ['ISA / International Socialist Alternative'],
    website: 'https://alternativasocialista.org.mx/',
  },
  {
    id: 'mx-lct', country: 'MX', nativeName: 'Liga Comunista de los Trabajadores', englishName: "Workers' Communist League",
    abbreviation: 'LCT', color: '#991B1B', founded: '2016', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
    internationalAffiliations: ['IWL-FI / International Workers League – Fourth International'],
  },
  {
    id: 'mx-sep', country: 'MX', nativeName: 'Grupo Socialista por la Igualdad', englishName: 'Socialist Equality Group (Mexico)',
    abbreviation: 'GSI', color: '#B91C1C', founded: '2018', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Orthodox Marxism'],
    internationalAffiliations: ['ICFI / International Committee of the Fourth International'],
    website: 'https://www.wsws.org/es',
  },
  {
    id: 'mx-nci', country: 'MX', nativeName: 'Núcleo Comunista Internacionalista', englishName: 'Internationalist Communist Nucleus',
    abbreviation: 'NCI', color: '#991B1B', founded: '2020', position: 'far-left',
    ideologies: ['Left communism', 'Communism', 'Marxism'],
    internationalAffiliations: ['ICT / Internationalist Communist Tendency'],
  },
  {
    id: 'mx-ls', country: 'MX', nativeName: 'Liga Socialista', englishName: 'Socialist League (Mexico)',
    abbreviation: 'LS-MX', color: '#C81E1E', founded: '2015', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
  },
  {
    id: 'mx-fpr', country: 'MX', nativeName: 'Frente Popular Revolucionario', englishName: 'Revolutionary Popular Front',
    abbreviation: 'FPR', color: '#CC0000', founded: '2002', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    website: 'https://fprmexico.org/', wikipedia: 'https://en.wikipedia.org/wiki/Popular_Revolutionary_Front',
  },
  {
    id: 'mx-mcm', country: 'MX', nativeName: 'Movimiento Comunista Mexicano', englishName: 'Mexican Communist Movement',
    abbreviation: 'MCM', color: '#B22222', founded: '2008', position: 'far-left',
    ideologies: ['Communism', 'Marxism', 'Socialism'],
    website: 'https://movimientocomunistamexicano.org/',
  },
  {
    id: 'mx-lus', country: 'MX', nativeName: 'Liga de Unidad Socialista', englishName: 'Socialist Unity League',
    abbreviation: 'LUS', color: '#DC2626', founded: '1996', position: 'far-left',
    ideologies: ['Trotskyism', 'Socialism', 'Marxism'],
    website: 'https://unidadsocialista.org/',
  },
  {
    id: 'mx-opt', country: 'MX', nativeName: 'Organización Política del Pueblo y los Trabajadores', englishName: "Political Organization of the People and Workers",
    abbreviation: 'OPT', color: '#E11D48', founded: '2011', position: 'left',
    ideologies: ['Democratic socialism', 'Socialism', 'Labourism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Political_Organization_of_the_People_and_Workers',
  },
  {
    id: 'mx-cni', country: 'MX', nativeName: 'Congreso Nacional Indígena', englishName: 'National Indigenous Congress',
    aliases: ['Concejo Indígena de Gobierno', 'EZLN'], abbreviation: 'CNI',
    color: '#111827', founded: '1996', position: 'far-left',
    ideologies: ['Libertarian socialism', 'Socialism', 'Anti-capitalism', 'Indigenous rights'],
    website: 'https://www.congresonacionalindigena.org/', wikipedia: 'https://en.wikipedia.org/wiki/National_Indigenous_Congress',
  },
  {
    id: 'mx-pcr', country: 'MX', nativeName: 'Partido Comunista Revolucionario (México)', englishName: 'Revolutionary Communist Party (Mexico)',
    abbreviation: 'PCR-MX', color: '#991B1B', founded: '1995', position: 'far-left',
    ideologies: ['Communism', 'Maoism', 'Marxism–Leninism'],
  },
  {
    id: 'mx-mspp', country: 'MX', nativeName: 'Movimiento Socialista del Poder Popular', englishName: 'Socialist Movement of Popular Power',
    abbreviation: 'MSPP', color: '#DC2626', founded: '2015', position: 'far-left',
    ideologies: ['Socialism', 'Marxism', 'Anti-imperialism'],
  },
];

// ============================================================================
// 8. LESSER ANTILLES SOVEREIGN COUNTRIES (AG, KN, DM, LC, VC, BB, GD, TT)
//    All current & previous parliamentary parties, extra-parliamentary parties,
//    socialist/communist parties & international affiliates.
// ============================================================================
const LESSER_ANTILLES_PARTIES = [
  // --- ANTIGUA AND BARBUDA (AG) ---
  {
    id: 'ag-ablp', country: 'AG', nativeName: 'Antigua and Barbuda Labour Party', abbreviation: 'ABLP',
    color: '#DC2626', founded: '1946', position: 'centre-left', ideologies: ['Social democracy', 'Labourism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Antigua and Barbuda', seats: 9, checkedAt: VERIFIED }],
    results: [
      { election: '2023 Antiguan general election', date: '2023-01-18', voteShare: 47.06, seats: 9, source: 'https://en.wikipedia.org/wiki/2023_Antiguan_general_election' },
      { election: '2018 Antiguan general election', date: '2018-03-21', voteShare: 59.24, seats: 15, source: 'https://en.wikipedia.org/w/index.php?oldid=1375391842' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Antigua_and_Barbuda_Labour_Party',
  },
  {
    id: 'ag-upp', country: 'AG', nativeName: 'United Progressive Party', abbreviation: 'UPP',
    color: '#1D4ED8', founded: '1992', position: 'centre-left', ideologies: ['Social democracy', 'Progressivism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Antigua and Barbuda', seats: 6, checkedAt: VERIFIED }],
    results: [
      { election: '2023 Antiguan general election', date: '2023-01-18', voteShare: 45.22, seats: 6, source: 'https://en.wikipedia.org/wiki/2023_Antiguan_general_election' },
      { election: '2018 Antiguan general election', date: '2018-03-21', voteShare: 37.09, seats: 1, source: 'https://en.wikipedia.org/w/index.php?oldid=1375391842' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Progressive_Party_(Antigua_and_Barbuda)',
  },
  {
    id: 'ag-bpm', country: 'AG', nativeName: "Barbuda People's Movement", abbreviation: 'BPM',
    color: '#15803D', founded: '1979', position: 'centre', ideologies: ['Regionalism', 'Autonomism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Antigua and Barbuda', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2023 Antiguan general election', date: '2023-01-18', voteShare: 1.46, seats: 1, source: 'https://en.wikipedia.org/wiki/2023_Antiguan_general_election' }],
    wikipedia: "https://en.wikipedia.org/wiki/Barbuda_People%27s_Movement",
  },
  {
    id: 'ag-dna', country: 'AG', nativeName: 'Democratic National Alliance', abbreviation: 'DNA',
    color: '#0D9488', founded: '2017', position: 'centre', ideologies: ['Centrism', 'Social liberalism'],
    results: [{ election: '2023 Antiguan general election', date: '2023-01-18', voteShare: 1.09, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1378511900' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_National_Alliance_(Antigua_and_Barbuda)',
  },
  {
    id: 'ag-aclm', country: 'AG', nativeName: 'Antigua Caribbean Liberation Movement', abbreviation: 'ACLM',
    color: '#B91C1C', founded: '1968', position: 'left', ideologies: ['Socialism', 'Democratic socialism', 'Pan-Africanism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Antigua_Caribbean_Liberation_Movement',
  },

  // --- SAINT KITTS AND NEVIS (KN) ---
  {
    id: 'kn-sknlp', country: 'KN', nativeName: 'Saint Kitts and Nevis Labour Party', abbreviation: 'SKNLP',
    color: '#DC2626', founded: '1932', position: 'centre-left', ideologies: ['Social democracy', 'Labourism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'National Assembly of Saint Kitts and Nevis', seats: 6, checkedAt: VERIFIED }],
    results: [
      { election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 45.75, seats: 6, source: 'https://en.wikipedia.org/wiki/2022_Saint_Kitts_and_Nevis_general_election' },
      { election: '2020 Saint Kitts and Nevis general election', date: '2020-06-05', voteShare: 37.35, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1365640209' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Saint_Kitts_and_Nevis_Labour_Party',
  },
  {
    id: 'kn-ccm', country: 'KN', nativeName: "Concerned Citizens' Movement", abbreviation: 'CCM',
    color: '#1D4ED8', founded: '1987', position: 'centre', ideologies: ['Regionalism', 'Nevisian autonomism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'National Assembly of Saint Kitts and Nevis', seats: 3, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 11.82, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1391907345' }],
    wikipedia: "https://en.wikipedia.org/wiki/Concerned_Citizens%27_Movement",
  },
  {
    id: 'kn-plp', country: 'KN', nativeName: "People's Labour Party", abbreviation: 'PLP',
    color: '#EA580C', founded: '2013', position: 'centre', ideologies: ['Social liberalism', 'Populism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'National Assembly of Saint Kitts and Nevis', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 17.14, seats: 1, source: 'https://en.wikipedia.org/w/index.php?oldid=1391907345' }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Labour_Party_(Saint_Kitts_and_Nevis)",
  },
  {
    id: 'kn-pam', country: 'KN', nativeName: "People's Action Movement", abbreviation: 'PAM',
    color: '#EAB308', founded: '1965', position: 'centre-right', ideologies: ['Conservatism', 'Liberal conservatism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'National Assembly of Saint Kitts and Nevis', seats: 1, checkedAt: VERIFIED }],
    results: [{ election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 16.13, seats: 1, source: 'https://en.wikipedia.org/w/index.php?oldid=1391907345' }],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_Action_Movement",
  },
  {
    id: 'kn-nrp', country: 'KN', nativeName: 'Nevis Reformation Party', abbreviation: 'NRP',
    color: '#15803D', founded: '1970', position: 'centre', ideologies: ['Regionalism', 'Social liberalism'],
    results: [{ election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 8.91, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1391907345' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Nevis_Reformation_Party',
  },
  {
    id: 'kn-mrm', country: 'KN', nativeName: 'Moral Restoration Movement', abbreviation: 'MRM',
    color: '#7C3AED', founded: '2022', position: 'centre-right', ideologies: ['Social conservatism'],
    results: [{ election: '2022 Saint Kitts and Nevis general election', date: '2022-08-05', voteShare: 0.23, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1391907345' }],
  },

  // --- DOMINICA (DM) ---
  {
    id: 'dm-dlp', country: 'DM', nativeName: 'Dominica Labour Party', abbreviation: 'DLP',
    color: '#DC2626', founded: '1955', position: 'centre-left', ideologies: ['Social democracy', 'Democratic socialism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Dominica', seats: 19, checkedAt: VERIFIED }],
    results: [
      { election: '2022 Dominican general election', date: '2022-12-06', voteShare: 82.38, seats: 19, source: 'https://en.wikipedia.org/wiki/2022_Dominican_general_election' },
      { election: '2019 Dominican general election', date: '2019-12-06', voteShare: 59.01, seats: 18, source: 'https://en.wikipedia.org/w/index.php?oldid=1368403659' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Dominica_Labour_Party',
  },
  {
    id: 'dm-uwp', country: 'DM', nativeName: "United Workers' Party", abbreviation: 'UWP',
    color: '#1D4ED8', founded: '1988', position: 'centre-right', ideologies: ['Liberal conservatism', 'Centrism'],
    governmentRole: 'main-opposition',
    results: [{ election: '2019 Dominican general election', date: '2019-12-06', voteShare: 40.99, seats: 3, source: 'https://en.wikipedia.org/w/index.php?oldid=1368403659' }],
    wikipedia: "https://en.wikipedia.org/wiki/United_Workers%27_Party_(Dominica)",
  },
  {
    id: 'dm-tud', country: 'DM', nativeName: 'Team Unity Dominica', abbreviation: 'TUD',
    color: '#0D9488', founded: '2022', position: 'centre', ideologies: ['Centrism', 'Reformism'],
    results: [{ election: '2022 Dominican general election', date: '2022-12-06', voteShare: 0.83, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1392078158' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Team_Unity_Dominica',
  },
  {
    id: 'dm-dfp', country: 'DM', nativeName: 'Dominica Freedom Party', abbreviation: 'DFP',
    color: '#15803D', founded: '1968', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    wikipedia: 'https://en.wikipedia.org/wiki/Dominica_Freedom_Party',
  },
  {
    id: 'dm-app', country: 'DM', nativeName: 'Alternative Peoples Party', abbreviation: 'APP',
    color: '#7C3AED', founded: '2020', position: 'centre', ideologies: ['Progressivism', 'Centrism'],
  },

  // --- SAINT LUCIA (LC) ---
  {
    id: 'lc-slp', country: 'LC', nativeName: 'Saint Lucia Labour Party', abbreviation: 'SLP',
    color: '#DC2626', founded: '1950', position: 'centre-left', ideologies: ['Social democracy', 'Labourism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Saint Lucia', seats: 14, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Saint Lucian general election', date: '2025-12-01', voteShare: 55.77, seats: 14, source: 'https://en.wikipedia.org/wiki/2025_Saint_Lucian_general_election' },
      { election: '2021 Saint Lucian general election', date: '2021-07-26', voteShare: 50.14, seats: 13, source: 'https://en.wikipedia.org/w/index.php?oldid=1376058732' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Saint_Lucia_Labour_Party',
  },
  {
    id: 'lc-uwp', country: 'LC', nativeName: 'United Workers Party', abbreviation: 'UWP',
    color: '#EAB308', founded: '1964', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Saint Lucia', seats: 1, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Saint Lucian general election', date: '2025-12-01', voteShare: 37.21, seats: 1, source: 'https://en.wikipedia.org/wiki/2025_Saint_Lucian_general_election' },
      { election: '2021 Saint Lucian general election', date: '2021-07-26', voteShare: 42.91, seats: 2, source: 'https://en.wikipedia.org/w/index.php?oldid=1376058732' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Workers_Party_(Saint_Lucia)',
  },
  {
    id: 'lc-ngp', country: 'LC', nativeName: 'National Green Party', abbreviation: 'NGP',
    color: '#15803D', founded: '2021', position: 'centre-left', ideologies: ['Green politics', 'Environmentalism'],
    results: [{ election: '2021 Saint Lucian general election', date: '2021-07-26', voteShare: 0.31, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1376058732' }],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Green_Party_(Saint_Lucia)',
  },
  {
    id: 'lc-lpm', country: 'LC', nativeName: "Lucian People's Movement", abbreviation: 'LPM',
    color: '#0284C7', founded: '2010', position: 'centre', ideologies: ['Social liberalism', 'Reformism'],
    wikipedia: "https://en.wikipedia.org/wiki/Lucian_People%27s_Movement",
  },
  {
    id: 'lc-plp', country: 'LC', nativeName: 'Progressive Labour Party (Saint Lucia)', abbreviation: 'PLP-LC',
    color: '#B91C1C', founded: '1981', position: 'left', ideologies: ['Socialism', 'Democratic socialism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Labour_Party_(Saint_Lucia)',
  },

  // --- SAINT VINCENT AND THE GRENADINES (VC) ---
  {
    id: 'vc-ndp', country: 'VC', nativeName: 'New Democratic Party', abbreviation: 'NDP',
    color: '#EAB308', founded: '1975', position: 'centre-right', ideologies: ['Conservatism', 'Liberal conservatism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Saint Vincent and the Grenadines', seats: 14, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Vincentian general election', date: '2025-11-27', voteShare: 57.74, seats: 14, source: 'https://en.wikipedia.org/wiki/2025_Vincentian_general_election' },
      { election: '2020 Vincentian general election', date: '2020-11-05', voteShare: 50.33, seats: 6, source: 'https://en.wikipedia.org/w/index.php?oldid=1389704988' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/New_Democratic_Party_(Saint_Vincent_and_the_Grenadines)',
  },
  {
    id: 'vc-ulp', country: 'VC', nativeName: 'Unity Labour Party', abbreviation: 'ULP',
    color: '#DC2626', founded: '1994', position: 'left', ideologies: ['Democratic socialism', 'Socialism', 'Anti-imperialism'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Saint Vincent and the Grenadines', seats: 1, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Vincentian general election', date: '2025-11-27', voteShare: 42.14, seats: 1, source: 'https://en.wikipedia.org/wiki/2025_Vincentian_general_election' },
      { election: '2020 Vincentian general election', date: '2020-11-05', voteShare: 49.59, seats: 9, source: 'https://en.wikipedia.org/w/index.php?oldid=1389704988' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Unity_Labour_Party',
  },
  {
    id: 'vc-gp', country: 'VC', nativeName: 'Saint Vincent and the Grenadines Green Party', abbreviation: 'SVGGP',
    color: '#15803D', founded: '2005', position: 'centre-left', ideologies: ['Green politics', 'Environmentalism'],
    internationalAffiliations: ['GG / Global Greens'],
    results: [{ election: '2020 Vincentian general election', date: '2020-11-05', voteShare: 0.05, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1389704988' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Saint_Vincent_and_the_Grenadines_Green_Party',
  },
  {
    id: 'vc-drp', country: 'VC', nativeName: 'Democratic Republican Party', abbreviation: 'DRP',
    color: '#0284C7', founded: '2012', position: 'centre', ideologies: ['Republicanism', 'Social conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Republican_Party_(Saint_Vincent_and_the_Grenadines)',
  },

  // --- BARBADOS (BB) ---
  {
    id: 'bb-blp', country: 'BB', nativeName: 'Barbados Labour Party', abbreviation: 'BLP',
    color: '#DC2626', founded: '1938', position: 'centre-left', ideologies: ['Social democracy', 'Republicanism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Assembly of Barbados', seats: 30, checkedAt: VERIFIED }],
    results: [
      { election: '2026 Barbadian general election', date: '2026-02-11', voteShare: 69.83, seats: 30, source: 'https://en.wikipedia.org/wiki/2026_Barbadian_general_election' },
      { election: '2022 Barbadian general election', date: '2022-01-19', voteShare: 69.26, seats: 30, source: 'https://en.wikipedia.org/w/index.php?oldid=1390701561' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Barbados_Labour_Party',
  },
  {
    id: 'bb-dlp', country: 'BB', nativeName: 'Democratic Labour Party', abbreviation: 'DLP',
    color: '#EAB308', founded: '1955', position: 'centre-left', ideologies: ['Social democracy', 'Democratic socialism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'main-opposition',
    results: [
      { election: '2026 Barbadian general election', date: '2026-02-11', voteShare: 27.31, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Barbadian_general_election' },
      { election: '2022 Barbadian general election', date: '2022-01-19', voteShare: 26.41, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1390701561' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Labour_Party_(Barbados)',
  },
  {
    id: 'bb-app', country: 'BB', nativeName: 'Alliance Party for Progress', abbreviation: 'APP',
    color: '#7C3AED', founded: '2022', position: 'centre', ideologies: ['Centrism', 'Social liberalism'],
    results: [{ election: '2022 Barbadian general election', date: '2022-01-19', voteShare: 2.71, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1390701561' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Alliance_Party_for_Progress',
  },
  {
    id: 'bb-sb', country: 'BB', nativeName: 'Solutions Barbados', abbreviation: 'SB',
    color: '#0284C7', founded: '2015', position: 'centre', ideologies: ['Centrism', 'Populism'],
    results: [{ election: '2022 Barbadian general election', date: '2022-01-19', voteShare: 0.69, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1390701561' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Solutions_Barbados',
  },
  {
    id: 'bb-bfp', country: 'BB', nativeName: 'Bajan Free Party', abbreviation: 'BFP',
    color: '#15803D', founded: '2012', position: 'right', ideologies: ['Libertarianism', 'Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Bajan_Free_Party',
  },
  {
    id: 'bb-bs', country: 'BB', nativeName: 'Barbados Sovereignty Party', abbreviation: 'BSP',
    color: '#0F766E', founded: '2021', position: 'centre', ideologies: ['Populism', 'Nationalism'],
  },
  {
    id: 'bb-ncp', country: 'BB', nativeName: 'New Barbados Kingdom Alliance', abbreviation: 'NBKA',
    color: '#6B21A8', founded: '2021', position: 'right', ideologies: ['Christian right', 'Social conservatism'],
  },
  {
    id: 'bb-wpb', country: 'BB', nativeName: "Workers' Party of Barbados", abbreviation: 'WPB',
    color: '#B91C1C', founded: '1985', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'],
    wikipedia: "https://en.wikipedia.org/wiki/Workers%27_Party_of_Barbados",
  },

  // --- GRENADA (GD) ---
  {
    id: 'gd-ndc', country: 'GD', nativeName: 'National Democratic Congress', abbreviation: 'NDC',
    color: '#EAB308', founded: '1987', position: 'centre-left', ideologies: ['Social democracy', 'Social liberalism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Grenada', seats: 9, checkedAt: VERIFIED }],
    results: [
      { election: '2022 Grenadian general election', date: '2022-06-23', voteShare: 51.84, seats: 9, source: 'https://en.wikipedia.org/wiki/2022_Grenadian_general_election' },
      { election: '2018 Grenadian general election', date: '2018-03-13', voteShare: 40.53, seats: 0, source: 'https://aceproject.org/ero-en/regions/americas/GD/grenada-general-elections-final-report-2018/at_download/file' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Democratic_Congress_(Grenada)',
  },
  {
    id: 'gd-nnp', country: 'GD', nativeName: 'New National Party', abbreviation: 'NNP',
    color: '#15803D', founded: '1984', position: 'centre-right', ideologies: ['Conservatism', 'Economic liberalism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Grenada', seats: 6, checkedAt: VERIFIED }],
    results: [
      { election: '2022 Grenadian general election', date: '2022-06-23', voteShare: 47.76, seats: 6, source: 'https://en.wikipedia.org/wiki/2022_Grenadian_general_election' },
      { election: '2018 Grenadian general election', date: '2018-03-13', voteShare: 58.91, seats: 15, source: 'https://aceproject.org/ero-en/regions/americas/GD/grenada-general-elections-final-report-2018/at_download/file' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/New_National_Party_(Grenada)',
  },
  {
    id: 'gd-gup', country: 'GD', nativeName: 'Grenada United Labour Party', abbreviation: 'GULP',
    color: '#DC2626', founded: '1950', position: 'centre-left', ideologies: ['Populism', 'Labourism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Grenada_United_Labour_Party',
  },
  {
    id: 'gd-gnp', country: 'GD', nativeName: 'Grenada National Party', abbreviation: 'GNP',
    color: '#1D4ED8', founded: '1955', position: 'centre-right', ideologies: ['Conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Grenada_National_Party',
  },
  {
    id: 'gd-tpm', country: 'GD', nativeName: 'The Grenada Movement', abbreviation: 'TGM',
    color: '#0D9488', founded: '2020', position: 'centre', ideologies: ['Centrism', 'Reformism'],
  },
  {
    id: 'gd-grm', country: 'GD', nativeName: 'Grenada Renaissance Party', abbreviation: 'GRP',
    color: '#7C3AED', founded: '2003', position: 'centre', ideologies: ['Social liberalism'],
    results: [{ election: '2022 Grenadian general election', date: '2022-06-23', voteShare: 0.05, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1387959646' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Grenada_Renaissance_Party',
  },
  {
    id: 'gd-mbpm', country: 'GD', nativeName: 'Maurice Bishop Patriotic Movement', abbreviation: 'MBPM',
    color: '#B91C1C', founded: '1984', position: 'far-left', ideologies: ['Socialism', 'Marxism–Leninism', 'Anti-imperialism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Maurice_Bishop_Patriotic_Movement',
  },

  // --- TRINIDAD AND TOBAGO (TT) ---
  {
    id: 'tt-unc', country: 'TT', nativeName: 'United National Congress', abbreviation: 'UNC',
    color: '#EAB308', founded: '1989', position: 'centre-left', ideologies: ['Social democracy', 'Populism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Trinidad and Tobago', seats: 26, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Trinidad and Tobago general election', date: '2025-04-28', voteShare: 54.04, seats: 26, source: 'https://en.wikipedia.org/wiki/2025_Trinidad_and_Tobago_general_election' },
      { election: '2020 Trinidad and Tobago general election', date: '2020-08-10', voteShare: 47.14, seats: 19, source: 'https://en.wikipedia.org/w/index.php?oldid=1382766142' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/United_National_Congress',
  },
  {
    id: 'tt-pnm', country: 'TT', nativeName: "People's National Movement", abbreviation: 'PNM',
    color: '#DC2626', founded: '1956', position: 'centre', ideologies: ['Social liberalism', 'Centrism', 'Nationalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Trinidad and Tobago', seats: 13, checkedAt: VERIFIED }],
    results: [
      { election: '2025 Trinidad and Tobago general election', date: '2025-04-28', voteShare: 36.18, seats: 13, source: 'https://en.wikipedia.org/wiki/2025_Trinidad_and_Tobago_general_election' },
      { election: '2020 Trinidad and Tobago general election', date: '2020-08-10', voteShare: 49.05, seats: 22, source: 'https://en.wikipedia.org/w/index.php?oldid=1382766142' },
    ],
    wikipedia: "https://en.wikipedia.org/wiki/People%27s_National_Movement",
  },
  {
    id: 'tt-tpp', country: 'TT', nativeName: "Tobago People's Party", abbreviation: 'TPP',
    color: '#0284C7', founded: '2023', position: 'centre', ideologies: ['Regionalism', 'Tobagonian autonomism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [{ chamber: 'House of Representatives of Trinidad and Tobago', seats: 2, checkedAt: VERIFIED }],
    results: [{ election: '2025 Trinidad and Tobago general election', date: '2025-04-28', voteShare: 2.23, seats: 2, source: 'https://en.wikipedia.org/wiki/2025_Trinidad_and_Tobago_general_election' }],
    wikipedia: "https://en.wikipedia.org/wiki/Tobago_People%27s_Party",
  },
  {
    id: 'tt-pf', country: 'TT', nativeName: 'Patriotic Front', abbreviation: 'PF',
    color: '#7C3AED', founded: '2019', position: 'centre', ideologies: ['Populism', 'Centrism'],
    results: [{ election: '2025 Trinidad and Tobago general election', date: '2025-04-28', voteShare: 3.42, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1390536662' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Patriotic_Front_(Trinidad_and_Tobago)',
  },
  {
    id: 'tt-nta', country: 'TT', nativeName: 'National Transformation Alliance', abbreviation: 'NTA',
    color: '#0D9488', founded: '2022', position: 'centre-right', ideologies: ['Conservatism', 'Law and order'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Transformation_Alliance',
  },
  {
    id: 'tt-pep', country: 'TT', nativeName: 'Progressive Empowerment Party', abbreviation: 'PEP',
    color: '#EA580C', founded: '2017', position: 'centre', ideologies: ['Populism', 'Anti-corruption'],
    results: [{ election: '2020 Trinidad and Tobago general election', date: '2020-08-10', voteShare: 0.90, seats: 0, source: 'https://en.wikipedia.org/w/index.php?oldid=1382766142' }],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Empowerment_Party',
  },
  {
    id: 'tt-cop', country: 'TT', nativeName: 'Congress of the People', abbreviation: 'COP',
    color: '#111827', founded: '2006', position: 'centre', ideologies: ['Social liberalism', 'Anti-corruption'],
    wikipedia: 'https://en.wikipedia.org/wiki/Congress_of_the_People_(Trinidad_and_Tobago)',
  },
  {
    id: 'tt-pdp', country: 'TT', nativeName: 'Progressive Democratic Patriots', abbreviation: 'PDP',
    color: '#15803D', founded: '2016', position: 'centre', ideologies: ['Regionalism', 'Tobagonian autonomism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Democratic_Patriots',
  },
  {
    id: 'tt-msj', country: 'TT', nativeName: 'Movement for Social Justice', abbreviation: 'MSJ',
    color: '#B91C1C', founded: '2010', position: 'left', ideologies: ['Democratic socialism', 'Socialism', 'Labourism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Movement_for_Social_Justice',
  },
  {
    id: 'tt-ilp', country: 'TT', nativeName: 'Independent Liberal Party', abbreviation: 'ILP',
    color: '#16A34A', founded: '2013', position: 'centre', ideologies: ['Liberalism', 'Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Independent_Liberal_Party_(Trinidad_and_Tobago)',
  },
  {
    id: 'tt-mnd', country: 'TT', nativeName: 'Movement for National Development', abbreviation: 'MND',
    color: '#1D4ED8', founded: '2019', position: 'centre', ideologies: ['Centrism'],
  },
  {
    id: 'tt-cptt', country: 'TT', nativeName: 'Communist Party of Trinidad and Tobago',
    abbreviation: 'CPTT', color: '#CC0000', founded: '1979', position: 'far-left', ideologies: ['Communism', 'Marxism–Leninism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Trinidad_and_Tobago',
  },
];

// =============================================================================
// CUBA (CU) — Official ruling party + unofficial internal & exiled parties
// =============================================================================
const CU_PARTIES = [
  {
    id: 'cu-pcc', country: 'CU', nativeName: 'Partido Comunista de Cuba', englishName: 'Communist Party of Cuba',
    abbreviation: 'PCC', color: '#CE1126', founded: '1965', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Castroism', 'Left-wing nationalism', 'Anti-imperialism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: "National Assembly of People's Power", seats: 470, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2023_Cuban_parliamentary_election' },
    ],
    results: [
      { election: '2023 Cuban parliamentary election', date: '2023-03-26', voteShare: 72.10, seats: 470, source: 'https://en.wikipedia.org/wiki/2023_Cuban_parliamentary_election' },
      { election: '2018 Cuban parliamentary election', date: '2018-03-11', voteShare: 80.44, seats: 605, source: 'https://en.wikipedia.org/wiki/2018_Cuban_parliamentary_election' },
    ],
    website: 'https://www.pcc.cu/', wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Cuba', qid: 'Q262697',
  },
  {
    id: 'cu-unpacu', country: 'CU', nativeName: 'Unión Patriótica de Cuba', englishName: 'Patriotic Union of Cuba',
    abbreviation: 'UNPACU', color: '#0052B4', founded: '2011', position: 'centre-right',
    ideologies: ['Christian democracy', 'Anti-communism', 'Liberal democracy'],
    website: 'https://www.unpacu.org/', wikipedia: 'https://en.wikipedia.org/wiki/Patriotic_Union_of_Cuba',
  },
  {
    id: 'cu-pdc', country: 'CU', nativeName: 'Partido Demócrata Cristiano de Cuba', englishName: 'Christian Democratic Party of Cuba',
    abbreviation: 'PDC', color: '#1E88E5', founded: '1959', position: 'centre',
    ideologies: ['Christian democracy', 'Christian humanism', 'Anti-communism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    website: 'https://www.pdc-cuba.org/', wikipedia: 'https://en.wikipedia.org/wiki/Christian_Democratic_Party_of_Cuba',
  },
  {
    id: 'cu-mcl', country: 'CU', nativeName: 'Movimiento Cristiano Liberación', englishName: 'Christian Liberation Movement',
    abbreviation: 'MCL', color: '#0284C7', founded: '1988', position: 'centre',
    ideologies: ['Christian democracy', 'Anti-communism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    website: 'https://www.oswaldopaya.org/', wikipedia: 'https://en.wikipedia.org/wiki/Christian_Liberation_Movement',
  },
  {
    id: 'cu-ulc', country: 'CU', nativeName: 'Unión Liberal Cubana', englishName: 'Cuban Liberal Union',
    abbreviation: 'ULC', color: '#F59E0B', founded: '1990', position: 'centre',
    ideologies: ['Liberalism', 'Classical liberalism', 'Anti-communism'],
    internationalAffiliations: ['LI / Liberal International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Cuban_Liberal_Union',
  },
  {
    id: 'cu-psd', country: 'CU', nativeName: 'Partido Solidaridad Democrática', englishName: 'Democratic Solidarity Party',
    abbreviation: 'PSD', color: '#EAB308', founded: '1992', position: 'centre',
    ideologies: ['Liberalism', 'Social liberalism', 'Anti-communism'],
    internationalAffiliations: ['LI / Liberal International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Solidarity_Party',
  },
  {
    id: 'cu-psrdc', country: 'CU', nativeName: 'Partido Social-Revolucionario Democrático de Cuba', englishName: 'Democratic Social-Revolutionary Party of Cuba',
    abbreviation: 'PSRDC', color: '#E11D48', founded: '1992', position: 'centre-left',
    ideologies: ['Democratic socialism', 'Social democracy', 'Anti-communism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Social-Revolutionary_Party_of_Cuba',
  },
  {
    id: 'cu-csdc', country: 'CU', nativeName: 'Corriente Socialista Democrática Cubana', englishName: 'Cuban Democratic Socialist Current',
    abbreviation: 'CSDC', color: '#DC2626', founded: '1992', position: 'centre-left',
    ideologies: ['Democratic socialism', 'Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/Cuban_Democratic_Socialist_Current',
  },
  {
    id: 'cu-csdc-coord', country: 'CU', nativeName: 'Coordinadora Social Demócrata de Cuba', englishName: 'Social Democratic Co-ordination of Cuba',
    abbreviation: 'CSDC', color: '#EF4444', founded: '1991', position: 'centre-left',
    ideologies: ['Social democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/Social_Democratic_Co-ordination_of_Cuba',
  },
  {
    id: 'cu-arco', country: 'CU', nativeName: 'Partido Arco Progresista', englishName: 'Progressive Arc Party',
    abbreviation: 'PARCO', color: '#F97316', founded: '2008', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Arco_Progresista',
  },
  {
    id: 'cu-plc', country: 'CU', nativeName: 'Partido Libertario Cubano – José Martí', englishName: 'Cuban Libertarian Party – José Martí',
    abbreviation: 'PLC-JM', color: '#FACC15', founded: '2017', position: 'right',
    ideologies: ['Libertarianism', 'Classical liberalism', 'Anti-communism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Cuban_Libertarian_Party',
  },
  {
    id: 'cu-cid', country: 'CU', nativeName: 'Partido Cuba Independiente y Democrática', englishName: 'Independent and Democratic Cuba',
    abbreviation: 'CID', color: '#1D4ED8', founded: '1980', position: 'centre',
    ideologies: ['Social democracy', 'Anti-communism', 'Liberal democracy'],
    website: 'https://cubacid.org/', wikipedia: 'https://en.wikipedia.org/wiki/Independent_and_Democratic_Cuba',
  },
  {
    id: 'cu-pd30n', country: 'CU', nativeName: 'Partido Democrático 30 de Noviembre "Frank País"', englishName: '30 November Democratic Party',
    abbreviation: 'PD30N', color: '#2563EB', founded: '1992', position: 'centre',
    ideologies: ['Social democracy', 'Christian democracy', 'Anti-communism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Democr%C3%A1tico_30_de_Noviembre',
  },
  {
    id: 'cu-plnc', country: 'CU', nativeName: 'Partido Liberal Nacional de Cuba', englishName: 'National Liberal Party of Cuba',
    abbreviation: 'PLNC', color: '#D97706', founded: '2004', position: 'centre',
    ideologies: ['Liberalism', 'Classical liberalism', 'Anti-communism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Liberal_Nacional_de_Cuba',
  },
  {
    id: 'cu-pro', country: 'CU', nativeName: 'Partido Renovación Ortodoxa', englishName: 'Orthodox Renovation Party',
    abbreviation: 'PRO', color: '#16A34A', founded: '2004', position: 'centre-left',
    ideologies: ['Social democracy', 'Anti-communism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Orthodox_Renovation_Party',
  },
  {
    id: 'cu-prc', country: 'CU', nativeName: 'Partido Republicano de Cuba', englishName: 'Republican Party of Cuba',
    abbreviation: 'PRC', color: '#B91C1C', founded: '2003', position: 'centre-right',
    ideologies: ['Conservatism', 'Liberal conservatism', 'Anti-communism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Republicano_de_Cuba',
  },
  {
    id: 'cu-comunistas', country: 'CU', nativeName: 'Comunistas (Cuba)', englishName: 'Communists (Cuba)',
    abbreviation: 'Comunistas', color: '#991B1B', founded: '2020', position: 'far-left',
    ideologies: ['Communism', 'Trotskyism', 'Anti-Stalinist left'],
    website: 'https://comunistascuba.org/',
  },
];

// =============================================================================
// THE BAHAMAS (BS) — Current & previous House of Assembly + extra-parliamentary
// =============================================================================
const BS_PARTIES = [
  {
    id: 'bs-plp', country: 'BS', nativeName: 'Progressive Liberal Party', abbreviation: 'PLP',
    color: '#FFC72C', founded: '1953', position: 'centre-left',
    ideologies: ['Social liberalism', 'Progressivism', 'Populism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'House of Assembly', seats: 33, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election' },
    ],
    results: [
      { election: '2026 Bahamian general election', date: '2026-05-12', voteShare: 51.21, seats: 33, source: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election' },
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 52.59, seats: 32, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
    ],
    website: 'https://www.myplp.org/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Liberal_Party',
  },
  {
    id: 'bs-fnm', country: 'BS', nativeName: 'Free National Movement', abbreviation: 'FNM',
    color: '#D32F2F', founded: '1971', position: 'centre-right',
    ideologies: ['Conservatism', 'Liberal conservatism', 'Economic liberalism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Assembly', seats: 8, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election' },
    ],
    results: [
      { election: '2026 Bahamian general election', date: '2026-05-12', voteShare: 35.28, seats: 8, source: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election' },
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 36.45, seats: 7, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
    ],
    website: 'https://fnmbahamas.org/', wikipedia: 'https://en.wikipedia.org/wiki/Free_National_Movement',
  },
  {
    id: 'bs-coi', country: 'BS', nativeName: 'Coalition of Independents', abbreviation: 'COI',
    color: '#00778B', founded: '2020', position: 'centre',
    ideologies: ['Populism', 'Anti-establishment', 'Economic nationalism'],
    results: [
      { election: '2026 Bahamian general election', date: '2026-05-12', voteShare: 12.21, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election' },
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 6.64, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
    ],
    website: 'https://coibahamas.com/', wikipedia: 'https://en.wikipedia.org/wiki/Coalition_of_Independents',
  },
  {
    id: 'bs-dna', country: 'BS', nativeName: 'Democratic National Alliance', abbreviation: 'DNA',
    color: '#16A34A', founded: '2011', position: 'centre',
    ideologies: ['Liberalism', 'Progressivism', 'Reformism'],
    results: [
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 1.19, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
      { election: '2017 Bahamian general election', date: '2017-05-10', voteShare: 4.72, seats: 0, source: 'https://en.wikipedia.org/wiki/2017_Bahamian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_National_Alliance',
  },
  {
    id: 'bs-ucp', country: 'BS', nativeName: 'United Coalition Party', abbreviation: 'UCP',
    aliases: ['United Coalition Movement'],
    color: '#1D4ED8', founded: '2021', position: 'centre',
    ideologies: ['Big tent', 'Reformism'],
    results: [
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 0.47, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
    ],
  },
  {
    id: 'bs-kgm', country: 'BS', nativeName: 'Kingdom Government Movement', abbreviation: 'KGM',
    color: '#7C3AED', founded: '2018', position: 'right',
    ideologies: ['Christian democracy', 'Republicanism', 'Social conservatism'],
    results: [
      { election: '2021 Bahamian general election', date: '2021-09-16', voteShare: 0.42, seats: 0, source: 'https://en.wikipedia.org/wiki/2021_Bahamian_general_election' },
    ],
  },
  {
    id: 'bs-bcp', country: 'BS', nativeName: 'Bahamas Constitution Party', abbreviation: 'BCP',
    color: '#0F766E', founded: '1999', position: 'centre-right',
    ideologies: ['Conservatism', 'Christian democracy'],
    website: 'https://bcpparty.org/', wikipedia: 'https://en.wikipedia.org/wiki/Bahamas_Constitution_Party',
  },
  {
    id: 'bs-rgm', country: 'BS', nativeName: 'Righteous Government Movement', abbreviation: 'RGM',
    color: '#6D28D9', founded: '2019', position: 'centre-right',
    ideologies: ['Christian democracy', 'Anti-corruption'],
    website: 'https://righteousgovernmentmovement.org/',
  },
  {
    id: 'bs-gcp', country: 'BS', nativeName: 'Grand Commonwealth Party', abbreviation: 'GCP',
    color: '#2563EB', founded: '2021', position: 'centre',
    ideologies: ['Centrism', 'Reformism'],
  },
];

// =============================================================================
// JAMAICA (JM) — Current & previous House of Representatives + extra-parliamentary
// =============================================================================
const JM_PARTIES = [
  {
    id: 'jm-jlp', country: 'JM', nativeName: 'Jamaica Labour Party', abbreviation: 'JLP',
    color: '#009B3A', founded: '1943', position: 'centre-right',
    ideologies: ['Conservatism', 'Liberal conservatism', 'Nationalism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives', seats: 35, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
    ],
    results: [
      { election: '2025 Jamaican general election', date: '2025-09-03', voteShare: 50.54, seats: 35, source: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
      { election: '2020 Jamaican general election', date: '2020-09-03', voteShare: 57.07, seats: 49, source: 'https://en.wikipedia.org/wiki/2020_Jamaican_general_election' },
    ],
    website: 'https://www.jamaicalabourparty.com/', wikipedia: 'https://en.wikipedia.org/wiki/Jamaica_Labour_Party',
  },
  {
    id: 'jm-pnp', country: 'JM', nativeName: "People's National Party", abbreviation: 'PNP',
    color: '#F97316', founded: '1938', position: 'centre-left',
    ideologies: ['Social democracy', 'Democratic socialism', 'Republicanism'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'House of Representatives', seats: 28, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
    ],
    results: [
      { election: '2025 Jamaican general election', date: '2025-09-03', voteShare: 49.16, seats: 28, source: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
      { election: '2020 Jamaican general election', date: '2020-09-03', voteShare: 42.76, seats: 14, source: 'https://en.wikipedia.org/wiki/2020_Jamaican_general_election' },
    ],
    website: 'https://www.pnp.org.jm/', wikipedia: 'https://en.wikipedia.org/wiki/People%27s_National_Party_(Jamaica)',
  },
  {
    id: 'jm-jpp', country: 'JM', nativeName: 'Jamaica Progressive Party', abbreviation: 'JPP',
    color: '#1D4ED8', founded: '2020', position: 'centre-left',
    ideologies: ['Social democracy', 'Left-wing populism', 'Christian democracy'],
    results: [
      { election: '2025 Jamaican general election', date: '2025-09-03', voteShare: 0.25, seats: 0, source: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
    ],
    website: 'https://www.jppja.com/', wikipedia: 'https://en.wikipedia.org/wiki/Jamaica_Progressive_Party',
  },
  {
    id: 'jm-uic', country: 'JM', nativeName: "United Independents' Congress of Jamaica", abbreviation: 'UIC',
    color: '#EAB308', founded: '2019', position: 'centre-right',
    ideologies: ['Libertarianism', 'Classical liberalism', 'Republicanism'],
    results: [
      { election: '2025 Jamaican general election', date: '2025-09-03', voteShare: 0.02, seats: 0, source: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election' },
    ],
    website: 'https://www.uicjamaica.com/', wikipedia: 'https://en.wikipedia.org/wiki/United_Independents%27_Congress',
  },
  {
    id: 'jm-ndm', country: 'JM', nativeName: 'National Democratic Movement', abbreviation: 'NDM',
    color: '#2563EB', founded: '1995', position: 'centre',
    ideologies: ['Liberalism', 'Reformism', 'Anti-corruption'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Democratic_Movement_(Jamaica)',
  },
  {
    id: 'jm-mgppp', country: 'JM', nativeName: "Marcus Garvey People's Political Party", abbreviation: 'MGPPP',
    aliases: ["Marcus Garvey People's Progressive Party"],
    color: '#B91C1C', founded: '2007', position: 'left',
    ideologies: ['Pan-Africanism', 'Socialism', 'Left-wing nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Marcus_Garvey_People%27s_Progressive_Party',
  },
];

// =============================================================================
// DOMINICAN REPUBLIC (DO) — 2024 & 2020 Congress + extra-parliamentary + left + internationals
// =============================================================================
const DO_PARTIES = [
  {
    id: 'do-prm', country: 'DO', nativeName: 'Partido Revolucionario Moderno', englishName: 'Modern Revolutionary Party',
    abbreviation: 'PRM', color: '#004B93', founded: '2014', position: 'centre-left',
    ideologies: ['Social democracy', 'Social liberalism', 'Reformism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 134, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 48.39, seats: 134, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', voteShare: 40.84, seats: 90, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://prm.org.do/', wikipedia: 'https://en.wikipedia.org/wiki/Modern_Revolutionary_Party',
  },
  {
    id: 'do-fp', country: 'DO', nativeName: 'Fuerza del Pueblo', englishName: "People's Force",
    abbreviation: 'FP', color: '#009B3A', founded: '2019', position: 'centre-left',
    ideologies: ['Progressivism', 'Social democracy', 'Populism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 27, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 17.13, seats: 27, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', voteShare: 4.28, seats: 4, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://fuerzadelpueblo.do/', wikipedia: 'https://en.wikipedia.org/wiki/People%27s_Force_(Dominican_Republic)',
  },
  {
    id: 'do-pld', country: 'DO', nativeName: 'Partido de la Liberación Dominicana', englishName: 'Dominican Liberation Party',
    abbreviation: 'PLD', color: '#6A1B9A', founded: '1973', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 12, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 15.03, seats: 12, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', voteShare: 31.52, seats: 75, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://pld.org.do/', wikipedia: 'https://en.wikipedia.org/wiki/Dominican_Liberation_Party',
  },
  {
    id: 'do-prsc', country: 'DO', nativeName: 'Partido Reformista Social Cristiano', englishName: 'Social Christian Reformist Party',
    abbreviation: 'PRSC', color: '#CE1126', founded: '1963', position: 'centre-right',
    ideologies: ['Christian democracy', 'Conservatism', 'Social conservatism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 4, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 1.86, seats: 4, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', voteShare: 4.16, seats: 6, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://prsc.org.do/', wikipedia: 'https://en.wikipedia.org/wiki/Social_Christian_Reformist_Party',
  },
  {
    id: 'do-prsd', country: 'DO', nativeName: 'Partido Revolucionario Social Demócrata', englishName: 'Social Democratic Revolutionary Party',
    abbreviation: 'PRSD', color: '#B91C1C', founded: '2005', position: 'centre-left',
    ideologies: ['Social democracy'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 3, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.82, seats: 3, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Social_Democratic_Revolutionary_Party',
  },
  {
    id: 'do-dxc', country: 'DO', nativeName: 'Dominicanos por el Cambio', englishName: 'Dominicans for Change',
    abbreviation: 'DxC', color: '#0284C7', founded: '2010', position: 'centre',
    ideologies: ['Centrism', 'Reformism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 2, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 1.29, seats: 2, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Dominicans_for_Change',
  },
  {
    id: 'do-prd', country: 'DO', nativeName: 'Partido Revolucionario Dominicano', englishName: 'Dominican Revolutionary Party',
    abbreviation: 'PRD', color: '#1D4ED8', founded: '1939', position: 'centre-left',
    ideologies: ['Social democracy'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 2.12, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 3, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://prd.org.do/', wikipedia: 'https://en.wikipedia.org/wiki/Dominican_Revolutionary_Party',
  },
  {
    id: 'do-alpais', country: 'DO', nativeName: 'Alianza País', englishName: 'Country Alliance',
    abbreviation: 'ALPAIS', color: '#16A34A', founded: '2011', position: 'centre-left',
    ideologies: ['Progressivism', 'Democratic socialism', 'Anti-corruption'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.69, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    website: 'https://alianzapais.com.do/', wikipedia: 'https://en.wikipedia.org/wiki/Country_Alliance_(Dominican_Republic)',
  },
  {
    id: 'do-pcr', country: 'DO', nativeName: 'Partido Cívico Renovador', englishName: 'Civic Renovation Party',
    abbreviation: 'PCR', color: '#0D9488', founded: '2006', position: 'centre-left',
    ideologies: ['Social democracy'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.79, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_C%C3%ADvico_Renovador',
  },
  {
    id: 'do-plr', country: 'DO', nativeName: 'Partido Liberal Reformista', englishName: 'Liberal Reformist Party',
    abbreviation: 'PLR', color: '#E11D48', founded: '1986', position: 'centre-right',
    ideologies: ['Liberal conservatism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.54, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Liberal_Reformist_Party',
  },
  {
    id: 'do-pqdc', country: 'DO', nativeName: 'Partido Quisqueyano Demócrata Cristiano', englishName: 'Quisqueyano Christian Democratic Party',
    abbreviation: 'PQDC', color: '#1E3A8A', founded: '1967', position: 'right',
    ideologies: ['Christian democracy', 'Social conservatism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.39, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Quisqueyano_Christian_Democratic_Party',
  },
  {
    id: 'do-psc', country: 'DO', nativeName: 'Partido Socialista Cristiano', englishName: 'Christian Socialist Party',
    abbreviation: 'PSC', color: '#DC2626', founded: '2019', position: 'centre',
    ideologies: ['Christian democracy', 'Christian socialism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.24, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
  },
  {
    id: 'do-pnvc', country: 'DO', nativeName: 'Partido Nacional Voluntad Ciudadana', englishName: 'National Citizen Will Party',
    abbreviation: 'PNVC', color: '#2563EB', founded: '1973', position: 'centre-right',
    ideologies: ['Conservatism', 'Christian democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.11, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Citizen_Will_Party',
  },
  {
    id: 'do-apd', country: 'DO', nativeName: 'Alianza por la Democracia', englishName: 'Alliance for Democracy',
    abbreviation: 'APD', color: '#059669', founded: '1992', position: 'centre-left',
    ideologies: ['Progressivism', 'Social democracy'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'Senate', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    results: [
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 2, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Alliance_for_Democracy_(Dominican_Republic)',
  },
  {
    id: 'do-fa', country: 'DO', nativeName: 'Frente Amplio', englishName: 'Broad Front',
    abbreviation: 'FA', color: '#FACC15', founded: '1992', position: 'left',
    ideologies: ['Democratic socialism', 'Socialism', 'Left-wing populism'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 2, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Broad_Front_(Dominican_Republic)',
  },
  {
    id: 'do-phd', country: 'DO', nativeName: 'Partido Humanista Dominicano', englishName: 'Dominican Humanist Party',
    abbreviation: 'PHD', color: '#0369A1', founded: '2004', position: 'centre',
    ideologies: ['Christian democracy', 'Christian humanism'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.72, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 2, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Dominican_Humanist_Party',
  },
  {
    id: 'do-bis', country: 'DO', nativeName: 'Bloque Institucional Social Demócrata', englishName: 'Institutional Social Democratic Bloc',
    abbreviation: 'BIS', color: '#B91C1C', founded: '1989', position: 'centre-right',
    ideologies: ['Conservatism', 'Social democracy'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.60, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Institutional_Social_Democratic_Bloc',
  },
  {
    id: 'do-ppc', country: 'DO', nativeName: 'Partido Popular Cristiano', englishName: "Christian People's Party",
    abbreviation: 'PPC', color: '#2563EB', founded: '1981', position: 'centre-right',
    ideologies: ['Christian democracy'],
    results: [
      { election: '2020 Dominican Republic general election', date: '2020-07-05', seats: 1, source: 'https://en.wikipedia.org/wiki/2020_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Christian_People%27s_Party_(Dominican_Republic)',
  },
  // Extra-parliamentary, Green, Socialist, Communist & International Affiliates
  {
    id: 'do-od', country: 'DO', nativeName: 'Opción Democrática', englishName: 'Democratic Option',
    abbreviation: 'OD', color: '#1E40AF', founded: '2014', position: 'centre-left',
    ideologies: ['Progressivism', 'Democratic socialism', 'Feminism'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.74, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    website: 'https://opciondemocratica.com.do/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Option_(Dominican_Republic)',
  },
  {
    id: 'do-gens', country: 'DO', nativeName: 'Partido Generación de Servidores', englishName: 'Generation of Servants Party',
    abbreviation: 'GenS', color: '#1E3A8A', founded: '2018', position: 'right',
    ideologies: ['Christian right', 'Social conservatism', 'Right-wing populism'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', voteShare: 0.55, seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Generaci%C3%B3n_de_Servidores',
  },
  {
    id: 'do-ped', country: 'DO', nativeName: 'Partido Esperanza Democrática', englishName: 'Democratic Hope Party',
    abbreviation: 'PED', color: '#047857', founded: '2023', position: 'right',
    ideologies: ['Nationalism', 'Conservatism', 'Right-wing populism'],
    results: [
      { election: '2024 Dominican Republic general election', date: '2024-05-19', seats: 0, source: 'https://en.wikipedia.org/wiki/2024_Dominican_Republic_general_election' },
    ],
  },
  {
    id: 'do-moda', country: 'DO', nativeName: 'Movimiento Democrático Alternativo', englishName: 'Alternative Democratic Movement',
    abbreviation: 'MODA', color: '#15803D', founded: '2007', position: 'centre-left',
    ideologies: ['Social democracy', 'Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Alternative_Democratic_Movement',
  },
  {
    id: 'do-pvd', country: 'DO', nativeName: 'Partido Verde Dominicano', englishName: 'Dominican Green Party',
    abbreviation: 'PVD', aliases: ['PASOVE', 'Partido Socialista Verde'],
    color: '#16A34A', founded: '2009', position: 'centre-left',
    ideologies: ['Green politics', 'Eco-socialism'],
    internationalAffiliations: ['GG / Global Greens'],
    wikipedia: 'https://en.wikipedia.org/wiki/Green_Socialist_Party_(Dominican_Republic)',
  },
  {
    id: 'do-pdi', country: 'DO', nativeName: 'Partido Demócrata Institucional', englishName: 'Institutional Democratic Party',
    abbreviation: 'PDI', color: '#1D4ED8', founded: '1986', position: 'centre-right',
    ideologies: ['Conservatism', 'Nationalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Institutional_Democratic_Party_(Dominican_Republic)',
  },
  {
    id: 'do-udc', country: 'DO', nativeName: 'Unión Demócrata Cristiana', englishName: 'Christian Democratic Union',
    abbreviation: 'UDC', color: '#0284C7', founded: '1998', position: 'centre-right',
    ideologies: ['Christian democracy'],
    wikipedia: 'https://en.wikipedia.org/wiki/Christian_Democratic_Union_(Dominican_Republic)',
  },
  {
    id: 'do-pct', country: 'DO', nativeName: 'Partido Comunista del Trabajo', englishName: 'Communist Party of Labour',
    abbreviation: 'PCT', color: '#CC0000', founded: '1980', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Hoxhaism', 'Anti-revisionism'],
    internationalAffiliations: ['CIPOML / International Conference of Marxist–Leninist Parties and Organizations'],
    wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_Labour',
  },
  {
    id: 'do-fr', country: 'DO', nativeName: 'Fuerza de la Revolución', englishName: 'Force of the Revolution',
    abbreviation: 'FR', color: '#B91C1C', founded: '1996', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-imperialism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    wikipedia: 'https://en.wikipedia.org/wiki/Force_of_the_Revolution',
  },
  {
    id: 'do-mpd', country: 'DO', nativeName: 'Movimiento Popular Dominicano', englishName: 'Dominican Popular Movement',
    abbreviation: 'MPD', color: '#991B1B', founded: '1956', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Maoism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Dominican_Popular_Movement',
  },
  {
    id: 'do-ppt', country: 'DO', nativeName: 'Partido Patria para Todos', englishName: 'Homeland for All Party',
    abbreviation: 'PPT', color: '#DC2626', founded: '2012', position: 'left',
    ideologies: ['Democratic socialism', 'Anti-imperialism', 'Left-wing populism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Patria_para_Todos_(Rep%C3%BAblica_Dominicana)',
  },
  {
    id: 'do-pacoredo', country: 'DO', nativeName: 'Partido Comunista de la República Dominicana', englishName: 'Communist Party of the Dominican Republic',
    abbreviation: 'PACOREDO', color: '#7F1D1D', founded: '1966', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Maoism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_of_the_Dominican_Republic',
  },
];

// =============================================================================
// HAITI (HT) — Last elected 50th Legislature (2015–16) + extra-parliamentary + left + internationals
// =============================================================================
const HT_PARTIES = [
  {
    id: 'ht-phtk', country: 'HT', nativeName: 'Parti Haïtien Tèt Kale', englishName: 'Haitian Tèt Kale Party',
    abbreviation: 'PHTK', color: '#E91E63', founded: '2012', position: 'centre-right',
    ideologies: ['Liberalism', 'Economic liberalism', 'Populism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 31, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 31, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Haitian_T%C3%A8t_Kale_Party',
  },
  {
    id: 'ht-verite', country: 'HT', nativeName: 'Vérité', englishName: 'Truth',
    abbreviation: 'VERITE', color: '#15803D', founded: '2015', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 18, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 18, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/V%C3%A9rit%C3%A9_(political_party)',
  },
  {
    id: 'ht-kid', country: 'HT', nativeName: 'Konvansyon Inite Demokratik', englishName: 'Convention for Democratic Unity',
    abbreviation: 'KID', color: '#1D4ED8', founded: '1986', position: 'centre',
    ideologies: ['Centrism', 'Social democracy'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 10, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 10, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Convention_for_Democratic_Unity',
  },
  {
    id: 'ht-opl', country: 'HT', nativeName: 'Organisation du Peuple en Lutte', englishName: "Struggling People's Organization",
    abbreviation: 'OPL', color: '#0284C7', founded: '1991', position: 'centre-left',
    ideologies: ['Social democracy', 'Democratic socialism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 9, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 9, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Struggling_People%27s_Organization',
  },
  {
    id: 'ht-fl', country: 'HT', nativeName: 'Fanmi Lavalas', englishName: 'Lavalas Family',
    abbreviation: 'FL', color: '#DC2626', founded: '1996', position: 'left',
    ideologies: ['Democratic socialism', 'Left-wing populism', 'Social democracy'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 7, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 7, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Fanmi_Lavalas',
  },
  {
    id: 'ht-aaa', country: 'HT', nativeName: 'Ayiti An Aksyon', englishName: 'Haiti in Action',
    abbreviation: 'AAA', color: '#0F766E', founded: '2006', position: 'centre',
    ideologies: ['Centrism', 'Liberalism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 6, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 6, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Haiti_in_Action',
  },
  {
    id: 'ht-inite', country: 'HT', nativeName: 'Inite Patriyotik', englishName: 'Patriotic Unity',
    abbreviation: 'INITE', color: '#2563EB', founded: '2009', position: 'centre-left',
    ideologies: ['Social democracy'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 5, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 5, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Inite',
  },
  {
    id: 'ht-lapeh', country: 'HT', nativeName: "Ligue Alternative pour le Progrès et l'Émancipation Haïtienne", englishName: 'Alternative League for Haitian Progress and Empowerment',
    abbreviation: 'LAPEH', color: '#16A34A', founded: '2015', position: 'centre',
    ideologies: ['Centrism', 'Reformism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 4, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 4, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Alternative_League_for_Haitian_Progress_and_Empowerment',
  },
  {
    id: 'ht-fusion', country: 'HT', nativeName: 'Fusion des Sociaux-Démocrates Haïtiens', englishName: 'Fusion of Haitian Social Democrats',
    abbreviation: 'FUSION', color: '#E11D48', founded: '2005', position: 'centre-left',
    ideologies: ['Social democracy'],
    internationalAffiliations: ['SI / Socialist International'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 4, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 4, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Fusion_of_Haitian_Social_Democrats',
  },
  {
    id: 'ht-bouclier', country: 'HT', nativeName: 'Réseau du Bouclier National', englishName: 'National Shield Network',
    abbreviation: 'Bouclier', color: '#1E3A8A', founded: '2015', position: 'centre-right',
    ideologies: ['Conservatism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 4, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 4, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
  },
  {
    id: 'ht-renmen-ayiti', country: 'HT', nativeName: 'Renmen Ayiti', englishName: 'Love Haiti',
    abbreviation: 'RA', color: '#0369A1', founded: '2014', position: 'centre',
    ideologies: ['Centrism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 3, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 3, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
  },
  {
    id: 'ht-consortium', country: 'HT', nativeName: 'Consortium National des Partis Politiques Haïtiens', englishName: 'Consortium of Political Parties',
    abbreviation: 'Consortium', color: '#4F46E5', founded: '2015', position: 'centre-right',
    ideologies: ['Big tent'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 3, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 3, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
  },
  {
    id: 'ht-pitit-dessalines', country: 'HT', nativeName: 'Platfòm Pitit Desalin', englishName: 'Pitit Dessalines',
    abbreviation: 'PPD', color: '#B91C1C', founded: '2015', position: 'left',
    ideologies: ['Left-wing populism', 'Left-wing nationalism', 'Democratic socialism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 2, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 2, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Pitit_Dessalines',
  },
  {
    id: 'ht-pont', country: 'HT', nativeName: 'Plateforme Politique PONT', englishName: 'PONT Political Platform',
    abbreviation: 'PONT', color: '#0D9488', founded: '2005', position: 'centre',
    ideologies: ['Centrism'],
    parliamentaryRepresentation: [
      { chamber: 'Chamber of Deputies', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
    results: [
      { election: '2015–16 Haitian parliamentary election', date: '2016-11-20', seats: 1, source: 'https://en.wikipedia.org/wiki/2015%E2%80%9316_Haitian_parliamentary_election' },
    ],
  },
  // Extra-parliamentary, Transitional, Socialist & Communist Parties
  {
    id: 'ht-rdnp', country: 'HT', nativeName: 'Rassemblement des Démocrates Nationaux Progressistes', englishName: 'Rally of Progressive National Democrats',
    abbreviation: 'RDNP', color: '#1E40AF', founded: '1979', position: 'centre-right',
    ideologies: ['Christian democracy', 'Conservatism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Rally_of_Progressive_National_Democrats',
  },
  {
    id: 'ht-ede', country: 'HT', nativeName: 'Les Engagés pour le Développement', englishName: 'Committed to Development',
    abbreviation: 'EDE', color: '#2563EB', founded: '2021', position: 'centre-right',
    ideologies: ['Conservatism', 'Liberal conservatism'],
    wikipedia: 'https://fr.wikipedia.org/wiki/Les_Engag%C3%A9s_pour_le_d%C3%A9veloppement',
  },
  {
    id: 'ht-unir', country: 'HT', nativeName: "Union Nationale pour l'Intégrité et la Réconciliation", englishName: 'National Union for Integrity and Reconciliation',
    abbreviation: 'UNIR', color: '#059669', founded: '2018', position: 'centre',
    ideologies: ['Centrism', 'Anti-corruption'],
  },
  {
    id: 'ht-mtv', country: 'HT', nativeName: "Mouvement pour la Transformation et la Valorisation d'Haïti", englishName: 'Movement for the Transformation and Valorization of Haiti',
    abbreviation: 'MTVAyiti', color: '#0284C7', founded: '2018', position: 'centre',
    ideologies: ['Reformism', 'Liberalism'],
  },
  {
    id: 'ht-plh', country: 'HT', nativeName: 'Parti Libéral Haïtien', englishName: 'Haitian Liberal Party',
    abbreviation: 'PLH', color: '#F59E0B', founded: '2000', position: 'centre',
    ideologies: ['Liberalism'],
  },
  {
    id: 'ht-mop', country: 'HT', nativeName: 'Mouvement Ouvrier Paysan', englishName: 'Worker Peasant Movement',
    abbreviation: 'MOP', color: '#EA580C', founded: '1946', position: 'centre-left',
    ideologies: ['Social democracy', 'Agrarianism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Worker_Peasant_Movement',
  },
  {
    id: 'ht-npch-ml', country: 'HT', nativeName: 'Nouveau Parti Communiste Haïtien (Marxiste-Léniniste)', englishName: 'New Communist Party of Haiti (Marxist–Leninist)',
    abbreviation: 'NPCH(ML)', color: '#CC0000', founded: '2000', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-revisionism'],
    internationalAffiliations: ['ICOR / International Coordination of Revolutionary Parties and Organizations'],
    wikipedia: 'https://en.wikipedia.org/wiki/New_Haitian_Communist_Party_(Marxist%E2%80%93Leninist)',
  },
  {
    id: 'ht-batay-ouvriye', country: 'HT', nativeName: 'Batay Ouvriye', englishName: "Workers' Struggle",
    abbreviation: 'BO', color: '#991B1B', founded: '1995', position: 'far-left',
    ideologies: ['Socialism', 'Marxism', 'Anti-capitalism', 'Syndicalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Batay_Ouvriye',
  },
];

// =============================================================================
// COSTA RICA (CR) — 2026 & 2022 Legislative Assembly + extra-parliamentary + left + internationals
// =============================================================================
const CR_PARTIES = [
  {
    id: 'cr-ppso', country: 'CR', nativeName: 'Partido Pueblo Soberano', englishName: "Sovereign People's Party",
    abbreviation: 'PPSO', color: '#008B8B', founded: '2022', position: 'right',
    ideologies: ['Right-wing populism', 'Economic liberalism', 'Conservatism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'Legislative Assembly', seats: 31, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 45.20, seats: 31, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Pueblo_Soberano',
  },
  {
    id: 'cr-pln', country: 'CR', nativeName: 'Partido Liberación Nacional', englishName: 'National Liberation Party',
    abbreviation: 'PLN', color: '#007A3D', founded: '1951', position: 'centre-left',
    ideologies: ['Social democracy', 'Social liberalism'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'Legislative Assembly', seats: 17, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 23.25, seats: 17, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 24.82, seats: 19, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    website: 'https://www.plncr.org/', wikipedia: 'https://en.wikipedia.org/wiki/National_Liberation_Party_(Costa_Rica)',
  },
  {
    id: 'cr-fa', country: 'CR', nativeName: 'Frente Amplio', englishName: 'Broad Front',
    abbreviation: 'FA', color: '#FACC15', founded: '2004', position: 'left',
    ideologies: ['Democratic socialism', 'Progressivism', 'Eco-socialism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Legislative Assembly', seats: 7, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 12.33, seats: 7, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 8.33, seats: 6, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    website: 'https://www.frenteamplio.org/', wikipedia: 'https://en.wikipedia.org/wiki/Broad_Front_(Costa_Rica)',
  },
  {
    id: 'cr-pusc', country: 'CR', nativeName: 'Partido Unidad Social Cristiana', englishName: 'Social Christian Unity Party',
    abbreviation: 'PUSC', color: '#004B93', founded: '1983', position: 'centre-right',
    ideologies: ['Christian democracy', 'Liberal conservatism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Legislative Assembly', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 4.52, seats: 1, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 11.41, seats: 9, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    website: 'https://www.pusc.cr/', wikipedia: 'https://en.wikipedia.org/wiki/Social_Christian_Unity_Party',
  },
  {
    id: 'cr-cac', country: 'CR', nativeName: 'Coalición Agenda Ciudadana', englishName: 'Citizen Agenda Coalition',
    abbreviation: 'CAC', color: '#EAB308', founded: '2025', position: 'centre-left',
    ideologies: ['Progressivism', 'Social democracy'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'Legislative Assembly', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 4.85, seats: 1, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://es.wikipedia.org/wiki/Coalici%C3%B3n_Agenda_Ciudadana',
  },
  {
    id: 'cr-ppsd', country: 'CR', nativeName: 'Partido Progreso Social Democrático', englishName: 'Social Democratic Progress Party',
    abbreviation: 'PPSD', color: '#16A34A', founded: '2018', position: 'centre-right',
    ideologies: ['Conservatism', 'Economic liberalism', 'Populism'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 0.35, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 15.04, seats: 10, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Social_Democratic_Progress_Party',
  },
  {
    id: 'cr-pnr', country: 'CR', nativeName: 'Partido Nueva República', englishName: 'New Republic Party',
    abbreviation: 'PNR', color: '#38BDF8', founded: '2019', position: 'right',
    ideologies: ['Christian right', 'Social conservatism', 'Right-wing populism'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 10.07, seats: 7, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/New_Republic_Party_(Costa_Rica)',
  },
  {
    id: 'cr-plp', country: 'CR', nativeName: 'Partido Liberal Progresista', englishName: 'Progressive Liberal Party',
    abbreviation: 'PLP', color: '#F97316', founded: '2016', position: 'centre-right',
    ideologies: ['Classical liberalism', 'Economic liberalism', 'Social liberalism'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
      { election: '2022 Costa Rican general election', date: '2022-02-06', voteShare: 9.06, seats: 6, source: 'https://en.wikipedia.org/wiki/2022_Costa_Rican_general_election' },
    ],
    website: 'https://liberal.cr/', wikipedia: 'https://en.wikipedia.org/wiki/Progressive_Liberal_Party_(Costa_Rica)',
  },
  // Top 10 Extra-Parliamentary Parties
  {
    id: 'cr-pac', country: 'CR', nativeName: 'Partido Acción Ciudadana', englishName: "Citizens' Action Party",
    abbreviation: 'PAC', color: '#F59E0B', founded: '2000', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism'],
    internationalAffiliations: ['PA / Progressive Alliance'],
    website: 'https://pac.cr/', wikipedia: 'https://en.wikipedia.org/wiki/Citizens%27_Action_Party_(Costa_Rica)',
  },
  {
    id: 'cr-avanza', country: 'CR', nativeName: 'Partido Avanza', englishName: 'Advance Party',
    abbreviation: 'Avanza', color: '#2563EB', founded: '2023', position: 'centre-right',
    ideologies: ['Liberalism', 'Reformism'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 1.78, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
  },
  {
    id: 'cr-up', country: 'CR', nativeName: 'Partido Unidos Podemos', englishName: 'United We Can Party',
    abbreviation: 'UP', color: '#6D28D9', founded: '2018', position: 'centre-right',
    ideologies: ['Classical liberalism', 'Economic liberalism'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 0.86, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Unidos_Podemos',
  },
  {
    id: 'cr-png', country: 'CR', nativeName: 'Partido Nueva Generación', englishName: 'New Generation Party',
    abbreviation: 'PNG', color: '#0284C7', founded: '2012', position: 'centre-right',
    ideologies: ['Conservatism', 'Christian democracy'],
    results: [
      { election: '2026 Costa Rican general election', date: '2026-02-01', voteShare: 0.24, seats: 0, source: 'https://en.wikipedia.org/wiki/2026_Costa_Rican_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/New_Generation_Party_(Costa_Rica)',
  },
  {
    id: 'cr-prn', country: 'CR', nativeName: 'Partido Restauración Nacional', englishName: 'National Restoration Party',
    abbreviation: 'PRN', color: '#1E3A8A', founded: '2005', position: 'right',
    ideologies: ['Christian right', 'Social conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Restoration_Party_(Costa_Rica)',
  },
  {
    id: 'cr-prsc', country: 'CR', nativeName: 'Partido Republicano Social Cristiano', englishName: 'Social Christian Republican Party',
    abbreviation: 'PRSC', color: '#DC2626', founded: '2014', position: 'centre-right',
    ideologies: ['Christian democracy', 'Social conservatism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Social_Christian_Republican_Party',
  },
  {
    id: 'cr-pin', country: 'CR', nativeName: 'Partido Integración Nacional', englishName: 'National Integration Party',
    abbreviation: 'PIN', color: '#1D4ED8', founded: '1995', position: 'centre',
    ideologies: ['Centrism', 'Populism'],
    wikipedia: 'https://en.wikipedia.org/wiki/National_Integration_Party_(Costa_Rica)',
  },
  {
    id: 'cr-ml', country: 'CR', nativeName: 'Movimiento Libertario', englishName: 'Libertarian Movement',
    abbreviation: 'ML', color: '#B91C1C', founded: '1994', position: 'right',
    ideologies: ['Libertarianism', 'Classical liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Libertarian_Movement_(Costa_Rica)',
  },
  {
    id: 'cr-pase', country: 'CR', nativeName: 'Partido Accesibilidad sin Exclusión', englishName: 'Accessibility without Exclusion',
    abbreviation: 'PASE', color: '#0D9488', founded: '2004', position: 'centre',
    ideologies: ['Social liberalism'],
    wikipedia: 'https://en.wikipedia.org/wiki/Accessibility_without_Exclusion',
  },
  {
    id: 'cr-pve', country: 'CR', nativeName: 'Partido Verde Ecologista', englishName: 'Ecologist Green Party',
    abbreviation: 'PVE', color: '#15803D', founded: '2004', position: 'centre-left',
    ideologies: ['Green politics', 'Environmentalism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Verde_Ecologista_(Costa_Rica)',
  },
  // Socialist, Communist & International Affiliates
  {
    id: 'cr-pvp', country: 'CR', nativeName: 'Partido Vanguardia Popular', englishName: "People's Vanguard Party",
    abbreviation: 'PVP', color: '#CC0000', founded: '1931', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    wikipedia: 'https://en.wikipedia.org/wiki/People%27s_Vanguard_Party_(Costa_Rica)',
  },
  {
    id: 'cr-ppc', country: 'CR', nativeName: 'Partido del Pueblo Costarricense', englishName: "Costa Rican People's Party",
    abbreviation: 'PPC', color: '#991B1B', founded: '1984', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_del_Pueblo_Costarricense',
  },
  {
    id: 'cr-pt', country: 'CR', nativeName: 'Partido de los Trabajadores', englishName: "Workers' Party",
    abbreviation: 'PT', aliases: ['Partido de la Clase Trabajadora', 'PCT'],
    color: '#B91C1C', founded: '2012', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
    internationalAffiliations: ['IWL-FI / International Workers League – Fourth International'],
    wikipedia: 'https://en.wikipedia.org/wiki/Workers%27_Party_(Costa_Rica)',
  },
  {
    id: 'cr-nps', country: 'CR', nativeName: 'Nuevo Partido Socialista', englishName: 'New Socialist Party',
    abbreviation: 'NPS', color: '#DC2626', founded: '2011', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
    internationalAffiliations: ['ISL / International Socialist League'],
    wikipedia: 'https://es.wikipedia.org/wiki/Nuevo_Partido_Socialista',
  },
  {
    id: 'cr-osr', country: 'CR', nativeName: 'Organización Socialista Revolucionaria', englishName: 'Revolutionary Socialist Organization',
    abbreviation: 'OSR', color: '#7F1D1D', founded: '2015', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
    internationalAffiliations: ['FT-CI / Trotskyist Fraction – Fourth International'],
  },
  {
    id: 'cr-ppu', country: 'CR', nativeName: 'Partido Pueblo Unido', englishName: 'United People Party',
    abbreviation: 'PPU', color: '#B91C1C', founded: '1978', position: 'far-left',
    ideologies: ['Socialism', 'Communism', 'Marxism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Pueblo_Unido_(Costa_Rica)',
  },
];

// =============================================================================
// PANAMA (PA) — 2024 & 2019 National Assembly + extra-parliamentary + left + internationals
// =============================================================================
const PA_PARTIES = [
  {
    id: 'pa-rm', country: 'PA', nativeName: 'Realizando Metas', englishName: 'Realizing Goals',
    abbreviation: 'RM', color: '#0EA5E9', founded: '2021', position: 'centre-right',
    ideologies: ['Right-wing populism', 'Economic liberalism', 'Conservatism'],
    governmentRole: 'main-government',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 14, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 17.17, seats: 14, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Realizing_Goals',
  },
  {
    id: 'pa-vamos', country: 'PA', nativeName: 'Coalición Vamos', englishName: "Let's Go Coalition",
    abbreviation: 'Vamos', color: '#0284C7', founded: '2022', position: 'centre',
    ideologies: ['Anti-corruption', 'Reformism', 'Progressivism'],
    governmentRole: 'main-opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 20, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 24.06, seats: 20, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    website: 'https://vamosporpanama.com/', wikipedia: 'https://es.wikipedia.org/wiki/Coalici%C3%B3n_Vamos',
  },
  {
    id: 'pa-prd', country: 'PA', nativeName: 'Partido Revolucionario Democrático', englishName: 'Democratic Revolutionary Party',
    abbreviation: 'PRD', color: '#0052A5', founded: '1979', position: 'centre-left',
    ideologies: ['Social democracy', 'Populism'],
    internationalAffiliations: ['SI / Socialist International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 13, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 16.25, seats: 13, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
      { election: '2019 Panamanian general election', date: '2019-05-05', seats: 35, source: 'https://en.wikipedia.org/wiki/2019_Panamanian_general_election' },
    ],
    website: 'https://prd.com.pa/', wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Revolutionary_Party',
  },
  {
    id: 'pa-cd', country: 'PA', nativeName: 'Cambio Democrático', englishName: 'Democratic Change',
    abbreviation: 'CD', color: '#06B6D4', founded: '1998', position: 'centre-right',
    ideologies: ['Liberal conservatism', 'Economic liberalism', 'Populism'],
    internationalAffiliations: ['IDU / International Democracy Union'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 8, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 11.19, seats: 8, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
      { election: '2019 Panamanian general election', date: '2019-05-05', seats: 18, source: 'https://en.wikipedia.org/wiki/2019_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Democratic_Change_(Panama)',
  },
  {
    id: 'pa-panamenista', country: 'PA', nativeName: 'Partido Panameñista', englishName: 'Panameñista Party',
    abbreviation: 'PAN', color: '#6B21A8', founded: '1931', position: 'centre-right',
    ideologies: ['Conservatism', 'National conservatism', 'Populism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 8, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 10.64, seats: 8, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
      { election: '2019 Panamanian general election', date: '2019-05-05', seats: 8, source: 'https://en.wikipedia.org/wiki/2019_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Paname%C3%B1ista_Party',
  },
  {
    id: 'pa-moca', country: 'PA', nativeName: 'Movimiento Otro Camino', englishName: 'Another Way Movement',
    abbreviation: 'MOCA', color: '#F97316', founded: '2022', position: 'centre',
    ideologies: ['Centrism', 'Anti-corruption', 'Liberalism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 3, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 6.99, seats: 3, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Another_Way_Movement',
  },
  {
    id: 'pa-pp', country: 'PA', nativeName: 'Partido Popular', englishName: "People's Party",
    abbreviation: 'PP', color: '#16A34A', founded: '1960', position: 'centre',
    ideologies: ['Christian democracy', 'Social conservatism'],
    internationalAffiliations: ['CDI / Centrist Democrat International'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 2, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 6.01, seats: 2, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/People%27s_Party_(Panama)',
  },
  {
    id: 'pa-alianza', country: 'PA', nativeName: 'Partido Alianza', englishName: 'Alliance Party',
    abbreviation: 'Alianza', color: '#1D4ED8', founded: '2018', position: 'centre-right',
    ideologies: ['Conservatism', 'Economic liberalism'],
    governmentRole: 'government',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 2, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 2.91, seats: 2, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Alliance_Party_(Panama)',
  },
  {
    id: 'pa-molirena', country: 'PA', nativeName: 'Movimiento Liberal Republicano Nacionalista', englishName: 'Nationalist Republican Liberal Movement',
    abbreviation: 'MOLIRENA', color: '#EAB308', founded: '1982', position: 'centre-right',
    ideologies: ['Liberal conservatism', 'Nationalism'],
    governmentRole: 'opposition',
    parliamentaryRepresentation: [
      { chamber: 'National Assembly', seats: 1, checkedAt: VERIFIED, url: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
    ],
    results: [
      { election: '2024 Panamanian general election', date: '2024-05-05', voteShare: 3.17, seats: 1, source: 'https://en.wikipedia.org/wiki/2024_Panamanian_general_election' },
      { election: '2019 Panamanian general election', date: '2019-05-05', seats: 5, source: 'https://en.wikipedia.org/wiki/2019_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Nationalist_Republican_Liberal_Movement',
  },
  // Extra-parliamentary, Socialist, Communist & International Affiliates
  {
    id: 'pa-pais', country: 'PA', nativeName: 'Partido Alternativa Independiente Social', englishName: 'Social Independent Alternative Party',
    abbreviation: 'PAIS', color: '#1E3A8A', founded: '2021', position: 'right',
    ideologies: ['Christian right', 'Social conservatism', 'National conservatism'],
    wikipedia: 'https://es.wikipedia.org/wiki/Partido_Alternativa_Independiente_Social',
  },
  {
    id: 'pa-fad', country: 'PA', nativeName: 'Frente Amplio por la Democracia', englishName: 'Broad Front for Democracy',
    abbreviation: 'FAD', color: '#DC2626', founded: '2013', position: 'left',
    ideologies: ['Democratic socialism', 'Anti-imperialism', 'Left-wing populism'],
    results: [
      { election: '2019 Panamanian general election (Presidential)', date: '2019-05-05', voteShare: 0.69, seats: 0, source: 'https://en.wikipedia.org/wiki/2019_Panamanian_general_election' },
    ],
    wikipedia: 'https://en.wikipedia.org/wiki/Broad_Front_for_Democracy',
  },
  {
    id: 'pa-ppp', country: 'PA', nativeName: 'Partido del Pueblo de Panamá', englishName: "People's Party of Panama",
    abbreviation: 'PPP', color: '#CC0000', founded: '1930', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism'],
    internationalAffiliations: ["IMCWP / International Meeting of Communist and Workers' Parties"],
    wikipedia: 'https://en.wikipedia.org/wiki/People%27s_Party_of_Panama',
  },
  {
    id: 'pa-pcml', country: 'PA', nativeName: 'Partido Comunista (Marxista-Leninista) de Panamá', englishName: 'Communist Party (Marxist–Leninist) of Panama',
    abbreviation: 'PC(M-L)P', color: '#991B1B', founded: '1980', position: 'far-left',
    ideologies: ['Communism', 'Marxism–Leninism', 'Anti-revisionism'],
    internationalAffiliations: ['ICOR / International Coordination of Revolutionary Parties and Organizations'],
    wikipedia: 'https://en.wikipedia.org/wiki/Communist_Party_(Marxist%E2%80%93Leninist)_of_Panama',
  },
  {
    id: 'pa-pst', country: 'PA', nativeName: 'Partido Socialista de los Trabajadores', englishName: "Socialist Workers' Party",
    abbreviation: 'PST', color: '#B91C1C', founded: '1978', position: 'far-left',
    ideologies: ['Trotskyism', 'Communism', 'Marxism'],
    internationalAffiliations: ['IWL-FI / International Workers League – Fourth International'],
  },
  {
    id: 'pa-polo', country: 'PA', nativeName: 'Polo Ciudadano', englishName: 'Citizen Pole',
    abbreviation: 'Polo', color: '#E11D48', founded: '2009', position: 'left',
    ideologies: ['Democratic socialism', 'Anti-neoliberalism'],
  },
  {
    id: 'pa-mln29', country: 'PA', nativeName: 'Movimiento de Liberación Nacional 29 de Noviembre', englishName: '29 November National Liberation Movement',
    abbreviation: 'MLN-29', color: '#7F1D1D', founded: '1970', position: 'far-left',
    ideologies: ['Socialism', 'Marxism', 'Left-wing nationalism', 'Anti-imperialism'],
  },
];

const BELIZE_RETURNS = {
  '2025-03-12': { validVotes: 125299, url: 'https://elections.gov.bz/wp-content/uploads/2025/03/Official-Results-Final.pdf' },
  '2020-11-11': { validVotes: 147706, url: 'https://elections.gov.bz/wp-content/uploads/2023/12/2020-General-Election-Results-1.pdf' },
  '2015-11-04': { validVotes: 141431, url: 'https://elections.gov.bz/wp-content/uploads/2023/12/2015-General-Election-Results.pdf' },
  '2012-03-07': { validVotes: 128840, url: 'https://elections.gov.bz/wp-content/uploads/2023/12/2012-General-Elections-Results.pdf' },
};
const BELIZE_HOUSE = 'https://belizeparliament.bz/wp-content/uploads/2026/08/House-of-Representatives-Members-of-Parliament-2025-2030_compressed.pdf';
const BELIZE_SENATE = 'https://www.sanpedrosun.com/government/2025/03/29/the-belize-senate-finalized-for-2025-2030-term/';
const BELIZE_BALLOT = 'https://elections.gov.bz/wp-content/uploads/2025/03/NOTICE-THAT-A-POLL-WILL-BE-TAKEN.pdf';
const BELIZE_CHECKED = '2026-12-04';
const BELIZE_WIKI_LIST = 'https://en.wikipedia.org/w/index.php?title=List_of_political_parties_in_Belize&oldid=1388338802';
const BELIZE_FACTBOOK = 'https://www.worldfactbook.co/edition.php?country=belize&year=2025';

function belizeResult(date, votes, seats) {
  const { validVotes, url } = BELIZE_RETURNS[date];
  return {
    election: `${date.slice(0, 4)} Belize general election (House of Representatives)`,
    date, votes, voteShare: Math.round(votes * 10000 / validVotes) / 100, seats, source: url,
  };
}

function belizeChambers(houseSeats, senateSeats) {
  return [
    { chamber: 'House of Representatives', seats: houseSeats, checkedAt: BELIZE_CHECKED, url: BELIZE_HOUSE },
    { chamber: 'Senate (2025 party appointments)', seats: senateSeats, checkedAt: '2025-03-29', url: BELIZE_SENATE },
  ];
}

const BZ_PARTIES = [
  {
    id: 'bz-pup', country: 'BZ', nativeName: "People's United Party", abbreviation: 'PUP',
    aliases: ['Partido Unido del Pueblo'], color: '#003F87', founded: '1950-09-29',
    position: 'centre-left', ideologies: ['Christian democracy', 'Social democracy', 'Economic democracy', 'Social justice', 'Nationalism'],
    governmentRole: 'main-government', internationalAffiliations: ['COPPPAL'],
    parliamentaryRepresentation: belizeChambers(26, 6), verifiedAt: BELIZE_CHECKED,
    results: [belizeResult('2025-03-12', 85096, 26), belizeResult('2020-11-11', 88040, 26), belizeResult('2015-11-04', 67566, 12)],
    website: 'https://www.pup.bz/', wikipedia: 'https://en.wikipedia.org/wiki/People%27s_United_Party', qid: 'Q1759613',
    sources: [
      { label: 'Party history and political aims', url: 'https://www.pup.bz/about-pup/' },
      { label: 'Party constitution', url: 'https://www.pup.bz/wp-content/uploads/2023/03/PUP-CONSTITUTION.pdf' },
      { label: 'Christian-democratic origins and political economy', url: 'https://doi.org/10.1080/20780389.2022.2057294' },
      { label: 'COPPPAL member directory', url: 'https://www.copppal.org/partidos-miembros/' },
      { label: 'Wikipedia national party list and ideological classification', url: BELIZE_WIKI_LIST },
    ],
  },
  {
    id: 'bz-udp', country: 'BZ', nativeName: 'United Democratic Party', abbreviation: 'UDP',
    aliases: ['Partido Democrático Unido'], color: '#CE1126', founded: '1973-09-27',
    position: 'centre-right', ideologies: ['Conservatism'],
    governmentRole: 'main-opposition', internationalAffiliations: ['Caribbean Democrat Union'],
    parliamentaryRepresentation: belizeChambers(5, 3), verifiedAt: BELIZE_CHECKED,
    // Both rival UDP slates and the separately reported UDP (Boots) candidate share this party ID.
    results: [belizeResult('2025-03-12', 23739 + 13237 + 352, 5), belizeResult('2020-11-11', 57374, 5), belizeResult('2015-11-04', 71452, 19)],
    wikipedia: 'https://en.wikipedia.org/wiki/United_Democratic_Party_(Belize)', qid: 'Q1809323',
    sources: [
      { label: 'UDP fiftieth anniversary', url: 'https://archive.channel5belize.com/archives/258960' },
      { label: 'UDP political history and orientation', url: 'https://www.airuniversity.af.edu/Portals/10/AFCLC/04.%20Ready%20Airman/Field%20Guides/SOUTHCOM/ECFG%20Belize%202025r.pdf?timestamp=1749153898488&ver=B4MZLzrRe9OgsPz5VwPp_A%3D%3D' },
      { label: 'UDP 2025 national convention', url: 'https://www.7newsbelize.com/sstory.php?nid=76444' },
      { label: 'Caribbean Democrat Union joint training with UDP, January 2026', url: 'https://www.breakingbelizenews.com/2026/01/20/caribbean-democrat-union-hosts-training-hub-with-udp-in-belize/' },
      { label: 'IDU announcement of the Caribbean Democrat Union board', url: 'https://idu.org/meet-the-new-caribbean-democratic-union-board/' },
    ],
  },
  {
    id: 'bz-bjm', country: 'BZ', nativeName: 'Belizeans Justice Movement', abbreviation: 'BJM',
    aliases: ['Belizean Justice Movement', 'Belize Justice Movement'], color: '#E88E7C', founded: '2023',
    ideologies: ['Social justice'], verifiedAt: '2025-03-12',
    results: [belizeResult('2025-03-12', 445, 0)],
    sources: [
      { label: 'Official ballot notice and party colour', url: BELIZE_BALLOT },
      { label: 'Party launch and platform', url: 'https://www.greaterbelize.com/introducing-belizeans-justice-movement/' },
    ],
  },
  {
    id: 'bz-pnp', country: 'BZ', nativeName: "People's National Party", abbreviation: 'PNP',
    color: '#228B22', ideologies: ['Anti-corruption', 'Electoral reform'], verifiedAt: '2026-09-14',
    results: [belizeResult('2025-03-12', 440, 0)],
    wikipedia: 'https://en.wikipedia.org/wiki/People%27s_National_Party_(Belize)', qid: 'Q7165637',
    sources: [
      { label: 'Official ballot notice and party colour', url: BELIZE_BALLOT },
      { label: 'Party statement, September 2026', url: 'https://www.breakingbelizenews.com/2026/09/14/peoples-national-party-calls-on-government-to-retain-cuban-doctors/' },
      { label: 'Party statement on electoral redistricting', url: 'https://lovefm.com/peoples-national-party-urges-government-to-conduct-redistricting/' },
    ],
  },
  {
    id: 'bz-pdm', country: 'BZ', nativeName: "People's Democratic Movement", abbreviation: 'PDM',
    aliases: ["People's Development Movement"], color: '#FFDF00', verifiedAt: '2025-03-12',
    results: [belizeResult('2025-03-12', 115, 0)],
    sources: [
      { label: 'Official ballot notice and party colour', url: BELIZE_BALLOT },
      { label: 'Municipal election participation', url: 'https://elections.gov.bz/municipal-election-results/' },
      { label: 'Municipal platform launch', url: 'https://www.greaterbelize.com/peoples-democratic-movement-launches-manifesto/' },
    ],
  },
  {
    id: 'bz-godp', country: 'BZ', nativeName: 'General Opportunity Development Party', abbreviation: 'GODP',
    aliases: ['Good Opportunity Development Party'], color: '#FFFFFF', verifiedAt: '2025-03-12',
    results: [belizeResult('2025-03-12', 26, 0)],
    sources: [
      { label: 'Official ballot notice and party colour', url: BELIZE_BALLOT },
      { label: 'OAS election observation mission and nominations', url: 'https://www.oas.org/fpdb/press/2025_MOE_BLZ_Generales_Preliminar_ENG.pdf' },
    ],
  },
  {
    id: 'bz-bpp', country: 'BZ', nativeName: 'Belize Progressive Party', abbreviation: 'BPP',
    color: '#00994B', founded: '2015-10-01', position: 'centre-left',
    ideologies: ['Social democracy', 'Progressivism', 'Reformism', 'Electoral reform', 'Republicanism'],
    verifiedAt: '2024-03-06', results: [belizeResult('2020-11-11', 548, 0), belizeResult('2015-11-04', 2336, 0)],
    website: 'https://patrogersbz.wixsite.com/bppbelize',
    wikipedia: 'https://en.wikipedia.org/wiki/Belize_Progressive_Party', qid: 'Q21996806',
    sources: [
      { label: '2024 Punta Gorda municipal results', url: 'https://elections.gov.bz/wp-content/uploads/2024/03/PUNTA-GORDA-TOWN-2024.pdf' },
      { label: 'Official 2024 party colour allocation', url: 'https://elections.gov.bz/wp-content/uploads/2024/02/Notice-of-Allocation-of-Colours.pdf' },
      { label: 'Founding launch and party leader’s platform', url: 'https://www.7newsbelize.com/sstory.php?nid=33874' },
      { label: 'Party origins and electoral-reform platform', url: 'https://amandala.com.bz/news/bbp-poised-to-tip-the-scales/' },
      { label: 'Party support for a Belizean republic', url: 'https://www.breakingbelizenews.com/2021/07/05/abandoning-the-realm-republic-of-belize/' },
      { label: 'Wikipedia national party list and ideological classification', url: BELIZE_WIKI_LIST },
      { label: 'Party flag file and non-free reuse notice', url: 'https://en.wikipedia.org/wiki/File:Belize_Progressive_Party_flag.png' },
    ],
  },
  {
    id: 'bz-bpf', country: 'BZ', nativeName: "Belize People's Front", abbreviation: 'BPF',
    aliases: ['Frente Popular de Belice'], color: '#D74B9A', founded: '2013',
    position: 'centre-left', ideologies: ['Social democracy', 'Progressivism'],
    internationalAffiliations: ['São Paulo Forum'],
    verifiedAt: '2026-02-02', results: [belizeResult('2020-11-11', 820, 0)],
    website: 'https://web.archive.org/web/20201029071442/https://belizepeoplesfront.com/',
    wikipedia: 'https://en.wikipedia.org/wiki/Belize_People%27s_Front', qid: 'Q102040971',
    sources: [
      { label: 'February 2026 party statement', url: 'https://lovefm.com/belize-peoples-front-joins-criticism-of-u-s-sanctions-against-cuba/' },
      { label: '2025 Georgeville village council election and party statement', url: 'https://www.thereporter.bz/post/bpf-breaks-through-third-party-members-elected-in-georgeville' },
      { label: 'Reported party flag and self-description', url: 'https://crwflags.com/Fotw/FLAGS/bz-polit.html#bpf' },
      { label: 'Wikipedia national party list and ideological classification', url: BELIZE_WIKI_LIST },
      { label: 'São Paulo Forum membership listing (2024)', url: 'https://dialogopolitico.org/wp-content/uploads/2024/04/la-galaxia-rosa-version-para-digital.pdf#page=133' },
      { label: 'São Paulo Forum participant record (2019)', url: 'https://cronologia.github.io/fsp/archive/primary/declaracion-xxv-2019.html' },
      { label: 'Party flag file and non-free reuse notice', url: 'https://en.wikipedia.org/wiki/File:Belize_People%27s_Front_flag.png' },
    ],
  },
  {
    id: 'bz-vip', country: 'BZ', nativeName: 'Vision Inspired by the People', abbreviation: 'VIP',
    color: '#F2D21C', founded: '2005', ideologies: ['Big tent', 'Anti-corruption', 'Electoral reform'],
    verifiedAt: BELIZE_CHECKED, results: [belizeResult('2012-03-07', 382, 0)],
    wikipedia: 'https://en.wikipedia.org/wiki/Vision_Inspired_by_the_People',
    sources: [
      { label: '2025 World Factbook party directory (archived edition)', url: BELIZE_FACTBOOK },
      { label: 'Founding, yellow flag, and later BPP split', url: 'https://crwflags.com/Fotw/FLAGS/bz-polit.html#vip' },
      { label: 'Party chair confirms separate party organization', url: 'https://www.7newsbelize.com/sstory.php?nid=33874' },
      { label: 'VIP statement on anti-corruption policy', url: 'https://archive.channel5belize.com/archives/43705' },
      { label: 'VIP challenge to constituency boundaries', url: 'https://www.7newsbelize.com/sstory.php?nid=34023' },
      { label: 'Wikipedia national party list and ideological classification', url: BELIZE_WIKI_LIST },
    ],
  },
];

const generated = [
  ...US_NATIONAL,
  ...CA_NATIONAL,
  ...PR_PARTIES,
  ...CA_PROVINCIAL,
  ...US_STATE_PARTIES,
  ...NA_TERRITORY_PARTIES,
  ...MX_PARTIES,
  ...LESSER_ANTILLES_PARTIES,
  ...CU_PARTIES,
  ...BS_PARTIES,
  ...JM_PARTIES,
  ...DO_PARTIES,
  ...HT_PARTIES,
  ...CR_PARTIES,
  ...PA_PARTIES,
  ...BZ_PARTIES,
].map(makeParty);

// The catalog includes manual corrections to the original snapshot. A replacement
// needs a later verification date, and makeParty's default 'active' proves no change.
function keepResearch(old, party) {
  if (!party || old.verifiedAt >= party.verifiedAt) return old;
  const cited = new Set(party.sources.map(source => `${source.label}|${source.url}`));
  const elections = new Set((party.results ?? []).map(row => `${row.date}|${row.scope}`));
  const results = [...(party.results ?? []), ...(old.results ?? []).filter(row => !elections.has(`${row.date}|${row.scope}`))];
  return {
    ...old, ...party, status: old.status ?? party.status,
    ...(results.length ? { results } : {}),
    sources: [...party.sources, ...(old.sources ?? []).filter(source => !cited.has(`${source.label}|${source.url}`))],
  };
}

export function buildNorthAmerica(existing, country) {
  const updates = new Map();
  for (const party of generated) {
    if (country && party.country !== country) continue;
    if (updates.has(party.id)) throw new Error('Duplicate party id: ' + party.id);
    updates.set(party.id, party);
  }
  if (!updates.size) throw new Error(`No generated parties for ${country}.`);

  // A full build also needs the parties maintained solely in the catalog.
  const seen = new Set();
  const all = existing.map(old => {
    if (seen.has(old.id)) throw new Error('Duplicate party id: ' + old.id);
    seen.add(old.id);
    return keepResearch(old, updates.get(old.id));
  });
  for (const party of updates.values()) if (!seen.has(party.id)) all.push(party);
  return all.map(normalizeProfile);
}

if (import.meta.main) {
  const catalogUrl = new URL('../data/north-america-parties.json', import.meta.url);
  const args = process.argv.slice(2);
  const country = args[0]?.match(/^--country=([A-Z]{2})$/)?.[1];
  if (args.length && (!country || args.length !== 1)) {
    throw new Error('Usage: node scripts/build-north-america.mjs [--country=XX]');
  }
  const existing = JSON.parse(await fs.readFile(catalogUrl, 'utf8'));
  const all = buildNorthAmerica(existing, country);
  await fs.writeFile(catalogUrl, JSON.stringify(all, null, 2) + '\n');
  console.log(`Wrote ${all.length} North American parties${country ? ` after updating ${country}` : ''}.`);
}
