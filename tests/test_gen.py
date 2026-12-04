# python tests/test_gen.py  -> gen.py: est speed (~15.3 chars/s) + sentence pause and real DUR = audio + 0.5 s on a frame
import json,os,re,subprocess,sys,tempfile
G=os.path.join(os.path.dirname(__file__),'..','scripts','gen.py')
with tempfile.TemporaryDirectory() as d:
    txt='[excited] '+' '.join(['Merhaba dünya, bu bir deneme cümlesi.']*10)
    open(f'{d}/script.txt','w',encoding='utf-8').write(txt)
    run=lambda *a:subprocess.run([sys.executable,G,d,*a],check=True,capture_output=True)
    js=lambda:open(f'{d}/words.js',encoding='utf-8').read()
    run('est');W=json.loads(re.search(r'WORDS=(.*?);const',js()).group(1));end=W[-1][2]
    n=len(' '.join(re.sub(r'\[[^\]]*\]','',txt).split()));assert abs(end/(n/15.3)-1)<0.1,end
    i=next(i for i,w in enumerate(W) if w[0].endswith('.'));assert abs(W[i+1][1]-W[i][2]-0.35)<0.002  # pause after a sentence
    run('est','20');assert float(re.search(r'DUR=([\d.]+)',js()).group(1))<end+0.7
    json.dump([{'text':'[x]','start':0,'end':.1},{'text':'Selam','start':.1,'end':.6}],open(f'{d}/words.json','w'))
    run('real','10.01');assert 'DUR=10.533;' in js() and '[x]' not in js(),js()
    run('real');assert 'DUR=1.3;' in js()
print('ok')
