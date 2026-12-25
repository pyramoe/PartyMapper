import { settleLogoTreatments } from './logo-style.js';

const MAP_FORMATS = {
  svg: 'image/svg+xml',
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  pdf: 'application/pdf',
};

const MAX_JSON_BYTES = 64 * 1024 * 1024;
const MAX_RASTER_AREA = 64 * 1024 * 1024;
const XLINK = 'http://www.w3.org/1999/xlink';

function save(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function filenameWithExtension(filename, extension) {
  const name = String(filename || 'party-map')
    .replace(/[<>:"/\\|?*\p{Cc}]/gu, '-')
    .replace(/^[\s.]+|[\s.]+$/gu, '');
  const suffix = '.' + extension;
  return name.toLowerCase().endsWith(suffix) ? name : (name || 'party-map') + suffix;
}

function asDataUri(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not embed a map logo.'));
    reader.readAsDataURL(blob);
  });
}

async function inlineImages(svg, baseUrl) {
  const assets = new Map();
  await Promise.all([...svg.querySelectorAll('image')].map(async (image) => {
    const href = image.getAttribute('href') || image.getAttributeNS(XLINK, 'href');
    if (!href) return;
    const url = new URL(href, baseUrl);
    if (url.protocol === 'data:') return;
    if (url.origin !== location.origin) {
      throw new Error('Download the logo to PartyMapper before exporting a map with it.');
    }

    if (!assets.has(url.href)) {
      assets.set(url.href, (async () => {
        const response = await fetch(url);
        const blob = await response.blob();
        if (!response.ok || !blob.type.startsWith('image/')) {
          throw new Error('Could not read the logo at ' + url.pathname + '.');
        }
        return asDataUri(blob);
      })());
    }
    image.removeAttributeNS(XLINK, 'href');
    image.setAttribute('href', await assets.get(url.href));
  }));
}

async function vectorMap(svg, width, height, transparent) {
  await settleLogoTreatments(svg);
  const clone = svg.cloneNode(true);
  clone.setAttribute('width', width);
  clone.setAttribute('height', height);
  clone.removeAttribute('style');
  const legend = clone.querySelector('[data-legend-viewbox]');
  if (legend) {
    const bounds = legend.getAttribute('data-legend-viewbox');
    clone.setAttribute('viewBox', bounds);
    legend.removeAttribute('display');
    legend.removeAttribute('data-legend-viewbox');
    const [x, , w, h] = bounds.split(' ');
    const background = clone.querySelector('[data-export-background]');
    background.setAttribute('x', x);
    background.setAttribute('width', w);
    background.setAttribute('height', h);
  }
  clone.querySelectorAll('[data-export-ignore]').forEach((element) => element.remove());
  if (transparent) {
    clone.querySelectorAll('[data-export-background]').forEach((element) => element.remove());
  }
  await inlineImages(clone, svg.baseURI);
  const markup = new XMLSerializer().serializeToString(clone);
  return new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n', markup], { type: MAP_FORMATS.svg });
}

async function renderOnCanvas(vector, width, height, opaque) {
  const url = URL.createObjectURL(vector);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('The browser could not allocate the export canvas.');
    if (opaque) {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
    }
    context.drawImage(image, 0, 0, width, height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function encodeCanvas(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== type) {
        reject(new Error('The browser could not encode the requested image format.'));
        return;
      }
      resolve(blob);
    }, type, quality);
  });
}

async function imagePdf(jpeg, width, height) {
  const image = await jpeg.arrayBuffer();
  const pageWidth = width * 0.75;
  const pageHeight = height * 0.75;
  const commands = 'q\n' + pageWidth + ' 0 0 ' + pageHeight + ' 0 0 cm\n/Im0 Do\nQ\n';
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [0];
  let length = 0;

  function append(value) {
    const bytes = typeof value === 'string' ? encoder.encode(value) : value;
    parts.push(bytes);
    length += bytes.byteLength;
  }

  function object(number, ...content) {
    offsets[number] = length;
    append(number + ' 0 obj\n');
    for (const part of content) append(part);
    append('\nendobj\n');
  }

  append('%PDF-1.4\n%\u00ff\u00ff\u00ff\u00ff\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pageWidth + ' ' + pageHeight +
    '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  object(4, '<< /Type /XObject /Subtype /Image /Width ' + width + ' /Height ' + height +
    ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + image.byteLength +
    ' >>\nstream\n', image, '\nendstream');
  object(5, '<< /Length ' + commands.length + ' >>\nstream\n' + commands + 'endstream');
  const xref = length;
  append('xref\n0 6\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) {
    append(String(offset).padStart(10, '0') + ' 00000 n \n');
  }
  append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return new Blob(parts, { type: MAP_FORMATS.pdf });
}

export async function buildMapExport(svg, options = {}) {
  if (svg?.localName !== 'svg') throw new TypeError('An SVG map is required.');
  const format = options.format === 'jpg' ? 'jpeg' : (options.format || 'svg');
  const type = MAP_FORMATS[format];
  if (!Object.hasOwn(MAP_FORMATS, format)) throw new Error('Unsupported map format.');
  const width = Number(options.width ?? (svg.width.baseVal.value || svg.viewBox.baseVal.width));
  const height = Number(options.height ?? (svg.height.baseVal.value || svg.viewBox.baseVal.height));
  if (![width, height].every((value) => Number.isSafeInteger(value) && value >= 1 && value <= 16_384)) {
    throw new Error('Export width and height must be between 1 and 16,384 pixels.');
  }
  if (format !== 'svg' && width * height > MAX_RASTER_AREA) {
    throw new Error('Raster exports are limited to 67 million pixels.');
  }
  const vector = await vectorMap(svg, width, height, options.transparent);
  if (format === 'svg') return vector;

  const opaque = format === 'jpeg' || format === 'pdf';
  const canvas = await renderOnCanvas(vector, width, height, opaque);
  try {
    if (format === 'pdf') {
      const jpeg = await encodeCanvas(canvas, MAP_FORMATS.jpeg, options.quality ?? 0.95);
      return await imagePdf(jpeg, width, height);
    }
    return await encodeCanvas(canvas, type, options.quality ?? 0.95);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function exportMap(svg, options = {}) {
  const blob = await buildMapExport(svg, options);
  const extension = options.format === 'jpg' ? 'jpg' : (options.format || 'svg');
  save(blob, filenameWithExtension(options.filename, extension));
}

export function exportJson(value, filename = 'party-map') {
  const blob = new Blob([JSON.stringify(value, null, 2), '\n'], { type: 'application/json' });
  save(blob, filenameWithExtension(filename, 'json'));
}

export async function importJson(file) {
  if (!file || typeof file.text !== 'function') throw new Error('Choose a JSON file to import.');
  if (file.size > MAX_JSON_BYTES) throw new Error('Map files must be 64 MiB or smaller.');
  try {
    const text = await file.text();
    const value = JSON.parse(text.replace(/^\uFEFF/u, ''));
    if (!value || typeof value !== 'object') throw new Error();
    return value;
  } catch {
    throw new Error('This file does not contain a valid PartyMapper JSON object or array.');
  }
}

const PARTY_FIELDS = [
  'id', 'qid', 'country', 'regions', 'nativeName', 'englishName', 'abbreviation',
  'englishAbbreviation', 'aliases', 'formerNames', 'website', 'wikipedia', 'logo',
  'logoSource', 'color', 'secondaryColors', 'founded', 'status', 'legalStatus',
  'verifiedAt', 'ideologies', 'position', 'epGroup', 'euAffiliations',
  'internationalAffiliations', 'representation', 'parliamentaryRepresentation', 'electionResults', 'sources',
  'quality',
];

function csvCell(value) {
  if (value == null) return '';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  let text = typeof value === 'object' ? JSON.stringify(value) : String(value);
  if (/^[\t\r\n]|^\s*[=+\-@]/u.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function partyRecordsCsv(parties) {
  const extraFields = new Set(parties.flatMap((party) => Object.keys(party)));
  const columns = [...new Set([...PARTY_FIELDS, ...[...extraFields].sort()])];
  return recordsCsv(columns, parties);
}

function recordsCsv(columns, records) {
  const headers = columns.map((key) => /^[\w]+$/u.test(key) ? key : csvCell(key));
  const rows = records.map(record => columns.map(key => csvCell(record[key])).join(','));
  return '\uFEFF' + [headers.join(','), ...rows, ''].join('\r\n');
}

export function territoryRecords(units, lookup, pickedOnly = false) {
  return units.filter(unit => !unit.hideMarker && (!pickedOnly || unit.partyId)).map(unit => {
    const party = unit.partyId && lookup(unit.partyId);
    return {
      territoryId: unit.id, territory: unit.name, countryId: unit.country.id,
      selectionId: unit.selectionId, partyId: party?.id ?? unit.partyId,
      status: !unit.partyId ? 'unpicked' : party ? 'picked' : 'unresolved',
      abbreviation: party?.abbreviation, nativeName: party?.nativeName,
      englishName: party?.englishName, customLabel: unit.customLabel,
    };
  });
}

export function territoriesCsv(units, lookup, pickedOnly = false) {
  return recordsCsv(['territoryId', 'territory', 'countryId', 'selectionId', 'partyId',
    'status', 'abbreviation', 'nativeName', 'englishName', 'customLabel'], territoryRecords(units, lookup, pickedOnly));
}

export function territoryTable(rows) {
  const cell = value => String(value ?? '').replace(/[\r\n]+/g, ' ')
    .replace(/[&<>|\\*`_~[\]]/gu, char => '&#' + char.charCodeAt(0) + ';');
  return ['| ID | Territory | Party | Status | Map label |', '| --- | --- | --- | --- | --- |',
    ...rows.map(row => '| ' + [row.territoryId, row.territory,
      row.englishName || row.nativeName || row.abbreviation || row.partyId, row.status, row.customLabel]
      .map(cell).join(' | ') + ' |'), ''].join('\n');
}

export function exportTerritories(units, lookup, filename, format = 'csv', pickedOnly = false) {
  const name = filename + (pickedOnly ? '-picked-territories' : '-territories');
  if (format === 'json') return exportJson(territoryRecords(units, lookup, pickedOnly), name);
  if (format === 'md') {
    const table = territoryTable(territoryRecords(units, lookup, pickedOnly));
    return save(new Blob([table], { type: 'text/markdown;charset=utf-8' }), filenameWithExtension(name, 'md'));
  }
  if (format !== 'csv') throw new Error('Unsupported territory format.');
  save(new Blob([territoriesCsv(units, lookup, pickedOnly)], { type: 'text/csv;charset=utf-8' }),
    filenameWithExtension(name, 'csv'));
}

export function exportSelectedParties(parties, format = 'csv', filename = 'selected-parties') {
  if (format === 'json') {
    exportJson(parties, filename);
    return;
  }
  if (format !== 'csv') throw new Error('Unsupported party record format.');
  save(new Blob([partyRecordsCsv(parties)], { type: 'text/csv;charset=utf-8' }),
    filenameWithExtension(filename, 'csv'));
}
