// scene 'transcribe': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.transcribe=(s,si,d,id,chipH,chipR)=>{
  const nb=34,H=[...Array(nb)].map((_,i)=>24+Math.abs(Math.sin(i*.9)*Math.sin(i*.37+1))*100),nl=s.wave?0:(s.lines||4),brs=`${[...Array(nb)].map(()=>'<i></i>').join('')}`;
  const card=(k,top,h,lab,col,inner)=>`<div class="abs glass" id="${id(k)}" style="left:70px;top:${top}px;width:940px;height:${h}px;padding:26px 36px"><div style="font-weight:800;font-size:34px;letter-spacing:3px;color:${col};margin-bottom:10px">${lab}</div>${inner}</div>`;
  d.innerHTML=chipH+card('A',400,250,s.topLabel,'var(--fg)',`<div class="bars" id="${id('Ab')}">${brs}</div>`)
   +`<div class="abs" id="${id('ar')}" style="left:490px;top:668px;width:100px;height:100px;border-radius:50%;background:var(--y);color:var(--bg);font-weight:900;font-size:64px;line-height:1;display:flex;align-items:center;justify-content:center">↓</div>`
   +card('B',790,s.wave?250:320,s.botLabel,'var(--a)',s.wave?`<div class="bars" id="${id('Bb')}">${brs}</div>`:[...Array(nl)].map((_,i)=>`<i id="${id('l'+i)}" style="display:block;height:26px;border-radius:13px;background:var(--a);margin-top:22px;width:0"></i>`).join(''))
   +(s.stamp?`<div class="abs stamp" id="${id('st')}" style="left:${s.stampX||330}px;top:${s.stampY||1160}px">${s.stamp}</div>`:'');
  const t0=T(s,s.startAt),tb=T(s,s.botAt),ba=[...$(id('Ab')).children],bb=s.wave?[...$(id('Bb')).children]:[],tst=s.stamp?T(s,s.stampAt):0;
  R.push(t=>{chipR(t);rise($(id('A')),t,t0-.15,.35,0,-600);pop($(id('ar')),t,tb-.25,.3);rise($(id('B')),t,tb,.35,0,600);
   ba.forEach((b,i)=>{b.style.height=(H[i]*(.55+.45*Math.abs(Math.sin(t*8+i*.6)))*(s.wave?(.55+.45*Math.abs(Math.sin(t*23+i*2.1))):1))+'px'});
   bb.forEach((b,i)=>{const k=p(t,tb+.3+i*.03,.25);b.style.height=(H[i]*(.55+.45*Math.abs(Math.sin(t*8+i*.6)))*k)+'px';b.style.background='var(--a)';b.style.opacity=k});
   for(let i=0;i<nl;i++){$(id('l'+i)).style.width=(eo(p(t,tb+.35+i*(s.lineGap||.55),.5))*(i===nl-1?520:700+hs(i+5)*160))+'px'}
   if(s.stamp)pop($(id('st')),t,tst,.3,'rotate(-8deg)')});
};
