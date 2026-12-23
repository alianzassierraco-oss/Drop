"""Corta una toma tras la primera aparición de una palabra. Uso: recortar.py <whisper> origen.wav destino.wav palabra"""
import sys,subprocess,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
M=WhisperModel('small',device='cpu',compute_type='int8',download_root=sys.argv[1],local_files_only=True)
for q in sys.argv[2:]:
    o,d,p=q.split(',');a,sr=sf.read(o);x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',o,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4')
    W=[w for s in M.transcribe(x,language='es',word_timestamps=True)[0] for w in s.words];i=next(i for i,w in enumerate(W) if p in w.word.lower());e=W[i].end;n=W[i+1].start if i+1<len(W) else len(a)/sr
    # punto más silencioso entre el final de la palabra y la siguiente
    f=int(.03*sr);c=np.arange(int(max(e-.1,0)*sr),int(min(max(n+.1,e+.25),len(a)/sr)*sr)-f,f//2);r=[np.sqrt((a[k:k+f]**2).mean()) for k in c];k=c[int(np.argmin(r))]+f//2
    y=a[:k].copy();y[-f:]*=np.linspace(1,0,f);sf.write(d,y,sr);print(o,'->',round(k/sr,2),'de',round(len(a)/sr,2),'| palabra acaba',round(e,2))
