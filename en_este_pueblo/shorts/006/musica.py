def musica(q,m):
    W,z=q.W,q.st
    q.boom(.03,.45);q.whoosh(.05,.7,.3);q.slide(.1,300,620,.1,.5)
    s=W('g2','sueltas');q.piano(z['g2'],s-.1,[q.C,q.G],.2,.08);q.slide(s,320,1200,.13,1.1);q.whoosh(s,1.2,.25,1)
    q.piano(z['b1'],z['h1']-.1,[q.C,q.G,q.Am,q.F],.17,.085)
    for k in('poste','mochila','abuela'):q.note(W('b1',k),1300,.09,.4,q.bell,5)
    q.brillo(z['k1']-.1,.045,16)
    q.piano(z['h1'],z['h2'],[q.Am,q.Em],.3,.07);q.boom(z['h2']-.05,.4)
    q.pad(z['h2'],z['h3']-z['h2']+1.6,[45,52],.045);q.piano(z['h3'],W('h3','llegó')-.1,[q.Am],.34,.06)
    s=W('h3','llegó')-.1;q.whoosh(s,2.2,.45);q.whoosh(s+.7,2,.4,1);q.boom(z['m1']-.35,.5);q.slide(z['m1']-.35,500,1300,.13,.6)
    s=z['m1']+.5
    while s<z['m2']+3.0:q.note(s,55,.2,.3,((1,1),),5);q.note(s+.19,82,.14,.25,((1,1),),6);s+=.38
    q.piano(z['m2'],z['m2']+3.0,[q.Am,q.F,q.G],.19,.08);q.pad(z['m2']+3,z['n1']-z['m2']-3,[57,64],.04)
    q.piano(z['n1'],z['n2'],[q.Am,q.F,q.Em],.38,.065);q.piano(z['n2'],z['n3']-.2,[q.F,q.G],.34,.07)
    q.boom(z['n2']+.1,.25)
    s=W('n3','dejaron')-.1;q.slide(s,240,900,.13,1.2);q.brillo(s,.05,30);q.piano(z['n3'],z['l1']-.1,[q.F,q.G],.2,.09)
    q.piano(z['l1'],z['c1']-.1,[q.C,q.G,q.Am,q.F],.17,.095);q.brillo(z['l1'],.045,20)
    q.piano(z['c1']-.1,q.D,[q.C,q.F,q.G,q.C],.22,.095)
