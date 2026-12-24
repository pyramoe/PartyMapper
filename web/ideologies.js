// Ideology hierarchy. Each tag lists its direct parents; completeIdeologies adds every ancestor.
// Only add a parent when every party with the child tag also belongs under it. Tags that merely
// often occur together (for example Eco-socialism and Green politics) stay independent.
const PARENTS = {
  // Socialism
  'Marxism': 'Socialism', 'Communism': 'Socialism', 'Social democracy': 'Socialism', 'Labourism': 'Socialism',
  'Anti-Stalinist left': 'Socialism', 'Socialist patriotism': 'Socialism', 'Popular socialism': 'Socialism',
  'Democratic confederalism': 'Libertarian socialism', 'Socialist self-management': 'Socialism', 'Allendism': 'Socialism',
  'Christian socialism': 'Christian left', 'Catholic socialism': 'Christian socialism',
  'Agrarian socialism': 'Agrarianism', 'Socialist republicanism': 'Socialism', 'Irish republican socialism': 'Socialist republicanism|Irish republicanism',
  'Green left': 'Socialism|Green politics', 'Eco-socialism': 'Environmentalism',
  'Socialist feminism': 'Socialism', 'Liberal socialism': 'Liberalism', 'Abertzale left': 'Socialism|Left-wing nationalism|Basque nationalism',
  'Chavismo': 'Socialism of the 21st century|Bolivarianism', 'Socialism of the 21st century': 'Socialism', 'Socialism from below': 'Socialism',
  'Socialism with Chinese characteristics': 'Socialism', 'Marhaenism': 'Socialism|Indonesian nationalism', 'Juche': 'Socialism', 'Songun': 'Juche',
  'Nasserism': 'Arab nationalism|Arab socialism', "Ba'athism": 'Pan-Arabism|Arab socialism', "Neo-Ba'athism": "Ba'athism", 'Saddamism': "Ba'athism", 'Assadism': "Neo-Ba'athism",
  'Labour Zionism': 'Zionism|Socialism', 'Mosaddeghism': 'Iranian nationalism',
  'Arab socialism': 'Socialism', 'Gaddafism': 'Socialism|Arab nationalism', 'Nkrumaism': 'African socialism|Pan-Africanism', 'Nkrumahism–Toureism': 'Nkrumaism|Scientific socialism', 'African Internationalism': 'Socialism|Pan-Africanism', 'Ujamaa': 'African socialism',
  'Sankarism': 'Socialism|Pan-Africanism', 'Lumumbism': 'African nationalism|Pan-Africanism', 'Socialist populism': 'Socialism',
  // Marxism and communism
  'Orthodox Marxism': 'Marxism', 'Classical Marxism': 'Marxism', 'Revolutionary Marxism': 'Marxism', 'Neo-Marxism': 'Marxism', 'Austromarxism': 'Marxism',
  'Parliamentary Marxism': 'Marxism', 'Pluralist Marxism': 'Marxism', 'Democratic Marxism': 'Marxism', 'Autonomous Marxism': 'Marxism',
  'Marxist humanism': 'Marxism', 'Dunayevskayaism': 'Marxist humanism', 'Scientific socialism': 'Marxism', 'Impossibilism': 'Marxism', 'De Leonism': 'Marxism', 'Proletarian internationalism': 'Marxism',
  'Kautskyism': 'Orthodox Marxism', 'Mariateguism': 'Marxism', 'Workerism': 'Marxism', 'Gramscianism': 'Marxism',
  'Leninism': 'Communism|Marxism', 'Bolshevism': 'Leninism', 'Marxism–Leninism': 'Communism|Marxism', 'Stalinism': 'Marxism–Leninism', 'Neo-Stalinism': 'Stalinism',
  'Anti-revisionism': 'Marxism–Leninism', 'Hoxhaism': 'Marxism–Leninism|Anti-revisionism', 'Titoism': 'Communism|Marxism', 'Castroism': 'Communism|Marxism',
  'Guevarism': 'Communism|Marxism', 'Maoism': 'Marxism–Leninism', 'Mao Zedong Thought': 'Marxism–Leninism', 'Marxism–Leninism–Maoism': 'Maoism',
  'Gonzalo Thought': 'Marxism–Leninism–Maoism', 'Prachanda Path': 'Marxism–Leninism–Maoism', 'Naxalism': 'Maoism', 'Neo-Maoism': 'Maoism', 'Ho Chi Minh Thought': 'Marxism–Leninism',
  "People's Multiparty Democracy": 'Marxism–Leninism', 'Kádárism': 'Marxism–Leninism', 'New Synthesis': 'Communism|Marxism',
  'Trotskyism': 'Revolutionary Marxism|Communism', 'Orthodox Trotskyism': 'Trotskyism', 'Cannonism': 'Orthodox Trotskyism', 'Healyism': 'Orthodox Trotskyism', 'Spartacism': 'Orthodox Trotskyism',
  'Lambertism': 'Trotskyism', 'Lorism': 'Trotskyism', 'Altamirism': 'Trotskyism', 'Mandelism': 'Trotskyism', 'Pabloism': 'Trotskyism', 'Posadism': 'Trotskyism', 'Morenism': 'Trotskyism', 'Post-Morenism': 'Trotskyism',
  'Grantism': 'Trotskyism', 'Militant tradition': 'Trotskyism', 'Cliffism': 'Trotskyism', "Workers' Power tradition": 'Trotskyism', 'Lutte Ouvrière tradition': 'Trotskyism', 'Third camp Trotskyism': 'Trotskyism|Third camp socialism',
  'Pathfinder tradition': 'Communism|Marxism', 'Third camp socialism': 'Marxism', 'State capitalism theory': 'Marxism',
  'Eurocommunism': 'Communism|Marxism', 'Luxemburgism': 'Communism|Marxism',
  'Left communism': 'Communism|Marxism', 'Council communism': 'Left communism', 'Italian Communist Left': 'Left communism', 'Bordigism': 'Italian Communist Left', 'Damenism': 'Italian Communist Left', 'Post-Bordigism': 'Left communism',
  'French Communist Left': 'Left communism', 'Dutch–German Communist Left': 'Left communism',
  'Worker-communism': 'Communism|Marxism', 'Communization theory': 'Communism', 'Parliamentary communism': 'Communism|Marxism', 'Revolutionary communism': 'Communism|Marxism',
  'National communism': 'Communism|Marxism|Nationalism',
  'National Bolshevism': 'Ultranationalism',
  // Anarchism
  'Social anarchism': 'Anarchism', 'Anarchist communism': 'Social anarchism|Communism', 'Platformism': 'Anarchist communism', 'Especifismo': 'Social anarchism', 'Anarcho-syndicalism': 'Social anarchism|Syndicalism',
  'Green anarchism': 'Environmentalism', 'Insurrectionary anarchism': 'Anarchism',
  // Environmentalism
  'Green politics': 'Environmentalism', 'Green municipalism': 'Green politics', 'Green liberalism': 'Green politics', 'Green conservatism': 'Environmentalism', 'Eco-feminism': 'Environmentalism',
  // Conservatism
  'National conservatism': 'Nationalism', 'Conservative nationalism': 'Conservatism', 'Populist conservatism': 'Populism', 'Conservative populism': 'Conservatism',
  'Left-conservative populism': 'Left conservatism|Populism', 'Conservative liberalism': 'Conservatism', 'Conservative statism': 'Conservatism',
  'Libertarian conservatism': 'Libertarianism', 'One-nation conservatism': 'Paternalistic conservatism', 'Red Toryism': 'Conservatism', 'Christian right': 'Conservatism',
  'Christian conservatism': 'Religious conservatism', 'Gaullism': 'Conservatism', 'Social Gaullism': 'Gaullism', 'Neo-Gaullism': 'Gaullism', 'Traditional Gaullism': 'Gaullism',
  'Paleoconservatism': 'Conservatism', 'Neoconservatism': 'Conservatism', 'Ultraconservatism': 'Conservatism', 'Theoconservatism': 'Religious conservatism',
  'Principlism': 'Conservatism', 'Trumpism': 'Conservatism|Right-wing populism',
  // Liberalism and libertarianism
  'Neoliberalism': 'Economic liberalism', 'Ordoliberalism': 'Economic liberalism', 'Laissez-faire': 'Economic liberalism',
  'Technoliberalism': 'Liberalism', 'National liberalism': 'Nationalism', 'Liberal reformism': 'Liberalism', 'Liberal centrism': 'Liberalism', 'Liberal republicanism': 'Liberalism',
  'Liberal feminism': 'Liberalism',
  'Right-libertarianism': 'Libertarianism', 'Left-libertarianism': 'Libertarianism', 'Paleolibertarianism': 'Right-libertarianism', 'Anarcho-capitalism': 'Right-libertarianism',
  'Minarchism': 'Libertarianism', 'Austro-libertarianism': 'Right-libertarianism', 'Voluntaryism': 'Libertarianism',
  // Centre, Christian politics and agrarianism
  'Agrarian centrism': 'Agrarianism', 'Developmental centrism': 'Centrism',
  'Regional Christian democracy': 'Christian democracy', 'Agrarian Christian democracy': 'Christian democracy|Agrarianism', 'Popolarismo': 'Christian democracy',
  'Catholic left': 'Christian left', 'Liberation theology': 'Christian left', 'Camilism': 'Liberation theology',
  // Populism
  'National populism': 'Nationalism', 'Agrarian populism': 'Agrarianism', 'Regionalist populism': 'Regionalism',
  'Techno-populism': 'Populism',
  'Left-wing Peronism': 'Peronism', 'Kirchnerism': 'Peronism', 'Federal Peronism': 'Peronism', 'Revolutionary Peronism': 'Left-wing Peronism',
  // European integration
  'European federalism': 'Pro-Europeanism', 'Pan-Europeanism': 'Pro-Europeanism', 'Europeanism': 'Pro-Europeanism', 'Hard Euroscepticism': 'Euroscepticism', 'Soft Euroscepticism': 'Euroscepticism',
  // Nationalism and the far right
  'Pan-Arabism': 'Arab nationalism', 'Pan-Turkism': 'Nationalism', 'Pan-Iranism': 'Iranian nationalism', 'Irredentism': 'Nationalism', 'Hindutva': 'Hindu nationalism', 'German nationalism in Austria': 'German nationalism', 'Neo-Eurasianism': 'Eurasianism',
  'Ultranationalism': 'Nationalism', 'Nationalist statism': 'Nationalism', 'Kemalism': 'Turkish nationalism|Secularism', 'Ulusalism': 'Kemalism|Left-wing nationalism',
  'Fascism': 'Ultranationalism', 'Neo-fascism': 'Fascism', 'Neo-Nazism': 'Neo-fascism|Nazism', 'Nazism': 'Fascism', 'Falangism': 'Fascism', 'Ecofascism': 'Fascism|Environmentalism',
  'Metaxism': 'Fascism', 'Irish republicanism': 'Irish nationalism', 'Scottish unionism': 'British unionism', 'Ulster loyalism': 'British unionism', 'Left-wing Irish republicanism': 'Irish republicanism',
  'Dissident Irish republicanism': 'Irish republicanism', 'Scottish republicanism': 'Scottish independence', 'Minority nationalism': 'Nationalism', 'Resource nationalism': 'Economic nationalism',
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
  'Mariáteguism': 'Mariateguism', 'Mariateguismo': 'Mariateguism', 'Mariateguist': 'Mariateguism', 'Labor Zionism': 'Labour Zionism', 'Indigenismo': 'Indigenism', 'Operaismo': 'Workerism', 'Operaism': 'Workerism',
  // Adherents and translated names of the tendencies on the left
  'Grantite': 'Grantism', 'Grantite Trotskyism': 'Grantism', 'Cliffite': 'Cliffism', 'Cliffite Trotskyism': 'Cliffism', 'Morenist': 'Morenism', 'Morenite': 'Morenism', 'Morenoism': 'Morenism', 'Morenismo': 'Morenism',
  'Posmorenismo': 'Post-Morenism', 'Lambertist': 'Lambertism', 'Lambertisme': 'Lambertism', 'Lambertismo': 'Lambertism', 'Mandelist': 'Mandelism', 'Mandelite': 'Mandelism', 'Pabloite': 'Pabloism', 'Pablist': 'Pabloism',
  'Healyite': 'Healyism', 'Cannonite': 'Cannonism', 'Spartacist': 'Spartacism', 'Robertsonite': 'Spartacism', 'Posadist': 'Posadism', 'Lorismo': 'Lorism', 'Lorist': 'Lorism', 'Altamirismo': 'Altamirism',
  'Taaffeism': 'Militant tradition', 'Taaffeite': 'Militant tradition', 'Taaffism': 'Militant tradition', 'Militant tendency': 'Militant tradition', 'Bartaism': 'Lutte Ouvrière tradition', 'Bartaite': 'Lutte Ouvrière tradition',
  'Barnesism': 'Pathfinder tradition', 'Barnesite': 'Pathfinder tradition', 'Workers Power tradition': "Workers' Power tradition", 'Shachtmanism': 'Third camp Trotskyism', 'Trotskyist': 'Trotskyism',
  'Hoxhaist': 'Hoxhaism', 'Bordigist': 'Bordigism', 'Damenist': 'Damenism', 'Italian left communism': 'Italian Communist Left', 'Dutch–German left communism': 'Dutch–German Communist Left',
  'Avakianism': 'New Synthesis', 'New Communism': 'New Synthesis', 'Gonzaloism': 'Gonzalo Thought', 'Maoist': 'Maoism', 'Dengism': 'Socialism with Chinese characteristics', 'Deng Xiaoping Theory': 'Socialism with Chinese characteristics',
  'Marxist-Leninist': 'Marxism–Leninism', 'Anti-revisionist Marxism–Leninism': 'Anti-revisionism', 'State-capitalist theory': 'State capitalism theory', 'Platformist': 'Platformism', 'Especifism': 'Especifismo', 'Especifist': 'Especifismo',
  'Öcalanism': 'Democratic confederalism', 'Apoism': 'Democratic confederalism', 'Democratic modernity': 'Democratic confederalism', 'Nkrumahism': 'Nkrumaism', 'Nkrumah-Toureism': 'Nkrumahism–Toureism',
  'Siloism': 'New Humanism', 'Universalist humanism': 'New Humanism', 'Multipolarism': 'Multipolarity',
  'Opposition to immigration': 'Anti-immigration',
  'Ecosocialism': 'Eco-socialism',
  'Ecofeminism': 'Eco-feminism',
  'Right-wing libertarianism': 'Right-libertarianism',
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
  'National Democracy': 'National democracy',
  'Pan-slavism': 'Pan-Slavism',
  'Turkish-Islamic synthesis': 'Turkish–Islamic synthesis',
  'Black Nationalism': 'Black nationalism',
  'Anarcho-communism': 'Anarchist communism',
  'Libertarian communism': 'Anarchist communism',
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
  'National Socialism': 'Nazism',
  'Equalitarianism': 'Egalitarianism',
  'Conspiracism': 'Conspiracy theorism',
  'Antiziganism': 'Anti-Romanyism',
  'Anti-Romani': 'Anti-Romanyism',
  'Climate change denialism': 'Climate change denial',
  'Laissez faire': 'Laissez-faire',
  'Socialist sef-management': 'Socialist self-management',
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
  'Localism (HK)': 'Hong Kong localism',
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
  // Positions belong in the position field, and labels for a list or its role are not ideologies.
  'Centre': 'Centrism', 'Centrist': 'Centrism', 'Centrist alliance': 'Centrism', 'Centrist coalition': 'Centrism', 'Centrist reformism': 'Centrism|Reformism',
  'Centre-left': '', 'Centre-right': '', 'Left-wing': '', 'Right-wing': '', 'Far-left': '', 'Far-right': '', 'Centre-left politics': '', 'Centre-right politics': '', 'Left-wing politics': '',
  'Right-wing politics': '', 'Left alliance': '', 'Left-wing coalition': '', 'Left-wing electoral alliance': '', 'Radical-left alliance': '', 'Right-wing alliance': '', 'Centre-left alliance': '',
  'Centre-right alliance': '', 'Electoral alliance': '', 'Opposition': '', 'Political opposition': '', 'Opposition alliance': '', 'Ruling party': '', 'Common front': '', 'Popular front': '',
  'Syncretic': '', 'Transitional government': '', 'Military junta': '', 'Multiparty coordination': '', 'Trotskyist roots': '', 'Trotskyist origins': '', 'None': '', 'N/A': '', 'Unknown': '', 'Factions': '',
  'Big-tent electoral alliance': 'Big tent', 'Big-tent civic movement': 'Big tent', 'Centre-right reformism': 'Reformism', 'Right-wing conservatism': 'Conservatism',
  'Conservative alliance': 'Conservatism', 'Conservative coalition': 'Conservatism', 'Centrist-conservative alliance': 'Centrism|Conservatism', 'Liberal alliance': 'Liberalism',
  'Liberal electoral alliance': 'Liberalism', 'Liberal centre-left': 'Liberalism', 'Liberal-conservative alliance': 'Liberal conservatism|Liberalism', 'Communist alliance': 'Communism',
  'Communist-green electoral alliance': 'Communism|Green politics', 'Green-left electoral alliance': 'Green left', 'Green and centre-left federation': 'Green politics',
  'Revolutionary socialist alliance': 'Revolutionary socialism', 'Left-wing socialism': 'Socialism', 'Left-wing localism': 'Localism', 'Left-wing regionalism': 'Regionalism',
  'Left-wing republicanism': 'Republicanism', 'Far-right monarchism': 'Monarchism', 'Left-wing euroscepticism': 'Euroscepticism', 'Regionalist right-wing populism': 'Right-wing populism|Regionalism',
  'Minority coalition': 'Minority interests', 'Minority electoral alliance': 'Minority interests', 'Minority conservatism': 'Minority interests|Conservatism', 'Left-wing minority politics': 'Minority interests',
  'Other internationalist communist tendencies': 'Left communism',
  // One name for the interests of a national, ethnic or religious minority
  'Minority politics': 'Minority interests', 'Minority representation': 'Minority interests', 'Ethnic minority politics': 'Minority interests', 'National minority interests': 'Minority interests',
  'Religious minority politics': 'Minority interests', 'Romani people': 'Romani minority interests', 'Romani interests': 'Romani minority interests', 'Roma minority interests': 'Romani minority interests',
  'Bosniaks': 'Bosniak minority interests', 'Montenegrins': 'Montenegrin minority interests', 'Pannonian Rusyns': 'Rusyn minority interests', 'Carinthian Slovenes': 'Slovene minority interests',
  'Albanians in North Macedonia': 'Albanian minority interests', 'Albanian coalition': 'Albanian minority interests', 'Ethnic Serb interests': 'Serb minority interests',
  'Croatian minority interests': 'Croat minority interests', 'Egyptian minority interests': 'Balkan Egyptian minority interests', 'German-speaking minority interests': 'German minority interests',
  'Frisian-speaking minority interests': 'Frisian minority interests', 'Francophone minority interests': 'Francophone interests', 'Armenian interests': 'Armenian minority interests',
  'Kurdish rights': 'Kurdish minority interests', 'Kurdish interests': 'Kurdish minority interests', 'Zaza interests': 'Zaza minority interests', 'Arab interests': 'Arab minority interests',
  'Israeli Arab interests': 'Arab minority interests', 'Iraqi Turkmen minority interests': 'Turkmen minority interests', 'Turkmen interests': 'Turkmen minority interests',
  'Assyrian/Syriac minority interests': 'Assyrian minority interests', 'Assyrian/Chaldean minority interests': 'Assyrian minority interests', 'Druze interests': 'Druze minority interests',
  'Baloch interests': 'Baloch minority interests', 'Madhesi rights': 'Madhesi interests', 'Uzbek and Turkmen interests': 'Uzbek interests|Turkmen minority interests',
  // Two names for the same idea
  'Anti-Imperialism': 'Anti-imperialism', 'Sarawak autonomy rights': 'Sarawak autonomism', 'Diaspora representation': 'Diaspora interests', 'Dalit politics': 'Dalit interests',
  'Nationalist populism': 'National populism', 'Youth empowerment': 'Youth interests',
  'Unionism in the United Kingdom': 'British unionism', 'Unionism in Wales': 'British unionism', 'Opposition to devolution in the United Kingdom': 'Anti-devolution',
  'Anti-independentism': 'Anti-independence', 'Moldovan–Romanian unionism': 'Romanian–Moldovan unionism', 'United Ireland': 'Irish reunification', 'United Cyprus': 'Cypriot reunification',
  'Arab unity': 'Pan-Arabism', 'European nationalism': 'Pan-European nationalism', 'Federalism in Spain': 'Federalism', 'Catalan right of self-determination': 'Self-determination',
  'Bavaria': 'Bavarian regionalism', 'Vojvodina Autonomist Movement': 'Vojvodina autonomism', 'Székely autonomy': 'Székely autonomism', 'French Polynesian autonomy': 'French Polynesian autonomism',
  'Sabah regionalism': 'Sabahan regionalism', 'Gorkhaland regionalism': 'Gorkhaland statehood', 'Local politics': 'Localism', 'Nordic agrarian parties': 'Nordic agrarianism', 'Agrarianism (Nordic)': 'Nordic agrarianism',
  'Rural interests': 'Ruralism', 'Agrarian reform': 'Land reform', 'Economic patriotism': 'Economic nationalism', 'Market liberalism': 'Economic liberalism', 'Liberism': 'Economic liberalism',
  'Welfare state': 'Welfarism', 'Welfare policies': 'Welfarism', 'Social welfare': 'Welfarism', 'Social welfarism': 'Welfarism', 'Welfare nationalism': 'Welfare chauvinism',
  'Social solidarity': 'Solidarity', 'Labour movement': 'Labourism', 'Trade union interests': 'Trade unionism', 'Trade union movement': 'Trade unionism', 'Labour rights': "Workers' rights",
  'Cooperative movement': 'Co-operatism', 'Single-issue': 'Single-issue politics', 'Syncretism': 'Syncretic politics', 'Satirical politics': 'Political satire', 'Seculatism': 'Secularism',
  'Laïcité': 'Secularism', 'Catholicism': 'Political Catholicism', 'Traditional Catholicism': 'Political Catholicism', 'Christian social politics': 'Christian social teaching',
  'Sustainability': 'Sustainable development', 'Digital democracy': 'E-democracy', 'Collaborative e-democracy': 'E-democracy', 'Transparency': 'Open government', 'Transparency of government': 'Open government',
  'Protection of privacy': 'Privacy', 'Information privacy': 'Privacy', 'Criticism of copyright': 'Copyright reform', 'Grassroots system': 'Grassroots democracy', 'Pluralist democracy': 'Pluralism',
  'Nonsectarianism': 'Anti-sectarianism', 'Anti-confessionalism': 'Anti-sectarianism', 'Identitarian movement': 'Identitarianism', 'Pro-Russia': 'Russophilia', 'Hard Russophilia': 'Russophilia',
  'Anti-Russian': 'Anti-Russian sentiment', 'Hispanophobia': 'Anti-Spanish sentiment', 'Anti-caucasian': 'Anti-Caucasian sentiment', 'Right-wing antiglobalism': 'Anti-globalization',
  'Antiglobalism': 'Anti-globalization', 'Antielitism': 'Anti-elitism', 'Antiliberalism': 'Anti-liberalism', 'Antiscience': 'Anti-science', 'Anti-LGBT': 'Anti-LGBTQ', 'Homophobia': 'Anti-LGBTQ',
  'COVID-19 denialism': 'COVID-19 scepticism', 'COVID-19 vaccine hesitancy': 'Anti-vaccination', 'Pro-nuclear movement': 'Pro-nuclear',
  'Opposition to high rent': 'Housing rights', 'Motoring interests': "Motorists' interests", "Reindeer herders' interests": 'Reindeer herding interests',
  'Rural electric cooperative interests': 'Electric cooperative interests', 'Ethnic interests of the Indigenous': 'Indigenous rights', 'Pro-"Blank vote"': 'Blank vote advocacy',
  'Democratisation': 'Democratization', 'Left-wing radicialism': 'Left-wing radicalism', 'Arab socialism Secularism': 'Arab socialism|Secularism',
  'Direct-democracy': 'Direct democracy',
};

// "<qualifier> <family>" belongs to its family, unless the qualifier negates or changes it.
const FAMILIES = [
  ['socialism', 'Socialism', /^national socialism$/], ['communism', 'Communism'], ['marxism', 'Marxism'], ['trotskyism', 'Trotskyism'],
  ['anarchism', 'Anarchism'], ['syndicalism', 'Syndicalism', /^national /], ['conservatism', 'Conservatism', /^left[ -]/], ['liberalism', 'Liberalism', /^(?:economic|market) /],
  ['libertarianism', 'Libertarianism', /^civil /], ['centrism', 'Centrism'], ['populism', 'Populism'], ['nationalism', 'Nationalism'], ['ultranationalism', 'Ultranationalism'],
  ['fascism', 'Fascism'], ['feminism', 'Feminism'], ['monarchism', 'Monarchism'], ['republicanism', 'Republicanism'], ['agrarianism', 'Agrarianism'], ['regionalism', 'Regionalism'],
  ['autonomism', 'Autonomism'], ['localism', 'Localism'], ['irredentism', 'Irredentism'], ['islamism', 'Islamism'], ['zionism', 'Zionism'], ['peronism', 'Peronism'],
  ['minority interests', 'Minority interests'], ['independence', 'Separatism'], ['separatism', 'Separatism'], ['sovereignty', 'Separatism', /^(?:popular|food|national) /],
].map(([word, parent, except]) => ({ test: new RegExp(`[\\s]${word}$`), parent, except }));
const NEGATED = /^(?:anti|non|post)[- ]/;

// Where an ideology came from when it is no longer a variety of that ideology. These links are shown
// in party details only. They never add a tag, so filters and counts ignore them.
const ORIGINS = {
  'Pathfinder tradition': 'Cannonism', 'Spartacism': 'Cannonism', 'Healyism': 'Cannonism', 'Militant tradition': 'Grantism', 'Post-Morenism': 'Morenism', "Workers' Power tradition": 'Cliffism',
  'Posadism': 'Pabloism', 'Dunayevskayaism': 'Trotskyism', 'New Synthesis': 'Marxism–Leninism–Maoism', 'Third-Worldism': 'Maoism', 'Council communism': 'Dutch–German Communist Left',
  'Democratic confederalism': 'Marxism–Leninism', 'Socialism with Chinese characteristics': 'Mao Zedong Thought', 'Juche': 'Marxism–Leninism',
};
export const ideologyOrigin = tag => ORIGINS[tag];

export const IDEOLOGY_PARENTS = new Map(Object.entries(PARENTS).map(([tag, parents]) => [tag, parents.split('|')]));

export function ideologyParents(tag) {
  const parents = [...IDEOLOGY_PARENTS.get(tag) ?? []];
  const key = tag.toLowerCase();
  if (!NEGATED.test(key)) for (const family of FAMILIES) {
    if (family.test.test(key) && !family.except?.test(key) && !parents.includes(family.parent)) parents.push(family.parent);
  }
  return parents;
}

// Spelling differences in case, dashes and apostrophes never make a separate ideology.
const spelling = tag => tag.toLowerCase().replace(/[‐-―]/g, '-').replace(/[‘’]/g, "'");
const NAMES = new Map([...IDEOLOGY_PARENTS].flat(2).map(tag => [spelling(tag), tag]));
const SYNONYM_TAGS = new Map(Object.entries(SYNONYMS).map(([tag, value]) => [spelling(tag), value ? value.split('|') : []]));
// "Kurdish minority politics" and "Kurdish minority rights" name what "Kurdish minority interests" does.
const MINORITY = /^(.+ minority) (?:politics|rights|representation)$/i;
// A label the source disputes, or gives only to a faction or a past period, does not describe the party.
const DOUBTED = /\((?:alleged|denied|disputed|factions?|minority|historical(?:ly)?|formerly|initially|until [^)]*|before [^)]*|\d{4}(?![^)]*present)[^)]*)\)$/i;

function canonical(tag) {
  const text = tag.replace(/&nbsp;/g, ' ').replace(/[‐‑]/g, '-').replace(/\{\{|\}\}/g, '').replace(/\s+/g, ' ').trim();
  if (!text) return [];
  const same = SYNONYM_TAGS.get(spelling(text));
  if (same) return same.flatMap(name => name === tag ? [name] : canonical(name));
  if (DOUBTED.test(text)) return [];
  // "Liberalism (Polish)" describes a national variety of the same ideology.
  const plain = text.replace(/ \([^()]*\)$/, '');
  if (plain !== text) return canonical(plain);
  const minority = MINORITY.exec(text);
  if (minority) return canonical(minority[1] + ' interests');
  return [NAMES.get(spelling(text)) ?? text[0].toUpperCase() + text.slice(1)];
}

export function canonicalIdeologies(tags) {
  return [...new Set((tags ?? []).flatMap(tag => typeof tag === 'string' ? canonical(tag) : []))];
}

// Directories list positions among their ideology labels. Returns the position those labels give.
const SCALE = ['far-left', 'left-wing', 'centre-left', 'centre', 'centre-right', 'right-wing', 'far-right'];
export function positionFromLabels(labels) {
  const found = SCALE.filter(place => labels?.some(label => label.toLowerCase() === place));
  if (found.length > 1) return `${found[0]} to ${found.at(-1)}`;
  return found[0]?.replace(/^(left|right)-wing$/, '$1');
}

// The given tags in their order, followed by every missing ancestor.
export function completeIdeologies(tags) {
  const result = canonicalIdeologies(tags);
  for (const tag of result) for (const parent of ideologyParents(tag)) if (!result.includes(parent)) result.push(parent);
  return result;
}

// Splits a completed list into the most specific tags and the broader ones they imply.
export function splitIdeologies(tags) {
  const list = canonicalIdeologies(tags), implied = new Set();
  for (const tag of list) for (const parent of completeIdeologies([tag]).slice(1)) implied.add(parent);
  return { specific: list.filter(tag => !implied.has(tag)), broader: list.filter(tag => implied.has(tag)) };
}

// The ideology a search names by its own name or a synonym, such as "Grantite".
export function namedIdeology(text) {
  const key = spelling(text.trim());
  return NAMES.get(key) ?? SYNONYM_TAGS.get(key)?.[0];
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

// The ideologies to match, count and group a party by. A party the user edited shows its tags as entered,
// but still belongs under the shared name and every broader ideology.
const matching = new WeakMap();
export function ideologiesOf(party) {
  const tags = party?.ideologies;
  if (!Array.isArray(tags) || !tags.length) return [];
  let result = matching.get(tags);
  if (!result) {
    result = completeIdeologies(tags);
    if (!result.length) result = tags.filter(tag => typeof tag === 'string' && tag.trim());
    matching.set(tags, result);
  }
  return result;
}
