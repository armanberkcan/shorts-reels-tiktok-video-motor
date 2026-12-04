# usage: build.py <out.html>  -> assets/engine.html with /*SCENES*/ replaced by assets/scenes/*.js and /*THEMES*/ by
# assets/themes/*.js (sorted), /*PLATFORMS*/ by assets/platformlar.json. One self-contained index.html per video dir: scenes and themes are separate only in the source.
import glob, os, sys
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
src = open(os.path.join(A, 'engine.html'), encoding='utf-8').read()
for mark, sub in (('/*SCENES*/', 'scenes'), ('/*THEMES*/', 'themes')):
    parts = [f'// ---- {sub}/{os.path.basename(f)}\n' + open(f, encoding='utf-8').read().rstrip('\n')
             for f in sorted(glob.glob(os.path.join(A, sub, '*.js')))]
    if mark in src:
        src = src.replace(mark, '\n'.join(parts), 1)
# platform table (safe zone, caption top, duration limits) -> one JS object; also read by brief.py
src = src.replace('/*PLATFORMS*/', open(os.path.join(A, 'platformlar.json'), encoding='utf-8').read().strip(), 1)
open(sys.argv[1], 'w', encoding='utf-8', newline='\n').write(src)
