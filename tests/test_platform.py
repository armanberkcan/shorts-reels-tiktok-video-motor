# python tests/test_platform.py -> CFG.platform changes the engine: caption top from assets/platformlar.json, scene layer shrinks
# above it, probe errors on elements below the safe zone / over the caption and warns on duration over the platform limit; unknown platform -> error.
# CFG.dil:'en' -> html lang en and English words match (I/i lower-case the English way); no platform -> default caption top.
import json, os, re, shutil, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
P = {k: v for k, v in json.load(open(os.path.join(K, 'assets', 'platformlar.json'), encoding='utf-8')).items() if k[0] != '_'}
run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8', cwd=K)  # cwd: node -e finds playwright-core

def hazirla(d, ek, script=None):
    cfg = open(os.path.join(K, 'tests', 'probe', 'cfg.js'), encoding='utf-8').read().replace('const CFG={', 'const CFG={' + ek, 1)
    open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write(cfg)
    if script: open(os.path.join(d, 'script.txt'), 'w', encoding='utf-8').write(script)
    else: shutil.copyfile(os.path.join(K, 'tests', 'probe', 'script.txt'), os.path.join(d, 'script.txt'))
    run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
    run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); return r.returncode, r.stdout + r.stderr

with tempfile.TemporaryDirectory() as d:
    k, o = hazirla(d, "platform:'tiktok',")
    assert k == 0 and 'sigmiyor' not in o and 'cakisiyor (TikTok)' not in o, o  # scene layer shrinks above the higher caption
    f = os.path.join(d, 'cfg.js'); c = open(f, encoding='utf-8').read(); open(f, 'w', encoding='utf-8').write(c.replace('tagY:1100', 'tagY:1450'))
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr  # tag pushed into the caption: error, not a warning
    assert r.returncode == 1 and re.search(r"sahne 3 \(robot\): tg (alt yaziyla cakisiyor|platform alt guvenli siniri asiyor) .*TikTok", o), o
    js = open(os.path.join(d, 'words.js'), encoding='utf-8').read()
    open(os.path.join(d, 'words.js'), 'w', encoding='utf-8').write(re.sub(r'DUR=[\d.]+', 'DUR=75', js))  # longer than the TikTok limit
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr
    assert f"UYARI: video 75 sn, TikTok siniri {P['tiktok']['sureMax']} sn" in o, o
    k, o = hazirla(d, "platform:'vine',")
    assert k == 1 and "platform bulunamadi: 'vine'" in o, o
    k, o = hazirla(d, '')
    assert k == 0 and 'guvenli' not in o and 'siniri' not in o, o  # no platform -> no platform checks
    # caption top per platform, read from the page
    cap = lambda: run('node', '-e', "const {chromium}=require('playwright-core');(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage();"
                      "await p.goto(require('url').pathToFileURL(process.argv[1]).href);console.log(await p.evaluate(()=>document.getElementById('cap').offsetTop+' '+document.documentElement.lang));await b.close()})()",
                      os.path.join(d, 'index.html')).stdout.split()
    assert cap() == ['1335', 'tr'], cap()
    hazirla(d, "platform:'tiktok',dil:'en',", "[excited] It is IBM time. [curious] Is it real? Indeed, it is. Would you buy it?")
    open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write(
        "const CFG={dur:DUR,words:WORDS,platform:'tiktok',dil:'en',scenes:[{type:'hook',punchFrom:'IBM',punch1:'IBM',punch2:'TIME',punch2At:'time'},"
        "{type:'cta',from:'indeed',lines:[{text:'Would you buy it?',at:'would',top:700,size:110}]}]};")
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr
    assert r.returncode == 0, o
    assert cap() == [str(P['tiktok']['capTop']), 'en'], cap()
print('platform: ok')
