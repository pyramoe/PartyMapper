import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { preferredLogo } from '../web/logo-style.js';

// Use the editor's final records, including roster additions and shared artwork.
export const files = new Map();
export function artworkGap(party) {
  const src = preferredLogo(party);
  if (!src) return 'logo';
  const match = /^\/data\/logos\/([a-f0-9]{64})\.(svg|png|webp|jpe?g)$/i.exec(src);
  if (!match) return 'unexpectedLogoPath';
  if (!files.has(src)) {
    try {
      const bytes = readFileSync(new URL('..' + src, import.meta.url));
      files.set(src, bytes.length > 0 && createHash('sha256').update(bytes).digest('hex') === match[1]);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      files.set(src, false);
    }
  }
  if (!files.get(src)) return 'brokenLogo';
}
