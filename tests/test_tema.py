# python tests/test_tema.py -> theme contract + merge order (engine default < CFG.tema < CFG.theme) + easing token.
# Static: every assets/themes/<ad>.js defines only THEMES.<ad>, all 18 HyperFrames tokens, and only tokens the engine declares.
# Browser: builds a page with tema:'neon' + theme override, reads computed CSS variables; unknown tema must stop with an error.
import glob, json, os, re, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
oku = lambda p: open(p, encoding='utf-8').read()
HF = ('bg fg muted surface border brand accent accent-2 font-display font-body font-mono radius space-1 space-2 space-3 '
      'dur-beat ease-standard ease-emphasis').split()
eng = oku(os.path.join(K, 'assets', 'engine.html'))
izinli = set(re.findall(r'--([\w-]+):', eng.split('</style>')[0])) | {'ease-standard', 'ease-emphasis'}
hata = []
temalar = sorted(glob.glob(os.path.join(K, 'assets', 'themes', '*.js')))
if len(temalar) < 3: hata.append('en az 3 tema bekleniyor')
for f in temalar:
    ad, s = os.path.basename(f)[:-3], oku(f)
    if set(re.findall(r'THEMES\.(\w+)\s*=', s)) != {ad}: hata.append(f'{ad}.js: yalniz THEMES.{ad} tanimlamali')
    if 'HyperFrames' not in s or 'Apache' not in s: hata.append(f'{ad}.js: lisans notu yok')
    k = set(re.findall(r'["\']?([\w-]+)["\']?\s*:\s*["\']', s.split('=', 1)[1]))
    if set(HF) - k: hata.append(f'{ad}.js: eksik token {sorted(set(HF) - k)}')
    if k - izinli: hata.append(f'{ad}.js: motorda olmayan token {sorted(k - izinli)}')

JS = r'''const { chromium } = require('playwright-core'); const path = require('path'), { pathToFileURL } = require('url');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const out = {};
  for (const d of process.argv.slice(2)) { const pg = await b.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(pathToFileURL(path.resolve(d, 'index.html')).href);
    out[path.basename(d)] = errs.length ? { err: errs[0] } : await pg.evaluate(() => { const v = k => getComputedStyle(document.documentElement).getPropertyValue('--' + k).trim();
      return { bg: v('bg'), brand: v('brand'), a: v('a'), y: v('y'), capHi: v('cap-hi-bg'), ok: v('ok'), beat: BEAT, e5: eo(.5), lin: bez('cubic-bezier(0,0,1,1)')(.3), col: SC[0].color, tcol: SC[0].titleColor } }); }
  console.log(JSON.stringify(out)); await b.close(); })();'''
with tempfile.TemporaryDirectory() as t:
    cfgs = {'neon': "tema:'neon',theme:{brand:'#123456'},", 'yok': "tema:'yok',", 'temasiz': ''}
    for ad, ek in cfgs.items():
        d = os.path.join(t, ad); os.makedirs(d)
        open(os.path.join(d, 'words.js'), 'w', encoding='utf-8').write('const WORDS=[["Selam",0,.5]];const DUR=1;')
        open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write('const CFG={' + ek + "dur:DUR,words:WORDS,scenes:[{type:'hook',punchFrom:'Selam',punch1:'A',punch2:'B',color:'#FFE14A',titleColor:'#5b6cff'}]};")
        subprocess.run([sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html')], check=True)
    js = os.path.join(t, 't.js'); open(js, 'w', encoding='utf-8').write(JS)
    r = subprocess.run(['node', js, *[os.path.join(t, a) for a in cfgs]], capture_output=True, text=True, encoding='utf-8',
                       env={**os.environ, 'NODE_PATH': os.path.join(K, 'node_modules')})
    if r.returncode: sys.exit('HATA node: ' + r.stderr[-600:])
    o = json.loads(r.stdout)
    if 'err' in o['neon'] or 'err' in o['temasiz']: sys.exit(f'HATA sayfa: {o}')
    n, z, y = o['neon'], o['temasiz'], o['yok']
    neon = oku(os.path.join(K, 'assets', 'themes', 'neon.js'))
    bek = lambda k: re.search(r"""(?<![\w-])["']?""" + re.escape(k) + r"""["']?:\s*'([^']*)'""", neon).group(1)
    checks = [
        (n['brand'] == '#123456', 'cfg.theme tema ustune yazmali (brand)'),
        (n['a'] == '#123456', '--a, --brand\'dan turemeli'),
        (n['bg'] == bek('bg'), 'tema motor varsayilaninin ustune yazmali (bg)'),
        (n['y'] == bek('y') and n['capHi'] == bek('cap-hi-bg'), 'altyazi vurgusu temadan gelmeli (--y, --cap-hi-bg)'),
        (n['ok'] == '#25d366', 'temada olmayan token motor varsayilaninda kalmali (ok)'),
        (abs(n['beat'] - .3 / .38) < 1e-9, 'dur-beat -> BEAT'),
        (abs(n['e5'] - 0.5) > 0.05 and n['e5'] != z['e5'], 'ease-standard eo egrisini degistirmeli'),
        (abs(n['lin'] - .3) < 1e-6, 'bez: dogrusal egri'),
        (n['col'] == 'var(--y)' and n['tcol'] == '#5b6cff', 'temada palet rengi token olmali, diger hex override kalmali'),
        (z['col'] == '#FFE14A', 'temasiz cfg rengi aynen kalmali'),
        (z['beat'] == 1 and z['e5'] == 1 - .5 ** 3 and z['bg'] == '#07060f', 'temasiz = motor varsayilani'),
        ('tema bulunamadi' in y.get('err', ''), 'bilinmeyen tema hata vermeli'),
    ]
    hata += [m for ok, m in checks if not ok]
print('\n'.join('!! ' + h for h in hata) or 'tema: ok')
sys.exit(bool(hata))
