// tests/test_qa_bulgu.py fixture (QA 2026-11-20): rotated tag clear of the robot's feet, long record row label, lock pwLabel and cta pill (synthetic)
const CFG={dur:DUR,words:WORDS,scenes:[
 {type:'hook',punchFrom:'robot',punch1:'ROBOT',punch2:'GELİYOR'},
 {type:'record',from:'Kayıt',chip:'KAYIT',title:'TEST KAYDI',rows:['Görsel yüklendi','Görünmez filigran aranıyor','Not'],badge:'AI',badgeAt:'şimdi',scanAt:'taranıyor',resultAt:'sonuç',result:'TAMAM',source:'Kaynak: test'},
 {type:'lock',from:'Parola',chip:'KİLİT',pwLabel:'PAYLAŞILAN BAĞLANTI PAROLASI',lockAt:'kilidi',steps:[{text:'Adım bir',at:'adım'},{text:'Adım iki',at:'adım#2'}]},
 {type:'robot',from:'Robot',chip:'ROBOT',tag:'AÇIK KAYNAK',tagAt:'fiyat',tagX:560,tagY:1150,calls:[{label:'Kısa',at:'yerleri',side:'l',y:470}]},
 {type:'cta',from:'Sen$',lines:[{text:'Sen bu',at:'Sen$',top:480,size:84},{text:'soruyu?',at:'soruyu',top:700,size:120,grad:true}],pill:'YORUMLARA YAZ VE ARKADAŞINI ETİKETLE',pillAt:'okuyabildin'}
]};
