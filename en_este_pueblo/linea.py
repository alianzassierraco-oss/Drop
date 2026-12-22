"""Monta la línea de tiempo (timeline.json) y la mezcla de audio (mezcla.wav)."""
import json,subprocess,wave,numpy as np
sr=44100
ORD=[('s1',0,.55),('s2',0,.5),('s3',0,.7),('s4',0,.6),('s5',0,1.9),('s6',0,1.25),('s6b',0,1.5),('s7',0,.75),('s7b',0,1.5),('s8',0,1.5)]
def load(k):
    f='rubberband=pitch=1.16,' if 0 else ('asetrate=44100*1.13,aresample=44100,atempo=0.9,' if k=='s6b' else '')
    r=subprocess.run(['ffmpeg','-v','error','-i',f'voz/{k}.mp3','-af',f+'loudnorm=I=-17:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'<f4')
t=0;st={};words=[];cl=[]
for k,_,gap in ORD:
    a=load(k);st[k]=round(t,3);cl.append((t,a))
    for w in json.load(open(f'voz/{k}.json')):words.append({'w':w['w'].replace('...','…'),'s':round(t+w['s'],3),'e':round(t+w['e'],3),'k':k})
    t+=len(a)/sr+gap
D=round(t,2);st['fin']=D;json.dump({'st':st,'words':words,'dur':D},open('timeline.json','w'),ensure_ascii=False)
N=int(D*sr);v=np.zeros(N);x=np.zeros(N)
for s,a in cl:
    i=int(s*sr);a=a[:N-i];v[i:i+len(a)]+=a
def note(s,f,a,d,h=((1,1),(2,.35),(3,.12)),dec=1.6):
    i=int(s*sr);n=min(int(d*sr),N-i)
    if n<=0 or i<0:return
    k=np.arange(n)/sr;x[i:i+n]+=a*sum(np.sin(2*np.pi*f*m*k)*g*np.exp(-k*(dec+m)) for m,g in h)*np.minimum(1,k/.008)*np.minimum(1,(n-np.arange(n))/2000)
m=lambda n:440*2**((n-69)/12)
def prog(a,b,ch,step,vol,lo=.15):
    i=0;s=a
    while s<b-.2:
        c=ch[(i//4)%len(ch)]
        if i%4==0:note(s,m(c[0]-12),lo,2.6)
        note(s,m(c[[0,1,2,1][i%4]]+12),vol,1.8);s+=step;i+=1
C,F,G,Am,Em=[60,64,67],[53,57,60],[55,59,62],[57,60,64],[52,55,59]
tv=[w['s'] for w in words if w['w']=='Tomás'][0]-.15
prog(0,tv,[C,F],.45,.09);prog(tv,st['s3'],[Am,F,C,Em],.62,.08)
prog(st['s3'],st['s4'],[F,C,Am,G],.5,.08);prog(st['s4'],st['s5'],[Am,Em,F,Em],.68,.08)
prog(st['s5'],st['s6']-.1,[F,G,C,Am],.42,.1);prog(st['s6'],st['s6']+2.2,[Am],.75,.06)
# silencio antes de "Papá"; el piano vuelve después
prog(st['s6b']+1.0,st['s7b']-.5,[F,C,G,Am],.55,.09);prog(st['s7b']+1.1,D-.3,[F,G,C,C],.45,.11)
bell=((1,1),(2.76,.4),(5.4,.15))
W=lambda k,q:next(w['s'] for w in words if w['k']==k and q in w['w'])
c=0
for i in range(int(3.5*30)):
    q=int(i/30*3.2)
    if q!=c:note(i/30,1900,.04,.06);c=q
for q,f in(('Cien',84),('Doscientas',88),('Treinta',91)):note(W('s3',q),m(f),.1,1.6,bell)
for i in range(14):note(W('s3','Treinta')+.1*i,m(79+[0,2,4,7,9,12,14][i%7]),.035,.9,bell)
s=W('s5','frascos')
for i in range(34):note(s+.1*i,m(72+[0,4,7,12,16,19,24][i%7]),.045,1.2,bell)
note(st['s6b']+.05,m(84),.09,2.5,bell)
for i,w in enumerate([w for w in words if w['k']=='s7b']):note(w['s'],m(79-4*i),.07,2,bell)
x*=np.minimum(1,(N-np.arange(N))/(sr*.8))
y=v*1.0+x*.62;y*=.89/np.abs(y).max()
w=wave.open('mezcla.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
print(D,st)
