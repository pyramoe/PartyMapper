"""Draws unofficial CC0 wordmarks for affiliate organizations and alliances without a logo.

Needs fontTools and the DejaVu Sans Condensed Bold font (free license):
    python scripts/draw-wordmarks.py [path/to/DejaVuSansCondensed-Bold.ttf]
To draw them for records in the other catalog files instead, list their IDs:
    python scripts/draw-wordmarks.py <font.ttf> pg-our,pg-nup
"""
import datetime, hashlib, html, json, subprocess, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

font = TTFont(sys.argv[1] if len(sys.argv) > 1 else 'C:/Windows/Fonts/DejaVuSansCondensed-Bold.ttf')
glyphs, cmap, unit = font.getGlyphSet(), font.getBestCmap(), font['head'].unitsPerEm

def width(text): return sum(glyphs[cmap[ord(c)]].width for c in text) / unit
def path(text, size, x, y):
    pen = SVGPathPen(glyphs, lambda value: f'{value:.1f}'.rstrip('0').rstrip('.'))
    for char in text:
        glyph = glyphs[cmap[ord(char)]]
        glyph.draw(TransformPen(pen, (size / unit, 0, 0, -size / unit, x, y)))
        x += glyph.width * size / unit
    return pen.getCommands()

def wrap(name, limit):
    lines = ['']
    for word in name.split():
        joined = (lines[-1] + ' ' + word).strip()
        if lines[-1] and width(joined) > limit: lines.append(word)
        else: lines[-1] = joined
    return lines

def draw(name, color):
    # The largest type that fits the name inside the card.
    for size in range(96, 20, -2):
        lines = wrap(name, 416 / size)
        if max(width(line) for line in lines) * size <= 416 and len(lines) * size * 1.18 <= 330: break
    top = 285 - len(lines) * size * 1.18 / 2 + size * 0.88
    text = ''.join(f'<path fill="#18283b" d="{path(line, size, 48, top + i * size * 1.18)}"/>' for i, line in enumerate(lines))
    return (f'<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><title>{html.escape(name, quote=False)} — unofficial PartyMapper wordmark</title>'
            f'<rect x="6" y="6" width="500" height="500" rx="56" fill="#fff" stroke="{color}" stroke-width="12"/><path fill="{color}" d="M48 54H464V78H48Z"/>{text}</svg>')

index = json.load(open('data/logo-index.json', encoding='utf8'))
alliances = json.loads(subprocess.run(['node', '--input-type=module', '-e',
    "import { newAlliances } from './web/alliances.js'; console.log(JSON.stringify(newAlliances.map(([id, nativeName, , englishName, color]) => ({ id, nativeName, englishName, color }))))"],
    capture_output=True, check=True, encoding='utf8').stdout)
count = 0
chosen = sys.argv[2].split(',') if len(sys.argv) > 2 else None
files = ['parties', 'world-parties', 'north-america-parties', 'curated-left', 'listed-parties'] if chosen else ['affiliate-parties']
records = [party for file in files for party in json.load(open(f'data/{file}.json', encoding='utf8')) if not chosen or party['id'] in chosen]
if not chosen: records += alliances
records = list({party['id']: party for party in reversed(records)}.values())[::-1]
if chosen and len(records) != len(chosen): sys.exit('Unknown ID in ' + sys.argv[2])
for party in records:
    if index.get(party['id'], {}).get('logo') and index[party['id']]['evidence'] != 'Unofficial wordmark by PartyMapper': continue
    # Names in a script the font lacks, or one that needs joined or right-to-left letters, use their Latin form.
    name = next(n for n in (party['nativeName'], party['englishName']) if all(ord(c) in cmap and not 0x590 <= ord(c) < 0x900 for c in n))
    data = draw(name, party.get('color', '#64748B')).encode()
    sha = hashlib.sha256(data).hexdigest()
    open(f'data/logos/{sha}.svg', 'wb').write(data)
    if index.get(party['id'], {}).get('sha256') == sha: continue
    index[party['id']] = {
        'logo': f'/data/logos/{sha}.svg', 'sha256': sha, 'format': 'svg', 'sanitized': True,
        'logoSource': 'https://github.com/pyramoe/PartyMapper/blob/main/COVERAGE.md#' + ('parties-added-from-the-seat-charts' if chosen else 'linked-organizations'), 'author': 'PartyMapper',
        'license': 'CC0 1.0', 'licenseUrl': 'https://creativecommons.org/publicdomain/zero/1.0/',
        'evidence': 'Unofficial wordmark by PartyMapper', 'acquiredAt': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z'), 'logoVariants': []}
    count += 1
json.dump(index, open('data/logo-index.json', 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=2)
open('data/logo-index.json', 'a', encoding='utf8', newline='\n').write('\n')
print(count, 'wordmarks')
