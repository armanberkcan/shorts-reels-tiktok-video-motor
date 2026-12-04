# python tests/test_cta_pillsiz.py -> cta without pill/pillAt renders (IYILESTIRME 2026-11-23: "word not found: undefined")
import os, re, shutil, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
with tempfile.TemporaryDirectory() as d:
    shutil.copyfile(os.path.join(K, 'tests', 'probe', 'script.txt'), os.path.join(d, 'script.txt'))
    cfg = open(os.path.join(K, 'tests', 'probe', 'cfg.js'), encoding='utf-8').read()
    yeni = re.sub(r",pill:'[^']*',pillAt:'[^']*'", '', cfg)
    assert yeni != cfg, 'tests/probe/cfg.js cta pill alanı bulunamadı'
    open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write(yeni)
    run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8')
    run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
    run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr
assert r.returncode == 0 and 'not found' not in o and 'sahne 4 (cta)' in o, o
print('cta_pillsiz: ok')
