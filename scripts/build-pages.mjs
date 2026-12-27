import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'web'), { recursive: true });
fs.mkdirSync(path.join(dist, 'data', 'logos'), { recursive: true });

// 1. Copy web/ -> dist/web/
fs.cpSync(path.join(root, 'web'), path.join(dist, 'web'), { recursive: true });

// 2. Copy runtime data JSON files and compute a deterministic build version hash for cache busting
const runtimeFiles = [
  'geography.json',
  'parties.json',
  'curated-left.json',
  'territory-parties.json',
  'north-america-parties.json',
  'world-parties.json',
  'listed-parties.json',
  'ruling-list.json',
  'europe-profiles.json',
  'transnational-parties.json',
  'internationals.json',
  'international-history.json',
  'international-roster-review.json',
  'ideology-evidence.json',
  'logo-index.json',
  'review.json',
  'ppdb.json',
  'parliaments.json',
  'affiliates.json',
  'affiliate-parties.json',
  'legislators.json',
];
const versionHash = crypto.createHash('sha256');
for (const file of runtimeFiles) {
  const src = path.join(root, 'data', file);
  if (fs.existsSync(src)) {
    const bytes = fs.readFileSync(src);
    fs.writeFileSync(path.join(dist, 'data', file), bytes);
    versionHash.update(file).update(bytes);
  }
}
for (const file of fs.readdirSync(path.join(root, 'web')).sort()) {
  const src = path.join(root, 'web', file);
  if (fs.statSync(src).isFile()) {
    versionHash.update(file).update(fs.readFileSync(src));
  }
}
const buildVersion = versionHash.digest('hex').slice(0, 10);

// Stamp build version into dist/index.html, dist/web/index.html, and relative ES module imports in dist/web/*.js
// so browsers never mix fresh data/app.js with stale cached ES modules (e.g. transnational.js, map.js) after a deploy.
for (const file of fs.readdirSync(path.join(dist, 'web'))) {
  if (!file.endsWith('.js')) continue;
  const full = path.join(dist, 'web', file);
  if (!fs.statSync(full).isFile()) continue;
  const code = fs.readFileSync(full, 'utf8');
  const stampedCode = code.replace(
    /((?:from\s+|import\s*\(\s*)(['"]))(\.\/[^'"?]+\.js)(\2)/g,
    `$1$3?v=${buildVersion}$4`,
  );
  if (stampedCode !== code) fs.writeFileSync(full, stampedCode, 'utf8');
}
const rawHtml = fs.readFileSync(path.join(root, 'web', 'index.html'), 'utf8');
const stampedHtml = rawHtml
  .replace('<meta name="viewport"', `<meta name="app-build" content="${buildVersion}">\n  <meta name="viewport"`)
  .replace(/href="\/web\/(style\.css|parties\.css)"/g, `href="/web/$1?v=${buildVersion}"`)
  .replace(/src="\/web\/(app\.js)"/g, `src="/web/$1?v=${buildVersion}"`);
fs.writeFileSync(path.join(dist, 'index.html'), stampedHtml, 'utf8');
fs.writeFileSync(path.join(dist, 'web', 'index.html'), stampedHtml, 'utf8');

// 3. Include current and historical artwork used by the offline directory.
const logoIndex = JSON.parse(fs.readFileSync(path.join(root, 'data', 'logo-index.json'), 'utf8'));
const referenced = new Set();
const ppdb = JSON.parse(fs.readFileSync(path.join(root, 'data', 'ppdb.json'), 'utf8'));
const directoryArt = ppdb.flatMap(row => [row, row.referenceArtwork, ...(row.pastArtwork ?? [])]);
const review = JSON.parse(fs.readFileSync(path.join(root, 'data', 'international-roster-review.json'), 'utf8'));
for (const entry of [...Object.values(logoIndex), ...directoryArt,
  ...Object.values(review.internationalProfiles), ...Object.values(review.affiliateProfiles)]) {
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

// 4. Write Cloudflare Pages _headers matching server.mjs security & revalidation headers
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
  Cache-Control: no-cache, must-revalidate

/data/logos/*
  Cache-Control: public, max-age=31536000, immutable
`;
fs.writeFileSync(path.join(dist, '_headers'), headers, 'utf8');

console.log(`Built static Cloudflare Pages bundle in dist/ (v=${buildVersion}): ${runtimeFiles.length} data files, ${copiedLogos} referenced logos.`);
