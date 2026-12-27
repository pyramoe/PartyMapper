// Each row maps Eurostat boundary prefixes to editor codes. Keep the former
// ballot group as metadata so existing picks can follow the same boundaries.
const groups = {
  FR: {
    GES: 'F21:08 F22:10 F23:51 F24:52 F31:54 F32:55 F33:57 F34:88',
    PDL: 'G02:49 G03:53 G04:72 G05:85',
    NAQ: 'I11:24 I12:33 I13:40 I14:47 I21:19 I22:23 I23:87 I31:16 I32:17 I33:79 I34:86',
    OCC: 'J11:11 J12:30 J13:34 J14:48 J21:09 J22:12 J23:31 J24:32 J25:46 J26:65 J27:81 J28:82',
  },
  AT: {
    0: '11:1:Burgenland 12:3:Lower_Austria 13:9:Vienna 21:2:Carinthia 22:6:Styria 31:4:Upper_Austria 32:5:Salzburg 34:8:Vorarlberg',
  },
  CH: {
    0: '011:VD 012:VS 021:BE 022:FR 023:SO 024:NE 025:JU 031:BS 032:BL 033:AG 040:ZH 051:GL 052:SH 053:AR 054:AI 055:SG 056:GR 057:TG 061:LU 062:UR 063:SZ 065:NW',
  },
  DK: {
    0: '01:84:Capital_Region 02:85:Zealand 03:83:Southern_Denmark 04:82:Central_Denmark 05:81:North_Denmark',
  },
  FI: {
    0: '1B1:18:Uusimaa 1C1:19 196:17 19A:12 1C2:06 1C6:16 19B:11 198:08 199:03 1D5:07 1C7:09 1C5:02 1DA:04 1DC:13 1DB:15 1D8:05 1D9:14 1D7:10',
  },
  GB: {
    ENG: 'D:NW:North_West_England E13:NLN:North_and_North_East_Lincolnshire F:EM:East_Midlands G:WM:West_Midlands H:E:East_of_England I:LND:Greater_London J:SE:South_East_England K1:GSW:Gloucestershire,_Wiltshire_and_Bristol_area K2:DS:Dorset_and_Somerset K4:DEV:Devon',
  },
  HR: {
    0: '021:07 027:04 028:03 032:09 033:13 034:15 035:17 037:19 050:21 063:06 064:02 065:01',
    SL: '022:10 023:11 024:12 025:14 026:16',
    NW: '061:20 062:05',
  },
  LV: {
    0: '005:LAT 009:ZEM 00A:RIG 00C:VID',
  },
  NL: {
    0: '21:OV:Overijssel 22:GE:Gelderland 23:FL:Flevoland 32:NH:North_Holland 35:UT:Utrecht 36:ZH:South_Holland 42:LI:Limburg',
  },
  NO: {
    0: '020:34 060:50:Trøndelag 071:18:Nordland 072:55:Troms 083:31 084:32 085:33 092:42 093:39 094:40 0A1:11 0A2:46 0B1:22 0B2:21',
  },
  PL: {
    0: '21:12:Lesser_Poland 41:30:Greater_Poland 42:32:West_Pomerania 43:08:Lubusz 51:02:Lower_Silesia 61:04:Kuyavia-Pomerania 62:28:Warmia-Masuria 63:22:Pomerania 71:10:Łódź 72:26:Świętokrzyskie 81:06:Lublin 82:18:Subcarpathia 84:20:Podlasie 9:14:Mazovia',
  },
  RO: {
    // The historic RO-TR identifies Transylvania, so avoid reusing it for Teleorman.
    0: '211:BC 212:BT 213:IS 214:NT 215:SV 216:VS 221:BR 222:BZ 223:CT 224:GL 225:TL 226:VN 311:AG 312:CL 313:DB 314:GR 315:IL 316:PH 317:TEL 321:B 322:IF 411:DJ 412:GJ 413:MH 414:OT 415:VL',
    TR: '111:BH 112:BN 113:CJ 114:MM 115:SM 116:SJ 121:AB 122:BV 123:CV 124:HR 125:MS 126:SB 421:AR 422:CS 423:HD 424:TM',
  },
  SE: {
    0: '110:AB:Stockholm 123:E:Östergötland 124:T:Örebro 125:U:Västmanland 213:H:Kalmar 214:I:Gotland 221:K:Blekinge 231:N:Halland 232:O:Västra_Götaland 322:Z:Jämtland',
  },
};

export default function fullEurope({ countries, features, shape, set, nuts, nuts3 }) {
  const names = new Map(nuts3.objects.nutsrg.geometries.map(({ properties }) => [properties.id, properties.na]));
  const existing = id => countries.find(country => country.id === id).regions;
  for (const [id, table] of Object.entries(groups)) {
    const units = existing(id).flatMap(region => {
      const entries = table[region.id.slice(3)];
      if (!entries) return [region];
      return entries.split(' ').map(entry => {
        const [prefix, code, label] = entry.split(':');
        const key = (id === 'GB' ? 'UK' : id) + prefix;
        const name = label ? label.replaceAll('_', ' ') : names.get(key).trim();
        return {
          id: id + '-' + code, name, legacy: region.id,
          paths: nuts(id === 'GB' ? 'uk2016' : 'nuts3', [key]),
        };
      });
    });
    set(id, units);
  }

  // The two Maltese NUTS 3 islands already have separate boundaries.
  set('MT', existing('MT').map(region => region.id === 'MT-0'
    ? { ...region, id: 'MT-MLT', legacy: region.id } : region));

  for (const id of ['CY', 'GE', 'MD', 'PT']) {
    const special = existing(id).filter(region => region.partyCountries);
    const units = [];
    for (const feature of features) {
      const p = feature.properties;
      if (p.iso_a2 !== id) continue;
      const code = p.adm1_code === 'MDA-1628' ? 'MD-DU' : p.iso_3166_2;
      if (code === 'GE-AB') continue;
      if (id === 'MD') {
        // Natural Earth splits the separate Transnistrian ballot into
        // districts and assigns the Rezina code on both banks of the river.
        if (['MD-CAM', 'MD-GRI', 'MD-BD', 'MD-SN'].includes(code) || p.adm1_code === 'MDA-1645') continue;
      }
      const name = { 'MD-GA': 'Gagauzia', 'MD-DU': 'Dubăsari' }[code] ?? (p.name_en || p.name);
      units.push({ ...shape(feature, code, name), legacy: code === 'PT-30' ? code : id + '-0' });
    }
    // Independent ballots must draw above any overlapping mainland shapes.
    set(id, [...units, ...special]);
  }
}
