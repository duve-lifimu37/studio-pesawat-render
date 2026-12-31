#!/usr/bin/env python3
"""SFX tutorial Wahana Air 88s. Tanpa musik latar.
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
burung(0.2,86,0.028)
steps(0.2,2.2,0.42,0.1); clink(1.2,0.14,2800); pop(4.2,0.26)          # ukur + ember pop-in
pop(7.6,0.34); air(9.5,14,0.15)                                       # kolam pop-in + isi air
air(14,19.5,0.24,0.5); splash(14.2,0.3)                               # bocor muncrat
thud(19.6,0.3,90); thud(20.3,0.28,90); noise(19.5,1.6,0.1,decay=2,lp=0.2)  # tambal ditekan
pop(25.6,0.3); kayuh(27.5,36.5,0.13); air(29,36.5,0.2,0.45)           # sepeda pop-in + kayuh + muncrat
splash(32.1,0.28)
pop(36.5,0.3); air(39.2,45.5,0.17,0.4)                                # menara pop-in + aliran seluncuran
noise(43.6,0.7,0.2,decay=5,lp=0.5); splash(44.2,0.36)                 # kepleset aman
air(48.2,50.2,0.2,0.45); splash(49.8,0.42); sorak(50,4.4,0.12); claps(50.4,54,0.16)  # karung uji
kayuh(54.5,63.5,0.12); tone(56.5,2.4,220,440,0.07)                    # kincir angkat perahu
air(65.8,68.2,0.22,0.45); splash(67.6,0.48); sorak(67.8,9,0.14); claps(68.2,76,0.18) # perahu meluncur
air(70.4,72.4,0.2,0.45); splash(71.9,0.42)                            # bimo meluncur
air(75.2,88,0.1,0.35); sorak(77,10.5,0.13); claps(77.4,87.4,0.17)     # penutup
for k in range(4): clink(81.8+k*0.4,0.1,3000+k*250)
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.82/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print("sfx wahana air 88s selesai tanpa musik latar")
