#!/usr/bin/env python3
"""SFX Roy dan Senja 88s. Tanpa musik latar. Suasana sedih romantis:
mesin bus halus, gerimis kaca, wiper, kertas buku, langkah, hening,
isak pelan, burung pagi/senja, angin lembut."""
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

def bus(t0,t1,vol=0.13):
    st=[0.0]
    def fn(t,q):
        st[0]+=0.03*(rnd.uniform(-1,1)-st[0])
        return (st[0]*1.6+0.35*math.sin(2*math.pi*55*t))*min(1,q*6)*min(1,(1-q)*6+0.2)
    add(t0,t1-t0,fn,vol)
def gerimis(t0,t1,vol=0.1):
    st=[0.0]
    def fn(t,q):
        st[0]+=0.45*(rnd.uniform(-1,1)-st[0])
        return st[0]*min(1,q*5)*min(1,(1-q)*5+0.2)
    add(t0,t1-t0,fn,vol)
def kertas(t0,vol=0.14):
    noise(t0,0.35,vol,decay=9,lp=0.5); noise(t0+0.3,0.3,vol*0.8,decay=10,lp=0.45)
def isak(t0,t1,vol=0.07):
    t=t0
    while t<t1:
        tone(t,0.32,420,300,vol); t+=0.85
def angin(t0,t1,vol=0.05):
    st=[0.0]
    def fn(t,q):
        st[0]+=0.02*(rnd.uniform(-1,1)-st[0])
        return st[0]*(0.7+0.3*math.sin(2*math.pi*0.4*t))*min(1,q*4)*min(1,(1-q)*4+0.2)
    add(t0,t1-t0,fn,vol)
burung(0.2,22,0.026); bus(0,18.5,0.12)                       # hook bus pagi
steps(18.6,22.8,0.42,0.08); angin(18.5,23,0.045)            # halte
bus(23,36.5,0.11); gerimis(23,27.5,0.1)                     # gerimis hati embun
noise(25.2,0.5,0.08,decay=6,lp=0.3); noise(26.4,0.5,0.08,decay=6,lp=0.3)  # wiper
steps(27.6,30,0.36,0.09); kertas(32.2,0.15); kertas(34.8,0.12)  # buku tertinggal + isyarat
kertas(36.7,0.1); kertas(41.2,0.13)                         # kelas + surat
bus(45.5,50,0.15); thud(48.4,0.25,70)                       # bus datang, kursi kosong hening
kertas(50.3,0.08)                                           # guru bicara, jeda hening
steps(54.6,56.8,0.3,0.13); bus(54.5,59,0.13)                # lari gerbang bus menjauh
isak(59.4,63.4,0.065); angin(59,68,0.035)                    # kasur sedih malam
kertas(63.7,0.15); isak(65.5,67.8,0.05)                      # surat Senja
bus(68,70.2,0.1); burung(68,72.5,0.024); kertas(70.4,0.1)   # belajar tiap hari
steps(72.6,74.6,0.42,0.09); burung(72.5,88,0.026); angin(72.5,88,0.045)  # ketemu di jalan
clink(79.6,0.1,2600)                                        # isyarat hati lembut
steps(81.6,84.4,0.46,0.07)                                  # pegangan tangan ke taman
angin(84.5,88,0.05)                                         # bangku taman matahari tenggelam hening
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.82/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
import os; os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print("sfx roy senja 88s selesai tanpa musik latar")
