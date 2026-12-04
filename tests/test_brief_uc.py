# python tests/test_brief_uc.py -> brief.py edge cases (QA 2026-12-04): sure 0 rejected, list values give a HATA line not a
# traceback, blank kanca = None, BOM brief.json accepted, Turkish error text survives on stderr (UTF-8).
import json, os, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
B = os.path.join(os.path.dirname(__file__), '..', 'scripts', 'brief.py')
Z = {'konu': 'a', 'mesaj': 'b', 'amac': 'bilgilendir', 'kitle': 'c', 'platform': 'reels'}

def calis(icerik):
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'brief.json'); open(f, 'wb').write(icerik)
        r = subprocess.run([sys.executable, B, f], capture_output=True, text=True, encoding='utf-8', errors='replace')
    return r.returncode, r.stdout, r.stderr

kal = 0
def bekle(ad, kosul, ayrinti):
    global kal
    if not kosul: kal += 1; print('KALDI', ad, (ayrinti or '')[-160:].replace(chr(10), ' '))
js = lambda c: json.dumps(c).encode('utf-8')
k, o, e = calis(js({**Z, 'sure': 0})); bekle('sure 0 reddedilmeli (sessizce varsayilana donuyor)', k == 2 and 'sure' in e, o + e)
for ad, c in (('sure liste', {**Z, 'sure': [30]}), ('platform liste', {**Z, 'platform': ['reels']}), ('ust duzey liste', [Z])):
    k, o, e = calis(js(c)); bekle(ad + ': HATA satiri, traceback degil', k == 2 and e.startswith('HATA:'), e)
k, o, e = calis(js({**Z, 'kanca': '   '})); bekle('bosluk kanca None olmali (skill oneri yazsin)', k == 0 and json.loads(o)['kanca'] is None, o + e)
k, o, e = calis(b'\xef\xbb\xbf' + js(Z)); bekle('BOM li brief.json kabul edilmeli', k == 0, e)
k, o, e = calis(js({**Z, 'ton': 'şaşkınlık'}).replace(b'\u015f', 'ş'.encode()))
bekle('HATA mesaji UTF-8 (stderr yeniden kodlanmali)', 'ş' in e or k == 0, e)
print('qa_brief_uc:', 'ok' if not kal else f'{kal} kaldi')
