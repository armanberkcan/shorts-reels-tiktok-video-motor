// scene 'robot': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.robot=(s,si,d,id,chipH,chipR)=>{
  d.innerHTML=chipH+`<div class="abs" id="${id('gl')}" style="left:240px;top:520px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,var(--a),transparent 65%);opacity:.35"></div>
  <div class="abs" id="${id('rb')}" style="left:300px;top:400px">${ROBOT(id('r'))}</div>`+
  s.calls.map((c,i)=>`<div class="abs call" id="${id('k'+i)}" style="${c.side==='r'?'left:710px':'left:40px'};top:${c.y}px;${c.color?'border-color:'+c.color:''}">${c.value?`<div class="v" style="${c.color?'color:'+c.color:''}">${c.value}</div>`:''}<div class="l ${c.value?'':'solo'}">${c.label}</div></div>`).join('')+
  (s.tag?`<div class="abs" id="${id('tg')}" style="left:${s.tagX||600}px;top:${s.tagY||1090}px;padding:14px 30px;border-radius:20px;background:var(--y);color:var(--bg);font-weight:900;font-size:54px;white-space:nowrap;box-shadow:0 10px 40px rgba(0,0,0,.5)">${s.tag}</div>`:'');
  const tc=s.calls.map(c=>[T(s,c.at)-.08,c.until?T(s,c.until)-.2:1e9]),tt=s.tag?T(s,s.tagAt):0;
  R.push(t=>{chipR(t);rise($(id('rb')),t,s.t0+.15,.5,300);robotAnim(id('r'),t,eio(p(t,s.t0+.5,.5)));$(id('gl')).style.transform=`scale(${1+Math.sin(t*3)*.08})`;
   tc.forEach(([a,u],i)=>{const e=$(id('k'+i)),side=s.calls[i].side==='r'?1:-1;const k=eo(p(t,a,.32)),o=1-p(t,u,.2);e.style.opacity=k*o;e.style.transform=`translateX(${(1-k)*side*200}px) translateY(${Math.sin(t*2.5+i)*6}px) scale(${.85+.15*back(p(t,a,.32))})`});
   if(s.tag)pop($(id('tg')),t,tt,.36,`rotate(${-6+Math.sin(t*3)*2}deg)`)});
};
FIT.robot=(s,q,T_)=>{s.calls.forEach((_,i)=>[...q('k'+i).children].forEach(c=>fitIn(c,c,T_+'.call'+i)));fitX(q('tg'),T_+'.tag')};
