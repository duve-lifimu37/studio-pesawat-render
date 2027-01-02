#!/usr/bin/env python3
"""FUAD Ep3: piano haru tipis momen pengantin bertemu + SFX lucu sebab
terlihat (mobil datang, pintu mobil, klakson pendek, boing kaget,
whoosh mobil jalan), pelan di bawah dialog."""
import math, struct, wave, os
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
C=[48,55,60,64]; F=[41,48,53,57]; G=[43,50,55,59]
phrase(64.6,[C,F],vol=0.055)   # Ratna bertemu Bimo
phrase(78.3,[C,G],vol=0.055)   # Dewi bertemu Arman
phrase(93.1,[F],vol=0.04)      # hook penutup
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
def klakson(t0):
    for k in range(2):
        s=int((t0+k*0.28)*rate);n=int(0.16*rate)
        for i in range(n):
            j=s+i;t=i/rate
            if 0<=j<N:buf[j]+=(math.sin(2*math.pi*392*t)+0.5*math.sin(2*math.pi*494*t))*math.sin(math.pi*i/n)*0.028
# mobil datang + pintu buka/tutup + kaget
sweep(0.1,140,260,vol=0.03,length=1.1); klakson(1.15)
pop(1.75,vol=0.05); pop(2.35,vol=0.05); boing(2.65,vol=0.045)
for t0,midi in [(27.26,72),(27.46,67)]:note(t0,midi,vol=0.032,length=0.5)  # PLEIBOI
sweep(38.1,140,260,vol=0.03,length=1.9); klakson(39.9)
pop(40.65,vol=0.05); pop(43.95,vol=0.05); pop(51.15,vol=0.05)
sweep(51.7,180,520,vol=0.035,length=1.4)   # mobil jalan flashback
pop(57.85,vol=0.045); pop(62.95,vol=0.045)
sweep(63.3,300,700,vol=0.03,length=0.5)
pop(64.15,vol=0.045); pop(70.35,vol=0.045); pop(74.95,vol=0.045)
sweep(75.1,200,600,vol=0.032,length=0.9)
sweep(76.1,160,280,vol=0.03,length=0.8); klakson(76.75)
pop(77.35,vol=0.05); boing(88.1,vol=0.04); pop(90.7,vol=0.035)  # foto Ibu Kos
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.11/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print(f"sfx fuad3 peak {peak*gain:.3f}")
