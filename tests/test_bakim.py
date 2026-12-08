# python tests/test_bakim.py -> bakım regresyonları (Parça 1): (1) eski cfg'deki from:'X#2' (önceki sahnenin from'undan sayar,
# 05 videosu) açılır ama probe UYARI verir; yanlış from (# yok ya da sonuç önceki sahnenin son anahtarından önce) hata, probe rc!=0; (2) probe quad() üst kabın scale'ini de hesaba katar (sahne girişte 1.08 büyür):
# döndürülmüş + ölçeklenmiş öğede köşelerin dış kutusu getBoundingClientRect ile aynı.
import json, os, re, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
quad = re.search(r'^ window\.quad=.*$', open(os.path.join(K, 'scripts', 'probe.js'), encoding='utf-8').read(), re.M).group(0)
JS = r'''const { chromium } = require('playwright-core'); const path = require('path'), { pathToFileURL } = require('url');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto(pathToFileURL(path.resolve(process.argv[2], 'index.html')).href);
  const i0 = errs.length ? null : await pg.evaluate(() => [SC[2].i0, FROM_WARN.length]);
  const q = await pg.evaluate(src => { eval(src);
    const o = document.createElement('div'); o.style.cssText = 'position:absolute;left:100px;top:300px;transform:scale(1.08)';
    o.innerHTML = '<div style="width:300px;height:80px;transform:rotate(-8deg)"></div>'; document.body.appendChild(o);
    const e = o.firstChild, r = e.getBoundingClientRect(), P = quad(e), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    return Math.max(Math.abs(Math.min(...xs) - r.left), Math.abs(Math.max(...xs) - r.right), Math.abs(Math.min(...ys) - r.top), Math.abs(Math.max(...ys) - r.bottom)) }, process.argv[3]);
  console.log(JSON.stringify({ errs, i0, q })); await b.close(); })();'''
with tempfile.TemporaryDirectory() as d:
    W = [['Selam', 0, .5], ['Bir', .6, 1], ['ücretsiz', 1.1, 1.5], ['giriş.', 1.6, 2], ['İki', 2.1, 2.5], ['Üç', 2.6, 3], ['Ücretsiz', 3.1, 3.5], ['plan.', 3.6, 4]]
    open(os.path.join(d, 'words.js'), 'w', encoding='utf-8').write(f'const WORDS={json.dumps(W, ensure_ascii=False)};const DUR=4.2;')
    it = lambda a: f"{{icon:'doc',title:'{a}',sub:'x',at:'{a}'}}"
    def cfg(fr):
        open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write(
            "const CFG={dur:DUR,words:WORDS,scenes:[{type:'hook',punchFrom:'Selam',punch1:'A',punch2:'B'},"
            f"{{type:'list',from:'Bir',items:[{it('Bir')},{it('İki')},{it('Üç')}]}},"
            f"{{type:'hook',from:'{fr}',punchFrom:'plan',punch1:'C',punch2:'D'}}]}};")
    probe = lambda: subprocess.run(['node', os.path.join(K, 'scripts', 'probe.js'), d], capture_output=True, text=True, encoding='utf-8')
    subprocess.run([sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html')], check=True)
    for fr in ('giriş', 'giriş#1'):  # wrong from: matches only inside the list scene -> must stay an error
        cfg(fr); pr = probe()
        assert pr.returncode != 0 and 'bulunamadi' in pr.stdout + pr.stderr, (f"yanlis from:'{fr}' sessiz gecti", pr.stdout[-400:])
    cfg('Ücretsiz#2'); pr = probe()
    assert pr.returncode == 0 and "UYARI: sahne 2 (hook) from:'Ücretsiz#2' eski sayimla" in pr.stdout, ('eski sayim acilmadi ya da UYARI yok', pr.stdout[-400:], pr.stderr[-300:])
    js = os.path.join(d, 't.js'); open(js, 'w', encoding='utf-8').write(JS)
    r = subprocess.run(['node', js, d, quad], capture_output=True, text=True, encoding='utf-8', env={**os.environ, 'NODE_PATH': os.path.join(K, 'node_modules')})
    assert r.returncode == 0, r.stderr[-600:]
    o = json.loads(r.stdout)
assert not o['errs'] and o['i0'] == [6, 1], ("from:'Ücretsiz#2' eski sayımla açılmadı", o)
assert o['q'] < 1, ('quad ust kabin scale/rotate donusumunu kaciriyor (px fark)', o)
print('bakim: ok')
