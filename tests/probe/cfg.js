// tests/test_probe.py fixture: every layout case probe must catch (IYILESTIRME 2026-11-13/15)
const CFG={dur:DUR,words:WORDS,scenes:[
 {type:'hook',punchFrom:'robot',punch1:'ROBOT',punch2:'GELİYOR',punch2At:'geliyor'},
 {type:'record',from:'Kayıt',chip:'KAYIT',title:'TEST KAYDI',rows:['Geçen haftaki soru','Öykü','Bulgular','Tahlil','Not'],badge:'AI',badgeAt:'şimdi',scanAt:'taranıyor',resultAt:'sonuç',result:'TAMAM',source:'Kaynak: test'},
 {type:'lock',from:'Parola',chip:'KİLİT',pwLabel:'PAYLAŞILAN BAĞLANTI',lockAt:'kilidi',steps:[{text:'Adım bir',at:'adım'},{text:'Adım iki',at:'adım#2'},{text:'Adım üç',at:'adım#3'}]},
 {type:'robot',from:'Robot',cap:true,chip:'ROBOT',tag:'$20.000',tagAt:'fiyat',tagX:610,tagY:1150,calls:[{label:'Bulaşık makinesini boşaltıyor · hızlı · sessiz',at:'yerleri',side:'l',y:470}]},
 {type:'cta',from:'Sen$',lines:[{text:'Sen bu',at:'Sen$',top:480,size:84},{text:'uzun soruyu okuyabildin mi?',at:'uzun',top:700,size:120,grad:true}],pill:'YORUMLARA YAZ',pillAt:'okuyabildin'}
]};
