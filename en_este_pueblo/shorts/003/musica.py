def musica(q,m):
    W,z=q.W,q.st
    enc=lambda s:(q.slide(s,900,260,.16,.32),q.note(s+.3,1300,.07,.5,q.bell,4))
    for s in(.75,W('g1','encogía'),W('g2','desayuno')+.35,W('g2','zapatos')+.35):enc(s)
    q.piano(0,z['b1']+1,[q.C,q.F,q.G,q.C],.19,.085)
    q.piano(z['b1']+1.1,z['h1'],[q.Am],.34,.07)
    q.piano(z['h1'],W('h1','trabajó')-.5,[q.C],.19,.085)
    s=W('h1','trabajó')-.4
    while s<z['h2']-.3:q.note(s,1900,.05,.05,((1,1),),30,.001);q.note(s+.25,1500,.05,.05,((1,1),),30,.001);s+=.5
    q.piano(W('h1','trabajó')-.4,z['h2']-.2,[q.Am,q.F],.3,.07);q.brillo(z['h2']-.1,.045,14)
    q.pad(W('h2','mamá'),z['k2']-W('h2','mamá'),[45,52],.045);q.boom(W('h2','mamá')-.1,.35)
    q.piano(z['k2'],z['k3']-.1,[q.Am,q.Em],.36,.06);q.brillo(W('k2','zapato')-.1,.03,10)
    q.piano(z['k3'],z['h3']-.2,[q.F],.34,.08)
    q.piano(z['h3']-.2,z['h4'],[q.C,q.G,q.Am,q.F],.2,.085)
    s=W('h4','creció')-.1;q.slide(s,260,700,.13,.35);q.slide(s+.6,320,1000,.14,.4);q.boom(s+.6,.3);q.brillo(s+.6,.05,26)
    q.piano(z['c1']-.2,q.D,[q.C,q.F,q.G,q.C],.22,.095)
