import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// Natural Earth predates the 2020 ISO renumbering and assigns Alborz Tehran's old code.
const iran = [
  'Markazi','Gilan','Mazandaran','East Azerbaijan','West Azerbaijan','Kermanshah','Khuzestan',
  'Fars','Kerman','Razavi Khorasan','Isfahan','Sistan and Baluchestan','Kurdistan','Hamadan',
  'Chaharmahal and Bakhtiari','Lorestan','Ilam','Kohgiluyeh and Boyer-Ahmad','Bushehr',
  'Zanjan','Semnan','Yazd','Hormozgan','Tehran','Ardabil','Qom','Qazvin','Golestan',
  'North Khorasan','South Khorasan','Alborz',
];
const iranLegacy = {
  '03':'AZ','24':'AZ','19':'AZ','04':'KR','05':'KR','12':'KR','16':'KR',
  '15':'LO','27':'GO','07':'FA','06':'KZ','11':'SB',
};

// The newer provinces in Papua share their predecessors' numeric codes in this dataset.
const indonesia = {
  11:'AC',12:'SU',13:'SB',14:'RI',15:'JA',16:'SS',17:'BE',18:'LA',19:'BB',21:'KR',
  31:'JK',32:'JB',33:'JT',34:'YO',35:'JI',36:'BT',51:'BA',52:'NB',53:'NT',
  61:'KB',62:'KT',63:'KS',64:'KI',65:'KU',71:'SA',72:'ST',73:'SN',74:'SG',75:'GO',
  76:'SR',81:'MA',82:'MU',91:'PA',92:'PB',
};
const papua = {
  'Papua Tengah':['PT','Central Papua'], 'Papua Selatan':['PS','South Papua'],
  'Papua Barat Daya':['PD','Southwest Papua'], 'Papua Pegunungan':['PE','Highland Papua'],
};

const philippines = {
  'National Capital Region':['00','Metro Manila'], 'Ilocos (Region I)':['01','Ilocos'],
  'Cagayan Valley (Region II)':['02','Cagayan Valley'], 'Central Luzon (Region III)':['03','Central Luzon'],
  'CALABARZON (Region IV-A)':['40','Calabarzon'], 'MIMAROPA (Region IV-B)':['41','Mimaropa'],
  'Bicol (Region V)':['05','Bicol Region'], 'Western Visayas (Region VI)':['06','Western Visayas'],
  'Central Visayas (Region VII)':['07','Central Visayas'], 'Eastern Visayas (Region VIII)':['08','Eastern Visayas'],
  'Zamboanga Peninsula (Region IX)':['09','Zamboanga Peninsula'], 'Northern Mindanao (Region X)':['10','Northern Mindanao'],
  'Davao (Region XI)':['11','Davao Region'], 'SOCCSKSARGEN (Region XII)':['12','Soccsksargen'],
  'Dinagat Islands (Region XIII)':['13','Caraga'], 'Autonomous Region in Muslim Mindanao (ARMM)':['14','Bangsamoro'],
  'Cordillera Administrative Region (CAR)':['15','Cordillera Administrative Region'],
};

// The ADM1 source still combines Halabja and Sulaymaniyah. Aggregate the district
// source instead. Preserve the previous Kurdistan selection in the disputed districts.
const iraq = {
  AN:'Al-Falluja|Al-Kaim|Al-Ramadi|Al-Rutba|Ana|Haditha|Heet',
  AR:'Al-Zibar|Erbil|Koysinjaq|Rawanduz|Shaqlawa',
  BA:'Abu Al-Khaseeb|Al-Basrah|Al-Faw|Al-Midaina|Al-Qurna|Al-Zubair|Shat Al-Arab',
  BB:'Al-Hashimiya|Al-Hilla|Al-Mahaweel|Al-Mussyab',
  BG:"Al-Adhamiya|Al-Kadhmiyah|Al-Karkh|Al-Mada'in|Al-Mahmoudiya|Al-Risafa|Al-Thawra",
  DA:'Al-Amadiya|Al-Shikhan|Aqra|Duhok|Sumail|Zakho',
  DI:'Al-Khalis|Al-Muqdadiya|Baladruz|Baquba|Khanaqin',
  DQ:'Al-Chibayish|Al-Nasiriya|Al-Rifai|Al-Shatra|Suq Al-Shoyokh',
  HL:'Halabcha', KA:'Ain Al-Tamur|Al-Hindiya|Kerbela', KI:'Al-Hawiga|Daquq|Dibis|Kirkuk',
  MA:'Al-Amara|Al-Kahla|Al-Maimouna|Al-Mejar Al-Kabir|Ali Al-Gharbi|Qalat Saleh',
  MU:'Al-Khidhir|Al-Rumaitha|Al-Salman|Al-Samawa', NA:'Al-Kufa|Al-Manathera|Al-Najaf',
  NI:'Al-Baaj|Al-Hamdaniya|Al-Hatra|Al-Mosul|Makhmour|Sinjar|Telafar|Tilkaef',
  QA:'Afaq|Al-Diwaniya|Al-Hamza|Al-Shamiya',
  SD:'Al-Daur|Al-Shirqat|Balad|Beygee|Samarra|Tikrit|Tooz Khurmato',
  SU:'Al-Sulaymaniyah|Chamchamal|Derbendikhan|Dokan|Kalar|Kifri|Panjwin|Pshdar|Rania|Sharbazher',
  WA:'Al-Hai|Al-Kut|Al-Namaniya|Al-Suwaira|Badra',
};

export default async function fullAsia({features,shape,set}) {
  const names = new Map(features.map(({properties:p}) => [p.iso_3166_2,p.name_en || p.name]));
  const extra = async file => JSON.parse(await readFile(join(process.env.PM_BOUNDARIES || tmpdir(),file),'utf8')).features;
  for (const country of ['JP','MY','PH','YE','SY','IR','TJ','CN','PK','ID','BD','IQ']) {
    const groups = new Map();
    function add(feature,code,name,old='0') {
      if (!code || !name || code.includes('~') || code === '-1') throw Error('Unmapped subdivision: '+JSON.stringify(feature.properties));
      const id = country+'-'+code;
      if (!groups.has(id)) groups.set(id,{name,legacy:country+'-'+old,coordinates:[]});
      const {type,coordinates} = feature.geometry;
      groups.get(id).coordinates.push(...(type === 'Polygon' ? [coordinates] : coordinates));
    }
    if (country === 'ID') {
      for (const f of await extra('pm-IDN38.geojson')) {
        const {PROVINSI,KODE_PROV} = f.properties;
        const [code,label] = papua[PROVINSI] || [indonesia[KODE_PROV]];
        add(f,code,label || names.get('ID-'+code) || 'North Kalimantan',code==='AC'?'AC':'0');
      }
    } else if (country === 'BD') {
      for (const f of await extra('pm-BGD.geojson')) {
        const {shapeISO,shapeName} = f.properties;
        add(f,shapeISO.slice(3),names.get(shapeISO) || shapeName,shapeISO==='BD-B'?'B':'0');
      }
    } else if (country === 'IQ') {
      const districts = new Map(Object.entries(iraq).flatMap(([code,list])=>list.split('|').map(name=>[name,code])));
      for (const f of await extra('pm-IRQ2.geojson')) {
        const code = districts.get(f.properties.shapeName);
        add(f,code,({HL:'Halabja',KI:'Kirkuk'})[code] || names.get('IQ-'+code),['DA','AR','SU','HL'].includes(code)?'KR':'0');
      }
    } else for (const f of features.filter(f=>f.properties.iso_a2===country)) {
      const {iso_3166_2:id,name_en:name,region} = f.properties;
      const code = id.slice(3);
      switch (country) {
        case 'JP': add(f,code,code==='01'?'Hokkaido':name.replace(/ Prefecture$/,''),['01','13','23','47'].includes(code)?code:'0'); break;
        case 'MY': add(f,code,name,code==='15'?'12':['12','13'].includes(code)?code:'0'); break;
        case 'PH': {
          const [key,label] = ['BCD','NEC','NER','SIG'].includes(code) ? ['18','Negros Island Region']
            : code==='SLU' ? ['09','Zamboanga Peninsula'] : philippines[region];
          add(f,key,label,['00','05','07','08','11','14'].includes(key)?key:'0');
          break;
        }
        case 'YE': {
          if (code==='HD') {
            const polygons = f.geometry.coordinates;
            const socotra = p=>p[0][0][1]<13;
            add({geometry:{type:'MultiPolygon',coordinates:polygons.filter(socotra)}},'SU','Socotra','S');
            add({geometry:{type:'MultiPolygon',coordinates:polygons.filter(p=>!socotra(p))}},code,name,'S');
          } else add(f,code,({SA:'Sanaa City',SN:'Sanaa Governorate',AD:'Aden'})[code] || name,['AB','AD','DA','LA','MR','SH'].includes(code)?'S':'N');
          break;
        }
        case 'SY': {
          const key = code==='X01~'?'QU':code;
          add(f,key,names.get('SY-'+key),['HA','RA','DY'].includes(key)?'NE':key==='SU'?'SU':'0');
          break;
        }
        case 'IR': {
          const key = String(iran.indexOf(name)).padStart(2,'0');
          add(f,key,name,iranLegacy[key]);
          break;
        }
        case 'TJ': add(f,code==='X01~'?'RA':code,({'X01~':'Districts of Republican Subordination',SU:'Sughd'})[code] || name,code==='GB'?code:'0'); break;
        case 'CN': {
          const key = code==='X01~'?'HI':code;
          add(f,key,names.get('CN-'+key),['XZ','XJ','SH'].includes(key)?key:'0');
          break;
        }
        case 'PK': {
          const key = code==='TA'?'KP':code;
          add(f,key,names.get('PK-'+key),key==='IS'?'PB':key);
          break;
        }
      }
    }
    set(country,Array.from(groups,([id,{name,legacy,coordinates}])=>({
      ...shape({type:'Feature',properties:{},geometry:{type:'MultiPolygon',coordinates}},id,name),
      legacy,...(id==='PH-00'?{point:true}:{}),
    })));
  }
}
