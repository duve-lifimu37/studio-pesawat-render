#!/usr/bin/env python3
"""Piano romantis pelan Ditolak Tiga Kali: hanya hujan, kursi kosong,
emosi jatuh, bunga kering, sesudah kalimat kunci, happy ending.
Hilang di hook, plot twist, kalimat kunci. Tanpa latar bising."""
import math, struct, wave, os
rate, dur = 48000, 246.0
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
phrase(29.4,[F,C],vol=0.055)       # jamuan lucu tipis
phrase(41.3,[C],vol=0.05)           # beli baju dituruti
phrase(55.3,[F],vol=0.05)           # beli minum dituruti
phrase(80.3,[Am,Em],vol=0.075)      # amplop obat ibu sedih
phrase(140.5,[Am],vol=0.09)         # kursi kosong sesudah Roy pergi
phrase(146.8,[Em],vol=0.07)         # dipecat tagihan
phrase(165.1,[F,C],vol=0.07)        # perjuangan Roy tekad
phrase(191.4,[C,G],vol=0.085)       # struk membalik makna
phrase(202.8,[F],vol=0.07)          # Nadia datang sendiri berharap
phrase(222.6,[Am,Em],vol=0.08)      # sesudah Roy pergi Nadia malu sendiri
phrase(240.5,[Am],vol=0.06)         # penutup turun hening
peak=max(1e-9,max(abs(v) for v in buf)); gain=min(1.0,0.11/peak)
frames=[struct.pack("<hh",int(max(-1,min(1,v*gain))*32767),int(max(-1,min(1,v*gain*0.97))*32767)) for v in buf]
os.makedirs("final",exist_ok=True)
with wave.open("final/sfx.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"".join(frames))
print(f"sfx dikira: piano momen tertentu peak {peak*gain:.3f}")
