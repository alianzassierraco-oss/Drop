import json,subprocess,wave,numpy as np
from guion import G
sr=44100
def load(k,v):
    r=1.13 if v=='mia' else 0;f=f'asetrate=44100*{r},aresample=44100,atempo={1/r:.4f},' if r else ''
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'voz/{k}.mp3','-af',f+'silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-17:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'<f4')
t=.12;st={};words=[];cl=[]
for k,v,gap,_ in G:
    a=load(k,v);st[k]=round(t,3);cl.append((t,a));ws=json.load(open(f'voz/{k}.json'));o=ws[0]['s']
    for w in ws:words.append({'w':w['w'].replace('...','…'),'s':round(t+w['s']-o,3),'e':round(t+w['e']-o,3),'k':k})
    t+=len(a)/sr+gap
D=round(t,2);json.dump({'st':st,'words':words,'dur':D},open('timeline.json','w'),ensure_ascii=False)
N=int(D*sr);v=np.zeros(N);x=np.zeros(N);rng=np.random.default_rng(5)
for s,a in cl:
    i=int(s*sr);a=a[:N-i];v[i:i+len(a)]+=a
m=lambda n:440*2**((n-69)/12);bell=((1,1),(2.76,.4),(5.4,.15));z=st
def note(s,f,a,d,h=((1,1),(2,.35),(3,.12)),dec=1.6,at=.008):
    i=int(s*sr);n=min(int(d*sr),N-i)
    if n<=0 or i<0:return
    k=np.arange(n)/sr;x[i:i+n]+=a*sum(np.sin(2*np.pi*f*q*k)*g*np.exp(-k*(dec+q)) for q,g in h)*np.minimum(1,k/at)*np.minimum(1,(n-np.arange(n))/1500)
def pad(s,d,ch,a):
    i=int(s*sr);n=min(int(d*sr),N-i);k=np.arange(n)/sr
    if n>0:x[i:i+n]+=a*sum(np.sin(2*np.pi*m(c)*k*(1+q))*.5 for c in ch for q in(-.002,.002))*np.minimum(1,k/.6)*np.minimum(1,(k[-1]-k)/.6)
def whoosh(s,d,a,up=0):
    i=int(s*sr);n=min(int(d*sr),N-i)
    if n<=0 or i<0:return
    w=rng.normal(size=n);w=np.convolve(w,np.ones(24)/24,'same')-np.convolve(w,np.ones(200)/200,'same');q=np.arange(n)/n;x[i:i+n]+=a*w*(q**2*(1-q)*6 if up else (1-q)**2*np.minimum(1,q*30))*3
def boom(s,a):
    i=int(s*sr);n=min(int(.7*sr),N-i)
    if n>0 and i>=0:k=np.arange(n)/sr;x[i:i+n]+=a*np.sin(2*np.pi*(38*k+22*(1-np.exp(-k*9))/9*2))*np.exp(-k*6)
def click(s):note(s,2100,.22,.05,((1,1),(1.7,.6)),30,.001);note(s+.03,900,.15,.05,((1,1),),40,.001)
def piano(a,b,ch,step,vol):
    i=0;s=a
    while s<b-.15:
        c=ch[(i//6)%len(ch)]
        if i%6==0:note(s,m(c[0]-12),vol*1.6,3);pad(s,step*6+.8,c,.02)
        note(s,m(c[[0,1,2,1,2,1][i%6]]+12),vol,2);s+=step;i+=1
Am,F,C,G_,Em=[57,60,64],[53,57,60],[60,64,67],[55,59,62],[52,55,59]
W=lambda k,q:next(w['s'] for w in words if w['k']==k and q in w['w'].lower())
# momentos compartidos con escena.js
off=z['g2']-.05;des=W('g2','desaparece')
click(off);boom(off,.5);whoosh(des-.05,.8,.35);boom(des,.4)
pad(0,z['b1'],[45,52],.05)
for i in range(6):s=z['b1']+.9+i*.42;boom(s,.32);click(s);whoosh(s+.05,.5,.13)
for q in(0,.75,1.4):s=W('b2','después')+.35+q;boom(s,.3);whoosh(s,.7,.2)
piano(z['h1'],z['k1'],[Am,F,Am,Em],.3,.075)
s=z['h1']
while s<z['k1']+1.2:note(s,55,.2,.35,((1,1),),4);note(s+.2,50,.14,.35,((1,1),),4);s+=.85
for q in(.9,1.6,2.3,3.0):whoosh(z['h1']+q,.6,.16)
piano(z['k1'],z['k1']+1.5,[F],.3,.08);whoosh(z['k1']+1.55,1.3,.3,1)
for i in range(14):note(z['k1']+1.7+i*.07,m(93-[0,3,5,7,10,12,15][i%7]),.04,1.2,bell)
# silencio alrededor de "¿Leo?"
whoosh(z['m1'],1.1,.25,1);piano(z['m1'],W('m1','menos')-.1,[C],.2,.08);piano(W('m1','nadie')-.1,z['h3']-.3,[Am,Em,F,Em],.34,.07);piano(z['h3']-.2,z['n1'],[F,G_,Am,F],.26,.08);piano(z['n1'],z['n2'],[Am,F,Am],.42,.06);pad(z['n1'],z['h4']-z['n1'],[45,52],.03);whoosh(z['n1']+1.4,1.5,.12,1);whoosh(z['n2']+.2,1.4,.12,1);pad(z['h4'],1.6,[57,64],.03)
s=W('h4','mano')
for i in range(26):note(s+i*.055,m(72+[0,4,7,12,16,19,24][i%7]),.05,1.4,bell)
boom(s,.3);piano(s+.2,D,[F,G_,C,C],.24,.1)
y=v+x*.62;y*=.89/np.abs(y).max();y[-400:]*=np.linspace(1,0,400)
o=wave.open('mezcla.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((y*32767).astype('<i2').tobytes());o.close();print(D,st)
