// prints scene bounds, errors (exit 1), per-scene on-screen seconds and warnings; usage: node probe.js <dir>
// with CFG.platform: an element below the platform safe line or over the caption words is an error (exit 1, reels.sh stops)
// warnings: first element after the chip comes >2 s into the scene; an element enters <0.6 s (hook punch2 <0.8 s) before the scene ends;
// tag/stamp overlaps the robot, a call box or the caption; a cta line shrinks below 75 % of its size; a robot call label wraps to >2 lines
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs'),vm=require('vm'),{pathToFileURL}=require('url');
(async()=>{const dir=process.argv[2],b=await chromium.launch({ channel: 'chrome' });const pg=await b.newPage({viewport:{width:1080,height:1920}});const errs=[],warn=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
for(const f of ['words.js','cfg.js']){try{new vm.Script(fs.readFileSync(path.resolve(dir,f),'utf8'),{filename:f})}catch(e){const l=e.stack.split('\n').filter(x=>x.trim());errs.push(e.name==='SyntaxError'?`${l[0]}: ${l[1].trim()} -> ${l.find(x=>x.startsWith('SyntaxError'))}`:e.message)}} // syntax error with file:line and the offending line
await pg.goto(pathToFileURL(path.resolve(dir,'index.html')).href);await pg.evaluate(()=>document.fonts.ready);const sc=await pg.evaluate(()=>{try{return SC.map(s=>[s.type,+s.t0.toFixed(2),+s.t1.toFixed(2)])}catch(e){return null}});
if(sc){for(let fr=0;fr/30<sc[sc.length-1][2];fr++){const t=fr/30;await pg.evaluate(t=>{try{render(t)}catch(e){console.error('t='+t.toFixed(1)+' '+e.message)}
  const F=window.__first||(window.__first={}),L=window.__last||(window.__last={}),O=window.__ov||(window.__ov={}),vis=el=>el&&+getComputedStyle(el).opacity>.5;
  SC.forEach((s,si)=>{if(t<s.t0||t>=s.t1)return;const kids=[...document.querySelectorAll(`#s${si} > [id]`)];
   kids.forEach(el=>{if(vis(el)){if(!(el.id in F))F[el.id]=t;L[el.id]=t}}); // first / last time each scene element is >50% opaque
   if(window.PF){const E=window.__err||(window.__err={}),cap=$('cap'),sp=[...cap.children].map(e=>e.getBoundingClientRect()),cr=sp.length&&vis(cap)?{left:Math.min(...sp.map(r=>r.left)),right:Math.max(...sp.map(r=>r.right)),top:Math.min(...sp.map(r=>r.top)),bottom:Math.max(...sp.map(r=>r.bottom))}:null; // caption = its words, not the 980 px box
    [...kids,cap].forEach(el=>{if(!vis(el))return;const nm=el===cap?'alt yazi':el.id.split('_')[1],r=(el.id.endsWith('_rb')?$(el.id.slice(0,-1)+'body'):el).getBoundingClientRect();
     if(r.bottom>PF.altSinir+8){const k=`sahne ${si} (${s.type}): ${nm} platform alt guvenli siniri asiyor (${PF.altSinir} px, ${PF.ad}); ogeyi yukari al`;(E[k]??=[t.toFixed(1),0])[1]++}
     if(el!==cap&&cr&&Math.min(r.right,cr.right)-Math.max(r.left,cr.left)>8&&Math.min(r.bottom,cr.bottom)-Math.max(r.top,cr.top)>8)(E[`sahne ${si} (${s.type}): ${nm} alt yaziyla cakisiyor (${PF.ad}); ogeyi yukari al ya da sahnede cap:false`]??=[t.toFixed(1),0])[1]++})} // platform mode: safe zone breaks lasting >=0.3 s are errors (pop overshoot is not). shortcut: bottom edge only; right-side buttons not checked
   const near=[...kids.filter(e=>/_(rb|k\d+)$/.test(e.id)).map(e=>e.id.endsWith('_rb')?[e,$(e.id.slice(0,-1)+'body'),'robot']:[e,e,'kutu '+e.id.split('_k')[1]]),[$('cap'),$('cap'),'alt yazi']]; // [opacity el, rect el (robot body, not its empty svg box), name]
   kids.filter(e=>/_(tg|st)$/.test(e.id)&&vis(e)).forEach(e=>{const a=e.getBoundingClientRect();near.forEach(([o,n,nm])=>{if(!vis(o))return;const r=n.getBoundingClientRect(),w=Math.min(a.right,r.right)-Math.max(a.left,r.left),h=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);
    if(w>8&&h>8)O[`sahne ${si} (${s.type}): ${e.id.endsWith('tg')?'tag':'stamp'} ile ${nm} cakisiyor`]??=t.toFixed(1)})})})},t)} // first overlap time per pair
  const [first,last,ov,pe]=await pg.evaluate(()=>[window.__first||{},window.__last||{},window.__ov||{},window.__err||{}]);for(const k in pe)if(pe[k][1]>=9)errs.push(`${k} (t=${pe[k][0]} sn)`);
  sc.forEach(([ty,t0,t1],si)=>{const ids=Object.keys(first).filter(k=>k.startsWith(`s${si}_`)),c=ids.filter(k=>k!==`s${si}_h`);
    if(c.length){const m=Math.min(...c.map(k=>first[k]));if(m-t0>2)warn.push(`sahne ${si} (${ty}): ilk oge ${(m-t0).toFixed(1)} sn gec geliyor`)}
    ids.forEach(k=>{const n=k.split('_')[1],lim=ty==='hook'&&n==='p2'?0.8:0.6;if(+(t1-first[k]).toFixed(2)<lim)warn.push(`sahne ${si} (${ty}): ${n} bitime ${(t1-first[k]).toFixed(2)} sn kala giriyor (en az ${lim})`)});
    console.log(`gorunme: sahne ${si} (${ty}): `+ids.map(k=>`${k.split('_')[1]} ${(last[k]-first[k]+1/30).toFixed(1)}`).join(' '))});
  for(const k in ov)warn.push(`${k} (t=${ov[k]} sn)`);
  warn.push(...await pg.evaluate(()=>{const w=[];SC.forEach((s,si)=>{
    if(s.type==='cta')s.lines.forEach((l,i)=>{const e=$(`s${si}_q${i}`),f=parseFloat(e.style.fontSize),f0=+e.dataset.f0;if(f<f0*.75)w.push(`sahne ${si} (cta): satir ${i} "${l.text}" istenen puntonun %${Math.round(f/f0*100)}'ine kuculdu (${Math.round(f)}/${Math.round(f0)} px); metni iki satira bol`)});
    if(s.type==='robot')s.calls.forEach((c,i)=>{const e=$(`s${si}_k${i}`).querySelector('.l'),n=Math.round(e.offsetHeight/parseFloat(getComputedStyle(e).lineHeight));if(n>2)w.push(`sahne ${si} (robot): kutu ${i} "${c.label}" ${n} satir; kisalt (en fazla 2)`)})});return w}))}
const pf=await pg.evaluate(()=>window.PF&&[PF.ad,PF.sureMax,DUR]);if(pf&&pf[2]>pf[1])warn.push(`video ${pf[2]} sn, ${pf[0]} siniri ${pf[1]} sn`);
const fw=await pg.evaluate(()=>window.FIT_WARN||[]);if(fw.length)errs.push('sigmiyor: '+fw.join(' '));
console.log(dir,JSON.stringify(sc),errs.slice(0,8));warn.forEach(w=>console.log('UYARI: '+w));await b.close();if(errs.length||!sc)process.exitCode=1})();
