const CFG={dur:DUR,words:WORDS,scenes:[
 {type:'hook',punchFrom:'insansı',punch1:'İNSANSI',punch2:'ROBOT!',punch2At:'robot',size:130,size1:150,size2:200},
 {type:'robot',from:'Adı',cap:true,chip:'NEO · 1X',tag:'$20.000',tagAt:0.7,tagX:610,tagY:1150,calls:[
  {label:'Yerleri süpürüyor',at:'yerleri',until:'Yaklaşık',side:'l',y:470},
  {label:'Çamaşır katlıyor',at:'çamaşır',until:'Yaklaşık',side:'r',y:650},
  {label:'Bulaşık makinesini boşaltıyor',at:'bulaşık',until:'Yaklaşık',side:'l',y:860},
  {value:'≈1,65 m',label:'boy',at:'Yaklaşık',until:'Satın',side:'l',y:470},
  {value:'30 kg',label:'ağırlık',at:'30',until:'Satın',side:'r',y:650},
  {value:'25 kg',label:'yük taşıma',at:'25',until:'Satın',side:'l',y:860},
  {value:'$500/ay',label:'kiralama (yaklaşık)',at:'kirası',side:'r',y:860,color:'#ffe14a'}]},
 {type:'teleop',from:'Ama',cap:true,chip:'AMA BİR SORUN VAR…',topTitle:'NEO',topSub:'her işi tek başına yapamıyor',topAt:'Robot',botTitle:'1X uzmanı',botSub:'uzaktan yönetiyor',botAt:'Beceremediği',signalAt:'uzaktan',stamp:'ARKADA BİR İNSAN?',stampAt:'insan',stampX:230,stampY:775},
 {type:'cta',from:'Sen$',lines:[{text:'Sen böyle bir robotu',at:'Sen$',top:480,size:84,color:'#b9b3e6'},{text:'evine',at:'evine',top:600,size:190},{text:'alır mıydın?',at:'alır',top:830,size:150,grad:true}],pill:'YORUMLARA YAZ',pillAt:'mıydın',pillTop:1130}
]};
