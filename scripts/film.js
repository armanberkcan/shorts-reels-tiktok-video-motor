// usage: node film.js <dir> shots t1,t2,...|ends  (-> shot_0.jpg.., prints count)   |  node film.js <dir> render <start> <end> <out.mp4>
//        node film.js <dir> kapak <out.jpg>  (still cover: instagram.md "## Kapak metni" + badge "<brand> · <series>" (brand: REELS_MARKA or git-ignored marka.ad), video theme)
const { chromium } = require('playwright-core');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
(async () => {
  const [dir, mode, ...a] = process.argv.slice(2);
  let kapak, robot = '', marka = '';
  if (mode === 'kapak') {
    const md = path.resolve(dir, 'instagram.md');
    const m = fs.existsSync(md) && /^## Kapak metni[ \t]*\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(fs.readFileSync(md, 'utf8'));
    kapak = m && m[1].trim();
    if (!kapak) { console.error(`HATA: kapak metni yok: ${md} içinde "## Kapak metni" başlığı altına metin yaz`); process.exit(1); }
    // optional brand robot: path from REELS_ROBOT (empty = off) or the git-ignored marka.yol (image stays outside the repo); none -> cover without robot
    const yol = path.join(__dirname, '..', 'marka.yol'), adf = path.join(__dirname, '..', 'marka.ad');
    marka = process.env.REELS_MARKA ?? (fs.existsSync(adf) ? fs.readFileSync(adf, 'utf8').trim() : '');  // local brand name, never in the repo; empty = none
    const rp = process.env.REELS_ROBOT ?? (fs.existsSync(yol) ? fs.readFileSync(yol, 'utf8').trim() : '');
    if (rp && fs.existsSync(rp)) {  // local file of unknown content: PNG signature + 10 MB cap before it goes into the page
      const buf = fs.statSync(rp).size <= 10e6 ? fs.readFileSync(rp) : null;
      if (buf && buf.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) robot = 'data:image/png;base64,' + buf.toString('base64');
      else console.error('UYARI: marka robotu PNG değil ya da 10 MB üstü, robotsuz kapak: ' + rp);
    } else if (rp) console.error('UYARI: marka robotu bulunamadı, robotsuz kapak: ' + rp);
  }
  const b = await chromium.launch({ channel: 'chrome' });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));  // first page error is the real cause (later ones follow from it)
  await pg.goto(pathToFileURL(path.resolve(dir, 'index.html')).href);
  await pg.evaluate(() => document.fonts.ready);
  if (errs.length) { console.error('HATA (sayfa): ' + errs[0]); await b.close(); process.exit(1); }
  if (mode === 'shots') {
    const ts = a[0] === 'ends' ? await pg.evaluate(() => SC.map(s => Math.max(s.t0, s.t1 - 0.3))) : a[0].split(',').map(Number);
    for (const [i, t] of ts.entries()) {
      await pg.evaluate(t => window.render(t), t);
      await pg.screenshot({ path: path.resolve(dir, `shot_${i}.jpg`), type: 'jpeg', quality: 80 });
    }
    console.log(ts.length);
  } else if (mode === 'kapak') {
    const SERI = {};  // series folder -> badge short name (filled only from the local file below); unknown -> brand only; neither -> no badge
    // optional private series: REELS_SERILER path or the git-ignored seriler.local.json ({"folder": "badge"}); missing/broken -> built-ins only
    try { Object.assign(SERI, JSON.parse(fs.readFileSync(process.env.REELS_SERILER ?? path.join(__dirname, '..', 'seriler.local.json'), 'utf8'))); } catch {}
    const k = SERI[path.basename(path.dirname(path.resolve(dir)))], seri = [marka, k].filter(Boolean).join(' · ');
    // safe zone x 90-990, y 420-1500: stays visible in the profile grid crops (1:1, 4:5, 3:4); title shrinks until it fits
    const err = await pg.evaluate(async ([title, seri, robot]) => {
      window.render(0);
      for (const id of ['scenes', 'cap', 'bar', 'flash', 'pts']) document.getElementById(id).style.display = 'none';
      const z = document.createElement('div');
      z.style.cssText = 'position:absolute;left:90px;top:420px;width:900px;height:1080px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:70px;text-align:center';
      z.innerHTML = '<div class="chip"></div><div class="big grad" style="white-space:pre-line;text-wrap:balance;padding:.12em 0"></div>';
      const [c, h] = z.children; c.textContent = seri; h.textContent = title;
      const els = [c, h];
      if (!seri) { c.remove(); els.shift(); }
      if (robot) {  // pinned to the bottom of the safe zone (space-between); bottom fades so the cut torso does not end in a hard line
        z.style.justifyContent = 'space-between';
        const r = document.createElement('img'); r.src = robot;
        r.style.cssText = 'height:400px;flex:none;-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)';
        z.appendChild(r); els.push(r);
      }
      document.getElementById('stage').appendChild(z);
      if (robot) try { await els[2].decode(); } catch { return 'marka robotu görseli çözülemedi (bozuk PNG?)'; }
      const out = () => els.some(e => { const r = e.getBoundingClientRect(); return r.left < 90 || r.right > 990 || r.top < 420 || r.bottom > 1500; });
      for (let s = 170; s >= 60; s -= 4) { h.style.fontSize = s + 'px'; if (!out()) return ''; }
      return 'kapak metni / seri adı güvenli bölgeye (x 90-990, y 420-1500) sığmıyor, metni kısalt';
    }, [kapak, seri, robot]);
    if (err) { console.error('HATA: ' + err); process.exitCode = 1; }
    else { await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path: path.resolve(a[0]), type: 'jpeg', quality: 92 }); console.log('rozet: ' + (seri || 'yok')); if (robot) console.log('robot: var'); }
  } else {
    const [s, e, out] = [+a[0], +a[1], a[2]];
    const tmp = out.replace(/\.mp4$/, '.part.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.round((e - s) * 30);
    for (let i = 0; i < n; i++) {
      await pg.evaluate(t => window.render(t), s + i / 30);
      const buf = await pg.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    const code = await new Promise(r => ff.on('close', r));
    if (code === 0) fs.renameSync(tmp, out); else process.exitCode = 1;
  }
  await b.close();
})();
