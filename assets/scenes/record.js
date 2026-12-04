// scene 'record': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.record=(s,si,d,id,chipH,chipR)=>{
  const rows=s.rows,ecg=s.ecg!==false,hc=s.titleColor||'var(--bad)',y0=ecg?226:96,cH=y0+rows.length*78+24; // ecg:false -> no heart graph / medical cross (CV, contract scans)
  d.innerHTML=chipH+`<div class="abs glass" id="${id('cd')}" style="left:70px;top:400px;width:940px;height:${cH}px;overflow:hidden;background:#f3f1fb;border-color:#fff">
   <div style="height:96px;background:${hc};display:flex;align-items:center;gap:20px;padding-left:30px;font-weight:900;font-size:40px;letter-spacing:2px">${ecg?`<div style="width:56px;height:56px;border-radius:12px;background:#fff;position:relative"><i style="position:absolute;left:23px;top:8px;width:10px;height:40px;background:${hc}"></i><i style="position:absolute;left:8px;top:23px;width:40px;height:10px;background:${hc}"></i></div>`:''}${s.title}</div>
   ${ecg?`<svg width="940" height="130" viewBox="0 0 940 130" style="display:block"><path id="${id('ecg')}" d="${[0,1,2,3].map(i=>`${i?'L':'M'}${i*235} 70 h70 l14 -10 l14 10 h22 l12 -50 l16 96 l14 -46 h26 l16 -14 l16 14 h15`).join(' ')}" fill="none" stroke="var(--bad)" stroke-width="5" stroke-linejoin="round" stroke-dasharray="700 240"/></svg>`:''}
   ${rows.map((r,i)=>`<div id="${id('r'+i)}" style="display:flex;align-items:center;gap:22px;padding:0 34px;height:78px"><span style="flex:none;width:200px;white-space:nowrap;overflow:hidden;font-weight:800;font-size:34px;color:#3a3660">${r}</span><i style="display:block;height:22px;border-radius:11px;background:#c9c5e6;width:${300+hs(i+3)*330}px"></i></div>`).join('')}
   <div id="${id('bm')}" style="position:absolute;left:0;width:100%;height:14px;background:var(--a);box-shadow:0 0 50px 22px var(--a)"></div></div>
  <div class="abs" id="${id('ai')}" style="left:640px;top:350px;padding:14px 26px;border-radius:20px;background:var(--bg);border:4px solid var(--a);color:var(--a);font-weight:900;font-size:40px;white-space:nowrap">${s.badge}</div>
  <div class="abs c" id="${id('rs')}" style="top:${440+cH}px"><span style="display:inline-flex;align-items:center;gap:22px;padding:22px 40px;border-radius:28px;background:var(--ok);color:var(--bg);font-weight:900;font-size:50px;white-space:nowrap;box-shadow:0 0 70px var(--ok)">${ico('check')}${s.result}</span></div>
  <div class="abs c" id="${id('sr')}" style="top:${575+cH}px;font-size:36px;font-weight:600;color:var(--muted-2)">${s.source}</div>`;
  const tb=T(s,s.badgeAt),tsn=T(s,s.scanAt),trs=T(s,s.resultAt);
  R.push(t=>{chipR(t);rise($(id('cd')),t,s.t0+.15,.45,300);if(ecg)$(id('ecg')).setAttribute('stroke-dashoffset',-t*500);
   pop($(id('ai')),t,tb,.34,'rotate(4deg)');const on=t>=tsn&&t<trs+.2,ph=((t-tsn)*.55)%1,by=y0+ph*(rows.length*78+10),bm=$(id('bm'));bm.style.opacity=on?1:0;bm.style.top=by+'px';
   rows.forEach((_,i)=>{const ry=y0+i*78+39,near=on?cl(1-Math.abs(by-ry)/70):0,done=t>=trs;$(id('r'+i)).style.background=done?(CFG.tema?'rgb(from var(--ok) r g b / .22)':'rgba(37,211,102,.22)'):(CFG.tema?`rgb(from var(--a) r g b / ${near*.35})`:`rgba(34,225,255,${near*.35})`)});
   pop($(id('rs')),t,trs,.36);rise($(id('sr')),t,trs+.4,.3,30)});
};
FIT.record=(s,q,T_)=>s.rows.forEach((_,i)=>{const r=q('r'+i).firstElementChild;fitIn(r,r,T_+'.row'+i)});
