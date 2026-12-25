def musica(q,m):
    W,z=q.W,q.st
    def casc(a,b,v=.02,p=.3):
        s=a
        while s<b:
            for f in(3100,4150,5300):q.note(s,f,v,.12,((1,1),),30,.001)
            s+=p
    def tic(a,b,v=.12,p=.5):
        s=a;i=0
        while s<b:q.note(s,1900 if i%2 else 2300,v,.05,((1,1),(1.6,.5)),40,.001);s+=p;i+=1
    def toc(s,v=.4):q.note(s,150,v,.14,((1,1),(2.3,.4)),28,.002)
    tic(0,z['g2']-.1);q.boom(.05,.4);q.pad(0,z['g2'],[45,52],.05)
    q.brillo(W('g2','vuelven')-.1,.04,22);q.piano(z['g2'],z['b1'],[q.F,q.G],.26,.08);casc(z['g2'],z['b1'])
    tic(z['b1'],z['b2']-.1,.13);q.pad(z['b1'],z['b2']-z['b1'],[45,52],.05);q.whoosh(W('b1','van')-.1,.9,.3);q.boom(W('b1','van'),.35)
    q.piano(z['b2'],z['h1']-.1,[q.C,q.G,q.Am,q.F],.17,.085);casc(z['b2'],z['h1']-.2)
    for i in range(4):q.whoosh(z['b2']+.15+i*.7,.35,.2)
    q.pad(z['h1'],z['h2']-z['h1'],[45,52],.04)
    for i in range(3):toc(W('h1','tocaron')-.15+i*.24)
    q.slide(z['h2']-.1,300,800,.13,.35);q.brillo(z['h2'],.05,20)
    q.piano(z['h2']+.1,z['m1']-.2,[q.C,q.F,q.G,q.C],.18,.09);casc(z['h2'],z['m1']-.3,.025)
    for i in range(4):q.note(W('k2','sonaba')-.1+i*.28,1050,.09,.5,q.bell,5)
    q.piano(z['m1'],z['n2'],[q.Am,q.Em,q.F,q.Em],.34,.07);tic(z['m2'],z['h3']-.1,.07,.6)
    q.piano(z['n2'],z['h3']-.4,[q.F,q.G],.34,.07)
    q.boom(z['h3']+.05,.3);q.whoosh(z['h3']+.75,1.5,.3);q.brillo(z['h3']+.8,.045,24)
    q.piano(z['h4'],z['c1']-.1,[q.Am,q.F],.34,.075)
    q.brillo(W('h4','plato')-.1,.04,14);q.piano(z['c1']-.1,q.D,[q.C,q.F,q.G,q.C],.22,.095);casc(z['c1'],q.D-.4)
