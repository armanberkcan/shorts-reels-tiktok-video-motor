# python tests/test_probe.py -> probe.js on tests/probe (estimated timing): hook punch2 pulled to >= 0.8 s, record row and
# lock pwLabel fit without sigmiyor, and the tag/robot overlap, 3-line robot label and shrunken cta line are warned
import os, re, shutil, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
with tempfile.TemporaryDirectory() as d:
    for f in ('cfg.js', 'script.txt'): shutil.copyfile(os.path.join(K, 'tests', 'probe', f), os.path.join(d, f))
    run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8')
    run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
    run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr
assert r.returncode == 0 and 'sigmiyor' not in o, o  # record row / pwLabel shrink to fit
p2 = float(re.search(r'gorunme: sahne 0 \(hook\):.* p2 ([\d.]+)', o).group(1)); assert p2 >= 0.8, o
assert 'p2 bitime' not in o, o
for w in ('sahne 3 (robot): tag ile robot cakisiyor', 'sahne 3 (robot): kutu 0', "sahne 4 (cta): satir 1"):
    assert f'UYARI: {w}' in o, (w, o)
assert len(re.findall(r'^gorunme: ', o, re.M)) == 5, o
print('probe: ok')
