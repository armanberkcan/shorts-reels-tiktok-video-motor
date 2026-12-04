// scene 'hook': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.hook=(s,si,d,id,chipH,chipR)=>{
  const a=s.i0,b=wi(s.punchFrom,s.i0);
  d.innerHTML=`<svg class="abs" id="${id('bu')}" width="1080" height="1080" viewBox="-540 -540 1080 1080" style="left:0;top:240px">${[...Array(16)].map((_,i)=>`<line x1="0" y1="-200" x2="0" y2="-470" stroke="var(--a)" stroke-width="10" stroke-linecap="round" transform="rotate(${i*22.5})"/>`).join('')}</svg>
  <div class="abs c big" id="${id('a')}" style="top:${s.top||520}px;font-size:${s.size||116}px;padding:0 60px">${W.slice(a,b).map((w,i)=>`<span id="${id('w'+i)}" style="display:inline-block;margin:0 14px">${w[0]}</span>`).join(' ')}</div>
  <div class="abs c big" id="${id('p1')}" style="top:570px;font-size:${s.size1||150}px;white-space:nowrap">${s.punch1}</div>
  <div class="abs c big grad" id="${id('p2')}" style="top:770px;font-size:${s.size2||168}px;white-space:nowrap">${s.punch2}</div>`;
  const tp=W[b][1],t2=Math.max(tp,Math.min(s.punch2At?T(s,s.punch2At):tp+.5,s.t1-(s.punch2Min??.8)-.1)); // punch2 stays >= punch2Min s on screen (.1 = pop reaching 50 % opacity + one 30 fps frame; pulled earlier, never before punch1)
  R.push(t=>{$(id('a')).style.opacity=t<tp?1:0;$(id('a')).style.transform=`scale(${1+t*.02})`;
   for(let i=0;i<b-a;i++){const k=p(t,W[a+i][1],.22),e=$(id('w'+i));e.style.opacity=cl(k*3);e.style.transform=`translateY(${(1-eo(k))*60}px) scale(${.7+.3*back(k)}) rotate(${(1-eo(k))*(i%2?6:-6)}deg)`;e.style.color=i>=b-a-2?'var(--a)':'var(--fg)'}
   pop($(id('p1')),t,tp,.3);pop($(id('p2')),t,t2,.34,`rotate(${-3+Math.sin(t*9)*.6}deg)`);
   const kb=p(t,t2,.7),bu=$(id('bu'));bu.style.opacity=kb>0?(1-kb)*.5:0;bu.style.transform=`scale(${.5+eo(kb)*.9}) rotate(${t*20}deg)`;
   const sh=t>t2&&t<t2+.4?Math.sin(t*90)*10*(1-p(t,t2,.4)):0;d.style.transform+=` translateX(${sh}px)`});
};
FIT.hook=(s,q,T_)=>{fitC(q('p1'),T_+'.punch1');fitC(q('p2'),T_+'.punch2')};
