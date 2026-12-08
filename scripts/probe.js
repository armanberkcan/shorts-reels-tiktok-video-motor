// prints scene bounds, errors (exit 1), per-scene on-screen seconds and warnings; usage: node probe.js <dir>
// with CFG.platform: an element below the platform safe line or over the caption words is an error (exit 1, reels.sh stops)
// warnings: first element after the chip comes >2 s into the scene; an element enters <0.6 s (hook punch2 <0.8 s) before the scene ends;
// tag/stamp overlaps the robot, a call box or the caption; a cta line or any auto-fitted text shrinks below 75 % of its size; a robot call label wraps to >2 lines
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs'),vm=require('vm'),{pathToFileURL}=require('url');
(async()=>{const dir=process.argv[2],b=await chromium.launch({ channel: 'chrome' });const pg=await b.newPage({viewport:{width:1080,height:1920}});const errs=[],warn=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
for(const f of ['words.js','cfg.js']){try{new vm.Script(fs.readFileSync(path.resolve(dir,f),'utf8'),{filename:f})}catch(e){const l=e.stack.split('\n').filter(x=>x.trim());errs.push(e.name==='SyntaxError'?`${l[0]}: ${l[1].trim()} -> ${l.find(x=>x.startsWith('SyntaxError'))}`:e.message)}} // syntax error with file:line and the offending line
await pg.goto(pathToFileURL(path.resolve(dir,'index.html')).href);await pg.evaluate(()=>document.fonts.ready);
await pg.evaluate(()=>{ // real shape of a rotated/scaled tag: AABB centre (= transformed centre) + its own and its ancestors' transforms (the scene container scales 1.08->1 at scene start)
 window.quad=e=>{const r=e.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,w=e.offsetWidth/2,h=e.offsetHeight/2;let m=new DOMMatrix(getComputedStyle(e).transform);for(let p=e.parentElement;p;p=p.parentElement)m=new DOMMatrix(getComputedStyle(p).transform).multiply(m);return [[-w,-h],[w,-h],[w,h],[-w,h]].map(([x,y])=>[cx+m.a*x+m.c*y,cy+m.b*x+m.d*y])};
 window.pen=(A,B)=>Math.min(...[A,B].flatMap(P=>P.map((p,i)=>{const q=P[(i+1)%4],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,ax=[(p[1]-q[1])/l,(q[0]-p[0])/l],pr=Q=>Q.map(v=>v[0]*ax[0]+v[1]*ax[1]),a=pr(A),b=pr(B);return Math.min(Math.max(...a),Math.max(...b))-Math.max(Math.min(...a),Math.min(...b))})))}); // separating-axis penetration depth of two convex quads (old AABB rule w>8&&h>8 when unrotated)
const sc=await pg.evaluate(()=>{try{return SC.map(s=>[s.type,+s.t0.toFixed(2),+s.t1.toFixed(2)])}catch(e){return null}});
if(sc){for(let fr=0;fr/30<sc[sc.length-1][2];fr++){const t=fr/30;await pg.evaluate(t=>{try{render(t)}catch(e){console.error('t='+t.toFixed(1)+' '+e.message)}
  const F=window.__first||(window.__first={}),L=window.__last||(window.__last={}),O=window.__ov||(window.__ov={}),vis=el=>el&&+getComputedStyle(el).opacity>.5;
  SC.forEach((s,si)=>{if(t<s.t0||t>=s.t1)return;const kids=[...document.querySelectorAll(`#s${si} > [id]`)];
   kids.forEach(el=>{if(vis(el)){if(!(el.id in F))F[el.id]=t;L[el.id]=t}}); // first / last time each scene element is >50% opaque
   if(window.PF){const E=window.__err||(window.__err={}),cap=$('cap'),sp=[...cap.children].map(e=>e.getBoundingClientRect()),cr=sp.length&&vis(cap)?{left:Math.min(...sp.map(r=>r.left)),right:Math.max(...sp.map(r=>r.right)),top:Math.min(...sp.map(r=>r.top)),bottom:Math.max(...sp.map(r=>r.bottom))}:null; // caption = its words, not the 980 px box
    [...kids,cap].forEach(el=>{if(!vis(el))return;const nm=el===cap?'alt yazi':el.id.split('_')[1],r=(el.id.endsWith('_rb')?$(el.id.slice(0,-1)+'body'):el).getBoundingClientRect();
     if(r.bottom>PF.altSinir+8){const k=`sahne ${si} (${s.type}): ${nm} platform alt guvenli siniri asiyor (${PF.altSinir} px, ${PF.ad}); ogeyi yukari al`;(E[k]??=[t.toFixed(1),0])[1]++}
     if(el!==cap&&cr&&Math.min(r.right,cr.right)-Math.max(r.left,cr.left)>8&&Math.min(r.bottom,cr.bottom)-Math.max(r.top,cr.top)>8)(E[`sahne ${si} (${s.type}): ${nm} alt yaziyla cakisiyor (${PF.ad}); ogeyi yukari al ya da sahnede cap:false`]??=[t.toFixed(1),0])[1]++})} // platform mode: safe zone breaks lasting >=0.3 s are errors (pop overshoot is not). shortcut: bottom edge only; right-side buttons not checked
   const near=[...kids.filter(e=>/_(rb|k\d+)$/.test(e.id)).flatMap(e=>e.id.endsWith('_rb')?[...$(e.id.slice(0,-1)+'body').children].map(c=>[e,c,'robot']):[[e,e,'kutu '+e.id.split('_k')[1]]]),[$('cap'),$('cap'),'alt yazi']]; // [opacity el, rect el (each robot part: the whole body box is L-shaped with the waving arm), name]
   kids.filter(e=>/_(tg|st)$/.test(e.id)&&vis(e)).forEach(e=>{const P=quad(e);near.forEach(([o,n,nm])=>{if(!vis(o))return;const r=n.getBoundingClientRect();
    if(pen(P,[[r.left,r.top],[r.right,r.top],[r.right,r.bottom],[r.left,r.bottom]])>8)O[`sahne ${si} (${s.type}): ${e.id.endsWith('tg')?'tag':'stamp'} ile ${nm} cakisiyor`]??=t.toFixed(1)})})})},t)} // first overlap time per pair
  const [first,last,ov,pe]=await pg.evaluate(()=>[window.__first||{},window.__last||{},window.__ov||{},window.__err||{}]);for(const k in pe)if(pe[k][1]>=9)errs.push(`${k} (t=${pe[k][0]} sn)`);
  sc.forEach(([ty,t0,t1],si)=>{const ids=Object.keys(first).filter(k=>k.startsWith(`s${si}_`)),c=ids.filter(k=>k!==`s${si}_h`);
    if(c.length){const m=Math.min(...c.map(k=>first[k]));if(m-t0>2)warn.push(`sahne ${si} (${ty}): ilk oge ${(m-t0).toFixed(1)} sn gec geliyor`)}
    ids.forEach(k=>{const n=k.split('_')[1],lim=ty==='hook'&&n==='p2'?0.8:0.6;if(+(t1-first[k]).toFixed(2)<lim)warn.push(`sahne ${si} (${ty}): ${n} bitime ${(t1-first[k]).toFixed(2)} sn kala giriyor (en az ${lim})`)});
    console.log(`gorunme: sahne ${si} (${ty}): `+ids.map(k=>`${k.split('_')[1]} ${(last[k]-first[k]+1/30).toFixed(1)}`).join(' '))});
  for(const k in ov)warn.push(`${k} (t=${ov[k]} sn)`);
  warn.push(...await pg.evaluate(()=>{const w=[];SC.forEach((s,si)=>{
    if(s.type==='cta')s.lines.forEach((l,i)=>{const e=$(`s${si}_q${i}`),f=parseFloat(e.style.fontSize),f0=+e.dataset.f0;if(f<f0*.75)w.push(`sahne ${si} (cta): satir ${i} "${l.text}" istenen puntonun %${Math.round(f/f0*100)}'ine kuculdu (${Math.round(f)}/${Math.round(f0)} px); metni iki satira bol`)});
    document.querySelectorAll(`#s${si} [data-fit]:not([data-fit*=".line"])`).forEach(e=>{const f=parseFloat(e.style.fontSize),f0=+e.dataset.f0;if(f<f0*.75)w.push(`sahne ${si} (${s.type}): ${e.dataset.fit.split('.').pop()} istenen puntonun %${Math.round(f/f0*100)}'ine kuculdu (${Math.round(f)}/${Math.round(f0)} px); metni kisalt`)});
    if(s.type==='robot')s.calls.forEach((c,i)=>{const e=$(`s${si}_k${i}`).querySelector('.l'),n=Math.round(e.offsetHeight/parseFloat(getComputedStyle(e).lineHeight));if(n>2)w.push(`sahne ${si} (robot): kutu ${i} "${c.label}" ${n} satir; kisalt (en fazla 2)`)})});return w}))}
const pf=await pg.evaluate(()=>window.PF&&[PF.ad,PF.sureMax,DUR]);if(pf&&pf[2]>pf[1])warn.push(`video ${pf[2]} sn, ${pf[0]} siniri ${pf[1]} sn`);
const fw=await pg.evaluate(()=>window.FIT_WARN||[]);if(fw.length)errs.push('sigmiyor: '+fw.join(' '));
console.log(dir,JSON.stringify(sc),errs.slice(0,8));warn.forEach(w=>console.log('UYARI: '+w));await b.close();if(errs.length||!sc)process.exitCode=1})();
