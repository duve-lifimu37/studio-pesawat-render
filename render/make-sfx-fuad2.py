#!/usr/bin/env python3
"""FUAD Ep2: piano lucu/haru tipis + suara latar lucu sebab terlihat
(pintu, langkah keluar satu-satu, sapu dilempar), di bawah dialog. Hujan pelan sebab terlihat di flashback."""
import math, struct, wave, os, random
rate, dur = 48000, 95.0
N = int(rate*dur); buf=[0.0]*N
def note(t0,midi,vol=0.07,length=2.6):
    f=440.0*2**((midi-69)/12); s=int(t0*rate); n=int(length*rate)
    for i in range(n):
        j=s+i
        if not (0<=j<N): continue
        t=i/rate; env=min(1.0,t/0.012)*math.exp(-2.1*t)
        v=(math.sin(2*math.pi*f*t)+0.42*math.sin(2*math.pi*f*2*t)*math.exp(-1.6*t)+0.18*math.sin(2*math.pi*f*3*t)*math.exp(-2.6*t))
        buf[j]+=v*env*vol
def phrase(t0,chords,vol=0.06,step=0.4):
    t=t0
    for chord in chords:
        for k,midi in enumerate(chord): note(t+k*step,midi,vol=vol if k else vol*1.25)
        t+=step*len(chord)+0.18
    return t
C=[48,55,60,64]; Am=[45,52,57,60]; F=[41,48,53,57]; G=[43,50,55,59]; Em=[40,47,52,55]
phrase(0.4,[C,F],vol=0.055)      # kafe romantis piano pelan
phrase(9.0,[Am],vol=0.04)        # ditolak
phrase(40.8,[F,C],vol=0.06)      # Fuad muncul lega
phrase(83.3,[C,G],vol=0.06)      # makasih malu haru
phrase(90.8,[F],vol=0.045)       # hook penutup
def sweep(t0,f0,f1,vol=0.05,length=0.55):
    s=int(t0*rate);n=int(length*rate);phase=0.0
    for i in range(n):
        j=s+i
        if not(0<=j<N):continue
        u=i/max(1,n);f=f0+(f1-f0)*u;phase+=2*math.pi*f/rate
        buf[j]+=math.sin(phase)*math.sin(math.pi*u)*vol
def pop(t0,vol=0.045):
    s=int(t0*rate);n=int(0.09*rate)
    for i in range(n):
        j=s+i;t=i/rate
        if 0<=j<N:buf[j]+=math.sin(2*math.pi*(520-2600*t)*t)*math.exp(-38*t)*vol
def boing(t0,vol=0.055):
    s=int(t0*rate);n=int(0.42*rate);phase=0.0
    for i in range(n):
        j=s+i;t=i/rate;u=i/max(1,n);f=210-130*u+28*math.sin(2*math.pi*9*t)
        phase+=2*math.pi*f/rate
        if 0<=j<N:buf[j]+=math.sin(phase)*math.exp(-5.5*t)*vol
# pintu terbuka + lima gadis keluar satu-satu: pluck naik lucu tipis
sweep(0.08,180,330,vol=0.026,length=0.42)
for i,midi in enumerate([60,62,64,67,69]):note(0.18+i*0.34,midi,vol=0.032,length=0.55);pop(0.16+i*0.34,vol=0.026)
note(1.92,72,vol=0.04,length=0.7)  # Fuad terakhir keluar
# Ibu Kos angkat + lempar sapu (baris 9.344): whoosh naik, siulan turun,
# Fuad merunduk boing, sapu jatuh gedebuk + pantul kecil
sweep(9.72,260,720,vol=0.04,length=0.48)
sweep(10.19,980,340,vol=0.052,length=0.72)
boing(10.42,vol=0.05)
pop(10.96,vol=0.07);boing(11.02,vol=0.034)
# ibu-ibu bisik-bisik/PLEIBOI: pluck komedi sangat tipis
for t0,midi in [(14.7,64),(15.25,62),(15.8,60),(19.62,72),(19.82,67)]:note(t0,midi,vol=0.03,length=0.5)
sweep(38.9,180,330,vol=0.026,length=0.42)  # pintu kafe Fuad masuk
for t0,midi in [(49.28,72),(49.48,67)]:note(t0,midi,vol=0.03,length=0.5)  # PLEIBOI
boing(54.6,vol=0.06);pop(55.15,vol=0.07)    # pingsan 1 jatuh sofa
boing(69.3,vol=0.06);pop(69.85,vol=0.07)    # pingsan 2
sweep(78.1,300,900,vol=0.04,length=0.7)     # Dimas kabur lari
sweep(79.6,900,380,vol=0.035,length=0.6)
pop(80.85,vol=0.04)                          # pintu tertutup
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.11/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print(f"sfx fuad peak {peak*gain:.3f}")
