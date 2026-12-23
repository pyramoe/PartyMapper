// Ideology hierarchy. Each tag lists its direct parents; completeIdeologies adds every ancestor.
// Only add a parent when every party with the child tag also belongs under it. Tags that merely
// often occur together (for example Eco-socialism and Green politics) stay independent.
const PARENTS = {
  // Socialism
  'Marxism': 'Socialism', 'Communism': 'Socialism', 'Social democracy': 'Socialism', 'Labourism': 'Socialism',
  'Anti-Stalinist left': 'Socialism', 'Socialist patriotism': 'Socialism', 'Popular socialism (Nordic countries)': 'Socialism',
  'Democratic confederalism': 'Libertarian socialism', 'Socialist self-management': 'Socialism', 'Allendism': 'Socialism',
  'Revolutionary socialist alliance': 'Revolutionary socialism', 'Christian socialism': 'Christian left', 'Catholic socialism': 'Christian socialism',
  'Agrarian socialism': 'Agrarianism', 'Socialist republicanism': 'Socialism', 'Irish republican socialism': 'Socialist republicanism|Irish republicanism',
  'Green left': 'Socialism|Green politics', 'Green-left electoral alliance': 'Socialism|Green politics', 'Eco-socialism': 'Environmentalism',
  'Socialist feminism': 'Socialism', 'Liberal socialism': 'Liberalism', 'Abertzale left': 'Socialism|Left-wing nationalism|Basque nationalism',
  'Chavismo': 'Socialism of the 21st century|Bolivarianism', 'Socialism of the 21st century': 'Socialism', 'Socialism from below': 'Socialism',
  'Socialism with Chinese characteristics': 'Socialism', 'Marhaenism': 'Socialism|Indonesian nationalism', 'Juche': 'Socialism', 'Songun': 'Juche',
  'Nasserism': 'Arab nationalism|Arab socialism', "Ba'athism": 'Pan-Arabism|Arab socialism', "Neo-Ba'athism": "Ba'athism",
  'Arab socialism': 'Socialism', 'Gaddafism': 'Socialism|Arab nationalism', 'Nkrumaism': 'African socialism|Pan-Africanism', 'Ujamaa': 'African socialism',
  'Sankarism': 'Socialism|Pan-Africanism', 'Lumumbism': 'African nationalism|Pan-Africanism', 'Socialist populism': 'Socialism',
  // Marxism and communism
  'Orthodox Marxism': 'Marxism', 'Classical Marxism': 'Marxism', 'Revolutionary Marxism': 'Marxism', 'Neo-Marxism': 'Marxism', 'Austromarxism': 'Marxism',
  'Parliamentary Marxism': 'Marxism', 'Pluralist Marxism': 'Marxism', 'Democratic Marxism': 'Marxism', 'Autonomous Marxism': 'Marxism',
  'Marxist humanism': 'Marxism', 'Scientific socialism': 'Marxism', 'Impossibilism': 'Marxism', 'Proletarian internationalism': 'Marxism',
  'Leninism': 'Communism|Marxism', 'Bolshevism': 'Leninism', 'Marxism–Leninism': 'Communism|Marxism', 'Stalinism': 'Marxism–Leninism', 'Neo-Stalinism': 'Stalinism',
  'Anti-revisionism': 'Marxism–Leninism', 'Hoxhaism': 'Marxism–Leninism|Anti-revisionism', 'Titoism': 'Communism|Marxism', 'Castroism': 'Communism|Marxism',
  'Guevarism': 'Communism|Marxism', 'Maoism': 'Marxism–Leninism', 'Mao Zedong Thought': 'Marxism–Leninism', 'Marxism–Leninism–Maoism': 'Maoism',
  'Gonzalo Thought': 'Marxism–Leninism–Maoism', 'Naxalism': 'Maoism', 'Neo-Maoism': 'Maoism', 'Ho Chi Minh Thought': 'Marxism–Leninism',
  "People's Multiparty Democracy": 'Marxism–Leninism', 'Kádárism': 'Marxism–Leninism', 'New Synthesis': 'Communism|Marxism',
  'Trotskyism': 'Communism|Marxism', 'Posadism': 'Trotskyism', 'Morenism': 'Trotskyism', 'Eurocommunism': 'Communism|Marxism', 'Luxemburgism': 'Communism|Marxism',
  'Left communism': 'Communism|Marxism', 'Council communism': 'Left communism', 'Bordigism': 'Left communism', 'Damenism': 'Left communism', 'Post-Bordigism': 'Left communism',
  'French Communist Left': 'Left communism', 'Dutch–German Communist Left': 'Left communism', 'Other internationalist communist tendencies': 'Left communism',
  'Worker-communism': 'Communism|Marxism', 'Communization theory': 'Communism', 'Parliamentary communism': 'Communism|Marxism', 'Revolutionary communism': 'Communism|Marxism',
  'National communism': 'Communism|Marxism|Nationalism', 'Communist alliance': 'Communism|Marxism', 'Communist-green electoral alliance': 'Communism|Marxism|Green politics',
  'National Bolshevism': 'Ultranationalism',
  // Anarchism
  'Anarchist communism': 'Anarchism|Communism', 'Platformism': 'Anarchist communism', 'Especifismo': 'Anarchist communism', 'Anarcho-syndicalism': 'Anarchism',
  'Green anarchism': 'Environmentalism',
  // Environmentalism
  'Green politics': 'Environmentalism', 'Green municipalism': 'Green politics', 'Green liberalism': 'Green politics', 'Green conservatism': 'Environmentalism', 'Eco-feminism': 'Environmentalism',
  // Conservatism
  'National conservatism': 'Nationalism', 'Conservative nationalism': 'Conservatism', 'Populist conservatism': 'Populism', 'Conservative populism': 'Conservatism',
  'Left-conservative populism': 'Left conservatism|Populism', 'Conservative liberalism': 'Conservatism', 'Conservative statism': 'Conservatism', 'Conservative alliance': 'Conservatism',
  'Conservative coalition': 'Conservatism', 'Liberal-conservative alliance': 'Liberal conservatism|Liberalism', 'Centrist-conservative alliance': 'Centrism|Conservatism',
  'Libertarian conservatism': 'Libertarianism', 'One-nation conservatism': 'Paternalistic conservatism', 'Red Toryism': 'Conservatism', 'Christian right': 'Conservatism',
  'Christian conservatism': 'Religious conservatism', 'Gaullism': 'Conservatism', 'Social Gaullism': 'Gaullism', 'Neo-Gaullism': 'Gaullism', 'Traditional Gaullism': 'Gaullism',
  'Paleoconservatism': 'Conservatism', 'Neoconservatism': 'Conservatism', 'Ultraconservatism': 'Conservatism', 'Theoconservatism': 'Religious conservatism',
  'Principlism': 'Conservatism', 'Trumpism': 'Conservatism|Right-wing populism',
  // Liberalism and libertarianism
  'Neoliberalism': 'Economic liberalism', 'Ordoliberalism': 'Economic liberalism', 'Liberism': 'Economic liberalism', 'Market liberalism': 'Economic liberalism', 'Laissez-faire': 'Economic liberalism',
  'Technoliberalism': 'Liberalism', 'National liberalism': 'Nationalism', 'Liberal reformism': 'Liberalism', 'Liberal centrism': 'Liberalism', 'Liberal republicanism': 'Liberalism',
  'Liberal alliance': 'Liberalism', 'Liberal electoral alliance': 'Liberalism', 'Liberal centre-left': 'Liberalism', 'Liberal feminism': 'Liberalism',
  'Right-libertarianism': 'Libertarianism', 'Left-libertarianism': 'Libertarianism', 'Paleolibertarianism': 'Right-libertarianism', 'Anarcho-capitalism': 'Right-libertarianism',
  'Minarchism': 'Libertarianism', 'Austro-libertarianism': 'Right-libertarianism', 'Voluntaryism': 'Libertarianism',
  // Centre, Christian politics and agrarianism
  'Centrist coalition': 'Centrism', 'Centrist alliance': 'Centrism', 'Agrarian centrism': 'Agrarianism', 'Developmental centrism': 'Centrism',
  'Regional Christian democracy': 'Christian democracy', 'Agrarian Christian democracy': 'Christian democracy|Agrarianism', 'Popolarismo': 'Christian democracy',
  'Catholic left': 'Christian left', 'Liberation theology': 'Christian left', 'Nordic agrarian parties': 'Agrarianism',
  // Populism
  'National populism': 'Nationalism', 'Nationalist populism': 'Nationalism', 'Agrarian populism': 'Agrarianism', 'Regionalist populism': 'Regionalism',
  'Regionalist right-wing populism': 'Right-wing populism|Regionalism', 'Techno-populism': 'Populism',
  'Left-wing Peronism': 'Peronism', 'Kirchnerism': 'Peronism', 'Federal Peronism': 'Peronism', 'Revolutionary Peronism': 'Left-wing Peronism',
  // European integration
  'European federalism': 'Pro-Europeanism', 'Pan-Europeanism': 'Pro-Europeanism', 'Europeanism': 'Pro-Europeanism', 'Hard Euroscepticism': 'Euroscepticism', 'Soft Euroscepticism': 'Euroscepticism',
  'Left-wing euroscepticism': 'Euroscepticism',
  // Nationalism and the far right
  'Pan-Arabism': 'Arab nationalism', 'Pan-Turkism': 'Nationalism', 'Pan-Iranism': 'Iranian nationalism', 'Irredentism': 'Nationalism', 'Hindutva': 'Hindu nationalism', 'German nationalism in Austria': 'German nationalism', 'Neo-Eurasianism': 'Eurasianism',
  'Ultranationalism': 'Nationalism', 'Nationalist statism': 'Nationalism', 'Kemalism': 'Turkish nationalism|Secularism', 'Ulusalism': 'Kemalism|Left-wing nationalism',
  'Fascism': 'Ultranationalism', 'Neo-fascism': 'Fascism', 'Neo-Nazism': 'Neo-fascism|Nazism', 'Nazism': 'Fascism', 'Falangism': 'Fascism', 'Ecofascism': 'Fascism|Environmentalism',
  'Metaxism': 'Fascism', 'Irish republicanism': 'Irish nationalism', 'Left-wing Irish republicanism': 'Irish republicanism',
  'Dissident Irish republicanism': 'Irish republicanism', 'Scottish republicanism': 'Scottish independence', 'Resource nationalism': 'Economic nationalism',
  'Left-wing Andalusian nationalism': 'Andalusian nationalism|Left-wing nationalism', 'Left-wing Galician nationalism': 'Galician nationalism|Left-wing nationalism',
  'Left-wing Albanian nationalism': 'Albanian nationalism|Left-wing nationalism',
  // Religion
  'Khomeinism': 'Shia Islamism', 'Zaydi Islamism': 'Shia Islamism', 'Barelvi Islamism': 'Sunni Islamism', 'Salafism': 'Sunni Islamism', 'Wahhabism': 'Salafism',
  'Salafi jihadism': 'Salafism|Jihadism', 'Jihadism': 'Islamism', 'Qutbism': 'Sunni Islamism', 'Deobandism': 'Sunni Islamism', 'Pan-Islamism': 'Islamism', 'Caliphate revivalism': 'Islamism',
  'Islamic fundamentalism': 'Islamism', 'Kahanism': 'Religious Zionism|Ultranationalism',
  // Other
  'Absolute monarchy': 'Monarchism', 'Royalism': 'Monarchism', 'Jineology': 'Feminism', 'Class-struggle unionism': 'Trade unionism', 'Revolutionary syndicalism': 'Syndicalism',
};

// Spelling variants, synonyms and broken infobox fragments. An empty value drops the tag.
const SYNONYMS = {
  'Opposition to immigration': 'Anti-immigration',
  'Marxism-Leninism': 'Marxism–Leninism',
  'Ecosocialism': 'Eco-socialism',
  'Ecofeminism': 'Eco-feminism',
  'Anarcho-Communism': 'Anarcho-communism',
  'Anarcho-Syndicalism': 'Anarcho-syndicalism',
  'Left Communism': 'Left communism',
  'Right-Libertarianism': 'Right-libertarianism',
  'Right-wing libertarianism': 'Right-libertarianism',
  'Left-Libertarianism': 'Left-libertarianism',
  'Conservative libertarianism': 'Libertarian conservatism',
  'Souverainism': 'Sovereigntism',
  'Sovereignism': 'Sovereigntism',
  'Ecologism': 'Environmentalism',
  'Political ecology': 'Environmentalism',
  'Green socialism': 'Eco-socialism',
  'Faroese independence movement': 'Faroese independence',
  'Catalan independentism': 'Catalan independence',
  'Anti-abortion movement': 'Anti-abortion',
  'Anti-globalization movement': 'Anti-globalization',
  'Anti-globalism': 'Anti-globalization',
  'Alter-globalism': 'Alter-globalization',
  'Single-issue party': 'Single-issue politics',
  'Vaccine hesitancy': 'Anti-vaccination',
  'Islamophobia': 'Anti-Islam',
  'Serb nationalism': 'Serbian nationalism',
  'Abkhazian nationalism': 'Abkhaz nationalism',
  'Ethnonationalism': 'Ethnic nationalism',
  'Left nationalism': 'Left-wing nationalism',
  'German Ultranationalism': 'German ultranationalism',
  'Federalisation of the European Union': 'European federalism',
  'Conservativism': 'Conservatism',
  'Konservatorizmi liberal': 'Liberal conservatism',
  'Centrizmi': 'Centrism',
  'Popullizmi': 'Populism',
  'Eco-socialism Ecofeminism': 'Eco-socialism|Eco-feminism',
  'Social liberalismPro-Europeanism': 'Social liberalism|Pro-Europeanism',
  'Right-wing populism Social conservatism': 'Right-wing populism|Social conservatism',
  'Euroscepticism Russophilia': 'Euroscepticism|Russophilia',
  'Social democracy Progressivism Environmentalism': 'Social democracy|Progressivism|Environmentalism',
  'Democratic&nbsp': 'Democratic socialism',
  'Christian&nbsp': 'Christian democracy',
  "Pensioners'&nbsp": "Pensioners' interests",
  'Liberal&nbsp': 'Liberalism',
  'National&nbsp': '',
  'Marxism-Leninism-Maoism': 'Marxism–Leninism–Maoism',
  'Soft euroscepticism': 'Soft Euroscepticism',
  'National Democracy': 'National democracy',
  'Pan-slavism': 'Pan-Slavism',
  'Turkish-Islamic synthesis': 'Turkish–Islamic synthesis',
  'Black Nationalism': 'Black nationalism',
  'Anarcho-communism': 'Anarchist communism',
  'Libertarian communism': 'Anarchist communism',
  'Ba’athism': "Ba'athism",
  'Laborism': 'Labourism',
  'Left-conservatism': 'Left conservatism',
  'Anti-vaccine activism': 'Anti-vaccination',
  'Third camp': 'Third camp socialism',
  'Decentralisation': 'Decentralization',
  'Antimilitarism': 'Anti-militarism',
  'Pirate Party': 'Pirate politics',
  'Direct Democracy': 'Direct democracy',
  'Anticapitalism': 'Anti-capitalism',
  'Anti-parliamentarianism': 'Anti-parliamentarism',
  'LGBT rights': 'LGBTQ rights',
  'Anti-islam': 'Anti-Islam',
  'Network neutrality': 'Net neutrality',
  'Basic income': 'Universal basic income',
  'Pensioner interests': "Pensioners' interests",
  'Elderly interests': "Pensioners' interests",
  "Pensioners' rights": "Pensioners' interests",
  'Nonpartisanship': 'Non-partisan',
  'Non-partisanship': 'Non-partisan',
  'LaRouchism': 'LaRouche movement',
  'National socialism': 'Nazism',
  'National Socialism': 'Nazism',
  'Equalitarianism': 'Egalitarianism',
  'Conspiracism': 'Conspiracy theorism',
  'Antiziganism': 'Anti-Romanyism',
  'Anti-Romani': 'Anti-Romanyism',
  'Climate change denialism': 'Climate change denial',
  'Laissez faire': 'Laissez-faire',
  'Socialist sef-management': 'Socialist self-management',
  'Democratic socialism (from 1991)': 'Democratic socialism',
  'Independentism': 'Separatism',
  'Secessionism': 'Separatism',
  'Familism': 'Familialism',
  'Cooperativism': 'Co-operatism',
  'Caliphalism': 'Caliphate revivalism',
  'Caliphatism': 'Caliphate revivalism',
  'Caliphate': 'Caliphate revivalism',
  'Antikorrupsion': 'Anti-corruption',
  'Tierschutz': 'Animal welfare',
  'Ulusalcılık': 'Ulusalism',
  'Millî Görüş': 'Milli Görüş',
  'Marxist tradition': 'Marxism',
  'African internationalism': 'African Internationalism',
  'Workers’ internationalism': 'Proletarian internationalism',
  'Women’s interests': "Women's interests",
  'Ecology': 'Environmentalism',
  'Liberalism (HK)': 'Liberalism',
  'Liberalism (Hong Kong)': 'Liberalism',
  'Liberalism (Israeli)': 'Liberalism',
  'Liberalism (self-declared)': 'Liberalism',
  'Conservatism (Australian)': 'Conservatism',
  'Progressivism (South Korean)': 'Progressivism',
  'Localism (HK)': 'Hong Kong localism',
  "People's democracy (theoretical concept within Marxism–Leninism)": "People's democracy",
  'United Armenia (Armenia-Artsakh unification)': 'United Armenia',
  'Dissident Irish Republicanism': 'Dissident Irish republicanism',
  'Minority rights (Muslim': 'Minority rights',
  "Anti-abortionMotorists' interests": "Anti-abortion|Motorists' interests",
  'Contemporary Serb nationalism and conservative populism': 'Serbian nationalism|Conservative populism',
  'Until 2019': '',
  'Until 2018': '',
  'Before 1962': '',
  'Self-declared': '',
  'Interests': '',
  'German': '',
  'Czech': '',
  'Slovak': '',
  'Moldovan–Romanian': '',
  'Felicity Party': '',
  'DEVA Party': '',
};

// "<qualifier> <family>" belongs to its family, unless the qualifier negates or changes it.
const FAMILIES = [
  ['socialism', 'Socialism', /^national socialism$/], ['communism', 'Communism'], ['marxism', 'Marxism'], ['trotskyism', 'Trotskyism'],
  ['anarchism', 'Anarchism'], ['syndicalism', 'Syndicalism', /^national /], ['conservatism', 'Conservatism', /^left[ -]/], ['liberalism', 'Liberalism', /^(?:economic|market) /],
  ['libertarianism', 'Libertarianism', /^civil /], ['centrism', 'Centrism'], ['populism', 'Populism'], ['nationalism', 'Nationalism'], ['ultranationalism', 'Ultranationalism'],
  ['fascism', 'Fascism'], ['feminism', 'Feminism'], ['monarchism', 'Monarchism'], ['republicanism', 'Republicanism'], ['agrarianism', 'Agrarianism'], ['regionalism', 'Regionalism'],
  ['autonomism', 'Autonomism'], ['localism', 'Localism'], ['irredentism', 'Irredentism'], ['islamism', 'Islamism'], ['zionism', 'Zionism'], ['peronism', 'Peronism'],
  ['independence', 'Separatism'], ['separatism', 'Separatism'], ['sovereignty', 'Separatism', /^(?:popular|food|national) /],
].map(([word, parent, except]) => ({ test: new RegExp(`[\\s]${word}$`), parent, except }));
const NEGATED = /^(?:anti|non|post)[- ]|\((?:alleged|denied)\)$/;

export const IDEOLOGY_PARENTS = new Map(Object.entries(PARENTS).map(([tag, parents]) => [tag, parents.split('|')]));

export function ideologyParents(tag) {
  const parents = [...IDEOLOGY_PARENTS.get(tag) ?? []];
  const key = tag.toLowerCase();
  if (!NEGATED.test(key)) for (const family of FAMILIES) {
    if (family.test.test(key) && !family.except?.test(key) && !parents.includes(family.parent)) parents.push(family.parent);
  }
  return parents;
}

const SYNONYM_TAGS = new Map(Object.entries(SYNONYMS).map(([tag, value]) => [tag, value ? value.split('|') : []]));
export function canonicalIdeologies(tags) {
  const canonical = tag => SYNONYM_TAGS.get(tag)?.flatMap(canonical) ?? [tag];
  return [...new Set((tags ?? []).flatMap(tag => typeof tag === 'string' && tag.trim() ? canonical(tag.replace(/&nbsp;/g, ' ').trim()) : []))];
}

// The given tags in their order, followed by every missing ancestor.
export function completeIdeologies(tags) {
  const result = canonicalIdeologies(tags);
  for (const tag of result) for (const parent of ideologyParents(tag)) if (!result.includes(parent)) result.push(parent);
  return result;
}

// Completes values that reach the catalog at runtime, such as PPDB labels and inherited ideologies.
// Tags the user edited stay exactly as entered.
export function applyIdeologies(parties, edited = {}) {
  for (const [id, party] of parties) {
    if (!party?.ideologies?.length || edited[id]?.ideologies) continue;
    const ideologies = completeIdeologies(party.ideologies);
    if (ideologies.join('\n') !== party.ideologies.join('\n')) parties.set(id, { ...party, ideologies });
  }
  return parties;
}
