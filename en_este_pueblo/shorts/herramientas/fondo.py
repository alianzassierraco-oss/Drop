"""Tema de fondo propio de Villa Bloquín (composición original, sin muestras ajenas).
fondo(dur,sr,suave=False) -> señal mono. suave=True: sin batería, para momentos tristes. bajar_con_voz(f,v,sr) la baja mientras hablan."""
import numpy as np
BPM=126
ACORDES=[(42,[57,61,66]),(47,[59,62,66]),(38,[57,62,66]),(49,[56,61,65])]
MELODIA=[[(0,78),(1.5,76),(2,73),(3,74)],[(0,71),(1,74),(2.5,73),(3.5,71)],[(.5,69),(1.5,74),(2,78),(3,76)],[(0,77),(1,73),(2,68)],
[(0,73),(.5,74),(1,73),(2.5,78)],[(0,74),(1.5,71),(3,78),(3.5,76)],[(0,74),(1,73),(1.5,69),(3,66)],[(0,68),(1.5,71),(2.5,73)]]
f=lambda n:440*2**((n-69)/12)
def fondo(dur,sr,suave=False):
    N=int(dur*sr);x=np.zeros(N+sr*3);b=60/BPM;r=np.random.default_rng(8)
    def pon(s,y):
        i=int(s*sr)
        if i<N:x[i:i+len(y)]+=y[:len(x)-i]
    def nota(s,n,a,dec,arm,at=.004,d=1.2):
        k=np.arange(int(d*sr))/sr;pon(s,a*sum(g*np.sin(2*np.pi*f(n)*q*k)*np.exp(-k*dec*(1+.5*(q-1))) for q,g in arm)*np.minimum(1,k/at)*np.minimum(1,(d-k)/.02))
    piz=((1,1),(2,.45),(3,.2),(4,.08));mar=((1,1),(3.9,.18));baj=((1,1),(2,.35),(3,.1))
    for c in range(int(dur/(4*b))+1):
        t=c*4*b;g,ch=ACORDES[c%4]
        for q,o in((0,0),(1.5,0),(2,7),(3,0)) if not suave else ((0,0),(2,7)):nota(t+q*b,g+o,.20,3.2,baj,.008)
        for q in(.5,1.5,2.5,3.5) if not suave else (0,1,2,3):
            for n in ch:nota(t+q*b,n,.045,9 if not suave else 3,piz)
        if c>=2:
            for q,n in MELODIA[c%8]:nota(t+q*b,n,.085,4.5,mar,d=1.5)
        if not suave:
            for q in(0,2,2.5) if c%2 else (0,2):
                k=np.arange(int(.22*sr))/sr;pon(t+q*b,.24*np.sin(2*np.pi*(48*k+4*(1-np.exp(-k*28))))*np.exp(-k*16)*np.minimum(1,k/.002)*np.minimum(1,(.22-k)/.02))
            for q in(1,3):
                n=int(.06*sr);w=np.convolve(r.normal(size=n),np.ones(4)/4,'same');pon(t+q*b,.09*w*np.exp(-np.arange(n)/sr*60))
            for q in np.arange(0,4,.5):
                n=int(.03*sr);w=np.diff(r.normal(size=n+1));pon(t+q*b,(.022 if q%1 else .012)*w*np.exp(-np.arange(n)/sr*120))
    x=x[:N];x/=np.abs(x).max();e=np.minimum(1,np.arange(N)/(.15*sr))*np.minimum(1,(N-np.arange(N))/(1.2*sr));return x*e
def bajar_con_voz(x,v,sr,min_=.5):
    n=int(.25*sr);e=np.sqrt(np.maximum(0,np.convolve(v**2,np.ones(n)/n,'same')));e=np.minimum(1,e/.04);e=np.convolve(e,np.ones(n)/n,'same');return x*(1-(1-min_)*e)
