#!/usr/bin/env python3
"""Piano romantis pelan Ditolak Tiga Kali: hanya hujan, kursi kosong,
emosi jatuh, bunga kering, sesudah kalimat kunci, happy ending.
Hilang di hook, plot twist, kalimat kunci. Tanpa latar bising."""
import math, struct, wave, os
rate, dur = 48000, 193.3
N = int(rate*dur); buf=[0.0]*N
def note(t0,midi,vol=0.09,length=2.8):
    f=440.0*2**((midi-69)/12); s=int(t0*rate); n=int(length*rate)
    for i in range(n):
        j=s+i
        if not (0<=j<N): continue
        t=i/rate; env=min(1.0,t/0.012)*math.exp(-2.1*t)
        v=(math.sin(2*math.pi*f*t)+0.42*math.sin(2*math.pi*f*2*t)*math.exp(-1.6*t)
           +0.18*math.sin(2*math.pi*f*3*t)*math.exp(-2.6*t)+0.07*math.sin(2*math.pi*f*4*t)*math.exp(-3.6*t))
        buf[j]+=v*env*vol
def phrase(t0,chords,vol=0.08,step=0.42):
    t=t0
    for chord in chords:
        for k,midi in enumerate(chord): note(t+k*step,midi,vol=vol if k else vol*1.25)
        t+=step*len(chord)+0.18
    return t
C=[48,55,60,64]; Am=[45,52,57,60]; F=[41,48,53,57]; G=[43,50,55,59]; Em=[40,47,52,55]; Dm=[38,45,50,53]
phrase(39.9,[F,C],vol=0.065)        # gelang tali flashback
phrase(46.7,[C],vol=0.06)           # kebaikan warteg
phrase(84.4,[Am,Em],vol=0.10)       # kursi kosong Alya dibawa pulang
phrase(114.7,[F],vol=0.07)          # patungan warga
phrase(123.2,[Am],vol=0.07)         # Alya dipingit memilih sendiri
phrase(155.3,[Am,Em],vol=0.09)      # menunggu gerbang semalaman
phrase(179.7,[C,G],vol=0.105)       # sesudah Alya menerima
phrase(184.4,[F,C],vol=0.11)        # happy ending warteg sunset
phrase(189.0,[G,C],vol=0.10)        # penutup turun
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.11/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print(f"sfx anakkaya: piano momen tertentu peak {peak*gain:.3f}")
