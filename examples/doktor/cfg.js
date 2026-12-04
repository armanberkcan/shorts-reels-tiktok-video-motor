const CFG={dur:DUR,words:WORDS,theme:{a:'#2ee6c5',b:'#3aa0ff',c:'#9b6bff',bl1:'#0b6b7a',bl2:'#1b4dff',bl3:'#22c58b'},scenes:[
 {type:'hook',punchFrom:'doktorları',punch1:'DOKTORLARI',punch2:'GEÇTİ Mİ?',punch2At:'geçti',size:124,size1:140,size2:176},
 {type:'record',from:'Harvard',cap:true,chip:'HARVARD · BETH ISRAEL',title:'ACİL SERVİS KAYDI',rows:['Şikâyet','Öykü','Bulgular','Tahlil','Not'],badge:'OpenAI modeli',badgeAt:'OpenAI',scanAt:'gerçek',resultAt:'deneyimli',result:'MODEL ≥ 2 DENEYİMLİ HEKİM',source:'Kaynak: Science dergisi, 2026'},
 {type:'versus',from:'Nadir',cap:true,chip:'NADİR HASTALIKLAR · İLK DENEME',bars:[{label:'DeepRare<br>(yapay zeka)',value:64,color:'#2ee6c5',icon:'kb',at:'64'},{label:'Uzman<br>hekimler',value:55,color:'#b9b3e6',icon:'steth',at:'55'}],stamp:'Nature · 163 vaka',stampAt:'DeepRare',stampX:325,stampY:1205},
 {type:'list',from:'Ama',cap:true,chip:'AMA DİKKAT!',h:200,gap:30,top:420,items:[
  {icon:'doc',title:'Yalnızca yazılı kayıtlar',sub:'görüntü, ses, mimik yok',at:'sadece',color:'#ffe14a',mark:'x'},
  {icon:'steth',title:'Muayene yok',sub:'hastayı görmedi',at:'hastayı',color:'#ffe14a',mark:'x'},
  {icon:'user',title:'Doktorun yerini almıyor',sub:'araştırmacıların kendi uyarısı',at:'Araştırmacılar',color:'#25d366',mark:'check'}]},
 {type:'cta',from:'Sen$',lines:[{text:'Sen teşhisini',at:'Sen$',top:480,size:110,color:'#b9b3e6'},{text:'yapay zekaya',at:'yapay',top:620,size:140,grad:true},{text:'emanet eder miydin?',at:'emanet',top:810,size:92}],pill:'YORUMLARA YAZ',pillAt:'miydin',pillTop:1060}
]};
