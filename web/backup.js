import { normalizeMap } from './state.js';
import { sanitizeLogo } from './parties.js';

export const BACKUP_KIND = 'partymapper-backup';
const recordId = /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$/;
const blocked = new Set(['__proto__', 'prototype', 'constructor']);
const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export function createBackup(state, createdAt = new Date().toISOString()) {
  const { maps, favorites, overrides, custom } = state;
  return structuredClone({ kind: BACKUP_KIND, version: 1, createdAt, maps, favorites, overrides, custom });
}

function safeLogo(value) {
  try { return sanitizeLogo(value); } catch { return null; }
}

// Keep every researched field. Only artwork needs cleaning: all other text is
// written to the page as text, and links are checked when they are shown.
function cleanRecord(raw) {
  const record = JSON.parse(JSON.stringify(raw), (key, value) => blocked.has(key) ? undefined : value);
  for (const key of ['logo', 'mapLogo', 'mapLogoBase']) if (key in record) record[key] = safeLogo(record[key]);
  const variants = rows => rows.flatMap(row => {
    const src = safeLogo(typeof row === 'string' ? row : row?.src);
    return src ? [typeof row === 'string' ? src : { ...row, src }] : [];
  });
  if (Array.isArray(record.logoVariants)) record.logoVariants = variants(record.logoVariants);
  else delete record.logoVariants;
  if (isObject(record.logoSettings)) {
    if ('variant' in record.logoSettings) record.logoSettings.variant = safeLogo(record.logoSettings.variant);
    if (Array.isArray(record.logoSettings.variants)) record.logoSettings.variants = variants(record.logoSettings.variants);
    else delete record.logoSettings.variants;
  } else delete record.logoSettings;
  return record;
}

const records = value => isObject(value)
  ? Object.entries(value).filter(([id, row]) => recordId.test(id) && !blocked.has(id) && isObject(row)) : [];
const fingerprint = ({ id, view, ...map }) => JSON.stringify(map);

/** Add a backup to a workspace. Nothing already in the workspace is replaced. */
export function restoreBackup(state, backup, prepareMap = () => {}) {
  if (backup?.kind !== BACKUP_KIND || !Array.isArray(backup.maps)) throw new Error('This file is not a PartyMapper backup.');
  if (backup.version !== 1) throw new Error('This backup version is unsupported.');
  // Read every map first, so a damaged file changes nothing.
  const incoming = backup.maps.map(raw => normalizeMap(raw));
  const added = { maps: 0, skipped: 0, parties: 0, edits: 0 };
  for (const [id, row] of records(backup.custom)) {
    if (Object.hasOwn(state.custom, id) || typeof row.nativeName !== 'string' || !row.nativeName.trim() || typeof row.country !== 'string') continue;
    state.custom[id] = { ...cleanRecord(row), id, custom: true };
    added.parties++;
  }
  for (const [id, row] of records(backup.overrides)) {
    if (Object.hasOwn(state.overrides, id)) continue;
    state.overrides[id] = cleanRecord(row);
    added.edits++;
  }
  const favorites = Array.isArray(backup.favorites) ? backup.favorites.filter(id => typeof id === 'string' && recordId.test(id)) : [];
  state.favorites = [...new Set([...state.favorites, ...favorites])];
  const known = new Set(state.maps.map(map => fingerprint(normalizeMap(map))));
  for (const map of incoming) {
    prepareMap(map);
    if (known.has(fingerprint(map))) { added.skipped++; continue; }
    known.add(fingerprint(map));
    state.maps.push(map);
    added.maps++;
  }
  return added;
}
