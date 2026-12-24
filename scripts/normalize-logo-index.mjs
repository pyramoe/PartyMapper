/**
 * Brings every record in data/logo-index.json to one form: files named by their
 * SHA-256 and actual type, PNG instead of GIF, one set of fields in one order, one source field.
 *
 *     node scripts/normalize-logo-index.mjs
 *
 * Artwork and existing credits are kept. Running it again changes nothing.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';

const path = 'data/logo-index.json';
const index = JSON.parse(readFileSync(path, 'utf8'));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = /^\/data\/logos\/[0-9a-f]{64}\.(?:svg|png|jpg|webp)$/;
const lead = ['logo', 'sha256', 'format', 'sanitized', 'logoSource', 'assetUrl', 'author', 'license', 'licenseUrl', 'evidence', 'acquiredAt', 'originalSha256'];
const legacy = new Set(['source', 'sourceUrl', 'url', 'file', 'verified']);
const drawn = 'https://github.com/pyramoe/PartyMapper/blob/main/docs/logos.md#parties-without-a-logo';
const isUrl = value => typeof value === 'string' && /^https?:\/\//.test(value);
const renamed = new Map(), hashes = new Map();

/** The type the bytes have, whatever the file was called. */
function typeOf(bytes) {
  if (bytes.readUInt32BE(0) === 0x89504e47) return 'png';
  if (bytes.readUInt16BE(0) === 0xffd8) return 'jpg';
  if (bytes.toString('latin1', 0, 3) === 'GIF') return 'gif';
  if (bytes.toString('latin1', 0, 4) === 'RIFF') return 'webp';
  if (bytes.includes('<svg')) return 'svg';
  return null;
}

/** Returns the content-addressed address of a local file, converting and renaming it once. */
function address(logo) {
  if (!logo?.startsWith('/data/logos/')) return logo;
  if (renamed.has(logo)) return renamed.get(logo);
  if (!existsSync('.' + logo)) return logo;
  let bytes = readFileSync('.' + logo);
  let extension = typeOf(bytes) ?? logo.split('.').pop().replace('jpeg', 'jpg');
  if (canonical.test(logo) && logo.endsWith('.' + extension)) return logo;
  if (extension === 'gif') {
    // The first frame, unscaled. Needs ImageMagick.
    bytes = execFileSync('convert', ['.' + logo + '[0]', '-strip', 'png:-'], { maxBuffer: 1 << 26 });
    extension = 'png';
  }
  const target = `/data/logos/${digest(bytes)}.${extension}`;
  writeFileSync('.' + target, bytes);
  renamed.set(logo, target);
  return target;
}

function fingerprint(logo) {
  if (!hashes.has(logo)) hashes.set(logo, digest(readFileSync('.' + logo)));
  return hashes.get(logo);
}

function sourceOf(entry) {
  return [entry.logoSource, entry.source, entry.sourceUrl].find(isUrl) ?? null;
}

function evidenceOf(entry, source) {
  if (entry.evidence) return entry.evidence;
  if (/monogram/i.test(entry.source ?? '')) return 'Generated SVG monogram fallback';
  if (/official party website/i.test(entry.license ?? '')) return 'Organization website · published logo';
  if (/wiki[mp]edia\.org\//.test(source ?? '')) return 'Wikipedia or Wikimedia Commons file';
  if (/wiki[mp]edia/i.test(entry.source ?? '')) return 'Wikipedia or Wikimedia Commons file · page not recorded';
  return null;
}

for (const [id, entry] of Object.entries(index)) {
  for (const key of ['logo', 'mapLogo', 'mapLogoBase']) if (entry[key]) {
    const before = entry[key];
    entry[key] = address(before);
    if (key === 'logo' && fingerprint(before) !== fingerprint(entry[key])) entry.originalSha256 ??= fingerprint(before);
  }
  for (const row of entry.logoVariants ?? []) if (row?.src) row.src = address(row.src);
  for (let past = entry.previousArtwork; past; past = past.previousArtwork) if (past.logo) past.logo = address(past.logo);
  if (typeof entry.previousLogo === 'string') entry.previousLogo = address(entry.previousLogo);
  const generated = /^(?:generated|unofficial)/i.test(evidenceOf(entry, sourceOf(entry)) ?? '');
  const source = sourceOf(entry);
  const values = {
    ...entry,
    sha256: entry.logo ? fingerprint(entry.logo) : null,
    format: entry.logo?.split('.').pop() ?? null,
    sanitized: entry.sanitized ?? false,
    logoSource: source ?? (generated ? drawn : null),
    author: entry.author || (generated ? 'PartyMapper' : null),
    license: entry.license || (generated ? 'CC0 1.0' : null),
    licenseUrl: entry.licenseUrl || (generated ? 'https://creativecommons.org/publicdomain/zero/1.0/' : null),
    evidence: evidenceOf(entry, source),
    acquiredAt: entry.acquiredAt ?? null,
    logoVariants: (entry.logoVariants ?? []).map(row => typeof row === 'string' ? { src: address(row) } : row),
  };
  if (values.license === 'CC0-1.0') values.license = 'CC0 1.0';
  const extra = Object.keys(values).filter(key => !lead.includes(key) && key !== 'logoVariants' && !legacy.has(key));
  index[id] = Object.fromEntries([...lead, 'logoVariants', ...extra].filter(key => values[key] !== undefined).map(key => [key, values[key]]));
}

writeFileSync(path, JSON.stringify(Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b, 'en'))), null, 2) + '\n');
// Callers outside the index must follow a rename, so each one is printed.
for (const [before, after] of renamed) unlinkSync('.' + before), console.log(before, '->', after);
console.log(Object.keys(index).length, 'records,', renamed.size, 'files renamed');
