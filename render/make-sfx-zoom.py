#!/usr/bin/env python3
"""Efek bunyi klip uji zoom berani per adegan. TANPA musik latar.
Burung halaman, gasp lembut, denting cincin, sorak kecil penutup."""
import math, random, struct, wave, os
rate, dur = 48000, 19.6
N = int(rate * dur); buf = [0.0] * N; rnd = random.Random(7)
def add(t0, length, fn, vol=1.0):
    s = int(t0 * rate); n = int(length * rate)
    for i in range(n):
        j = s + i
        if 0 <= j < N: buf[j] += fn(i / rate, i / max(1, n)) * vol
def noise(t0, length, vol, decay=8.0, lp=0.3):
    st = [0.0]
    def fn(t, q):
        st[0] += lp * (rnd.uniform(-1, 1) - st[0])
        return st[0] * math.exp(-decay * t)
    add(t0, length, fn, vol)
def clink(t0, vol=0.35, f=3600):
    add(t0, 0.35, lambda t, q: (math.sin(2*math.pi*f*t) + 0.6*math.sin(2*math.pi*f*1.51*t)) * math.exp(-18*t), vol)
def burung(t0, length, vol=0.05):
    add(t0, length, lambda t, q: math.sin(2*math.pi*(2900+700*math.sin(2*math.pi*6*t))*t) * (1.0 if (t*1.7) % 1 < 0.3 else 0.1) * 0.5, vol)
def sorak(t0, length, vol=0.16):
    st = [0.0]
    def fn(t, q):
        st[0] += 0.05 * (rnd.uniform(-1, 1) - st[0])
        return st[0] * math.sin(math.pi * min(1, q * 1.2))
    add(t0, length, fn, vol)
burung(0, 19.6)
noise(0.1, 0.5, 0.25, decay=5)          # gasp hook
clink(8.6); clink(13.4, 0.45); clink(17.4, 0.4)  # cincin ketemu/ditawarkan
sorak(15.8, 1.3, 0.2); sorak(17.2, 2.2, 0.14)    # wide + penutup
for k in range(14): noise(15.9 + k * 0.09, 0.07, 0.22, decay=30, lp=0.55)  # tepuk tangan
os.makedirs("final", exist_ok=True)
peak = max(0.001, max(abs(x) for x in buf)); gain = 0.82 / peak
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(struct.pack("<hh", int(max(-1, min(1, x*gain))*32767), int(max(-1, min(1, x*gain))*32767)) for x in buf))
print("efek bunyi klip zoom berani 19,6s selesai, tanpa musik latar")
