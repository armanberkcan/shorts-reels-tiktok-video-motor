# python tests/test_kapak.py -> scripts/kapak.sh on examples/robot (default look and tema 'haber'; badge = local brand (REELS_MARKA) + series table (+ REELS_SERILER / seriler.local.json), missing parts dropped, none -> 'rozet: yok'): kapak.jpg is 1080x1920 JPEG <8 MB;
# instagram.md without "## Kapak metni" text -> error, no kapak.jpg. Brand robot (REELS_ROBOT): generated PNG -> 'robot: var'; empty, missing or non-PNG path -> cover without robot.
# Safe-zone fit is asserted inside film.js (kapak mode).
import os, shutil, subprocess, sys
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
T = os.path.join(K, 'tests', '_tmp_kapak')  # fixed, overwritten each run: no deleting
# same rule as scripts/lib.sh: tools/ffmpeg/bin first, then PATH
YOL = os.path.join(K, 'tools', 'ffmpeg', 'bin') + os.pathsep + os.environ.get('PATH', '')
FF, FP = (shutil.which(n, path=YOL) for n in ('ffmpeg', 'ffprobe'))
if not (FF and FP): sys.exit("HATA: ffmpeg/ffprobe bulunamadı: tools/ffmpeg/bin/ altına koy ya da PATH'e ekle (README Kurulum 3)")
BASH = shutil.which('bash')

def hazirla(seri, ad, tema, md, robot='', marka='', seriler=None):
    d = os.path.join(T, seri, ad); os.makedirs(d, exist_ok=True)
    cfg = open(os.path.join(K, 'examples', 'robot', 'cfg.js'), encoding='utf-8').read()
    if tema: cfg = cfg.replace('const CFG={', f"const CFG={{tema:'{tema}',", 1)
    open(os.path.join(d, 'cfg.js'), 'w', encoding='utf-8').write(cfg)
    shutil.copyfile(os.path.join(K, 'examples', 'robot', 'script.txt'), os.path.join(d, 'script.txt'))
    open(os.path.join(d, 'instagram.md'), 'w', encoding='utf-8').write(md)
    for f in ['kapak.jpg']:
        if os.path.exists(os.path.join(d, f)): os.replace(os.path.join(d, f), os.path.join(d, 'onceki_' + f))  # stale result must not pass
    for a in (('build.py', os.path.join(d, 'index.html')), ('gen.py', d, 'est')):
        subprocess.run([sys.executable, os.path.join(K, 'scripts', a[0]), *a[1:]], check=True, capture_output=True)
    env = dict(os.environ, REELS_ROBOT=robot, REELS_MARKA=marka, REELS_SERILER=SL if seriler is None else seriler)  # '' = off, so local marka.yol / marka.ad / seriler.local.json never change the result
    return d, subprocess.run([BASH, os.path.join(K, 'scripts', 'kapak.sh'), d], capture_output=True, text=True, encoding='utf-8', env=env)

bad = 0
os.makedirs(T, exist_ok=True); SL = os.path.join(T, 'seriler_ornek.json'); open(SL, 'w', encoding='utf-8').write('{"ornek-seri": "AI"}')  # local series table stand-in
P = os.path.join(T, 'robot.png')  # stand-in brand image made at run time (no image in the repo)
subprocess.run([FF, '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=white@0.8:s=440x400,format=rgba', '-frames:v', '1', P], check=True)
M = 'Örnek Marka'  # stand-in brand: the real one lives only in the git-ignored marka.ad
for seri, ad, tema, rozet, robot, marka in (('ornek-seri', 'varsayilan', None, f'{M} · AI', '', M), ('bilinmeyen-seri', 'haber', 'haber', M, '', M),
                                            ('ornek-seri', 'robotlu', None, 'AI', P, ''), ('bilinmeyen-seri', 'robot-yok', None, 'yok', P + '.yok', ''),
                                            ('bilinmeyen-seri', 'robot-png-degil', None, 'yok', os.path.abspath(__file__), '')):
    d, r = hazirla(seri, ad, tema, '# x\n\n## Kapak metni\nRobot kolu\nnasıl öğrenir?\n\n## Ek öneri\nyok\n', robot, marka)
    if ('robot: var' in r.stdout.splitlines()) != (robot == P): print(f'!! {ad}: robot {r.stdout!r}'); bad = 1
    j = os.path.join(d, 'kapak.jpg')
    if f'rozet: {rozet}' not in r.stdout.splitlines(): print(f'!! {ad}: rozet {r.stdout!r}'); bad = 1
    if r.returncode or not os.path.exists(j): print(f'!! {ad}: {r.stderr[-400:]}'); bad = 1; continue
    o = subprocess.run([FP, '-v', 'error', '-show_entries', 'stream=codec_name,width,height', '-of', 'csv=p=0', j], capture_output=True, text=True).stdout.strip()
    if o != 'mjpeg,1080,1920' or os.path.getsize(j) >= 8 * 2**20: print(f'!! {ad}: {o} {os.path.getsize(j)} bayt'); bad = 1
J = os.path.join(T, 'seriler.json'); open(J, 'w', encoding='utf-8').write('{"yerel-seri": "Yerel"}')  # local series file adds a badge
for sj, rozet in ((J, 'Yerel'), (P, 'yok')):  # broken file (PNG) -> silently built-ins only
    d, r = hazirla('yerel-seri', 'yerel', None, '# x\n\n## Kapak metni\nKisa\n', seriler=sj)
    if r.returncode or f'rozet: {rozet}' not in r.stdout.splitlines(): print(f'!! yerel seri {rozet}: {r.stdout!r} {r.stderr[-300:]}'); bad = 1
d, r = hazirla('ornek-seri', 'metinsiz', None, '# x\n\n## Kapak metni\n\n## Ek öneri\nyok\n')
if r.returncode == 0 or 'Kapak metni' not in r.stderr or os.path.exists(os.path.join(d, 'kapak.jpg')): print('!! metinsiz: hata vermedi'); bad = 1
print('kapak: ' + ('HATA' if bad else 'ok'))
sys.exit(bad)
