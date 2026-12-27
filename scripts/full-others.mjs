import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Map old electoral areas to their constituent provinces and parishes.
const groups = {
  'NI-CC': ['NI-AN', 'NI-AS'],
  'KN-N': ['KN-04', 'KN-05', 'KN-07', 'KN-10', 'KN-12'],
  'DZ-KB': ['DZ-06', 'DZ-10', 'DZ-15', 'DZ-35'],
  'SO-BR': ['SO-BR', 'SO-NU'],
  'SD-ES': ['SD-RS', 'SD-KA', 'SD-GD'],
  'ET-SN': ['ET-CE', 'ET-SE', 'ET-SW', 'ET-SI'],
};

const codes = {
  'MX-DIF': 'MX-CMX',
  'MX-X01~': 'MX-YUC', // Alacranes Reef
  'ZA-NL': 'ZA-KZN', 'ZA-GT': 'ZA-GP',
  'TT-RCM': 'TT-MRC', 'TT-ETO': 'TT-TOB', 'TT-WTO': 'TT-TOB',
  // Natural Earth separates these towns from the surrounding district.
  'MU-BR': 'MU-PW', 'MU-QB': 'MU-PW', 'MU-VP': 'MU-PW', 'MU-CU': 'MU-PW',
};
const names = {
  'MX-CMX': 'Mexico City', 'MX-YUC': 'Yucatán',
  'AR-B': 'Buenos Aires Province', 'AR-C': 'Buenos Aires City',
  'MU-PW': 'Plaines Wilhems', 'SO-BR': 'Bari', 'SO-NU': 'Nugaal',
  'PG-NSB': 'Bougainville',
};

// The 58-wilaya dataset (see docs/algeria-license.txt) contains names only.
// These run in ISO code order, independent of the order of the features.
const wilayas = [
  'Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra', 'Béchar',
  'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret', 'Tizi Ouzou', 'Alger',
  'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda', 'Sidi Bel Abbès', 'Annaba', 'Guelma',
  'Constantine', 'Médéa', 'Mostaganem', "M’Sila", 'Mascara', 'Ouargla', 'Oran', 'El Bayadh',
  'Illizi', 'Bordj Bou Arréridj', 'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued',
  'Khenchela', 'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent',
  'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal', 'Béni Abbès',
  'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', 'El Meghaier', 'El Meniaa',
];
const wilayaNames = wilayas.map(n => n.normalize('NFD').replace(/\p{M}/gu, '').replace('’', "'").toUpperCase());
// HDX Ethiopia v04 uses P-codes. CE and SE are local codes for the 2023 split.
const etCodes = {
  ET01: 'TI', ET02: 'AF', ET03: 'AM', ET04: 'OR', ET05: 'SO', ET06: 'BE', ET07: 'CE',
  ET08: 'SE', ET11: 'SW', ET12: 'GA', ET13: 'HA', ET14: 'AA', ET15: 'DD', ET16: 'SI',
};

async function provinces(iso) {
  const file = join(process.env.PM_BOUNDARIES || tmpdir(), `pm-other-${iso}.geojson`);
  const { features } = JSON.parse(await readFile(file, 'utf8'));
  return features.filter(f => f.properties.shapeName !== 'Abyei PCA').map(f => {
    if (iso === 'DZA') {
      const { nam } = f.properties;
      const index = wilayaNames.indexOf(['MENIAA', 'MEGHAIER'].includes(nam) ? 'EL ' + nam : nam);
      if (index < 0) throw new Error('Unknown wilaya: ' + nam);
      return { ...f, properties: { iso_3166_2: 'DZ-' + String(index + 1).padStart(2, '0'), name_en: wilayas[index] } };
    }
    if (iso === 'ETH') {
      const { adm1_pcode, adm1_name } = f.properties;
      if (!etCodes[adm1_pcode]) throw new Error('Unknown region: ' + adm1_name);
      return { ...f, properties: { iso_3166_2: 'ET-' + etCodes[adm1_pcode], name_en: adm1_name } };
    }
    // geoBoundaries gbOpen ADM1 includes Hela, Jiwaka and West Kordofan.
    const { shapeISO, shapeName } = f.properties;
    // The source swaps Western and Western Highlands and marks newer codes with *.
    const id = shapeName === 'Western Highlands Province' ? 'PG-WHM'
      : shapeName === 'Western Province' ? 'PG-WPD' : shapeISO.replace('*', '');
    return { ...f, properties: { iso_3166_2: id, name_en: shapeName.replace(/ Province$/, '') } };
  });
}

export default async function fullOthers({ countries, features, shape, set }) {
  const extra = {
    PG: await provinces('PNG'), SD: await provinces('SDN'),
    DZ: await provinces('DZA'), ET: await provinces('ETH'),
  };
  for (const country of ['MX', 'NI', 'AG', 'KN', 'TT', 'AR', 'BO', 'PG', 'MU', 'ST', 'ZA', 'DZ', 'SD', 'SO', 'ET']) {
    const old = countries.find(c => c.id === country).regions;
    const regions = new Map();
    for (const feature of extra[country] ?? features.filter(f => f.properties.iso_a2 === country)) {
      const { iso_3166_2: code, name_en, name } = feature.properties;
      const id = codes[code] ?? code;
      const previous = old.find(r => r.id === id);
      const legacy = Object.keys(groups).find(key => groups[key].includes(id))
        ?? previous?.id ?? (country === 'KN' ? 'KN-K' : `${country}-0`);
      const region = shape(feature, id, names[id] ?? previous?.name ?? name_en ?? name);
      if (regions.has(id)) regions.get(id).paths.push(...region.paths);
      else regions.set(id, { ...previous, ...region, legacy });
    }
    set(country, [...regions.values()]);
  }
}
