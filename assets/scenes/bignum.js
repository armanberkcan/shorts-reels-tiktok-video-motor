// scene 'bignum': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.bignum=(s,si,d,id,chipH,chipR)=>{
  const col=s.color||'var(--a)';
  d.innerHTML=chipH.replace('270px','290px')+`<div class="abs" id="${id('rg')}" style="left:190px;top:${(s.numTop||440)-90}px;width:700px;height:700px;border-radius:50%;border:6px solid ${col};opacity:0"></div>
  <div class="abs c big" id="${id('n')}" style="top:${s.numTop||440}px;font-size:${s.size||420}px;color:${col};text-shadow:0 0 90px ${col};white-space:nowrap"></div>
  <div class="abs c" id="${id('l')}" style="top:${s.labelTop||960}px;font-weight:700;font-size:${s.labelSize||58}px;line-height:1.2;padding:0 70px">${s.label}</div>
  ${s.stamp?`<div class="abs stamp" id="${id('st')}" style="left:${s.stampX||540}px;top:${s.stampY||1130}px">${s.stamp}</div>`:''}`;
  const tn=T(s,s.numAt),tl=T(s,s.labelAt),tst=s.stamp?T(s,s.stampAt):0,fmt=v=>(s.prefix||'')+String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(s.suffix||'');
  R.push(t=>{chipR(t);const k=p(t,tn-.5,.7),e=$(id('n'));e.textContent=fmt(Math.round(s.value*eo(k)));const bump=1+.16*(1-p(t,tn+.2,.35))*(t>=tn+.2?1:0);e.style.opacity=p(t,tn-.5,.15);e.style.transform=`scale(${(.6+.4*eo(p(t,tn-.5,.3)))*bump})`;
   const kr=p(t,tn+.2,.8),rg=$(id('rg'));rg.style.opacity=kr>0?(1-kr)*.7:0;rg.style.transform=`scale(${.5+eo(kr)*.8})`;
   rise($(id('l')),t,tl,.3,60);if(s.stamp)pop($(id('st')),t,tst,.3,'rotate(-7deg)')});
};
