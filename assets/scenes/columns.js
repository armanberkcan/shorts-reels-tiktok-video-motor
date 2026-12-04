// scene 'columns': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.columns=(s,si,d,id,chipH,chipR)=>{
  const col=(c,k,x)=>`<div class="abs glass" id="${id(k)}" style="left:${x}px;top:400px;width:455px;height:${s.h||790}px;border-color:${c.color};padding:26px 22px"><div style="font-weight:900;font-size:40px;letter-spacing:1px;color:${c.color};text-align:center;line-height:1.1;height:100px;display:flex;align-items:center;justify-content:center">${c.title}</div>${c.items.map((it,i)=>`<div id="${id(k+i)}" style="margin-top:20px;height:190px;border-radius:26px;background:color-mix(in srgb,var(--bg) 60%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px"><div class="ic" style="background:${c.color};width:92px;height:92px">${ico(it.icon).replace('class="ics"','class="ics" width="58" height="58"')}</div><div style="font-weight:800;font-size:38px;text-align:center;line-height:1.05">${it.text}</div></div>`).join('')}</div>`;
  d.innerHTML=chipH+col(s.left,'L',70)+col(s.right,'R',555);
  const tL=T(s,s.left.at),tR=T(s,s.right.at),tl=s.left.items.map(it=>T(s,it.at)),tr=s.right.items.map(it=>T(s,it.at));
  R.push(t=>{chipR(t);rise($(id('L')),t,tL-.15,.35,0,-500);rise($(id('R')),t,tR-.15,.35,0,500);
   [[tl,'L'],[tr,'R']].forEach(([ts,k])=>ts.forEach((a,i)=>{const e=$(id(k+i));pop(e,t,a-.06,.34);const g=p(t,a,.1)*(1-p(t,a+.6,.5));e.style.boxShadow=`0 0 ${g*60}px ${CFG.tema?`rgb(from var(--fg) r g b / ${g*.5})`:`rgba(255,255,255,${g*.5})`}`}))});
};
