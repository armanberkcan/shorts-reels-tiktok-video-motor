// scene 'list': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.list=(s,si,d,id,chipH,chipR)=>{
  const h=s.h||170,gap=s.gap||26,top=s.top||400;
  d.innerHTML=chipH+s.items.map((it,i)=>`<div class="abs item glass" id="${id('i'+i)}" style="top:${top+i*(h+gap)}px;height:${h}px">${it.icon?`<div class="ic" id="${id('c'+i)}" style="background:${it.color||'var(--a)'}">${ico(it.icon)}</div>`:`<span class="tag" style="background:${it.color||'var(--a)'}">${it.tag}</span>`}<div style="flex:1;min-width:0"><div class="tt" style="white-space:nowrap">${it.title}</div>${it.sub?`<div class="sb">${it.sub}</div>`:''}</div>${it.mark?`<div id="${id('m'+i)}" style="width:76px;height:76px;border-radius:50%;background:${it.mark==='x'?'var(--bad)':'var(--ok)'};display:flex;align-items:center;justify-content:center">${ico(it.mark).replace('class="ics"','class="ics" width="46" height="46"')}</div>`:''}</div>`).join('')+(s.stamp?`<div class="abs stamp" id="${id('st')}" style="left:${s.stampX||560}px;top:${s.stampY||330}px">${s.stamp}</div>`:'');
  const ts=s.items.map(it=>T(s,it.at)-.08),tst=s.stamp?T(s,s.stampAt):0;
  R.push(t=>{chipR(t);ts.forEach((a,i)=>{const e=$(id('i'+i));rise(e,t,a,.34,0,i%2?500:-500);const g=p(t,a,.12)*(1-p(t,a+.7,.6));e.style.boxShadow=`0 0 ${40+g*100}px ${CFG.tema?`rgb(from var(--fg) r g b / ${g*.35})`:`rgba(255,255,255,${g*.35})`}`;e.style.borderColor=g>.05?'var(--a)':'var(--border)';
    const c=$(id('c'+i));if(c)c.style.transform=`rotate(${Math.sin(t*5+i)*8*(.3+g)}deg) scale(${1+g*.15})`;const m=$(id('m'+i));if(m)pop(m,t,a+.45,.3)});
   if(s.stamp)pop($(id('st')),t,tst,.3,'rotate(-8deg)')});
};
FIT.list=(s,q,T_)=>{s.items.forEach((_,i)=>{const tt=q('i'+i).querySelector('.tt');fitIn(tt,tt.parentElement,T_+'.title'+i)})};
