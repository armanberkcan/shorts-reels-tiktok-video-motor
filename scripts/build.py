# usage: build.py <out.html>  -> assets/engine.html with /*SCENES*/ replaced by assets/scenes/*.js and /*THEMES*/ by
# assets/themes/*.js (sorted), /*PLATFORMS*/ by assets/platformlar.json. One self-contained index.html per video dir: scenes and themes are separate only in the source.
import glob, os, re, sys
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
src = open(os.path.join(A, 'engine.html'), encoding='utf-8').read()
for mark, sub in (('/*SCENES*/', 'scenes'), ('/*THEMES*/', 'themes')):
    parts = [f'// ---- {sub}/{os.path.basename(f)}\n' + open(f, encoding='utf-8').read().rstrip('\n')
             for f in sorted(glob.glob(os.path.join(A, sub, '*.js')))]
    if mark in src:
        src = src.replace(mark, '\n'.join(parts), 1)
# platform table (safe zone, caption top, duration limits) -> one JS object; also read by brief.py
src = src.replace('/*PLATFORMS*/', open(os.path.join(A, 'platformlar.json'), encoding='utf-8').read().strip(), 1)
# optional 3D: three.js (assets/vendor) is inlined only when the video's cfg.js uses a scene type whose file uses THREE
cfg = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), 'cfg.js')
used = set(re.findall(r"type\s*:\s*['\"](\w+)['\"]", open(cfg, encoding='utf-8').read())) if os.path.isfile(cfg) else set()
sahne = lambda t: os.path.join(A, 'scenes', t + '.js')
uc = any(os.path.isfile(sahne(t)) and 'THREE.' in open(sahne(t), encoding='utf-8').read() for t in used)
src = src.replace('/*THREE*/', open(os.path.join(A, 'vendor', 'three.min.js'), encoding='utf-8').read() if uc else '', 1)
open(sys.argv[1], 'w', encoding='utf-8', newline='\n').write(src)
