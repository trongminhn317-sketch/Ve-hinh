# -*- coding: utf-8 -*-
from hinh import *
import math
def H(t,r=6.0): return luu(Hinh(t,r))
# ===== Chương 1
A,B,C=P(1.5,4.6),P(0,0),P(6,0)
O=tamngoai(A,B,C);R=kc(O,A);Ht=tructam(A,B,C)
D,E,F=chan(A,B,C),chan(B,C,A),chan(C,A,B)
Hp=giao2(A,D,O); bang(kc(Hp,D),kc(Ht,D))
H('doixungH',5.2).dagiac(A,B,C).tron(O,R).doan(A,Hp).doan(B,E).doan(B,Hp).vg(A,D,C).vg(B,E,C).diem(A=A,B=B,C=C,O=O,H=(Ht,20),D=(D,-45),H_p=Hp,E=E)
vuong(O,A,E,F)
ax=(O-A)*1j/R
H('OAvuongEF',5.2).dagiac(A,B,C).tron(O,R).doan(B,E).doan(C,F).doan(E,F,day=1).doan(O,A,'dut').doan(A-ax*2,A+ax*2).vg(B,E,C).vg(C,F,B).diem(A=(A,120),B=B,C=C,O=O,E=E,F=F,x=(A+ax*2,20) if (A+ax*2).real<A.real else (A-ax*2,20))
def simson():
    A,B,C=P(1.4,4.4),P(0,0),P(5.6,0);O=tamngoai(A,B,C);R=kc(O,A);p=cungtron(O,R,-62)
    X,Y,Z=chan(p,B,C),chan(p,C,A),chan(p,A,B);thang(X,Y,Z)
    H('simson',5.6).dagiac(A,B,C).tron(O,R).doan(B,Z,'dut').duong(Y,Z,.12,.1,day=.9).doan(p,X).doan(p,Y).doan(p,Z).doan(p,B,'cham').doan(p,C,'cham').vg(p,X,B).vg(p,Y,A).vg(p,Z,B).diem(A=A,B=(B,160),C=C,P=p,X=(X,60),Y=Y,Z=Z)
simson()
def miquel():
    A,B,C=P(1.6,4.4),P(0,0),P(5.8,0);D,E,F=chia(B,C,.42),chia(C,A,.45),chia(A,B,.5)
    o1,o2,o3=tamngoai(A,E,F),tamngoai(B,F,D),tamngoai(C,D,E);M=dx(F,o1,o2);dongvien(C,D,E,M)
    H('miquel',5.6).dagiac(A,B,C).tron(o1,kc(o1,A)).tron(o2,kc(o2,B)).tron(o3,kc(o3,C)).diem(A=(A,90),B=(B,200),C=(C,-20),D=(D,-90),E=(E,30),F=(F,170),M=(M,-100))
miquel()
H('tructamDEF',5.2).dagiac(A,B,C).cacdoan((A,D),(B,E),(C,F)).dagiac(D,E,F,day=.9).vg(A,D,C).vg(B,E,C).vg(C,F,B).diem(A=A,B=B,C=C,D=(D,-90),E=E,F=F,H=(Ht,0))
def reim():
    o1,r1,o2,r2=P(0,0),1.9,P(2.7,.2),1.55;a,b=tron_tron(o1,r1,o2,r2)
    c0=cungtron(o1,r1,118);d=giao2(a,c0,o2);e0=cungtron(o1,r1,236);f=giao2(b,e0,o2);songsong(c0,e0,d,f)
    H('reim',6).tron(o1,r1).tron(o2,r2).doan(c0,d).doan(e0,f).doan(a,b).doan(c0,e0,day=1).doan(d,f,day=1).diem(A=(a,80),B=(b,-80),C=c0,D=d,E=e0,F=f)
reim()
def tatd():
    A,B,C=P(1.3,3.4),P(0,0),P(5.6,0);O=tamngoai(A,B,C);T=giao(A,A+(O-A)*1j,B,C);D=phangiac(A,B,C);bang(kc(T,A),kc(T,D))
    H('TATD',7).dagiac(A,B,C).tron(O,kc(O,A)).doan(T,B).duong(T,A,0,.35).doan(A,D).gocdau(B,A,D,.55).gocdau(D,A,C,.65).diem(A=(A,75),B=(B,-120),C=C,T=T,D=(D,-90),O=O)
tatd()
def ptol():
    O=P(0,0);R=2.4;A,B,C,D=[cungtron(O,R,g) for g in(118,200,318,30)]
    # E tren BD: goc BAE = goc CAD
    t=cmath.phase((D-A)/(C-A));E=giao(A,A+(B-A)*cmath.exp(1j*t),B,D);E2=giao(A,A+(B-A)*cmath.exp(-1j*t),B,D)
    X=[x for x in(E,E2) if 0<tich(D-B,x-B)/abs(D-B)**2<1];E=min(X,key=lambda x:abs(goc(B,A,x)-goc(C,A,D)))
    bang(goc(B,A,E),goc(C,A,D));bang(kc(A,B)*kc(C,D)+kc(A,D)*kc(B,C),kc(A,C)*kc(B,D))
    H('ptolemy',5).tron(O,R).dagiac(A,B,C,D).doan(A,C).doan(B,D).doan(A,E,'dut').gocdau(B,A,E,.6).gocdau(C,A,D,.7).diem(A=A,B=B,C=C,D=D,E=(E,-60))
ptol()
def brah():
    O=P(0,0);R=2.5;P0=P(-.7,.5);A,C=dt_tron(P0,P0+cmath.exp(1j*math.radians(-28)),O,R);B,D=dt_tron(P0,P0+cmath.exp(1j*math.radians(62)),O,R)
    K=chan(P0,B,C);M=giao(P0,K,A,D);bang(kc(M,A),kc(M,D))
    H('brahmagupta',5).tron(O,R).dagiac(A,B,C,D).doan(A,C).doan(B,D).doan(M,K).vg(A,P0,D).vg(P0,K,C).vach(A,M).vach(M,D).diem(A=A,B=B,C=C,D=D,P=(P0,15),K=K,M=M)
brah()
def bcfe():
    A,B,C=P(1.7,4.2),P(0,0),P(5.6,0);D=chan(A,B,C);E,F=chan(D,A,B),chan(D,A,C);dongvien(B,C,E,F);O=tamngoai(B,C,F)
    H('BCFE',5.2).dagiac(A,B,C).tron(O,kc(O,B),'dut',tinh=False).cacdoan((A,D),(D,E),(D,F),(E,F)).vg(A,D,C).vg(D,E,B).vg(D,F,C).diem(A=A,B=B,C=C,D=(D,-90),E=(E,150),F=(F,40))
bcfe()
def haipg():
    O=P(0,0);R=2;A,B,C,D=[cungtron(O,R,g) for g in(150,205,335,62)]
    E=giao(A,B,C,D);F=giao(A,D,B,C)
    def pg(X,U,V):
        u,v=(U-X)/abs(U-X),(V-X)/abs(V-X);return X+(u+v)
    e2=pg(E,A,D);f2=pg(F,A,B);vuong(E,e2,F,f2);K=giao(E,e2,F,f2)
    M=giao(E,e2,A,D);N=giao(E,e2,B,C)
    H('haiphangiac',7.4).tron(O,R).dagiac(A,B,C,D).doan(E,A).doan(E,D).doan(F,A).doan(F,B).doan(E,N).duong(F,K,0,.25).vg(E,K,F).diem(A=A,B=B,C=C,D=D,E=E,F=F,M=M,N=N)
haipg()
def i14():
    A,B,C=P(2.6,4),P(0,0),P(6,0)
    a,b,c=kc(B,C),kc(C,A),kc(A,B);P0=chia(B,C,c*c/a/a);Q=chia(C,B,b*b/a/a);bang(goc(P0,A,B),goc(B,C,A));bang(goc(C,A,Q),goc(A,B,C))
    M,N=2*P0-A,2*Q-A;S=giao(B,M,C,N);dongvien(A,B,C,S);O=tamngoai(A,B,C)
    H('imo2014b4',5.4).dagiac(A,B,C).tron(O,kc(O,A)).cacdoan((A,M),(A,N),(B,M),(C,N)).diem(A=A,B=B,C=C,P=(P0,40),Q=(Q,150),M=M,N=N,S=(S,-90))
i14()
def i04():
    A,B,C=P(1.7,4.3),P(0,0),P(5.6,0);O=tdiem(B,C);M,N=chan(C,A,B),chan(B,A,C)
    D=phangiac(A,B,C);R0=giao(A,D,O,tdiem(M,N));dongvien(A,M,N,R0);dongvien(B,M,R0,D);dongvien(C,N,R0,D)
    o1,o2=tamngoai(B,M,R0),tamngoai(C,N,R0)
    H('imo2004b1',5.6).dagiac(A,B,C).cung(O,kc(O,B),0,180,'cham').tron(o1,kc(o1,B),'dut').tron(o2,kc(o2,C),'dut').doan(A,D).cacdoan((O,M),(O,N),(O,R0),(M,N)).diem(A=(A,90),B=B,C=C,M=(M,160),N=(N,40),O=(O,-90),R=(R0,20),D=(D,-90))
i04()
def i12():
    A,B,C=P(1.2,3.2),P(0,0),P(3.6,0);J=tambang(A,B,C);M,K,L=chan(J,B,C),chan(J,A,B),chan(J,A,C)
    F=giao(L,M,B,J);G=giao(K,M,C,J);S=giao(A,F,B,C);T=giao(A,G,B,C);bang(kc(M,S),kc(M,T));dongvien(A,F,J,L)
    H('imo2012b1',7.4).dagiac(A,B,C).tron(J,kc(J,M)).doan(B,K).doan(C,L).doan(F,L).doan(G,K).doan(F,J).doan(G,J).doan(A,S).doan(A,T).doan(S,T).diem(A=(A,90),B=(B,40),C=(C,140),J=(J,-90),M=(M,75),K=K,L=L,F=(F,200),G=(G,-20),S=S,T=T)
i12()
def mtp():
    A,B,C,D=P(1.2,2.9),P(0,0),P(5,0),P(3.4,1.9)
    E=giao(A,B,C,D);F=giao(A,D,B,C)
    o1,o2=tamngoai(E,B,C),tamngoai(F,A,B);M=dx(B,o1,o2);dongvien(M,F,C,D);dongvien(M,E,A,D)
    o3,o4=tamngoai(F,C,D),tamngoai(E,A,D);h=[chan(M,A,B),chan(M,B,C),chan(M,C,D),chan(M,D,A)];thang(*h[:3]);thang(*h[1:])
    H('miqueltp',7.6).doan(E,B).doan(B,F).doan(E,C).doan(A,F).tron(o1,kc(o1,E),'dut').tron(o2,kc(o2,F),'dut').tron(o3,kc(o3,F),'dut').tron(o4,kc(o4,E),'dut').duong(h[0],h[2],.1,.1,day=1).diem(A=(A,170),B=B,C=(C,-90),D=(D,-140),E=E,F=F,M=(M,60))
mtp()
# ===== Chương 2
def tg(ax=1.6,ay=4.4,c=5.8): return P(ax,ay),P(0,0),P(c,0)
def i06():
    A,B,C=tg(1.7,4.2,5.4);I=tamnoi(A,B,C);O=tamngoai(A,B,C);D=giao2(A,I,O);r=kc(D,B);p=cungtron(D,r,118);bang(goc(B,p,C),goc(B,I,C))
    bang(goc(p,B,A)+goc(p,C,A),goc(p,B,C)+goc(p,C,B))
    H('imo2006b1',5.2).dagiac(A,B,C).tron(O,kc(O,A)).cung(D,r,25,155,'dut').doan(A,D).cacdoan((B,p),(C,p),(p,D),(A,p)).cacdoan((B,I),(C,I),kieu='cham').diem(A=A,B=B,C=C,I=(I,20),P=(p,165),D=(D,-90))
i06()
def queue():
    A,B,C=tg(1.5,4.4,5.8);O=tamngoai(A,B,C);h=tructam(A,B,C);D,E,F=chan(A,B,C),chan(B,C,A),chan(C,A,B);M=tdiem(B,C);o=tdiem(A,h);K=dx(A,O,o);thang(K,h,M);Ap=2*O-A;thang(K,h,Ap)
    H('queue',5.6).dagiac(A,B,C).tron(O,kc(O,A)).tron(o,kc(o,A),'dut').cacdoan((A,D),(B,E),(C,F),(K,Ap),(A,K)).doan(A,Ap,'dut').vg(A,K,h).diem(A=(A,90),B=B,C=C,H=(h,20),K=K,M=(M,-90),O=(O,20),A_p=(Ap,-60),D=(D,-120),E=E,F=(F,-170))
queue()
def iran():
    A,B,C=tg(1.2,3.8,5.8);I=tamnoi(A,B,C);D,E,F=chan(I,B,C),chan(I,C,A),chan(I,A,B);K=giao(B,I,E,F);bang(tich(B-K,C-K),0)
    H('iran',5.8).dagiac(A,B,C).tron(I,kc(I,D)).doan(B,K).doan(F,K).doan(C,K).doan(C,I,'dut').doan(I,E,'dut').vg(B,K,C).diem(A=A,B=B,C=C,I=(I,-100),E=(E,60),F=F,P=K)
iran()
A,B,C=tg();h=tructam(A,B,C);D,E,F=chan(A,B,C),chan(B,C,A),chan(C,A,B)
H('tructam2',5).dagiac(A,B,C).cacdoan((A,D),(B,E),(C,F)).vg(A,D,C).vg(B,E,C).vg(C,F,B).diem(A=A,B=B,C=C,D=(D,-90),E=E,F=F,H=(h,15))
def min_():
    A,B,C=tg(1.2,4,5.6);I=tamnoi(A,B,C);D=chan(I,B,C);Dp=2*I-D;M=tdiem(B,C);K=giao(A,Dp,B,C);bang(kc(M,D),kc(M,K));N=tdiem(A,D);thang(M,I,N)
    H('MIN',5.2).dagiac(A,B,C).tron(I,kc(I,D)).doan(A,D).doan(A,K).doan(D,Dp).duong(M,N,0,.25,day=1).diem(A=A,B=B,C=C,I=(I,0),D=(D,-90),D_p=(Dp,30),K=(K,-90),M=(M,-90),N=(N,170))
min_()
def oiai():
    # AB+AC=2BC: BC=4, tong 8
    B,C=P(0,0),P(4,0);c=3.2;b=4.8;x=(c*c-b*b+16)/8;A=P(x,math.sqrt(c*c-x*x));O=tamngoai(A,B,C);I=tamnoi(A,B,C);D=giao2(A,I,O);bang(kc(A,I),kc(I,D));vuong(O,I,A,D)
    H('OIAI',5).dagiac(A,B,C).tron(O,kc(O,A)).doan(A,D).doan(O,I).doan(B,D).doan(D,C).doan(B,I,'dut').vg(O,I,A).diem(A=A,B=B,C=C,O=(O,20),I=(I,150),D=(D,-90))
oiai()
def hpq():
    A,B,C=tg(2.0,4.6,5.6);h=tructam(A,B,C);M=tdiem(B,C);P0=giao(h,h+(M-h)*1j,A,B);Q=giao(h,h+(M-h)*1j,A,C);bang(kc(h,P0),kc(h,Q));D=2*h-C
    H('HPQ',6).dagiac(A,B,C).doan(C,D).doan(D,B,'dut').doan(D,P0,'dut').doan(P0,Q).doan(h,M).doan(B,h).vg(M,h,Q).vach(h,P0).vach(h,Q).diem(A=A,B=B,C=C,H=(h,-150),M=(M,-90),P=(P0,170),Q=Q,D=D)
hpq()
def simph():
    A,B,C=tg(1.6,4.4,5.4);O=tamngoai(A,B,C);R=kc(O,A);p=cungtron(O,R,8);h=tructam(A,B,C);X,Y,Z=chan(p,B,C),chan(p,C,A),chan(p,A,B);N=tdiem(p,h);thang(X,Y,N);Pa,Pb,Pc=[2*t-p for t in(X,Y,Z)];thang(Pa,Pb,h)
    H('simsonPH',6.4).dagiac(A,B,C).tron(O,R).doan(C,X).duong(X,Z,.12,.08,day=1).doan(p,h).cacdoan((p,X),(p,Y),(p,Z)).doan(A,Z,'cham').vg(p,X,B).vg(p,Y,C).vg(p,Z,A).diem(A=A,B=B,C=(C,-110),P=p,H=(h,180),X=X,Y=(Y,150),Z=(Z,90))
simph()
def i02():
    O=P(0,0);R=2.5;B,C=P(-R,0),P(R,0);A=cungtron(O,R,100);D=cungtron(O,R,140);J=giao(O,O+(A-D),A,C);E,F=dt_tron(tdiem(O,A),tdiem(O,A)+A*1j,O,R);bang(kc(J,tamnoi(C,E,F)),0)
    H('imo2002b2',5.4).tron(O,R).doan(B,C).dagiac(C,E,F).doan(A,C).doan(O,J).doan(D,A).doan(O,D).doan(O,A).doan(A,B,'dut').diem(A=A,B=B,C=C,D=D,O=(O,-90),J=(J,0),E=(E,180) if E.real<F.real else E,F=F)
i02()
def i08():
    A,B,C=P(2.1,4.3),P(0,0),P(5.2,0);h=tructam(A,B,C);O=tamngoai(A,B,C);r=None;f=Hinh('imo2008b1',7)
    f.dagiac(A,B,C);ds={}
    for t,(u,v) in {'A':(B,C),'B':(C,A),'C':(A,B)}.items():
        m=tdiem(u,v);x,y=dt_tron(u,v,m,kc(m,h));ds[t]=(x,y)
        if t=='A': f.tron(m,kc(m,h),'dut');f.doan(x,y);M=m
        else: f.doan(x,y)
        for z in(x,y):
            if r is None: r=kc(O,z)
            bang(r,kc(O,z))
    f.tron(O,r).doan(O,M).diem(A=(A,90),B=(B,160),C=(C,20),H=(h,10),O=(O,0),M=(M,-50),A1=(ds['A'][0],-120),A2=(ds['A'][1],-60),B1=ds['B'][0],B2=ds['B'][1],C1=ds['C'][0],C2=ds['C'][1]);luu(f)
i08()
def tnp():
    A,B,C=tg(1.3,3.9,5.4);O=tamngoai(A,B,C);R=kc(O,A);I=tamnoi(A,B,C);D=giao2(A,I,O);M=2*O-D;T=giao2(M,I,O);N=giao(T,D,B,C)
    vuong(I,N,A,D)
    H('TNphangiac',5.6).dagiac(A,B,C).tron(O,R).doan(A,D).doan(M,T).doan(T,D).doan(B,T).doan(C,T).doan(M,D,'dut').doan(I,N).vg(A,I,N).diem(A=A,B=B,C=C,O=(O,0),I=(I,30),D=(D,-90),M=(M,90),T=T,N=(N,-60))
tnp()
def i10():
    A,B,C=tg(1.4,4.2,5.4);O=tamngoai(A,B,C);R=kc(O,A);I=tamnoi(A,B,C);D=giao2(A,I,O);Ia=2*D-I
    t=math.radians(16);AB=(B-A);F=giao(A,A+AB*cmath.exp(1j*t),B,C);E=giao2(A,A+(C-A)*cmath.exp(-1j*t),O);bang(goc(B,A,F),goc(C,A,E));G=tdiem(I,F);T=giao(D,G,E,I);bang(kc(O,T),R)
    H('imo2010b2',6).dagiac(A,B,C).tron(O,R).doan(A,Ia).doan(A,F).doan(A,E).doan(E,T).doan(D,T).doan(I,F).doan(Ia,F,'dut').vach(I,G).vach(G,F).diem(A=A,B=B,C=C,I=(I,30),D=(D,-40),E=E,F=(F,-110),G=(G,170),T=T,Ia=Ia)
i10()
# ===== Chương 3
def i95():
    A,B,C,D=P(0,0),P(1.7,0),P(3.6,0),P(5.6,0);o1,o2=tdiem(A,C),tdiem(B,D);r1,r2=kc(o1,A),kc(o2,B);X,Y=tron_tron(o1,r1,o2,r2)
    if X.imag<Y.imag:X,Y=Y,X
    Z=giao(X,Y,A,D);p=Z+1j*.95;M=dx(C,o1,giao(o1,o1+(p-C)*1j,(p+C)/2,(p+C)/2+(p-C)*1j)) if False else giao2(C,p,o1);N=giao2(B,p,o2);dongvien(A,D,M,N);dongvien(B,C,M,N);T=giao(A,M,D,N);thang(T,X,Y)
    H('imo1995b1',6).tron(o1,r1).tron(o2,r2).doan(A,D).doan(T,Y).doan(C,M).doan(B,N).doan(A,T).doan(D,T).diem(A=A,B=(B,-120),C=(C,-60),D=D,X=(X,20),Y=(Y,-90),Z=(Z,-40),P=(p,25),M=(M,150),N=(N,30),T=T)
i95()
def tham():
    A,B,C=tg(1.5,4.2,5.4);O=tamngoai(A,B,C);h=tructam(A,B,C);D,E,F=chan(A,B,C),chan(B,C,A),chan(C,A,B);M=tdiem(B,C);T=giao(E,F,B,C);K=giao2(A,T,O);thang(K,h,M);vuong(T,h,A,M)
    H('THAM',7.4).dagiac(A,B,C).tron(O,kc(O,A)).doan(T,C).doan(T,E).doan(T,A).cacdoan((A,D),(B,E),(C,F)).doan(K,M,'dut').doan(A,M).doan(T,h).vg(A,D,C).vg(A,K,M).diem(A=A,B=(B,-90),C=C,T=T,H=(h,-35),D=(D,-90),M=(M,-90),E=E,F=(F,110),K=K)
tham()
def gauss():
    B,C,D,A=P(0,0),P(4.6,0),P(3.7,2.0),P(.9,2.7);E=giao(A,B,C,D);F=giao(A,D,B,C)
    I,J,K=tdiem(A,C),tdiem(B,D),tdiem(E,F);thang(I,J,K)
    hs=[tructam(E,B,C),tructam(E,A,D),tructam(F,A,B),tructam(F,C,D)];thang(*hs[:3]);thang(*hs[1:]);vuong(I,J,hs[0],hs[1])
    H('gauss',7.4).doan(E,B).doan(E,C).doan(B,F).doan(A,F).doan(A,C).doan(B,D).doan(E,F,'dut').duong(I,K,.12,.1,day=1).diem(A=(A,170),B=B,C=(C,-90),D=(D,60),E=E,F=F,I=(I,-110),J=(J,-60),K=(K,60))
gauss()
def tchung():
    o1,r1,o2,r2=P(0,2),2.0,P(2.6,1.5),1.5;a,b=tron_tron(o1,r1,o2,r2)
    if a.imag<b.imag:a,b=b,a
    M,N=P(0,0),P(2.6,0);I=giao(a,b,M,N);bang(kc(I,M),kc(I,N))
    H('tiepchung',5).tron(o1,r1).tron(o2,r2).doan(M-.7,N+.7).doan(a,I).vach(M,I).vach(I,N).diem(A=(a,90),B=(b,20),M=(M,-90),N=(N,-90),I=(I,-90))
tchung()
def cat():
    O=P(0,0);R=2;p=P(-5,0);A,B=tieptuyen(p,O,R);A,B=(A,B) if A.imag>B.imag else (B,A);h=giao(A,B,O,p);C,D=dt_tron(p,p+cmath.exp(1j*math.radians(13)),O,R)
    if kc(p,C)>kc(p,D):C,D=D,C
    dongvien(C,D,O,h);bang(goc(C,h,A),goc(A,h,D))
    H('cattuyen',6.6).tron(O,R).doan(p,A).doan(p,B).doan(A,B).doan(p,O).doan(p,D).doan(h,C).doan(h,D).doan(O,C,'dut').doan(O,D,'dut').vg(p,h,A).diem(P=p,A=(A,100),B=(B,-100),O=(O,-30),H=(h,-135),C=(C,150),D=D)
cat()
def us90():
    A,B,C=P(2.0,4.4),P(0,0),P(5.4,0);h=tructam(A,B,C);D,E,F=chan(A,B,C),chan(B,C,A),chan(C,A,B);o1,o2=tdiem(A,B),tdiem(A,C)
    M,N=dt_tron(C,F,o1,kc(o1,A));p,q=dt_tron(B,E,o2,kc(o2,A));dongvien(M,N,p,q);thang(M,N,h)
    H('usamo1990',6).dagiac(A,B,C).tron(o1,kc(o1,A)).tron(o2,kc(o2,A)).duong(M,N,.0,.0).doan(C,M if kc(C,M)>kc(C,N) else N).doan(B,p if kc(B,p)>kc(B,q) else q).doan(A,D).vg(A,D,C).diem(A=(A,90),B=B,C=C,D=(D,-90),H=(h,20),M=M,N=N,P=p,Q=q,E=(E,20),F=(F,150))
us90()
def dtd():
    O=P(0,0);R=1.8;A=P(-4.4,.3);B,C=tieptuyen(A,O,R);M,N=tdiem(A,B),tdiem(A,C);p=N+(M-N)*1.9;Q=max(tieptuyen(p,O,R),key=lambda z:z.imag);bang(kc(p,A),kc(p,Q))
    H('duongtrondiem',5.8).tron(O,R).doan(A,B).doan(A,C).duong(N,p,.25,.15).doan(p,A).doan(p,Q).vach(A,M).vach(M,B).vach(A,N,2).vach(N,C,2).diem(A=A,B=B,C=C,O=O,M=M,N=N,P=p,Q=Q)
dtd()
def i00():
    a,b=P(0,0),P(3.0,0);r1,r2=2.2,1.75;o1,o2=a-1j*r1,b-1j*r2;M,N=tron_tron(o1,r1,o2,r2)
    if M.imag<N.imag:M,N=N,M
    C=2*P(o1.real,M.imag)-M;D=2*P(o2.real,M.imag)-M;E=giao(C,a,D,b);p=giao(a,N,C,D);q=giao(b,N,C,D);bang(kc(E,p),kc(E,q))
    H('imo2000b1',6.4).tron(o1,r1).tron(o2,r2).doan(a-1.0,b+1.0).doan(C,D).doan(C,E).doan(D,E).doan(a,N).doan(b,N).doan(E,p).doan(E,q).doan(E,M,'dut').doan(M,N,'dut').doan(a,M).doan(b,M).diem(A=(a,120),B=(b,60),C=(C,200),D=(D,-20),E=E,M=(M,-60),N=(N,-90),P=(p,-110),Q=(q,-70))
i00()
def i09():
    # chon P tren CA, tim Q de AP.PC=AQ.QB
    A,B,C=P(1.7,4.2),P(0,0),P(5.6,0);p=chia(A,C,.42);k=kc(A,p)*kc(p,C);c=kc(A,B);x=(c-math.sqrt(c*c-4*k))/2 if c*c>4*k else None
    if x is None:
        p=chia(A,C,.16);k=kc(A,p)*kc(p,C);x=(c+math.sqrt(c*c-4*k))/2
    Q=A+(B-A)*x/c;O=tamngoai(A,B,C);bang(kc(O,p),kc(O,Q));K,L,M=tdiem(B,p),tdiem(C,Q),tdiem(p,Q);w=tamngoai(K,L,M);bang(tich(w-M,p-Q),0)
    H('imo2009b2',5.8).dagiac(A,B,C).doan(p,Q).doan(B,p).doan(C,Q).dagiac(K,L,M).tron(w,kc(w,M)).doan(O,p,'dut').doan(O,Q,'dut').diem(A=A,B=B,C=C,P=p,Q=Q,K=(K,-150),L=(L,-30),M=(M,70),O=(O,-60))
i09()
def i13():
    A,B,C=P(2.1,4.4),P(0,0),P(5.4,0);h=tructam(A,B,C);M,N=chan(B,C,A),chan(C,A,B);W=P(3.1,0);L=chan(A,B,C);o1,o2=tamngoai(B,W,N),tamngoai(C,W,M);X,Y=2*o1-W,2*o2-W;Z=dx(W,o1,o2);thang(A,Z,W);thang(X,Y,h);thang(X,Y,Z)
    H('imo2013b4',6).dagiac(A,B,C).tron(o1,kc(o1,W)).tron(o2,kc(o2,W)).doan(A,W).doan(X,Y).doan(A,L).doan(B,M).doan(C,N).doan(W,X,'dut').doan(W,Y,'dut').diem(A=(A,90),B=(B,200),C=(C,-20),W=(W,-90),L=(L,-90),M=(M,40),N=(N,150),H=(h,140),X=X,Y=Y,Z=(Z,40))
i13()
def i85():
    A,B,C=P(0,0),P(.35,4.6),P(4.4,0);O=P(2.2,.9);r=kc(O,A);K=giao2(A,B,O);N=giao2(C,B,O);o1,o2=tamngoai(A,B,C),tamngoai(K,B,N);M=dx(B,o1,o2);p=giao(A,C,K,N);thang(p,B,M);bang(tich(O-M,B-M),0)
    H('imo1985b5',7.4).dagiac(A,B,C).tron(O,r).tron(o1,kc(o1,A)).tron(o2,kc(o2,B)).doan(A,p).doan(K,p).doan(B,p).doan(O,M,'dut').doan(O,B,'dut').doan(M,N).doan(M,C).vg(O,M,B).diem(A=(A,200),B=(B,90),C=(C,-70),K=(K,150),N=(N,-110),M=(M,30),O=(O,-90),P=p)
i85()
def i12b():
    A,B,C=P(0,0),P(5.6,0),None;x=2.15;C=P(x,math.sqrt(x*(5.6-x)));D=P(x,0);X=P(x,C.imag*.42);a,b=kc(A,C),kc(B,C)
    k=[z for z in dt_tron(A,X,B,b) if tich(z-A,z-X)<0];l=[z for z in dt_tron(B,X,A,a) if tich(z-B,z-X)<0];K,L=k[0],l[0];M=giao(A,L,B,K);bang(kc(M,K),kc(M,L))
    H('imo2012b5',7).dagiac(A,B,C).doan(C,D).doan(A,X).doan(B,X).doan(A,L).doan(B,K).cung(A,a,0,80,'dut').cung(B,b,100,180,'dut').vg(C,D,B).vg(A,C,B).diem(A=A,B=B,C=C,D=(D,-90),X=(X,60),K=(K,150),L=(L,40),M=(M,-90))
i12b()
# ===== Chương 4
def dangg():
    A,B,C=tg(1.6,4.4,5.8);p=P(2.6,1.0);
    def dxpg(X,U,V):
        d=((U-X)/abs(U-X))*((V-X)/abs(V-X));return X+d/((p-X)/abs(p-X))
    q=giao(A,dxpg(A,B,C),B,dxpg(B,C,A));thang(C,dxpg(C,A,B),q)
    H('danggiac',5.6).dagiac(A,B,C).cacdoan((A,p),(B,p),(C,p)).cacdoan((A,q),(B,q),(C,q),kieu='dut').gocdau(B,A,min((p,q),key=lambda z:goc(B,A,z)),.8).gocdau(max((p,q),key=lambda z:goc(B,A,z)),A,C,.8).diem(A=A,B=B,C=C,P=p,Q=q)
dangg()
def i96():
    A,B,C=P(1.4,4.6),P(0,0),P(5.6,0);c,b=kc(A,B),kc(A,C);t=c/b  # BP/CP=c/b: duong tron Apollonius
    D=phangiac(A,B,C);E=(B*b-C*c)/(b-c) if abs(b-c)>1e-9 else None;w=tdiem(D,E);r=kc(w,D);best=None
    for g in range(0,360):
        z=w+r*cmath.exp(1j*math.radians(g))
        if z.imag>1.0 and z.imag<2.2 and (best is None or abs(z.imag-1.6)<abs(best.imag-1.6)) and tich((B-A)*1j,z-A)*tich((B-A)*1j,C-A)>0 and tich((C-A)*1j,z-A)*tich((C-A)*1j,B-A)>0:best=z
    p=best;d,e=tamnoi(A,p,B),tamnoi(A,p,C);S=giao(B,d,C,e);thang(A,p,S);bang(goc(A,p,B)-goc(A,C,B),goc(A,p,C)-goc(A,B,C))
    H('imo1996b2',5.8).dagiac(A,B,C).cacdoan((A,p),(B,p),(C,p)).doan(B,S).doan(C,S).diem(A=A,B=B,C=C,P=(p,-90),D=(d,-100),E=(e,60),S=(S,60))
i96()
def m1():
    A,B,C=tg(1.4,4.0,6);D=chia(B,C,2/3);E=tdiem(A,D);F=giao(B,E,A,C);bang(kc(A,F)/kc(F,C),2/3)
    H('menelaus1',5.2).dagiac(A,B,C).doan(A,D).doan(B,F).vach(A,E).vach(E,D).diem(A=A,B=B,C=C,D=(D,-90),E=(E,60),F=F)
m1()
def va():
    A,B,C=tg(1.8,4.2,5.6);k=P(2.5,1.5);D,E,F=giao(A,k,B,C),giao(B,k,C,A),giao(C,k,A,B);bang(kc(A,k)/kc(k,D),kc(A,F)/kc(F,B)+kc(A,E)/kc(E,C))
    H('vanaubel',5).dagiac(A,B,C).doan(A,D).doan(B,E).doan(C,F).diem(A=A,B=B,C=C,D=(D,-90),E=E,F=F,K=(k,20))
va()
def bl():
    A,B,C=tg(1.9,4.2,5.6);D=chan(A,B,C);M=chia(A,D,.6);E,F=giao(B,M,A,C),giao(C,M,A,B);p,q=giao(D,E,A,A+1),giao(D,F,A,A+1);bang(goc(E,D,A),goc(A,D,F));bang(kc(A,p),kc(A,q))
    H('blanchet',5.6).dagiac(A,B,C).doan(A,D).doan(B,E).doan(C,F).doan(D,p).doan(D,q).doan(p,q).vg(A,D,C).gocdau(E,D,A,.7).gocdau(A,D,F,.7).diem(A=(A,90),B=B,C=C,D=(D,-90),M=(M,-20),E=(E,-20),F=(F,190),P=(p,60),Q=(q,120))
bl()
def sau():
    A,B,C=tg(1.9,4.4,5.8);I=tamnoi(A,B,C)+P(.05,.1);r=abs(tamnoi(A,B,C).imag)*1.13;D,D2=dt_tron(B,C,I,r);E,E2=dt_tron(C,A,I,r);F,F2=dt_tron(A,B,I,r)
    H('sauDiem',5.4).dagiac(A,B,C).tron(I,r).diem(A=A,B=B,C=C,D=(D,-100),D_p=(D2,-80),E=(E,20),E_p=(E2,50),F=(F,140),F_p=(F2,170))
sau()
def kiep():
    A,B,C=tg(1.9,3.9,5);t=math.tan(math.radians(25))/2;f=lambda U,V:tdiem(U,V)+(V-U)*-1j*t;a,b,c=f(B,C),f(C,A),f(A,B);S=giao(A,a,B,b);thang(C,c,S)
    H('kiepert',5.6).dagiac(A,B,C).cacdoan((B,a),(a,C),(C,b),(b,A),(A,c),(c,B)).cacdoan((A,a),(B,b),(C,c),kieu='dut').diem(A=A,B=B,C=C,A_p=a,B_p=b,C_p=c)
kiep()
def i82():
    v=[2.4*cmath.exp(1j*math.radians(120-60*i)) for i in range(6)];A,B,C,D,E,F=v;r=1/math.sqrt(3);M=chia(A,C,r);N=chia(C,E,r);thang(B,M,N);K=giao(B,E,A,C)
    H('imo1982b5',5).dagiac(*v).doan(A,C).doan(C,E).doan(B,E,'dut').doan(B,N).diem(A=A,B=B,C=C,D=D,E=E,F=F,M=(M,80),N=(N,-20),K=(K,170))
i82()
def g3():
    A=P(0,0);C=P(0,0)+3.0;g=math.radians(38);k=1.12;q=k*cmath.exp(1j*g);B,C,D,E=[A+2.5*cmath.exp(1j*math.radians(25))*q**i for i in range(4)]
    p=giao(B,D,C,E);S=giao(A,p,C,D);bang(kc(S,C),kc(S,D));Q,R=giao(A,C,B,D),giao(A,D,C,E)
    H('isl2006g3',5).dagiac(A,B,C,D,E).cacdoan((A,C),(A,D),(B,D),(C,E)).doan(A,S).diem(A=A,B=B,C=C,D=D,E=E,P=(p,0),Q=(Q,-60),R=(R,190),S=S)
g3()
