"""Línea de tiempo y mezcla (voces + música + ambiente) de L01."""
import json,subprocess,wave,numpy as np
from guion import G
sr=44100
PIT={'nilo':1.13,'vera':1.12,'abuela':.93,'vecina':1.06,'alcalde':.94,'pozo':.8}
def load(k,v):
    r=PIT.get(v);f=f'asetrate=44100*{r},aresample=44100,atempo={1/r:.4f},' if r else ''
    if v=='pozo':f+='aecho=0.8:0.7:180|360:0.45|0.25,'
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'voz/{k}.mp3','-af',f+'loudnorm=I=-17:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'<f4')
t=.6;st={};words=[];cl=[];g=0
for k,v,gap,_ in G:
    a=load(k,v);st[k]=round(t,3);cl.append((t,a));n=0;ws=json.load(open(f'voz/{k}.json'))
    for i,w in enumerate(ws):
        q=w['w'].replace('...','…');words.append({'w':q,'s':round(t+w['s'],3),'e':round(t+w['e'],3),'k':k,'g':g});n+=len(q)
        rest=len(ws)-1-i
        if q[-1] in '.,?!…' or (n>=20 and rest>1):g+=1;n=0
    g+=1;t+=len(a)/sr+gap
D=round(t+4,2);st['fin']=round(t,3);json.dump({'st':st,'words':words,'dur':D},open('timeline.json','w'),ensure_ascii=False)
N=int(D*sr);v=np.zeros(N);x=np.zeros(N);rng=np.random.default_rng(3)
for s,a in cl:
    i=int(s*sr);a=a[:N-i];v[i:i+len(a)]+=a
m=lambda n:440*2**((n-69)/12)
def note(s,f,a,d,h=((1,1),(2,.35),(3,.12)),dec=1.6,at=.008):
    i=int(s*sr);n=min(int(d*sr),N-i)
    if n<=0 or i<0:return
    k=np.arange(n)/sr;x[i:i+n]+=a*sum(np.sin(2*np.pi*f*q*k)*g*np.exp(-k*(dec+q)) for q,g in h)*np.minimum(1,k/at)*np.minimum(1,(n-np.arange(n))/2000)
def pad(s,d,ch,a):
    i=int(s*sr);n=min(int(d*sr),N-i);k=np.arange(n)/sr
    if n>0:x[i:i+n]+=a*sum(np.sin(2*np.pi*m(c)*k*(1+z))*.5 for c in ch for z in(-.0015,.0015))*np.minimum(1,k/1.2)*np.minimum(1,(k[-1]-k)/1.2)
def prog(a,b,ch,step,vol,p=.022):
    i=0;s=a
    while s<b-.3:
        c=ch[(i//8)%len(ch)]
        if i%8==0:note(s,m(c[0]-12),vol*1.5,3.5);pad(s,min(step*8+1,b-s+1),c,p)
        note(s,m(c[[0,1,2,1,0,2,1,2][i%8]]+12),vol*(1 if i%4==0 else .75),2);s+=step;i+=1
def wind(a,b,vol):
    i,j=int(a*sr),min(int(b*sr),N);n=j-i;w=np.convolve(rng.normal(size=n),np.ones(90)/90,'same');k=np.arange(n)/sr;x[i:j]+=w*vol*(.6+.4*np.sin(k*1.7))*np.sin(np.pi*np.arange(n)/n)**.5*3
C,F,Gm,Am,Em,Dm=[60,64,67],[53,57,60],[55,59,62],[57,60,64],[52,55,59],[50,53,57]
bell=((1,1),(2.76,.4),(5.4,.15))
z=st
prog(0,z['a4'],[Am,F,C,Gm],.36,.075);prog(z['a4'],z['b1']-.4,[Am,Em],.4,.085)
prog(z['b1'],z['c1']-.5,[Am,Dm,F,Em],.42,.065);prog(z['c1'],z['d1']-.3,[C,F,Am,Gm],.34,.08)
prog(z['d1'],z['d2']-.3,[C,Gm,F,Gm],.21,.09)
W=lambda k,q:next(w['s'] for w in words if w['k']==k and q in w['w'])
dz=W('d2','doce')
for i in range(6):note(dz+.15+i*.62,m(55),.13,3,bell,.8)
wind(W('d2','sopla'),z['d4']+.5,.55)
for i in range(int((z['e1']-z['d5']+.6)/.27)):note(z['d5']-.3+i*.27,m([45,45,52,45,48,45,53,52][i%8]),.12,.5)
pad(z['d5'],z['d6']-z['d5'],[57,60,64],.03);wind(z['d5'],z['e1'],.3)
s=z['e1']-.4
while s<z['e6']-.5:pad(s,6,[33,45,52,57+int(s)%2],.045);s+=4.6
for i in range(14):
    q=z['e1']+i*2.1+rng.random()
    if q<z['e6']:note(q,m(84+int(rng.integers(0,5))),.035,1.5,bell)
for i in range(4):note(z['e5']+i*1.15,60,.3,.4,((1,1),),3);note(z['e5']+i*1.15+.25,55,.22,.4,((1,1),),3)
# silencio antes de "Nilo... es la sombra."
pad(z['e7']+1.2,5,[45,52,57,60,64],.05);note(z['e7']+1.2,m(45),.22,4)
prog(z['f1'],z['f4'],[Am,F,Dm,Em],.46,.07);prog(z['f4'],z['g3']-.3,[F,C,Dm,Am],.6,.07)
prog(z['g4'],z['h1']-.4,[F,C,Em,Am],.7,.08);prog(z['h1'],z['h4']-.3,[F,Gm,C,Am],.42,.085)
prog(z['h4'],z['h5'],[Am,Em],.6,.06);prog(z['h5'],D-1,[F,Gm,Am,C,F,Gm,C,C],.36,.1)
for i in range(18):note(W('h5','bufanda')+.06*i,m(72+[0,4,7,12,16,19,24][i%7]),.04,1.4,bell)
for i in range(16):note(z['g4']+1.2+.12*i,m(96-[0,3,5,7,10,12,15][i%7]),.03,1.3,bell)
x*=np.minimum(1,(N-np.arange(N))/(sr*2.5))
y=v+x*.6;y*=.89/np.abs(y).max()
o=wave.open('mezcla.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((y*32767).astype('<i2').tobytes());o.close()
print(D,st)
