def musica(q,m):
    W,z=q.W,q.st
    def puf(s):q.note(s,420,.16,.12,((1,1),),16);q.slide(s,900,180,.12,.3);q.whoosh(s,.45,.25);q.brillo(s+.05,.04,12)
    q.boom(.02,.45);q.slide(.05,700,240,.1,.5)
    q.piano(z['g2'],W('g2','desaparece')-.1,[q.C,q.G],.2,.08);puf(W('g2','desaparece')-.05)
    q.piano(z['b1']-.05,z['h1']-.1,[q.C,q.F,q.G,q.C],.16,.09);puf(W('b2','puf'));puf(W('b4','puf'))
    q.piano(z['h1'],z['k1']-.1,[q.F,q.C],.28,.075)
    q.piano(z['k1'],z['m1']-.1,[q.Am],.34,.06);q.boom(z['m1']-.05,.3);q.pad(z['m1'],z['m2']-z['m1'],[45,52],.05);q.piano(z['m3'],z['m2']-.1,[q.Am,q.F],.36,.06)
    q.slide(W('m2','borrarse')-.1,500,160,.12,1);q.boom(z['m2'],.35);q.pad(z['m2'],z['n1']-z['m2'],[45,52,57],.045)
    s=z['n1']-.1
    while s<W('n2','ella')-.2:q.note(s,55,.2,.3,((1,1),),5);q.note(s+.17,82,.13,.25,((1,1),),6);s+=.36
    q.piano(z['n1'],W('n2','ella')-.3,[q.Am,q.F,q.G],.18,.075)
    for k in('techo','paredes'):q.whoosh(W('n2',k)-.1,.8,.35);q.boom(W('n2',k),.4);q.slide(W('n2',k),600,150,.1,.6)
    q.boom(W('n2','ella')-.05,.5);q.slide(W('n2','ella'),400,120,.1,1)
    q.pad(z['n4'],z['h3']-z['n4'],[53,60],.05);q.piano(W('n3','vine')-.1,z['h3']-.1,[q.F,q.G],.3,.07)
    q.brillo(z['h3']-.1,.05,34);q.slide(z['h3']-.1,250,1000,.1,.9);q.piano(z['h3'],z['c1']-.1,[q.C,q.G,q.Am,q.F],.17,.095)
    q.piano(z['c1']-.1,q.D,[q.C,q.F,q.G,q.C],.21,.095)
