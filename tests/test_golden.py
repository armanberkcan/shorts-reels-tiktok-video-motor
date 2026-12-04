# python tests/test_golden.py [--guncelle]  -> visual regression: examples/* rendered with estimated timing
# (end-of-scene frames, same as the control sheet) compared with tests/golden/<example>/shot_<i>.jpg.
# A frame fails if more than MAX_FRAC of its pixels differ by more than PIX_TOL (grey level, absorbs JPEG noise);
# then tests/_golden_out/<example>/diff_<i>.png shows the difference. --guncelle refreshes the references
# (only after you have looked at the new frames). Goldens are machine-specific (Chrome, fonts): see CONTRIBUTING.md.
# Frames are compared at native size: a canvas that is not 1080x1920 fails (byte length differs).
import glob, os, shutil, subprocess, sys
K = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
GOLD, OUT = os.path.join(K, 'tests', 'golden'), os.path.join(K, 'tests', '_golden_out')
# same rule as scripts/lib.sh: tools/ffmpeg/bin first, then PATH
YOL = os.path.join(K, 'tools', 'ffmpeg', 'bin') + os.pathsep + os.environ.get('PATH', '')
FF = shutil.which('ffmpeg', path=YOL) or sys.exit("HATA: ffmpeg bulunamadı: tools/ffmpeg/bin/ altına koy ya da PATH'e ekle (README Kurulum 3)")
PIX_TOL, MAX_FRAC = 24, 0.001

def run(*a):
    r = subprocess.run(a, capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(f'HATA: {" ".join(map(str, a[:3]))}\n{r.stderr[-800:]}')
    return r.stdout

def grey(f):
    return subprocess.run([FF, '-v', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
                          capture_output=True, check=True).stdout

def frac_diff(a, b):
    if a == b: return 0.0
    if len(a) != len(b): return 1.0
    return sum(abs(x - y) > PIX_TOL for x, y in zip(a, b)) / len(a)

def main():
    upd = '--guncelle' in sys.argv
    bad = 0
    for ex in sorted(os.listdir(os.path.join(K, 'examples'))):
        d = os.path.join(OUT, ex); os.makedirs(d, exist_ok=True)
        for f in ('cfg.js', 'script.txt'): shutil.copyfile(os.path.join(K, 'examples', ex, f), os.path.join(d, f))
        run(sys.executable, os.path.join(K, 'scripts', 'build.py'), os.path.join(d, 'index.html'))
        run(sys.executable, os.path.join(K, 'scripts', 'gen.py'), d, 'est')
        n = int(run('node', os.path.join(K, 'scripts', 'film.js'), d, 'shots', 'ends').split()[-1])
        g = os.path.join(GOLD, ex)
        if upd:
            os.makedirs(g, exist_ok=True)
            for i in range(n): shutil.copyfile(os.path.join(d, f'shot_{i}.jpg'), os.path.join(g, f'shot_{i}.jpg'))
            print(f'{ex}: {n} referans yazildi'); continue
        ref = sorted(glob.glob(os.path.join(g, 'shot_*.jpg')))
        if len(ref) != n:
            print(f'!! {ex}: kare sayisi {n}, referans {len(ref)}'); bad = 1; continue
        for i in range(n):
            new, old = os.path.join(d, f'shot_{i}.jpg'), os.path.join(g, f'shot_{i}.jpg')
            fr = frac_diff(grey(new), grey(old))
            if fr > MAX_FRAC:
                bad = 1; diff = os.path.join(d, f'diff_{i}.png')
                subprocess.run([FF, '-v', 'error', '-y', '-i', new, '-i', old, '-filter_complex',
                                'blend=all_mode=difference,eq=contrast=4', '-frames:v', '1', diff], check=True)
                print(f'!! {ex} kare {i}: piksellerin %{fr*100:.2f} farkli -> {diff}')
    if not upd: print('golden: ' + ('FARK VAR' if bad else 'ok'))
    sys.exit(bad)

if __name__ == '__main__':
    main()
