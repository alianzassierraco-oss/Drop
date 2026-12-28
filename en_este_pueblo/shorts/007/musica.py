def musica(q,m):
    W,z=q.W,q.st
    def ring(s,d=.8,v=.075):
        i=0
        while i*.045<d:q.note(s+i*.045,1320 if i%2 else 1660,v,.12,((1,1),(2.7,.35)),22,.002);i+=1
    def tic(a,b,v=.1,p=.5):
        s=a;i=0
        while s<b:q.note(s,1900 if i%2 else 2300,v,.05,((1,1),(1.6,.5)),40,.001);s+=p;i+=1
    ring(.02,.9,.09);q.boom(.02,.45);q.pad(0,z['b1'],[45,52],.05)
    tic(z['g2'],z['b1']);q.boom(W('g2','tres')-.05,.35);q.slide(W('g2','futuro')-.1,900,250,.09,.7);q.brillo(W('g2','futuro')-.1,.03,14)
    s=W('b1','corre')-.05;q.boom(s,.45);q.piano(z['b1'],s-.1,[q.Am],.24,.06)
    while s<z['b2']+.9:q.note(s,60,.2,.25,((1,1),),6);s+=.2
    t=W('b2','cayó')-.1;q.whoosh(t-.35,.6,.4,1);q.boom(t+.4,.7);q.whoosh(t+.4,1,.35)
    q.pad(z['h1'],z['k1']-z['h1'],[45,52],.05);tic(z['h1'],W('h1','hasta')-.1);ring(z['k1']-1.15,.95,.09)
    q.pad(z['k1'],z['n1']-z['k1'],[45,52,57],.045)
    q.piano(z['k2'],z['m1']-.1,[q.Am],.36,.05);q.piano(z['m1'],z['k3']-.1,[q.F,q.Em],.36,.06);q.boom(W('m1','diez')-.05,.25)
    s=W('m2','colgó')-.05
    for i in range(3):q.note(s+.35+i*.3,440,.05,.18,((1,1),),2)
    q.piano(z['n1'],z['n2']-.1,[q.C,q.G,q.Am],.19,.08)
    s=z['n2']
    while s<z['h3']-.1:q.note(s,55,.22,.3,((1,1),),5);q.note(s+.17,50,.15,.3,((1,1),),5);s+=.62
    t=W('h3','camión')-.25;q.slide(t-.3,190,150,.2,1.7);q.slide(t-.3,240,190,.16,1.7);q.whoosh(t-.2,.8,.5,1);q.boom(t+.55,.8);q.whoosh(t+.5,1.4,.6)
    q.pad(t+1.7,z['h4']-t-1.7,[57,64],.05)
    tic(z['h4'],z['l1']-1.1,.07);ring(W('h4','sonar')-.1,.8,.06)
    q.piano(z['l1']-.2,z['c1']-.1,[q.F,q.G,q.C],.22,.085);q.brillo(W('l1','papá')-.1,.05,26)
    q.piano(z['c1']-.1,q.D,[q.C,q.F,q.G,q.C],.22,.095)
