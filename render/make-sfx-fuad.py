#!/usr/bin/env python3
"""FUAD Ep1: piano lucu/haru tipis hanya momen tertentu, hilang di
hook/twist/kalimat kunci. Hujan pelan sebab terlihat di flashback."""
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
phrase(37.8,[F],vol=0.045)      # Roy: yang menolong kena tuduh, lucu tipis
phrase(48.2,[Am,Em],vol=0.065)  # flashback korban calo sedih
phrase(54.0,[F,C],vol=0.07)     # kunci kamar haru
phrase(77.3,[C,G],vol=0.07)     # ibu-ibu malu lega
phrase(88.8,[F],vol=0.05)       # tawa penutup
random.seed(7); lp=0.0
for i in range(int(40.2*rate), int(60.4*rate)):  # hujan flashback pelan di bawah dialog
    lp=lp*0.82+random.uniform(-1,1)*0.18; buf[i]+=lp*0.028
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.11/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print(f"sfx fuad peak {peak*gain:.3f}")
