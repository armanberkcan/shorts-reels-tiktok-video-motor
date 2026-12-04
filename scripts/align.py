#!/usr/bin/env python3
"""Align a known script to its voice-over using the pauses in the audio.
usage: align.py <audio> <script.txt> [out words.json]   -> prints cost; writes [{text,start,end}]
No speech recognition needed: words are spread over the voiced time by spoken length,
then punctuation is snapped to the detected silences (monotone matching)."""
import sys, re, json, subprocess

ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan']
LET = {'b': 'bi', 'c': 'si', 'f': 'ef', 'g': 'ci', 'i': 'ay', 'x': 'iks', 'a': 'ey', 'p': 'pi', 't': 'ti'}

def num(n):
    n = int(n)
    if n == 0: return 'sıfır'
    s = ''
    if n >= 1000:
        k = n // 1000; s += ('' if k == 1 else num(k)) + 'bin'; n %= 1000
    if n >= 100:
        h = n // 100; s += ('' if h == 1 else ONES[h]) + 'yüz'; n %= 100
    return s + TENS[n // 10] + ONES[n % 10]

def spoken(w):
    w = re.sub(r'\d+', lambda m: num(m.group()), w)
    core = re.sub(r"[^\w']", '', w)
    head = core.split("'")[0]
    if len(head) >= 2 and head.isupper() and head.lower() not in ('neo',) and len(head) <= 3:
        w = ''.join(LET.get(c.lower(), c) for c in head) + core[len(head):]
    return w.lower()

def weight(w):
    s = spoken(w)
    v = len(re.findall(r'[aeıioöuüâî]', s)); c = len(re.findall(r'[bcçdfgğhjklmnprsştvyzqwx]', s))
    return max(0.6, v * 1.0 + c * 0.42)

def silences(path, noise=-34, d=0.13):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', f'silencedetect=noise={noise}dB:d={d}', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                               capture_output=True, text=True).stdout)
    if len(en) < len(st): en.append(dur)
    return [(max(0, a), min(dur, b)) for a, b in zip(st, en)], dur

def align(audio, script):
    txt = re.sub(r'\[[^\]]*\]', '', open(script, encoding='utf-8').read())
    toks = txt.split()
    sil, dur = silences(audio)
    lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    tail = sil[-1][0] if sil and sil[-1][1] > dur - 0.05 else dur
    inner = [(a, b) for a, b in sil if a >= lead - 1e-6 and b <= tail + 1e-6 and a > 0.05 and b < dur - 0.05]
    # voiced timeline
    V = (tail - lead) - sum(b - a for a, b in inner)
    spos = []; acc = lead; voiced = 0.0
    for a, b in inner:
        voiced += a - acc; spos.append((voiced, b - a, a, b)); acc = b
    W = [weight(t) for t in toks]; tot = sum(W); cum = [0.0]
    for w in W: cum.append(cum[-1] + w)
    exp = [c / tot * V for c in cum]                       # expected voiced-time boundaries
    bnd = [(i + 1, 2.0 if re.search(r'[.!?…:;]$', t) else 1.0) for i, t in enumerate(toks[:-1]) if re.search(r'[,.!?…:;]$', t)]
    # monotone matching of punctuation boundaries to silences. DP over matched pairs; each step is
    # scored on how well the stretch since the previous anchor keeps a plausible speaking rate.
    n, m = len(bnd), len(spos)
    E = [0.0] + [exp[b[0]] for b in bnd] + [V]; S = [1.0] + [b[1] for b in bnd] + [0.0]
    P = [0.0] + [x[0] for x in spos] + [V]; L = [0.0] + [x[1] for x in spos] + [0.0]
    NEG = -1e9; best = [[NEG] * (m + 2) for _ in range(n + 2)]; prev = {}
    best[0][0] = 0.0
    cs_l = [0.0]
    for k in range(1, m + 2): cs_l.append(cs_l[-1] + 3.0 * L[k])
    cs_p = [0.0]
    for k in range(1, n + 2): cs_p.append(cs_p[-1] + (0.8 if S[k] == 2.0 else 0.1))
    for i in range(1, n + 2):
        for j in range(1, m + 2):
            if (i == n + 1) != (j == m + 1): continue
            rew = 0.0 if i == n + 1 else S[i] * min(L[j], 0.6) * 4 + 1.0
            for i2 in range(0, i):
                for j2 in range(0, j):
                    if best[i2][j2] <= NEG / 2: continue
                    de, dv = E[i] - E[i2], P[j] - P[j2]
                    pen = 1.5 * max(0.0, abs(dv - de) - 0.3 * max(de, 0.3))
                    g = best[i2][j2] + rew - pen - (cs_l[j - 1] - cs_l[j2]) - (cs_p[i - 1] - cs_p[i2])
                    if g > best[i][j]: best[i][j] = g; prev[i, j] = (i2, j2)
    pairs = []; cur = (n + 1, m + 1)
    while cur in prev:
        cur = prev[cur]
        if cur != (0, 0): pairs.append((cur[0] - 1, cur[1] - 1))
    pairs.reverse()
    cost = -best[n + 1][m + 1]
    # piecewise-linear warp: expected -> actual voiced time at anchors
    xs = [0.0] + [exp[bnd[a][0]] for a, _ in pairs] + [V]; ys = [0.0] + [spos[b][0] for _, b in pairs] + [V]
    def warp(x):
        for k in range(len(xs) - 1):
            if x <= xs[k + 1] + 1e-9:
                span = xs[k + 1] - xs[k]
                return ys[k] if span <= 1e-9 else ys[k] + (x - xs[k]) / span * (ys[k + 1] - ys[k])
        return V
    def real(v, right):                                   # voiced time -> clock time
        t = lead + v
        for vp, ln, a, b in spos:
            if v > vp + 1e-6 or (right and v >= vp - 1e-6): t += ln
            else: break
        return t
    words = []
    for k, t in enumerate(toks):
        s = real(warp(exp[k]), True); e = real(warp(exp[k + 1]), False)
        words.append({'text': t, 'start': round(s + 0.01, 3), 'end': round(max(s + 0.06, e - 0.02), 3)})
    return words, cost, dur, len(pairs), n, m

if __name__ == '__main__':
    words, cost, dur, k, n, m = align(sys.argv[1], sys.argv[2])
    print(f'cost={cost:.2f} dur={dur:.2f} matched={k} punct={n} silences={m}')
    if len(sys.argv) > 3:
        json.dump(words, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False)
