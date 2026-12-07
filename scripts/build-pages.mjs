import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'web'), { recursive: true });
fs.mkdirSync(path.join(dist, 'data', 'logos'), { recursive: true });

// 1. Copy web/ -> dist/web/ and web/index.html -> dist/index.html
fs.cpSync(path.join(root, 'web'), path.join(dist, 'web'), { recursive: true });
fs.copyFileSync(path.join(root, 'web', 'index.html'), path.join(dist, 'index.html'));

// 2. Copy runtime data JSON files
const runtimeFiles = [
  'geography.json',
  'parties.json',
  'curated-left.json',
  'territory-parties.json',
  'north-america-parties.json',
  'world-parties.json',
  'logo-index.json',
  'review.json',
];
for (const file of runtimeFiles) {
  const src = path.join(root, 'data', file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dist, 'data', file));
}

// 3. Copy only logo files actually referenced by logo-index.json (keeps deploy lean and fast)
const logoIndex = JSON.parse(fs.readFileSync(path.join(root, 'data', 'logo-index.json'), 'utf8'));
const referenced = new Set();
for (const entry of Object.values(logoIndex)) {
  if (!entry || typeof entry !== 'object') continue;
  for (const field of ['logo', 'mapLogo', 'mapLogoBase']) {
    const val = entry[field];
    if (typeof val === 'string' && val.startsWith('/data/logos/')) {
      referenced.add(val.slice('/data/logos/'.length));
    }
  }
  for (const v of (entry.logoVariants || [])) {
    const src = typeof v === 'string' ? v : v?.src;
    if (typeof src === 'string' && src.startsWith('/data/logos/')) {
      referenced.add(src.slice('/data/logos/'.length));
    }
  }
}

let copiedLogos = 0;
for (const name of referenced) {
  const src = path.join(root, 'data', 'logos', name);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(dist, 'data', 'logos', name));
    copiedLogos++;
  }
}

// 4. Write Cloudflare Pages _headers matching server.mjs security headers
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'

/data/logos/*
  Cache-Control: public, max-age=31536000, immutable
`;
fs.writeFileSync(path.join(dist, '_headers'), headers, 'utf8');

console.log(`Built static Cloudflare Pages bundle in dist/: ${runtimeFiles.length} data files, ${copiedLogos} referenced logos.`);
