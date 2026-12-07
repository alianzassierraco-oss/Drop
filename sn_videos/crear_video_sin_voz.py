"""Video de reseña SN DECANTS SIN voz: solo subtítulos y música animada de fondo.
Uso: python3 crear_video_sin_voz.py perfumes/<carpeta>/config.json"""
import json, subprocess, sys, os, random, numpy as np, soundfile as sf
AQUI=os.path.dirname(os.path.abspath(__file__))
cfg_path=sys.argv[1]; base=os.path.dirname(os.path.abspath(cfg_path)); c=json.load(open(cfg_path))
sys.argv=[sys.argv[0]]; exec(open(os.path.join(AQUI,"crear_video.py")).read().split("MIN={")[0].split("cfg_path=sys.argv[1]")[1].split("\n",1)[1])  # paletas y rutas
MIN={"dupe":4.8,"hook":3.6,"reveal":3.4,"notas":8.5,"acordes":5.5,"stats":5.0,"uso":5.5,"veredicto":4.5,"cta":4.5}
guion=[]
for kind,sub,_ in c["escenas"]:
    L=len(sub.split())*0.36; dur=round(max(MIN[kind],L+1.2),2); guion.append([dur,kind,sub,"",L+0.4])
T=sum(g[0] for g in guion); sr=44100; t=np.arange(int(T*sr))/sr; n=len(t)
bpm=110; b=60/bpm; mus=np.zeros(n)
def add(s0,x):
    s0=int(s0*sr); e=min(n,s0+len(x));
    if e>s0: mus[s0:e]+=x[:e-s0]
chords=[(57,60,64),(53,57,60),(48,52,55),(55,59,62)]  # Am F C G (midi)
hz=lambda m:440*2**((m-69)/12)
for bar in range(int(T/(4*b))+1):
    ch=chords[bar%4]; t0=bar*4*b; tt=np.arange(int(4*b*sr))/sr; env=np.minimum(1,tt/0.4)*np.minimum(1,(4*b-tt)/0.4)
    add(t0,env*sum(0.025*np.sin(2*np.pi*hz(m)*tt)+0.012*np.sin(2*np.pi*hz(m)*2.003*tt) for m in ch))   # pad
    for i in range(8):  # arpegio
        m=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+24][i%4]; tt=np.arange(int(0.25*sr))/sr
        add(t0+i*b/2,0.05*np.sin(2*np.pi*hz(m)*tt)*np.exp(-tt*12))
    for i in range(4):  # bajo
        tt=np.arange(int(b*0.9*sr))/sr; add(t0+i*b,0.10*np.sin(2*np.pi*hz(ch[0]-24)*tt)*np.exp(-tt*3))
for i in range(int(T/b)):
    tt=np.arange(int(0.25*sr))/sr; add(i*b,0.45*np.sin(2*np.pi*(48+80*np.exp(-tt*35))*tt)*np.exp(-tt*12))  # bombo
    if i%2: tt=np.arange(int(0.15*sr))/sr; add(i*b,0.12*np.random.randn(len(tt))*np.exp(-tt*25))      # clap
    tt=np.arange(int(0.04*sr))/sr; h=np.random.randn(len(tt))*np.exp(-tt*120); add(i*b+b/2,0.05*np.diff(h,prepend=0))  # hi-hat
acc=0
for g in guion[1:]:  # whoosh en cada cambio de escena
    acc+=guion[guion.index(g)-1][0]; tt=np.arange(int(0.4*sr))/sr; w=np.random.randn(len(tt)); w=np.convolve(w,np.ones(6)/6,"same")
    add(acc-0.3,0.08*w*np.sin(np.pi*tt/0.4))
mus*=np.minimum(1,t/0.8)*np.minimum(1,(T-t)/1.5)
mus=mus/np.abs(mus).max()*0.35   # música baja
wav=os.path.join(base,"_m.wav"); muto=os.path.join(base,"_mudo.mp4"); cj=os.path.join(base,"_render.json")
sf.write(wav,mus,sr); c["guion"]=guion; json.dump(c,open(cj,"w"),ensure_ascii=False)
subprocess.run(["python3",os.path.join(AQUI,"plantilla.py"),cj,muto],check=True)
out=os.path.join(base,c.get("salida_sin_voz","video_sin_voz.mp4"))
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",muto,"-i",wav,"-c:v","copy","-c:a","aac","-b:a","192k","-shortest",out],check=True)
for f in (wav,muto,cj): os.remove(f)
print("Listo:",out)
