# python tests/test_sahne.py -> static format guard for scene types (assets/scenes/*.js); rules: KATKI.md
# 1080x1920 canvas, one SCENES.<file name> per file, only t-driven animation (parallel render chunks must match),
# every type documented in sahneler.md and present in an examples/ cfg (so test_golden.py renders it).
import glob, os, re, sys
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
oku = lambda *p: open(os.path.join(K, *p), encoding='utf-8').read()
YASAK = r'setTimeout|setInterval|Math\.random|Date\.now|performance\.now|requestAnimationFrame|@keyframes|animation\s*:|transition\s*:|\.style\.transition\s*=|\.animation\s*=|new Date\(|\.animate\('
# shortcut: types that predate this check and have no example yet; add one to examples/ and remove it from here
ORNEKSIZ = {'transcribe'}
hata = []
eng, film = oku('assets', 'engine.html'), oku('scripts', 'film.js')
if 'width:1080px;height:1920px' not in eng: hata.append('engine.html: govde 1080x1920 degil')
if 'width: 1080, height: 1920' not in film: hata.append('film.js: viewport 1080x1920 degil')
if '/*SCENES*/' not in eng: hata.append('engine.html: /*SCENES*/ yeri yok (build.py sahneleri ekleyemez)')
doc = oku('skills', 'reels-video-maker', 'references', 'sahneler.md')
ornek = ''.join(oku(f) for f in glob.glob(os.path.join(K, 'examples', '*', 'cfg.js')))
for f in sorted(glob.glob(os.path.join(K, 'assets', 'scenes', '*.js'))):
    tur, s = os.path.basename(f)[:-3], open(f, encoding='utf-8').read()
    if not re.fullmatch(r'[a-z]+', tur): hata.append(f'{tur}.js: ad yalniz kucuk harf a-z olmali')
    tanim = set(re.findall(r'\b(?:SCENES|FIT)\.(\w+)\s*=', s))
    if tanim != {tur}: hata.append(f'{tur}.js: yalniz SCENES.{tur} (ve FIT.{tur}) tanimlamali, bulunan: {sorted(tanim)}')
    for m in sorted(set(re.findall(YASAK, s))): hata.append(f'{tur}.js: yasak "{m}" (animasyon yalniz t ile hesaplanir)')
    if f'| `{tur}` |' not in doc: hata.append(f'{tur}: sahneler.md tablosunda yok')
    if tur not in ORNEKSIZ and not re.search(rf"type\s*:\s*['\"]{tur}['\"]", ornek):
        hata.append(f'{tur}: examples/*/cfg.js icinde ornek yok (gorsel regresyon kapsamaz)')
print('\n'.join('!! ' + h for h in hata) or 'sahne: ok')
sys.exit(bool(hata))
