#!/usr/bin/env python3
"""Efek bunyi klip parade motif baju lamaran (20 dtk), TANPA musik latar.
Sumber: skill adegan_lamaran/assets/ (disalin ke repo render).
Bunyi mengikuti adegan: burung pagi, langkah karakter masuk tiap
adegan, tepuk tangan kecil saat berganti adegan."""
import math, random, struct, wave

SR = 48000
DUR = 20.0
N = int(SR * DUR)
buf = [0.0] * N
random.seed(13)

def add(t0, dur, fn, amp=1.0):
    s = int(t0 * SR)
    for i in range(int(dur * SR)):
        j = s + i
        if 0 <= j < N:
            buf[j] += amp * fn(i / SR, i / (dur * SR))

def chirp(t0, f0=2400, f1=3200, amp=0.05):
    add(t0, 0.16, lambda t, u: math.sin(2 * math.pi * (f0 + (f1 - f0) * u) * t) * math.sin(math.pi * u) ** 2, amp)

for t0 in [0.5, 1.6, 2.8, 4.6, 5.7, 8.5, 9.6, 12.5, 13.6, 16.5, 17.8, 19.0]:
    chirp(t0, 2200 + random.random() * 700, 3000 + random.random() * 700, 0.04)
    chirp(t0 + 0.22, 2600, 2100, 0.03)

# langkah masuk tiap adegan (0,4,8,12,16 dtk) + tepuk tangan ganti adegan
for adegan in range(5):
    awal = adegan * 4.0
    for k in range(6):
        t0 = awal + 0.15 + k * 0.22
        add(t0, 0.09, lambda t, u: (random.random() * 2 - 1) * math.sin(math.pi * u) * math.exp(-t * 40), 0.10)
    if adegan:
        for k in range(5):
            t0 = awal + 0.05 + k * 0.13
            add(t0, 0.07, lambda t, u: (random.random() * 2 - 1) * math.sin(math.pi * u) ** 2, 0.16)

puncak = max(0.001, max(abs(x) for x in buf))
skala = 0.85 / puncak
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    frames = b"".join(
        struct.pack("<hh", int(max(-1, min(1, x * skala)) * 32767),
                    int(max(-1, min(1, x * skala)) * 32767)) for x in buf)
    w.writeframes(frames)
print("sfx motif selesai", DUR, "detik")
