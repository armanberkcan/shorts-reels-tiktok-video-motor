// scene 'phone': builds DOM once into d, pushes a pure render step R.push(t=>...). Fields: see references/sahneler.md
SCENES.phone=(s,si,d,id,chipH,chipR)=>{
  const nb=23;
  d.innerHTML=`<div class="abs" id="${id('ph')}" style="left:230px;top:280px;width:620px;height:990px;border-radius:84px;border:10px solid #2c2856;background:linear-gradient(180deg,#141230,#0a0918);box-shadow:0 0 90px rgba(0,0,0,.7);overflow:hidden">
   <div style="position:absolute;left:210px;top:26px;width:200px;height:34px;border-radius:17px;background:#000"></div>
   <div style="position:absolute;top:96px;width:100%;text-align:center;font-size:34px;letter-spacing:4px;color:#a59fd6;font-weight:600">GELEN ARAMA</div>
   ${[0,1,2].map(i=>`<div id="${id('rg'+i)}" style="position:absolute;left:190px;top:170px;width:220px;height:220px;border-radius:50%;border:5px solid var(--ok)"></div>`).join('')}
   <div id="${id('av')}" style="position:absolute;left:190px;top:170px;width:220px;height:220px;border-radius:50%;background:linear-gradient(160deg,#ff9ad5,#9b6bff);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:110px">${s.initial}</div>
   <div id="${id('nm')}" style="position:absolute;top:420px;width:100%;text-align:center;font-weight:900;font-size:92px">${s.caller}</div>
   <div id="${id('sb')}" style="position:absolute;top:540px;width:100%;text-align:center;font-size:36px;color:var(--muted)">${s.sub}</div>
   <div class="bars" id="${id('bw')}" style="position:absolute;left:38px;top:610px;width:544px;justify-content:center">${[...Array(nb)].map(()=>'<i></i>').join('')}</div>
   <div style="position:absolute;left:110px;top:800px;width:130px;height:130px;border-radius:50%;background:var(--bad);display:flex;align-items:center;justify-content:center;transform:rotate(135deg)">${ico('phone','#fff')}</div>
   <div id="${id('ok')}" style="position:absolute;left:380px;top:800px;width:130px;height:130px;border-radius:50%;background:var(--ok);display:flex;align-items:center;justify-content:center">${ico('phone','#fff')}</div>
   <div id="${id('rd')}" style="position:absolute;inset:0;background:var(--bad);mix-blend-mode:screen;opacity:0"></div></div>
  <div class="abs c" id="${id('st')}" style="top:640px"><span style="display:inline-block;padding:20px 44px;background:var(--bad);color:#fff;font-weight:900;font-size:120px;border-radius:24px;border:8px solid #fff;box-shadow:0 20px 60px rgba(0,0,0,.6);white-space:nowrap">${s.stamp}</span></div>`;
  const tf=T(s,s.fakeAt),bars=[...$(id('bw')).children];
  R.push(t=>{const ph=$(id('ph')),fk=t>=tf,ring=!fk&&(t%1.1)<.55;rise(ph,t,0,.45,400);
   const gx=fk?(Math.sin(t*70)*14*(1-p(t,tf,.6))+(hs(Math.floor(t*14))-.5)*10):ring?Math.sin(t*46)*7:0;ph.style.transform+=` translateX(${gx}px) rotate(${ring?Math.sin(t*46)*.8:0}deg)`;ph.style.borderColor=fk?'var(--bad)':'#2c2856';
   [0,1,2].forEach(i=>{const k=((t*.9+i/3)%1),e=$(id('rg'+i));e.style.opacity=fk?0:(1-k)*.8;e.style.transform=`scale(${1+k*1.1})`});
   bars.forEach((b,i)=>{const hgt=14+Math.abs(Math.sin(t*9+i*.9)*Math.sin(t*3.1+i*.37))*116;b.style.height=hgt+'px';b.style.background=fk?'var(--bad)':'var(--ok)'});
   $(id('ok')).style.transform=`scale(${1+Math.sin(t*8)*.07})`;$(id('rd')).style.opacity=fk?.18+.12*Math.sin(t*20):0;
   $(id('nm')).style.transform=fk?`translateX(${(hs(Math.floor(t*18))-.5)*40}px) skewX(${(hs(Math.floor(t*18)+7)-.5)*30}deg)`:'none';$(id('nm')).style.color=fk?'var(--bad)':'#fff';
   pop($(id('st')),t,tf+.15,.3,'rotate(-8deg)')});
};
