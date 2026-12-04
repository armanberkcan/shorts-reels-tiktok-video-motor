# usage: brief.py <brief.json>  -> answers of the skill's 7 questions -> checked, defaults filled, printed as JSON:
#   {"cfg": "platform:'tiktok',dil:'tr',tema:'neon'", "sure": 25, "karakter": 382, ...}; exit 2 + message on a bad answer.
# Questions 1-4 (konu+mesaj, amac, kitle, platform) are required; 5-7 (ton, kanca, cta, ses, gorsel) get defaults.
import glob, json, os, sys
sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')  # Turkish error text on a cp1254 console
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
PLATFORM = {k: v for k, v in json.load(open(os.path.join(A, 'platformlar.json'), encoding='utf-8')).items() if not k.startswith('_')}
TEMA = sorted(os.path.basename(f)[:-3] for f in glob.glob(os.path.join(A, 'themes', '*.js')))
SECIM = {'amac': ['bilgilendir', 'guven', 'satis', 'takip'], 'dil': ['tr', 'en'],
         'ton': ['merak', 'saskinlik', 'ciddi', 'heyecan', 'sakin'], 'cta': ['takip', 'kaydet', 'yorum', 'link', 'yok'],
         'ses': ['elevenlabs', 'mp3', 'yok']}
VARSAYILAN = {'dil': 'tr', 'ton': 'merak', 'cta': 'yorum', 'ses': 'elevenlabs', 'kanca': None}  # kanca None = skill proposes, user approves
TON_TEMA = {'ciddi': 'haber', 'sakin': 'sade', 'merak': 'neon', 'heyecan': 'neon'}  # saskinlik -> engine default look
KAR_SN = 15.3  # spoken chars/s, same constant as gen.py est (Turkish ElevenLabs v4)

def coz(c):
    if not isinstance(c, dict): raise ValueError('brief.json bir JSON nesnesi olmali ({"konu": ...}), liste degil')
    for k, v in c.items():
        if isinstance(v, (list, dict)): raise ValueError(f"{k} tek deger olmali, liste/nesne degil: {json.dumps(v, ensure_ascii=False)}")
    c = {k: v for k, v in c.items() if v is not None and not (isinstance(v, str) and not v.strip())}  # blank answer = not given
    eksik = [k for k in ('konu', 'mesaj', 'amac', 'kitle', 'platform') if not str(c.get(k) or '').strip()]
    if eksik: raise ValueError('zorunlu cevap eksik: ' + ', '.join(eksik))
    r = {**VARSAYILAN, **c}
    if r['platform'] not in PLATFORM: raise ValueError(f"platform '{r['platform']}' yok (var olanlar: {', '.join(PLATFORM)})")
    for k, sec in SECIM.items():
        if r[k] not in sec: raise ValueError(f"{k} '{r[k]}' gecersiz (secenekler: {', '.join(sec)})")
    p = PLATFORM[r['platform']]
    try: r['sure'] = int(r.get('sure', p['sureVarsayilan']))  # 0 is an answer (rejected below), not "use the default"
    except (TypeError, ValueError): raise ValueError(f"sure '{r['sure']}' sayi olmali (saniye)")
    if not 10 <= r['sure'] <= p['sureMax']: raise ValueError(f"sure {r['sure']} sn, {p['ad']} icin 10-{p['sureMax']} sn")
    r['tema'] = None if r.get('tema') == 'varsayilan' else r.get('tema', TON_TEMA.get(r['ton']))  # 'varsayilan' = engine look
    if r['tema'] is not None and r['tema'] not in TEMA: raise ValueError(f"tema '{r['tema']}' yok (var olanlar: {', '.join(TEMA)})")
    r['karakter'] = round(r['sure'] * KAR_SN)  # script length budget (tags excluded)
    r['cfg'] = ','.join(f"{k}:'{r[k]}'" for k in ('platform', 'dil', 'tema') if r[k])  # goes right after const CFG={dur:DUR,words:WORDS,
    return r

if __name__ == '__main__':
    try: print(json.dumps(coz(json.load(open(sys.argv[1], encoding='utf-8-sig'))), ensure_ascii=False, indent=1))
    except ValueError as e: print('HATA: ' + str(e), file=sys.stderr); sys.exit(2)
