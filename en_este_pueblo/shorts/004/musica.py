def musica(q,m):
    W,z=q.W,q.st
    gota=lambda s:(q.slide(s,1500,500,.2,.12),q.note(s+.1,700,.12,.6,q.bell,4))
    gota(1.0);q.boom(1.15,.4);q.whoosh(1.1,1.3,.35);q.agua(W('g1','lágrima'),z['g2']-W('g1','lágrima'),.12)
    q.piano(z['g2']-.1,W('g2','aunque')-.1,[q.C],.17,.085);q.pad(W('g2','aunque')-.1,2.2,q.Am,.05);q.boom(W('g2','aunque')-.1,.3)
    q.piano(z['b1'],z['h1']-.1,[q.Am,q.F],.33,.075)
    s=z['h1']
    while s<z['h2']+.8:q.note(s,55,.2,.35,((1,1),),4);q.note(s+.2,50,.14,.35,((1,1),),4);s+=.8
    s=W('h2','una');gota(s+.75);q.boom(s+.85,.55);q.whoosh(s+.8,1.4,.4)
    q.agua(z['h3']-.5,z['k1']-z['h3']+.4,.2);q.piano(z['h3'],z['h4'],[q.Am,q.Dm],.2,.08);q.boom(z['h4'],.35)
    q.agua(z['k1'],z['k3']-z['k1'],.07);q.piano(z['k1'],z['k3']-.1,[q.F,q.G,q.Em,q.Am],.32,.085)
    q.whoosh(z['k3'],2,.25,1);q.brillo(z['k3']+.3,.04,26);q.piano(z['k3'],z['c1']-.2,[q.F,q.G,q.C,q.Am],.24,.09)
    s=W('h5','inundaba')
    q.piano(z['c1']-.1,q.D,[q.F,q.G,q.C],.24,.095);q.brillo(z['c1'],.035,14)
