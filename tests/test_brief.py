# python tests/test_brief.py -> brief.py: answers -> cfg fields + defaults (platform duration, tema from ton, dil tr);
# missing required answer, unknown platform/tema, duration over the platform limit -> exit 2 with a message
import json, os, subprocess, sys, tempfile
B = os.path.join(os.path.dirname(__file__), '..', 'scripts', 'brief.py')
ZORUNLU = {'konu': 'Ev robotu', 'mesaj': 'Robotu bazen uzaktan insan yonetir', 'amac': 'bilgilendir', 'kitle': 'teknoloji meraklisi'}

def calis(c):
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'brief.json'); json.dump(c, open(f, 'w', encoding='utf-8'))
        r = subprocess.run([sys.executable, B, f], capture_output=True, text=True, encoding='utf-8')
    return r.returncode, (json.loads(r.stdout) if r.returncode == 0 else r.stderr)

k, r = calis({**ZORUNLU, 'platform': 'tiktok'})
assert k == 0 and r['sure'] == 25 and r['dil'] == 'tr' and r['tema'] == 'neon' and r['cta'] == 'yorum' and r['kanca'] is None, r
assert r['cfg'] == "platform:'tiktok',dil:'tr',tema:'neon'" and r['karakter'] == round(25 * 15.3), r
k, r = calis({**ZORUNLU, 'platform': 'reels', 'dil': 'en', 'ton': 'ciddi', 'sure': 40})
assert k == 0 and r['cfg'] == "platform:'reels',dil:'en',tema:'haber'" and r['sure'] == 40, r
k, r = calis({**ZORUNLU, 'platform': 'shorts', 'ton': 'saskinlik'})
assert k == 0 and r['cfg'] == "platform:'shorts',dil:'tr'", r  # no tema -> engine default look
k, r = calis({**ZORUNLU, 'platform': 'reels', 'tema': 'varsayilan', 'ton': 'ciddi'})
assert k == 0 and r['tema'] is None, r
for c, msg in (({**ZORUNLU, 'kitle': ' ', 'platform': 'reels'}, 'kitle'), ({**ZORUNLU, 'platform': 'vine'}, 'platform'),
               ({**ZORUNLU, 'platform': 'shorts', 'sure': 200}, 'sure'), ({**ZORUNLU, 'platform': 'reels', 'tema': 'pembe'}, 'tema'),
               ({**ZORUNLU, 'platform': '_not'}, 'platform'), ({**ZORUNLU, 'platform': 'reels', 'dil': 'de'}, 'dil')):
    k, r = calis(c); assert k == 2 and msg in r, (c, k, r)
print('brief: ok')
