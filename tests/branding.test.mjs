import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {catalog} from '../scripts/catalog-coverage.mjs';
import {EP_COLORS, epGroup, partyFill, positionKey, spectrumGroup} from '../web/party-colors.js';
import {logoSurface, preferredLogo, needsLogoOutline, mapRasterArtwork} from '../web/logo-style.js';
import { readData } from '../scripts/shared.mjs';

test('Egyptian parties have distinct offline artwork with visible attribution, or initials', () => {
  const logos = readData('logo-index');
  const paths = new Set();
  for (const party of readData('world-parties').filter(p => p.country === 'EG')) {
    const entry = logos[party.id];
    const path = entry.logo;
    assert.equal(preferredLogo({...party, ...entry}), entry.author === 'PartyMapper' ? null : path, party.id);
    assert.match(path, /^\/data\/logos\//, party.id);
    // A faction may show the emblem of the organization it belongs to.
    assert.ok(!paths.has(path) || entry.borrowedFrom?.length === 1, party.id);
    paths.add(path);
    assert.ok(entry.license && entry.logoSource, party.id);
    if (entry.author === 'PartyMapper') {
      assert.match(entry.evidence, /unofficial/i);
      assert.ok(readFileSync('.' + path, 'utf8').includes(party.nativeName));
    }
  }
});

test('indexed logos, variants and map artwork match their recorded and filename hashes', () => {
  const hashes = new Map();
  function check(id, path, expected) {
    if (!path) return;
    assert.match(path, /^\/data\/logos\/[^/\\]+$/, id);
    if (!hashes.has(path)) {
      hashes.set(path, createHash('sha256').update(readFileSync('.' + path)).digest('hex'));
    }
    const actual = hashes.get(path);
    const filenameHash = path.match(/\/([a-f0-9]{64})\./)?.[1];
    if (filenameHash) assert.equal(actual, filenameHash, id + ' ' + path);
    if (expected) assert.equal(actual, expected, id + ' ' + path);
  }
  for (const [id, entry] of Object.entries(readData('logo-index'))) {
    check(id, entry.logo, entry.sha256);
    check(id, entry.mapLogo);
    check(id, entry.mapLogoBase);
    for (const variant of entry.logoVariants ?? []) {
      check(id, typeof variant === 'string' ? variant : variant.src, variant.sha256);
    }
  }
});

test('logo files have the type their name says', () => {
  const signature = {png: '89504e47', jpg: 'ffd8', webp: '52494646'};
  for (const [id, {logo}] of Object.entries(readData('logo-index'))) if (logo) {
    const bytes = readFileSync('.' + logo), type = logo.split('.').pop();
    if (type === 'svg') assert.ok(bytes.includes('<svg'), `${id}: ${logo}`);
    else assert.ok(bytes.toString('hex', 0, 4).startsWith(signature[type]), `${id}: ${logo}`);
  }
});

test('reference colors resolve to their intended parties and retain the prior swatch', () => {
  const {entries} = readData('party-color-sources');
  for (const [id,entry] of Object.entries(entries)) {
    assert.match(entry.previous, /^#[a-f0-9]{6}$/i);
    assert.match(entry.color, /^#[a-f0-9]{6}$/i);
    assert.equal(catalog.lookup(id)?.color,entry.color,id);
    assert.ok(entry.source || (entry.title && entry.revision && entry.qid),id);
  }
  assert.equal(catalog.lookup('ch-al-zug').color,'#84B414');
});

test('spectrum and EP categories use the same mapping for labels and fills', () => {
  for (const side of ['left','right']) {
    const party={position:side+'-wing'};
    assert.equal(positionKey(party.position),side);
    assert.equal(partyFill(party,{colourMode:'spectrum'}),partyFill({position:side},{colourMode:'spectrum'}));
  }
  assert.equal(spectrumGroup({}),'Unclassified');
  assert.equal(spectrumGroup({position:'Big tent'}),'Big tent');
  assert.equal(spectrumGroup({position:'Centre-left to left-wing'}),'Unclassified');
  assert.equal(epGroup({epGroups:['Left']}),'The Left');
  assert.equal(partyFill({epGroups:['ECR']},{colourMode:'ep'}),EP_COLORS.ECR);
  assert.equal(partyFill({color:'#123456'},{colourMode:'party'}),'#123456');
});

test('placeholder art yields to current initials or a user-selected asset', () => {
  const placeholder={logo:'/data/logos/badge.svg',evidence:'Generated SVG monogram fallback'};
  assert.equal(preferredLogo(placeholder),null);
  const own='data:image/png;base64,AAAA';
  assert.equal(preferredLogo({...placeholder,logo:own}),own);
  assert.equal(preferredLogo({...placeholder,logoSettings:{variant:own}}),own);
  const index=readData('logo-index');
  assert.match(index['ua-nf'].logoSource, /Popular_Front_Ukraine_logo\.svg$/);
  assert.equal(preferredLogo(index['ua-nf']), index['ua-nf'].logo);
  for (const id of ['bb-wpb','gd-mbpm','af-mloa','ht-batay-ouvriye']) assert.equal(preferredLogo(index[id]),null);
  for (const id of ['tr-devrim-partisi','gr-eam','pf-tavini','kz-amanat','ps-dflp','ch-al-zug','to-dpfi','al-pgj','ru-rmp','eg-karama']) {
    const entry=index[id], bytes=readFileSync('.'+preferredLogo(entry));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256,id);
    assert.ok(entry.license && entry.logoSource,id);
    if(entry.format==='svg')assert.doesNotMatch(bytes.toString(),/<foreignObject|<script/i);
  }
});

test('surface selection ignores transparent padding and edge checks preserve internal detail', () => {
  const red=[200,0,0,255],white=[255,255,255,255];
  assert.equal(logoSurface([...red,255,255,255,0],'#C80000'),'#ffffff');
  assert.equal(logoSurface(white,'#111827'),'#111827');
  const badge=new Uint8ClampedArray(Array.from({length:9},(_,i)=>i===4?white:red).flat());
  assert.equal(needsLogoOutline(badge,3,'#C80000'),true);
  assert.equal(needsLogoOutline(badge,3,'#ffffff'),false);
  const single=new Uint8ClampedArray([...red,0,0,0,0]);
  assert.deepEqual(mapRasterArtwork(single,2,1,'#ffffff'),single);
  assert.deepEqual(mapRasterArtwork(single,2,1,'#ffffff','black').slice(0,4),new Uint8ClampedArray([0,0,0,255]));
});

test('institutional arms are traceable local artwork and custom logos take precedence', () => {
  const index = readData('logo-index');
  for (const id of ['jo-hashemites', 'gw-command', 'gg-prc', 'ir-leadership', 'mh-cabinet', 'qa-nonpartisan']) {
    assert.ok(index[id].institutionalEmblem, id);
  }
  for (const party of catalog.parties.values()) {
    if (party.governmentRole === 'main-government') assert.ok(preferredLogo({ ...party, ...index[party.id] }), party.id);
  }
  assert.match(index['jo-hashemites'].logoSource, /Coat_of_arms_of_Jordan/);
  for (const [id, entry] of Object.entries(index)) {
    if (!entry.institutionalEmblem && !['in-ads','in-nishad','lb-lf','im-labour','je-reform','ye-gpc','th-kt','th-pct','st-mcips','my-pbm'].includes(id)) continue;
    assert.ok(catalog.lookup(id),id);
    assert.ok(entry.license && entry.logoSource, id);
    const source = preferredLogo(entry);
    assert.equal(source,entry.institutionalEmblem ?? entry.logo);
    assert.equal(createHash('sha256').update(readFileSync('.'+source)).digest('hex'),entry.sha256,id);
    const upload = { ...entry, logo:'data:image/png;base64,AAAA' };
    assert.equal(preferredLogo(upload), upload.logo);
  }
  for (const governmentRole of ['main-government','government']) {
    assert.equal(preferredLogo({governmentRole}),null);
  }
});
