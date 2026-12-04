# usage: gen.py <dir> est [chars/s]  -> words.js from script.txt with estimated timings; constants fitted on 12
#                                       ElevenLabs v4 Turkish voice-overs (words 0.02+0.055 s/char, 0.03 s gap, 0.35 s after . ! ? ; :
#                                       0.15 s after a comma; ~15.3 chars/s); chars/s rescales words and gaps, not pauses
#        gen.py <dir> real [audio-s] -> words.js from words.json ([{text,start,end},...]); with the voice
#                                       length, DUR = audio length + fixed 0.5 s tail (cta pill sits on the last word
#                                       and needs ~1 s on screen), rounded up to a whole 30 fps frame
import sys,re,json,math
sys.stdout.reconfigure(encoding='utf-8')  # Windows console code page garbles Turkish paths
d,mode=sys.argv[1],sys.argv[2]
arg=float(sys.argv[3]) if len(sys.argv)>3 else None
if mode=='est':
    txt=re.sub(r'\[[^\]]*\]','',open(f'{d}/script.txt',encoding='utf-8').read())
    toks=txt.split()
    k=15.3/arg if arg else 1
    t=0.08;W=[]
    for w in toks:
        dur=(0.02+0.055*len(w))*k;W.append([w,round(t,3),round(t+dur,3)])
        t+=dur+(0.35 if re.search(r'[.!?…;:]$',w) else 0.15 if w.endswith(',') else 0.03*k)
else:
    W=[[w['text'],w['start'],w['end']] for w in json.load(open(f'{d}/words.json',encoding='utf-8')) if not re.fullmatch(r'\[[^\]]*\]',w['text'])]
dur=round(math.ceil((arg+0.5)*30)/30,3) if mode=='real' and arg else round(W[-1][2]+0.7,1)
open(f'{d}/words.js','w',encoding='utf-8').write('const WORDS='+json.dumps(W,ensure_ascii=False)+';const DUR='+str(dur)+';')
print(d,len(W),'words dur',dur)
