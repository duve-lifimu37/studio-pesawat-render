#!/usr/bin/env python3
"""SFX film Mesin Waktu Nadia 92s. Tanpa musik latar.
Detak jam HUD makin cepat detik kritis, klakson+rem motor ngebut,
mesin waktu lembut, napas/isak, langkah lari, burung kafe, sorak."""
import math, random, struct, wave
rate, dur = 48000, 92
N = rate * dur
buf = [0.0] * N
rnd = random.Random(31)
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
def tone(t0,length,f0,f1,vol,wavef=math.sin):
    add(t0,length,lambda t,q: wavef(2*math.pi*(f0+(f1-f0)*q)*t)*math.sin(math.pi*min(1,q*1.15)),vol)
def thud(t0,vol=0.5,f0=80):
    add(t0,0.45,lambda t,q: math.sin(2*math.pi*f0*math.exp(-3*t)*t)*math.exp(-7*t),vol)
def clink(t0,vol=0.16,f=3200):
    add(t0,0.3,lambda t,q:(math.sin(2*math.pi*f*t)+0.6*math.sin(2*math.pi*f*1.5*t))*math.exp(-18*t),vol)
def detak(t0,t1,awal=1.0,akhir=0.42,vol=0.2):
    t=t0
    while t<t1:
        q=(t-t0)/max(0.01,t1-t0); jeda=awal+(akhir-awal)*q
        clink(t,vol*(0.7+0.6*q),2100); thud(t,vol*0.35,150); t+=jeda
def klakson(t0,vol=0.32):
    for f in (392,494): tone(t0,0.55,f,f,vol*0.6)
def rem(t0,vol=0.3):
    tone(t0,0.9,2400,900,vol,lambda x: math.sin(x)+0.3*math.sin(2.7*x))
    noise(t0,0.9,vol*0.5,decay=1.2,lp=0.6)
def motor(t0,t1,vol=0.2):
    def fn(t,q):
        f=55+150*q*q
        return (math.sin(2*math.pi*f*t)+0.5*math.sin(4*math.pi*f*t))*(0.25+0.75*q)
    add(t0,t1-t0,fn,vol)
def mesin_waktu(t0,length=2.6,vol=0.16):
    for k,f in enumerate((523,659,784,1046)):
        tone(t0+k*0.32,length-k*0.32,f,f*0.5,vol)
    noise(t0,length,vol*0.35,decay=0.8,lp=0.15)
def isak(t0,length,vol=0.15):
    st=[0.0]
    def fn(t,q):
        sob=max(0.0,math.sin(2*math.pi*1.7*t))**2
        st[0]+=0.18*(rnd.uniform(-1,1)-st[0])
        return (st[0]*1.6+math.sin(2*math.pi*(500+130*math.sin(2*math.pi*1.7*t))*t)*0.22)*sob*(1-q*0.4)
    add(t0,length,fn,vol)
def steps(t0,t1,every=0.4,vol=0.13):
    t=t0
    while t<t1: noise(t,0.09,vol,decay=26,lp=0.12); thud(t,vol*0.3,95); t+=every
def burung(t0,length,vol=0.035):
    add(t0,length,lambda t,q: math.sin(2*math.pi*(2900+700*math.sin(2*math.pi*6*t))*t)*(1.0 if (t*1.6)%1<0.3 else 0.08)*0.5,vol)
def sorak(t0,length,vol=0.13):
    st=[0.0]
    def fn(t,q):
        st[0]+=0.05*(rnd.uniform(-1,1)-st[0])
        return st[0]*math.sin(math.pi*min(1,q*1.2))*(0.7+0.3*math.sin(2*math.pi*3.1*t))
    add(t0,length,fn,vol)
def claps(t0,t1,vol=0.22):
    t=t0
    while t<t1:
        for k in range(5): noise(t+rnd.uniform(0,0.09),0.07,vol*rnd.uniform(0.6,1),decay=34,lp=0.55)
        t+=rnd.uniform(0.36,0.52)
# GAGAL 1
mesin_waktu(0.1,1.8,0.12); burung(0.2,11,0.03); detak(0.4,11.6,0.95,0.4,0.17)
steps(3.2,10.4,0.52,0.08); motor(6.5,11.7,0.2); klakson(10.2,0.3); klakson(10.95,0.34); rem(11.0,0.3); thud(11.7,0.35,65)
# jalanan sedih: hening, isak, napas lemah
noise(12.0,7.8,0.025,decay=0.5,lp=0.08); isak(12.4,7.2,0.15); steps(12.6,15.5,0.5,0.07)
# reset kursi
mesin_waktu(20.0,3.0,0.17); isak(20.4,3.4,0.13); detak(24.5,27.8,0.7,0.5,0.12); clink(26.6,0.14,2600)
# GAGAL 2
burung(28.2,12,0.03); detak(28.3,40.8,0.95,0.38,0.17); steps(31.5,38.5,0.5,0.08)
motor(34.5,38.2,0.16); rem(37.4,0.24); motor(37.8,40.6,0.2); klakson(39.4,0.32); rem(39.6,0.3); thud(40.5,0.33,65)
isak(40.8,1.4,0.12)
# kursi terdalam + detail
mesin_waktu(42.0,3.0,0.16); isak(42.4,5.2,0.16); burung(47.2,2.6,0.028)
tone(47.6,0.5,880,660,0.08); clink(48.4,0.1,3000)  # bunga jatuh + kucing
mesin_waktu(50.4,3.2,0.17); detak(52.0,54.0,0.6,0.5,0.12)
# BERHASIL 3
mesin_waktu(54.0,2.0,0.14); burung(54.2,24,0.032); detak(54.4,60.8,0.9,0.42,0.17)
steps(54.5,59.5,0.5,0.08); motor(56.5,61.8,0.22); klakson(59.8,0.3); rem(61.2,0.2)
clink(61.9,0.16,2800); thud(62.0,0.22,90)  # jam berhenti 00:01
isak(62.5,5.5,0.09); sorak(69.2,9.5,0.13); claps(69.6,77.5,0.18)
for k in range(4): clink(70.5+k*0.4,0.1,3000+k*250)
# pulang mesin waktu berdua + rumah hangat
mesin_waktu(79.6,4.6,0.16); isak(80.0,4.5,0.07); burung(84.5,7.2,0.03)
sorak(86.8,4.8,0.1); claps(87.2,91.2,0.14); clink(90.6,0.12,3200)
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.82/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print("sfx mesin waktu 92s selesai tanpa musik latar")
