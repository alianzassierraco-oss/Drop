"""Alinea voces libres con el texto (Whisper), avisa si alguna palabra no se entiende y mezcla la música.
Uso: python herramientas/linea.py 003 <carpeta del modelo whisper>. La música de cada episodio está en NNN/musica.py"""
import sys,json,re,subprocess,wave,difflib,unicodedata,numpy as np
from pathlib import Path
ep=Path(__file__).resolve().parent.parent/sys.argv[1];sys.path.insert(0,str(ep))
from guion import G
from faster_whisper import WhisperModel
M=WhisperModel('small',device='cpu',compute_type='int8',download_root=sys.argv[2],local_files_only=True)
sr=44100;TONO={'nar':1,'nino':1.32,'mama':1.2,'vec':.86,'nina':1.1,'dani':1.1,'viejo':1,'papa':1.1,'sara':1.08,'bruno':1.17,'abu':1}
lim=lambda s:re.sub(r'[^a-zñ0-9]','',unicodedata.normalize('NFD',s.lower().replace('ñ','#')).encode('ascii','ignore').decode().replace('#','ñ'))
def load(k,v):
    r=TONO[v];f=f'aresample=44100,asetrate={44100*r},aresample=44100,atempo={1/r:.4f},' if r!=1 else ''
    sil='silenceremove=start_periods=1:start_threshold=-42dB'
    return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(ep/f'voz/{k}.wav'),'-af',f+f'{sil},areverse,{sil},areverse,loudnorm=I=-17:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'<f4')
t=.12;st={};words=[];cl=[];mal=0
for k,v,gap,txt in G:
    a=load(k,v);d=len(a)/sr;st[k]=round(t,3);cl.append((t,a))
    x=np.interp(np.arange(int(d*16000))/16000,np.arange(len(a))/sr,a).astype('f4')
    h=[w for s in M.transcribe(x,language='es',word_timestamps=True,beam_size=5)[0] for w in s.words]
    tw=[w for w in txt.split() if lim(w)];A=[lim(w) for w in tw];B=[lim(w.word) for w in h]
    r=difflib.SequenceMatcher(None,''.join(A),''.join(B)).ratio()
    if r<.93:mal+=1
    print(k,round(d,2),'OK' if r>=.93 else f'REVISAR {r:.2f}','|',' '.join(w.word.strip() for w in h))
    L=[None]*len(tw)
    for i,j,n in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for q in range(n):L[i+q]=(h[j+q].start,h[j+q].end)
    i=0
    while i<len(L):
        if L[i]:i+=1;continue
        j=i
        while j<len(L) and not L[j]:j+=1
        a0=L[i-1][1] if i else 0;b0=L[j][0] if j<len(L) else d;b0=max(b0,a0+.12*(j-i));n=[len(A[q])+1 for q in range(i,j)];c=a0
        for q in range(i,j):e=c+(b0-a0)*n[q-i]/sum(n);L[q]=(c,e);c=e
        i=j
    words+=[{'w':w,'s':round(t+s,3),'e':round(t+e,3),'k':k} for w,(s,e) in zip(tw,L)]
    t+=d+gap
D=round(t,2);json.dump({'st':st,'words':words,'dur':D},open(ep/'timeline.json','w'),ensure_ascii=False)
N=int(D*sr);v=np.zeros(N);x=np.zeros(N);rng=np.random.default_rng(5)
for s,a in cl:i=int(s*sr);a=a[:N-i];v[i:i+len(a)]+=a
m=lambda n:440*2**((n-69)/12)
class Q:
    st=st;D=D;Am,F,C,G,Em,Dm=[57,60,64],[53,57,60],[60,64,67],[55,59,62],[52,55,59],[50,53,57]
    bell=((1,1),(2.76,.4),(5.4,.15))
    @staticmethod
    def W(k,q):return next(w['s'] for w in words if w['k']==k and q in w['w'].lower())
    @staticmethod
    def note(s,f,a,d,h=((1,1),(2,.35),(3,.12)),dec=1.6,at=.008):
        i=int(s*sr);n=min(int(d*sr),N-i)
        if n<=0 or i<0:return
        k=np.arange(n)/sr;x[i:i+n]+=a*sum(np.sin(2*np.pi*f*q*k)*g*np.exp(-k*(dec+q)) for q,g in h)*np.minimum(1,k/at)*np.minimum(1,(n-np.arange(n))/1500)
    @staticmethod
    def slide(s,f0,f1,a,d):
        i=int(s*sr);n=min(int(d*sr),N-i)
        if n<=0:return
        q=np.arange(n)/n;f=f0*(f1/f0)**q;x[i:i+n]+=a*np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*q)**.5
    @staticmethod
    def whoosh(s,d,a,up=0):
        i=int(s*sr);n=min(int(d*sr),N-i)
        if n<=0 or i<0:return
        w=rng.normal(size=n);w=np.convolve(w,np.ones(24)/24,'same')-np.convolve(w,np.ones(200)/200,'same');q=np.arange(n)/n;x[i:i+n]+=a*w*(q**2*(1-q)*6 if up else (1-q)**2*np.minimum(1,q*30))*3
    @staticmethod
    def agua(s,d,a):
        i=int(s*sr);n=min(int(d*sr),N-i);w=rng.normal(size=n);w=np.convolve(w,np.ones(60)/60,'same');q=np.arange(n)/sr;x[i:i+n]+=a*5*w*(.7+.3*np.sin(q*4))*np.minimum(1,q/.5)*np.minimum(1,(d-q)/.6)
    @staticmethod
    def boom(s,a):
        i=int(s*sr);n=min(int(.7*sr),N-i)
        if n>0 and i>=0:k=np.arange(n)/sr;x[i:i+n]+=a*np.sin(2*np.pi*(38*k+22*(1-np.exp(-k*9))/9*2))*np.exp(-k*6)
    @classmethod
    def pad(c,s,d,ch,a):
        i=int(s*sr);n=min(int(d*sr),N-i)
        if n>1:k=np.arange(n)/sr;x[i:i+n]+=a*sum(np.sin(2*np.pi*m(o)*k*(1+q))*.5 for o in ch for q in(-.002,.002))*np.minimum(1,k/.6)*np.minimum(1,(k[-1]-k)/.6)
    @classmethod
    def piano(c,a,b,ch,step,vol):
        i=0;s=a
        while s<b-.15:
            o=ch[(i//6)%len(ch)]
            if i%6==0:c.note(s,m(o[0]-12),vol*1.6,3);c.pad(s,step*6+.8,o,.02)
            c.note(s,m(o[[0,1,2,1,2,1][i%6]]+12),vol,2);s+=step;i+=1
    @classmethod
    def brillo(c,s,a=.05,n=20):
        for i in range(n):c.note(s+i*.055,m(72+[0,4,7,12,16,19,24][i%7]),a,1.4,c.bell)
    # Tema propio de fondo (fondo.py): llamar desde musica.py, q.fondo(inicio, fin, volumen, suave)
    @staticmethod
    def fondo(a,b,vol=.3,suave=False):
        from fondo import fondo,bajar_con_voz
        i=int(max(0,a)*sr);n=min(int((b-a)*sr),N-i)
        if n>0:x[i:i+n]+=vol*bajar_con_voz(fondo(n/sr,sr,suave)[:n],v[i:i+n],sr)
from musica import musica
musica(Q,m)
y=v+x*.6;y*=.89/np.abs(y).max();y[-400:]*=np.linspace(1,0,400)
o=wave.open(str(ep/'mezcla.wav'),'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((y*32767).astype('<i2').tobytes());o.close();print('duración',D,'líneas a revisar',mal)
