import numpy as np
def musica(T,sr=44100,cortes=(),vol=0.35,seed=1):
    """Base animada (Am-F-C-G, 110 bpm) con whoosh en cada corte de escena."""
    rng=np.random.default_rng(seed); n=int(T*sr); t=np.arange(n)/sr; mus=np.zeros(n); b=60/110
    def add(s0,x):
        s0=int(s0*sr); e=min(n,s0+len(x))
        if e>s0>=0: mus[s0:e]+=x[:e-s0]
    hz=lambda m:440*2**((m-69)/12); chords=[(57,60,64),(53,57,60),(48,52,55),(55,59,62)]
    for bar in range(int(T/(4*b))+1):
        ch=chords[bar%4]; t0=bar*4*b; tt=np.arange(int(4*b*sr))/sr; env=np.minimum(1,tt/0.4)*np.minimum(1,(4*b-tt)/0.4)
        add(t0,env*sum(0.025*np.sin(2*np.pi*hz(m)*tt)+0.012*np.sin(2*np.pi*hz(m)*2.003*tt) for m in ch))
        for i in range(8):
            m=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+24][i%4]; tt=np.arange(int(0.25*sr))/sr; add(t0+i*b/2,0.05*np.sin(2*np.pi*hz(m)*tt)*np.exp(-tt*12))
        for i in range(4): tt=np.arange(int(b*0.9*sr))/sr; add(t0+i*b,0.10*np.sin(2*np.pi*hz(ch[0]-24)*tt)*np.exp(-tt*3))
    for i in range(int(T/b)):
        tt=np.arange(int(0.25*sr))/sr; add(i*b,0.45*np.sin(2*np.pi*(48+80*np.exp(-tt*35))*tt)*np.exp(-tt*12))
        if i%2: tt=np.arange(int(0.15*sr))/sr; add(i*b,0.12*rng.standard_normal(len(tt))*np.exp(-tt*25))
        tt=np.arange(int(0.04*sr))/sr; h=rng.standard_normal(len(tt))*np.exp(-tt*120); add(i*b+b/2,0.05*np.diff(h,prepend=0))
    for c in cortes:
        tt=np.arange(int(0.4*sr))/sr; w=np.convolve(rng.standard_normal(len(tt)),np.ones(6)/6,"same"); add(c-0.3,0.08*w*np.sin(np.pi*tt/0.4))
    mus*=np.minimum(1,t/0.8)*np.minimum(1,(T-t)/1.5); return mus/np.abs(mus).max()*vol
