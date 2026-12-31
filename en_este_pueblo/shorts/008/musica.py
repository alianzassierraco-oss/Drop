def musica(q,m):
    W,z=q.W,q.st
    def camp(s,v=.16):
        for f,a in((196,1),(392,.5),(494,.35),(784,.2)):q.note(s,f,v*a,2.2,q.bell,1.6)
    def pop(s):q.note(s,620,.12,.12,((1,1),),18);q.slide(s,500,1500,.1,.25);q.brillo(s+.05,.035,10)
    camp(.02,.2);q.boom(.02,.4);q.pad(0,z['g2'],[45,52],.05)
    q.piano(z['g2'],z['h1']-.15,[q.C,q.G,q.Am,q.F],.18,.085)
    for s in(W('g2','borra'),W('b1','adiós'),W('b2','adiós')):pop(s)
    q.boom(z['h1']-.05,.45);q.pad(z['h1'],z['k1']-z['h1'],[45,52,57],.045);camp(z['h1'],.12)
    q.piano(z['h2'],z['k1']-.1,[q.Am,q.F],.38,.06);q.boom(W('h2','murió')-.05,.25)
    q.piano(z['k1'],z['n1']-.1,[q.F,q.G],.34,.06)
    q.pad(z['n1'],z['m1']-z['n1'],[45,52],.04);q.piano(z['n1'],z['n3']-.1,[q.Am,q.Em],.4,.055)
    q.boom(z['h3']-.1,.45);q.piano(z['h3'],z['m1']-.2,[q.Am,q.F],.36,.07)
    camp(z['m1']-.15,.24);q.boom(z['m1']-.15,.4);q.piano(z['m1']+.3,z['l1']-.1,[q.F,q.G],.3,.06)
    q.piano(z['l1'],z['h4']-.1,[q.F,q.G,q.Am],.3,.07)
    q.brillo(z['h4']-.1,.05,34);q.piano(z['h4'],z['h6']-.1,[q.C,q.G],.17,.095);q.piano(z['h6'],z['c1']-.1,[q.Am,q.F],.3,.07)
    for i,s in enumerate((z['c1']+.1,z['c1']+.8,z['c1']+1.6,z['c1']+2.4)):q.whoosh(s-.35,.4,.18,i%2);q.boom(s,.28);q.brillo(s,.03,10)
    q.piano(z['c1']-.1,q.D,[q.C,q.F,q.G,q.C],.2,.095)
