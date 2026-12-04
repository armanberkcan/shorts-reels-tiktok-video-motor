// scene 'clone': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.clone=(s,si,d,id,chipH,chipR)=>{
  const nb=34,H=[...Array(nb)].map((_,i)=>24+Math.abs(Math.sin(i*.9)*Math.sin(i*.37+1))*100);
  const card=(k,top,lab,col)=>`<div class="abs glass" id="${id(k)}" style="left:70px;top:${top}px;width:940px;height:250px;padding:26px 36px"><div style="font-weight:800;font-size:34px;letter-spacing:3px;color:${col};margin-bottom:10px">${lab}</div><div class="bars" id="${id(k+'b')}">${[...Array(nb)].map(()=>'<i></i>').join('')}</div></div>`;
  d.innerHTML=chipH+card('A',400,s.topLabel,'var(--fg)')+`<svg class="abs" id="${id('rg')}" width="260" height="260" viewBox="-130 -130 260 260" style="left:410px;top:660px"><circle r="100" fill="color-mix(in srgb,var(--bg) 80%,transparent)" stroke="color-mix(in srgb,var(--fg) 15%,transparent)" stroke-width="16"/><circle r="100" fill="none" stroke="var(--y)" stroke-width="16" stroke-linecap="round" stroke-dasharray="628.3" id="${id('arc')}" transform="rotate(-90)"/><text id="${id('tx')}" text-anchor="middle" y="19" font-weight="900" font-size="52" fill="var(--fg)" style="font-family:var(--svg-font,Poppins)"></text></svg>`+card('B',930,s.botLabel,'var(--a)')+
  `<div class="abs stamp" id="${id('st')}" style="left:${s.stampX||500}px;top:${s.stampY||1150}px;font-size:56px;border-color:var(--a);color:var(--a)"></div>`;
  const t0=T(s,s.startAt),tr=T(s,s.ringAt),tp=T(s,s.pctAt),ba=[...$(id('Ab')).children],bb=[...$(id('Bb')).children];
  R.push(t=>{chipR(t);rise($(id('A')),t,t0-.15,.35,0,-600);pop($(id('rg')),t,tr-.2,.35);rise($(id('B')),t,tr+.2,.35,0,600);
   const kr=p(t,tr,1.3);$(id('arc')).setAttribute('stroke-dashoffset',628.3*(1-kr));$(id('tx')).textContent=(kr*s.secs).toFixed(1).replace('.',',')+' sn';
   ba.forEach((b,i)=>{b.style.height=(H[i]*(.55+.45*Math.abs(Math.sin(t*8+i*.6))))+'px'});
   bb.forEach((b,i)=>{const k=p(t,tr+.5+i*.03,.25);b.style.height=(H[i]*(.55+.45*Math.abs(Math.sin(t*8+i*.6)))*back(k||0.0001)*(k>0?1:0))+'px';b.style.background='var(--a)';b.style.opacity=k});
   const kp=p(t,tp-.3,.7),st=$(id('st'));st.textContent='%'+Math.round(s.pct*eo(kp))+' '+s.pctLabel;pop(st,t,tp-.3,.32,'rotate(-4deg)')});
};
