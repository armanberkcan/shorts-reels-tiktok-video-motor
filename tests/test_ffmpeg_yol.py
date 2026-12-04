# QA 2026-12-04: README ffmpeg'i "tools/ffmpeg/bin ya da PATH" diyor; testler yalnız tools/ yolunu kullanırsa PATH kurulumunda kırmızı.
import os, re, glob
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in glob.glob(os.path.join(K, 'tests', 'test_*.py')):
    s = open(f, encoding='utf-8').read()
    if re.search(r"'tools',\s*'ffmpeg'", s) and f != os.path.abspath(__file__):
        assert 'which' in s or 'PATH' in s, f"{os.path.basename(f)}: ffmpeg yalnız tools/ffmpeg/bin'de aranıyor, PATH yedeği yok"
print('ffmpeg_yol: ok')
