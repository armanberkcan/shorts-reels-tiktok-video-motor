// scene 'cta': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.cta=(s,si,d,id,chipH,chipR)=>{
  d.innerHTML=s.lines.map((l,i)=>`<div class="abs c big ${l.grad?'grad':''}" id="${id('q'+i)}" style="top:${l.top}px;font-size:${l.size}px;white-space:nowrap;${l.color?'color:'+l.color:''};padding:0 40px">${l.text}</div>`).join('')+(s.pill?
  `<div class="abs c" id="${id('pl')}" style="top:${s.pillTop||1190}px"><span style="display:inline-block;padding:30px 60px;border-radius:999px;background:linear-gradient(90deg,var(--a),var(--b) 60%,var(--c));font-weight:900;font-size:68px;color:var(--bg);box-shadow:0 0 70px var(--b);white-space:nowrap">${s.pill}</span></div>
  <svg class="abs" id="${id('ar')}" width="120" height="120" viewBox="0 0 24 24" style="left:480px;top:${(s.pillTop||1190)+200}px"><path d="M12 3v16M5 13l7 7 7-7" fill="none" stroke="var(--y)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`:''); // pill optional: no pill -> no button/arrow
  const ts=s.lines.map(l=>T(s,l.at)),tp=s.pill&&T(s,s.pillAt);
  R.push(t=>{ts.forEach((a,i)=>{const k=p(t,a-.05,.3),e=$(id('q'+i));e.style.opacity=cl(k*3);e.style.transform=`translateY(${(1-eo(k))*90}px) scale(${.8+.2*back(k)})`});
   if(s.pill){pop($(id('pl')),t,tp,.4,`translateY(${Math.sin(t*7)*8}px)`);$(id('ar')).style.opacity=p(t,tp+.3,.2);$(id('ar')).style.transform=`translateY(${Math.abs(Math.sin(t*6))*40}px)`}});
};
FIT.cta=(s,q,T_)=>{s.lines.forEach((_,i)=>fitC(q('q'+i),T_+'.line'+i));const pl=q('pl')?.firstElementChild;if(pl)shrink(pl,()=>pl.offsetWidth<=1000,T_+'.pill')};
