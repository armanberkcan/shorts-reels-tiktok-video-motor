# python tests/test_uc.py -> optional 3D (three.js) support: build.py inlines three.js only for 3D scene types,
# film.js renders WebGL headless on the CPU (SwiftShader) and the same t gives the same frame (parallel chunks must match).
# Fixture page = a minimal t-driven three.js scene; every examples/ cfg that uses a 3D type is checked the same way.
import json, os, re, shutil, subprocess, sys, tempfile, time
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
A = os.path.join(K, 'assets')
hata = []

def node(*a):
    r = subprocess.run(['node', os.path.join(K, 'scripts', 'film.js'), *a], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: hata.append(f'film.js {a[1]}: {r.stderr.strip()[-400:]}')
    return r.returncode == 0

def ayni_t(d, ad, t1, t2):
    # t1, t2, t1 again: frame 0 == frame 2 (determinism), frame 0 != frame 1 (WebGL really draws and moves)
    t0 = time.time()
    if not node(d, 'shots', f'{t1},{t2},{t1}'): return
    s = [open(os.path.join(d, f'shot_{i}.jpg'), 'rb').read() for i in range(3)]
    if s[0] != s[2]: hata.append(f'{ad}: ayni t ({t1}) iki kez farkli kare verdi (deterministik degil)')
    if s[0] == s[1]: hata.append(f'{ad}: t={t1} ve t={t2} ayni kare (WebGL cizmiyor ya da hareket yok)')
    print(f'{ad}: 3 kare {time.time() - t0:.1f} sn (tarayici acilisi dahil)')

with tempfile.TemporaryDirectory() as tmp:
    # 1) optional: a cfg without a 3D type gets no three.js (current pipeline unchanged)
    shutil.copyfile(os.path.join(K, 'examples', 'robot', 'cfg.js'), os.path.join(tmp, 'cfg.js'))
    subprocess.run([sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(tmp, 'index.html')], check=True)
    if 'var THREE' in open(os.path.join(tmp, 'index.html'), encoding='utf-8').read(): hata.append('build.py: 3B turu olmayan cfg icin three.js eklendi')

    # 2) fixture: WebGL + determinism with the real film.js launch flags
    three = open(os.path.join(A, 'vendor', 'three.min.js'), encoding='utf-8').read()
    open(os.path.join(tmp, 'index.html'), 'w', encoding='utf-8').write(
        '<!DOCTYPE html><html><body style="margin:0;background:#07060f">'
        f'<script id="three">{three}</script><script>'
        "const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(1080,1920);document.body.appendChild(r.domElement);"
        "const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1080/1920,.1,100),m=new THREE.Mesh(new THREE.IcosahedronGeometry(1.4,1),new THREE.MeshStandardMaterial({color:0x22e1ff,flatShading:true}));"
        "sc.add(m,new THREE.AmbientLight(0xffffff,.4));const l=new THREE.DirectionalLight(0x9b6bff,2.5);l.position.set(3,4,5);sc.add(l);"
        "window.render=t=>{m.rotation.set(.3*Math.sin(t*.5),t*.8,0);cam.position.set(Math.sin(t*.4),0,9-t);cam.lookAt(0,0,0);r.render(sc,cam)};render(0);"
        '</script></body></html>')
    ayni_t(tmp, 'fixture', 1.3, 0.4)

    # 3) real 3D scene types used in examples/ (estimated timing, a moment 1 s into each 3D scene)
    uc = {os.path.basename(f)[:-3] for f in os.listdir(os.path.join(A, 'scenes'))
          if 'THREE.' in open(os.path.join(A, 'scenes', f), encoding='utf-8').read()}
    for ex in sorted(os.listdir(os.path.join(K, 'examples'))):
        cfg = open(os.path.join(K, 'examples', ex, 'cfg.js'), encoding='utf-8').read()
        if not uc & set(re.findall(r"type\s*:\s*['\"](\w+)['\"]", cfg)): continue
        d = os.path.join(tmp, ex); os.makedirs(d)
        for f in ('cfg.js', 'script.txt'): shutil.copyfile(os.path.join(K, 'examples', ex, f), os.path.join(d, f))
        subprocess.run([sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html')], check=True)
        subprocess.run([sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est'], check=True, capture_output=True)
        js = os.path.join(tmp, 'zaman.js')
        open(js, 'w', encoding='utf-8').write(  # t0 of every 3D scene, read from the built page
            "const{chromium}=require(process.argv[3]);(async()=>{const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});"
            "const p=await b.newPage();await p.goto(require('url').pathToFileURL(process.argv[2]).href);"
            "console.log(JSON.stringify(await p.evaluate(u=>SC.filter(s=>u.includes(s.type)).map(s=>s.t0),JSON.parse(process.argv[4]))));await b.close()})()")
        out = subprocess.run(['node', js, os.path.join(d, 'index.html'), os.path.join(K, 'node_modules', 'playwright-core'), '["' + '","'.join(sorted(uc)) + '"]'],
                             capture_output=True, text=True, encoding='utf-8')
        for t0 in json.loads(out.stdout.strip() or '[]'):
            ayni_t(d, f'{ex} t0={t0:.2f}', round(t0 + 1, 3), round(t0 + .4, 3))

print('\n'.join('!! ' + h for h in hata) or 'uc: ok')
sys.exit(bool(hata))
