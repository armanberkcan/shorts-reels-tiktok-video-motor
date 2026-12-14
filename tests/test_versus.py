# python tests/test_versus.py -> versus without icon draws no icon box; default stamp (under the labels) is clear;
# a stamp over a bar value is warned by probe
import os, shutil, subprocess, sys, tempfile
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
HOOK = "{type:'hook',punchFrom:'robot',punch1:'ROBOT',punch2:'GELİYOR',punch2At:'geliyor'}"
VS = ("{type:'versus',from:'Kayıt',chip:'TEST',bars:[{label:'A',value:80,color:'#2ee6c5',at:'şimdi'},"
      "{label:'B',value:40,color:'#ffb020',at:'sonuç'}],stamp:'DAMGA',stampAt:'hazır'%s}")
CTA = "{type:'cta',from:'Sen$',lines:[{text:'Sen bu',at:'Sen$',top:480,size:84}],pill:'YORUMLARA YAZ',pillAt:'okuyabildin'}"
run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8')

def probe(scenes):
    with tempfile.TemporaryDirectory() as d:
        shutil.copyfile(os.path.join(K, 'tests', 'probe', 'script.txt'), os.path.join(d, 'script.txt'))
        open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write('const CFG={dur:DUR,words:WORDS,scenes:[\n' + ',\n'.join(scenes) + ']};\n')
        run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
        html = open(os.path.join(d, 'index.html'), encoding='utf-8').read()
        run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
        r = run('node', os.path.join(K, 'scripts', 'probe.js'), d)
        return r.returncode, r.stdout + r.stderr, html

rc, o, html = probe([HOOK, VS % '', CTA])
assert rc == 0 and 'id="s1_ic' not in html and 'ile deger' not in o, o
rc, o, _ = probe([HOOK, VS % ',stampX:300,stampY:400', CTA])
assert rc == 0 and 'UYARI: sahne 1 (versus): stamp ile deger 0 cakisiyor' in o, o
print('versus: ok')
