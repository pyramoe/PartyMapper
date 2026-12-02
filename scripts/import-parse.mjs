import { inflateRawSync } from 'node:zlib';

const names = {
  AL:'Albania',AD:'Andorra',AM:'Armenia',AT:'Austria',AZ:'Azerbaijan',BY:'Belarus',
  BE:'Belgium',BA:'Bosnia and Herzegovina',BG:'Bulgaria',HR:'Croatia',CY:'Cyprus',
  CZ:'Czechia',DK:'Denmark',EE:'Estonia',FI:'Finland',FR:'France',GE:'Georgia',
  DE:'Germany',GR:'Greece',HU:'Hungary',IS:'Iceland',IE:'Ireland',IT:'Italy',
  KZ:'Kazakhstan',XK:'Kosovo',LV:'Latvia',LI:'Liechtenstein',LT:'Lithuania',
  LU:'Luxembourg',MT:'Malta',MD:'Moldova',MC:'Monaco',ME:'Montenegro',NL:'Netherlands',
  MK:'North Macedonia',NO:'Norway',PL:'Poland',PT:'Portugal',RO:'Romania',RU:'Russia',
  SM:'San Marino',RS:'Serbia',SK:'Slovakia',SI:'Slovenia',ES:'Spain',SE:'Sweden',
  CH:'Switzerland',TR:'Turkey',UA:'Ukraine',GB:'United Kingdom',VA:'Vatican City',
  AX:'Åland',FO:'Faroe Islands',GL:'Greenland',GI:'Gibraltar',GG:'Guernsey',JE:'Jersey',
  IM:'Isle of Man',NC:'Northern Cyprus',PMR:'Transnistria',
};
export const nameKey = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu,'')
  .toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const lookup = new Map(Object.entries(names).flatMap(([code,name]) => [[nameKey(name),code],[nameKey(code),code]]));
for (const [label,code] of Object.entries({
  'Czech Republic':'CZ','Türkiye':'TR','UK':'GB','United Kingdom of Great Britain and Northern Ireland':'GB',
  'Republic of Moldova':'MD','The Netherlands':'NL','Åland Islands':'AX','Vatican':'VA','Holy See':'VA',
  'Bosnia':'BA','Aland':'AX','Macedonia':'MK','Russian Federation':'RU','Faroe Islands':'FO',
})) lookup.set(nameKey(label),code);
export const countryCode = name => lookup.get(nameKey(name)) ?? null;
export const countryNames = names;

const voteSections = {
  NIreland:['GB','GB-NIR'], Scotland:['GB','GB-SCT'], Wales:['GB','GB-WLS'],
  NorthMacedonia:['MK'], UK:['GB'], Bosnia:['BA'],
};
function staticString(literal) {
  let result = '';
  for (let i=1;i<literal.length-1;i++) {
    if (literal[i] !== '\\') { result += literal[i]; continue; }
    const next = literal[++i];
    const escapes = { n:'\n',r:'\r',t:'\t',b:'\b',f:'\f',v:'\v',"'":"'",'"':'"','\\':'\\' };
    if (Object.hasOwn(escapes,next)) result += escapes[next];
    else if (next === 'x' || next === 'u') {
      const length = next === 'x' ? 2 : 4;
      const digits = literal.slice(i+1,i+1+length);
      if (!new RegExp(`^[\\da-f]{${length}}$`,'i').test(digits)) throw new Error('Unsupported static string escape');
      result += String.fromCharCode(Number.parseInt(digits,16));
      i += length;
    } else throw new Error('Unsupported static string escape');
  }
  return result;
}
export function parseEuropeVote(source) {
  const start = source.search(/\bconst\s+PARTY_DB\s*=\s*\{/);
  if (start < 0) throw new Error('PARTY_DB declaration was missing');
  const table = source.slice(start).split(/^\s*};/m)[0];
  const url = 'https://github.com/OguHunter/EuropeVote/blob/main/script.js';
  const records = [];
  let section = '';
  for (const line of table.split('\n')) {
    const header = line.match(/^\s*(\w+)\s*:\s*\[/);
    if (header) section = header[1];
    if (!section || section === 'DEFAULT') continue;
    if (/^\s*\/\//.test(line)) continue;
    const properties = new Map([...line.matchAll(/\b(id|name|color)\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g)]
      .map(([,key,literal])=>[key,staticString(literal)]));
    const property = key => properties.get(key);
    const name = property('name'), id = property('id');
    if (!name || !id) continue;
    const [country,region] = voteSections[section] ?? [countryCode(section)];
    records.push({ source:'europe-vote', country, regions:region?[region]:[], sourceId:`${section}:${id}`,
      nativeName:name, abbreviation:name, color:property('color'), sourceUrl:url, sourceLabel:'EuropeVote party database' });
  }
  if (!records.length) throw new Error('No static party literals were recognized');
  return records;
}

export function decodeHtml(s) {
  const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
  return String(s).replace(/&(#x[\da-f]+|#\d+|[\w]+);/gi,(whole,code) => {
    if (code[0] !== '#') return entities[code] ?? whole;
    const hex = code[1].toLowerCase() === 'x';
    const scalar = Number.parseInt(code.slice(hex?2:1),hex?16:10);
    return scalar > 0 && scalar <= 0x10ffff ? String.fromCodePoint(scalar) : whole;
  });
}
const stripTags = s => decodeHtml(s.replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim();

export function parsePartyPicker(page,country) {
  const url = `https://politicalpartypicker.com/country/${country.toLowerCase()}/`;
  const section = page.match(/<h[12]\b[^>]*>\s*Featured Political Parties\b[\s\S]*?<\/h[12]>([\s\S]*)/i)?.[1];
  if (!section) throw new Error('Featured-party section was missing');
  const headings = [...section.matchAll(/<h([234])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const records = [];
  for (let i=0;i<headings.length;i++) {
    const current=headings[i], next=headings[i+1];
    const nativeName=stripTags(current[2]);
    if (/^(compare |explore |other |about |frequently |ready |political party picker|build |how )/i.test(nativeName)) break;
    const card=section.slice(current.index+current[0].length,next?.index ?? section.length);
    const detail=stripTags(card).match(/^([^•]{1,28})\s*•\s*(?:(?:far[- ]|cent(?:er|re)[- ])?(?:left|right)|cent(?:er|re))\b/i);
    const profile=current[2].match(/\bhref="([^"]+)"/i)?.[1];
    if (!detail && !profile) continue;
    const sourceUrl=profile?new URL(decodeHtml(profile),url).href:url;
    records.push({ source:'political-party-picker', country, nativeName, abbreviation:detail?.[1].trim() ?? null,
      sourceId:profile ?? nativeName, sourceUrl, sourceLabel:'Political Party Picker featured parties' });
  }
  if (!records.length) throw new Error('No featured-party cards were recognized');
  return records;
}

function unzipSpreadsheet(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22) throw new Error('Workbook is missing a ZIP directory');
  let end = buffer.length-22;
  while(end >= Math.max(0,buffer.length-65_557) && buffer.readUInt32LE(end)!==0x06054b50) end--;
  if (end < Math.max(0,buffer.length-65_557)) throw new Error('Workbook is missing a ZIP directory');
  const count = buffer.readUInt16LE(end+10);
  let position = buffer.readUInt32LE(end+16);
  const entries = new Map();
  for (let i=0;i<count;i++) {
    if (buffer.readUInt32LE(position)!==0x02014b50) throw new Error('Invalid workbook ZIP directory');
    const method=buffer.readUInt16LE(position+10), compressed=buffer.readUInt32LE(position+20);
    const size=buffer.readUInt32LE(position+24), fileNameSize=buffer.readUInt16LE(position+28);
    const extraSize=buffer.readUInt16LE(position+30), commentSize=buffer.readUInt16LE(position+32);
    const offset=buffer.readUInt32LE(position+42);
    const name=buffer.toString('utf8',position+46,position+46+fileNameSize);
    position+=46+fileNameSize+extraSize+commentSize;
    if (!/^xl\/(?:sharedStrings\.xml|worksheets\/sheet\d+\.xml)$/.test(name)) continue;
    if (size>24*1024*1024 || buffer.readUInt32LE(offset)!==0x04034b50) throw new Error('Invalid workbook XML entry');
    const firstByte=offset+30+buffer.readUInt16LE(offset+26)+buffer.readUInt16LE(offset+28);
    const bytes=buffer.subarray(firstByte,firstByte+compressed);
    if (method!==0 && method!==8) throw new Error('Unsupported ZIP compression');
    const inflated=method===0?bytes:inflateRawSync(bytes,{ maxOutputLength:24*1024*1024 });
    if (inflated.length!==size) throw new Error('Workbook entry size did not match its ZIP metadata');
    entries.set(name,inflated.toString('utf8'));
  }
  return entries;
}
const xmlText = value => [...value.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m=>decodeHtml(m[1])).join('');

export function parsePpdbWorkbook(buffer) {
  const workbook=unzipSpreadsheet(buffer);
  const strings=[...(workbook.get('xl/sharedStrings.xml') ?? '').matchAll(/<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g)].map(m=>xmlText(m[1]));
  const records=[];
  for (const [key,xml] of workbook) {
    if (!key.startsWith('xl/worksheets')) continue;
    let columns;
    for (const [,row] of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
      const values = {};
      for (const [,attrs,cell] of row.matchAll(/<c\b((?:[^>"']|"[^"]*"|'[^']*')*?)(?<!\/)>([\s\S]*?)<\/c>/g)) {
        const col=attrs.match(/\br="([A-Z]+)\d+"/)?.[1];
        if (!col) continue;
        const val=cell.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        values[col]=/\bt="s"/.test(attrs)?strings[Number(val)]:xmlText(cell)||decodeHtml(val??'');
      }
      if (!columns) {
        if (Object.values(values).includes('COUNTRY') && Object.values(values).includes('NAME')) {
          columns=Object.fromEntries(Object.entries(values).map(([col,heading])=>[heading,col]));
        }
        continue;
      }
      const field = heading => values[columns[heading]]?.trim() ?? '';
      const id=field('ID'), englishName=field('NAME'), countryLabel=field('COUNTRY');
      if (!id || !englishName || !countryLabel) continue;
      const url='https://platelru.github.io/ppdb/';
      const country=countryCode(countryLabel.split('\n')[0]);
      records.push({ source:'ppdb',country,countryLabel,sourceId:id,nativeName:field('NATIVE_NAME')||englishName,englishName,
        abbreviation:field('ACRONYM'),sourceStatus:field('STATUS'),dissolved:field('DISSOLUTION'),
        ideologies:field('LABELS').split('\n').filter(Boolean).map(tag=>tag.split('|')[0].split('#')[0].trim()).filter(Boolean),
        website:field('WEBSITE'),color:field('COLORCODE'),sourceUrl:url,sourceLabel:'PPDB source spreadsheet' });
    }
  }
  if (!records.length) throw new Error('No PPDB workbook rows were recognized');
  return records;
}

export function parseEuropePartyMapJson(payload,url) {
  const parties=Array.isArray(payload) ? payload : payload.parties ?? payload.data?.parties;
  const clusters=Array.isArray(parties)?[[null,parties]]:Object.entries(parties ?? payload ?? {}).filter(([,rows])=>Array.isArray(rows));
  const records=clusters.flatMap(([bucket,rows])=>rows.flatMap(row=>{
    const name=row?.nativeName ?? row?.name ?? row?.englishName;
    if(typeof name!=='string' || !name.trim()) return [];
    return [{ source:'europe-party-map',country:countryCode(row.country ?? row.countryCode ?? bucket),
      sourceId:row.id??name,nativeName:name,englishName:row.englishName,abbreviation:row.abbreviation??row.acronym,
      color:row.color,sourceUrl:url,sourceLabel:'EuropePartyMap structured data' }];
  }));
  if(!records.length) throw new Error('No parties were found in a supported EuropePartyMap JSON structure');
  return records;
}
