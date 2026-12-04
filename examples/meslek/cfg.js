const CFG={dur:DUR,words:WORDS,theme:{a:'#ffb020',b:'#ff6a3d',c:'#c56bff',bl1:'#7a3dff',bl2:'#ff8a00',bl3:'#ff3d6e'},scenes:[
 {type:'hook',punchFrom:'Cevap',punch1:'CEVAP:',punch2:'YAŞINA BAĞLI!',punch2At:'kaç',size:120,size1:150,size2:134},
 {type:'versus',from:'Stanford',cap:true,chip:'STANFORD · 22–25 YAŞ İSTİHDAMI',bars:[{label:'Az etkilenen<br>meslekler',value:100,show:' ',color:'#b9b3e6',icon:'user',at:'en'},{label:'Çok etkilenen<br>meslekler',value:81,show:'−%19',color:'#ffb020',icon:'kb',at:'yüzde'}],stamp:'SEBEP: İŞE ALIM AZALIYOR',stampAt:'Sebep',stampX:190,stampY:1205},
 {type:'columns',from:'En',cap:true,chip:'HANGİ MESLEKLER?',
  left:{title:'EN ÇOK ETKİLENEN',color:'#ff4d5e',at:'En',items:[{text:'Muhasebe',icon:'calc',at:'muhasebe'},{text:'Veri girişi',icon:'kb',at:'veri'},{text:'Müşteri hizmetleri',icon:'head',at:'müşteri'}]},
  right:{title:'EN AZ ETKİLENEN',color:'#25d366',at:'En#2',items:[{text:'Aşçılar',icon:'chef',at:'aşçılar'},{text:'Tamirciler',icon:'wrench',at:'tamirciler'},{text:'Hemşireler',icon:'heart',at:'hemşireler'}]}},
 {type:'donut',from:'BCG',cap:true,chip:'BCG RAPORU',rings:[{pct:52,noCenter:true,show:'%50–55',label:'yeniden şekillenecek',sub:'2–3 yıl içinde',color:'#ffb020',at:'yarısı'},{pct:15,noCenter:true,show:'%10–15',label:'tamamen yok olabilir',sub:'5 yıl içinde',color:'#ff4d5e',at:'yüzde'}]},
 {type:'cta',from:'Senin',lines:[{text:'Senin mesleğin',at:'Senin',top:520,size:110,color:'#b9b3e6'},{text:'hangi tarafta?',at:'hangi',top:680,size:136,grad:true}],pill:'YORUMLARA YAZ',pillAt:'tarafta',pillTop:1000}
]};
