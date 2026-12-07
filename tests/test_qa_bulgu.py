# python tests/test_qa_bulgu.py -> QA Orta bulgusu regresyonu, tests/qa (sentetik): (1) %75 altına küçülen record satırı ve
# lock pwLabel UYARI alır (eskiden %39'da sessizdi), cta pill de (eskiden else dalında atlanıyordu); (2) robotun ayaklarından açıkça uzak döndürülmüş tag "cakisiyor" sayılmaz
import os, re, shutil, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
with tempfile.TemporaryDirectory() as d:
    for f in ('cfg.js', 'script.txt'): shutil.copyfile(os.path.join(K, 'tests', 'qa', f), os.path.join(d, f))
    run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8')
    run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
    run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
    r = run('node', os.path.join(K, 'scripts', 'probe.js'), d); o = r.stdout + r.stderr
assert r.returncode == 0 and 'sigmiyor' not in o, o
assert re.search(r"UYARI: sahne 1 \(record\): row1 istenen puntonun %\d+'ine kuculdu", o), ('record row1 kucuk ama UYARI yok', o)
assert re.search(r"UYARI: sahne 2 \(lock\): pwLabel istenen puntonun %\d+'ine kuculdu", o), ('lock pwLabel kucuk ama UYARI yok', o)
assert re.search(r"UYARI: sahne 4 \(cta\): pill istenen puntonun %\d+'ine kuculdu", o), ('cta pill kucuk ama UYARI yok', o)  # QA 2026-12-05 Dusuk
assert re.search(r'^gorunme: sahne 3 \(robot\):.* tg ', o, re.M), ('robot sahnesi/tag olculmedi', o)  # yoksa alttaki kontrol bos gecer
assert 'tag ile robot cakisiyor' not in o, ('dondurulmus tag dis kutuyla olculuyor (yanlis cakisma)', o)
print('qa_bulgu: ok')
