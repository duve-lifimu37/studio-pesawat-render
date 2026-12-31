#!/usr/bin/env python3
"""SFX tutorial Becak Kereta 88s. Tanpa musik latar.
Meteran, pop-in, air isi/bocor/muncrat, tambal, kayuh sepeda,
kincir, karung meluncur, perahu splash, sorak, burung tropis."""
import math, random, struct, wave
rate, dur = 48000, 88
N = rate * dur
buf = [0.0] * N
rnd = random.Random(47)
def add(t0, length, fn, vol=1.0):
    s = int(t0 * rate); n = int(length * rate)
    for i in range(n):
        j = s + i
        if 0 <= j < N: buf[j] += fn(i / rate, i / max(1, n)) * vol
def noise(t0, length, vol, decay=6.0, lp=0.25):
    st=[0.0]
    def fn(t,q):
        st[0]+=lp*(rnd.uniform(-1,1)-st[0]); return st[0]*math.exp(-decay*t)
    add(t0,length,fn,vol)
def tone(t0,length,f0,f1,vol):
    add(t0,length,lambda t,q: math.sin(2*math.pi*(f0+(f1-f0)*q)*t)*math.sin(math.pi*min(1,q*1.15)),vol)
def thud(t0,vol=0.5,f0=80):
    add(t0,0.45,lambda t,q: math.sin(2*math.pi*f0*math.exp(-3*t)*t)*math.exp(-7*t),vol)
def clink(t0,vol=0.16,f=3200):
    add(t0,0.3,lambda t,q:(math.sin(2*math.pi*f*t)+0.6*math.sin(2*math.pi*f*1.5*t))*math.exp(-18*t),vol)
def pop(t0,vol=0.3):
    tone(t0,0.22,320,880,vol); noise(t0,0.12,vol*0.4,decay=22,lp=0.5)
def air(t0,t1,vol=0.16,lp=0.35):
    st=[0.0]
    def fn(t,q):
        st[0]+=lp*(rnd.uniform(-1,1)-st[0])
        return st[0]*(0.7+0.3*math.sin(2*math.pi*2.3*t))*min(1,q*8)*min(1,(1-q)*8+0.2)
    add(t0,t1-t0,fn,vol)
def splash(t0,vol=0.4):
    noise(t0,0.9,vol,decay=4.5,lp=0.55); thud(t0,vol*0.5,110)
    for k in range(6): clink(t0+0.08*k,vol*0.18,2400+k*300)
def kayuh(t0,t1,vol=0.14):
    t=t0
    while t<t1:
        clink(t,vol,1500); noise(t,0.1,vol*0.7,decay=18,lp=0.3); t+=0.46
def steps(t0,t1,every=0.4,vol=0.11):
    t=t0
    while t<t1: noise(t,0.09,vol,decay=26,lp=0.12); thud(t,vol*0.3,95); t+=every
def burung(t0,length,vol=0.032):
    add(t0,length,lambda t,q: math.sin(2*math.pi*(2900+700*math.sin(2*math.pi*6*t))*t)*(1.0 if (t*1.6)%1<0.3 else 0.08)*0.5,vol)
def sorak(t0,length,vol=0.13):
    st=[0.0]
    def fn(t,q):
        st[0]+=0.05*(rnd.uniform(-1,1)-st[0])
        return st[0]*math.sin(math.pi*min(1,q*1.2))*(0.7+0.3*math.sin(2*math.pi*3.1*t))
    add(t0,length,fn,vol)
def claps(t0,t1,vol=0.2):
    t=t0
    while t<t1:
        for k in range(5): noise(t+rnd.uniform(0,0.09),0.07,vol*rnd.uniform(0.6,1),decay=34,lp=0.55)
        t+=rnd.uniform(0.36,0.52)
def lonceng(t0,vol=0.2):
    for k in range(3): clink(t0+k*0.28,vol,2100)
def klak(t0,t1,vol=0.16):
    t=t0
    while t<t1:
        noise(t,0.07,vol,decay=24,lp=0.45); noise(t+0.16,0.07,vol*0.9,decay=24,lp=0.45)
        thud(t,vol*0.35,95); t+=0.52
burung(0.2,86,0.028)
steps(0.2,2.2,0.42,0.1); clink(1.2,0.14,2800)                 # ukur gang
air(9.5,12.5,0.18,0.45); pop(10.5,0.3); lonceng(12.6,0.18)    # cuci cat cerobong lonceng
noise(14.1,1.4,0.22,decay=3,lp=0.5); thud(14.3,0.3,80)        # ban kempes miring
clink(19.2,0.18,2400); clink(20.0,0.18,2600); klak(21.2,23,0.12)  # roda besi pas rel
for k in range(8): pop(23.3+k*0.5,0.2)                        # rel pop-in melingkar
klak(25.4,27.5,0.1)
noise(28.2,0.8,0.18,decay=5,lp=0.3); lonceng(30.4,0.14)       # rel bengkok creak
thud(33.2,0.32,90); thud(34.0,0.3,90); thud(34.8,0.28,90); klak(35.4,36.5,0.12)  # bantalan kayu
pop(36.6,0.3); pop(37.1,0.3); pop(37.6,0.3); clink(38.4,0.18,2200)  # 3 gerbong sambung
pop(41.1,0.24); steps(43,45.4,0.4,0.08)                       # ember tiket
lonceng(45.6,0.2); klak(45.8,50,0.17)                         # uji karung depan-samping-belakang
clink(50.2,0.22,1800); noise(50.3,1.0,0.16,decay=4,lp=0.3); klak(50.4,53.5,0.11)  # gerbong lepas
clink(55.2,0.18,2000); clink(56.0,0.18,2200); pop(57.3,0.32)  # rantai + stasiun pop-in
steps(59.2,63.4,0.38,0.1); sorak(59.5,3.8,0.11)               # antre tiket daun
lonceng(63.6,0.24); klak(63.8,77,0.18); sorak(64,12.5,0.13); claps(64.5,76.5,0.15)  # berangkat keliling komplek
lonceng(74.8,0.18); noise(75.4,1.2,0.14,decay=3,lp=0.35)      # rem masuk stasiun
sorak(77,10.5,0.14); claps(77.4,87.4,0.17); lonceng(79.8,0.18); lonceng(84.6,0.16)
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.82/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print("sfx becak kereta 88s selesai tanpa musik latar")
