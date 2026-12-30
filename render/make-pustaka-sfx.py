#!/usr/bin/env python3
"""Efek bunyi klip uji pustaka aset lamaran (29,5 dtk), TANPA musik latar.
Sumber aset: skill adegan_lamaran/assets/ (disalin ke repo render).
Bunyi mengikuti adegan: burung di luar, langkah + engsel pintu apartemen,
dengung pabrik pelan, air mancur hotel, tepuk tangan penutup profesi."""
import math, random, struct, wave

SR = 48000
DUR = 29.5
N = int(SR * DUR)
buf = [0.0] * N
random.seed(7)

def add(t0, dur, fn, amp=1.0):
    s = int(t0 * SR)
    for i in range(int(dur * SR)):
        j = s + i
        if 0 <= j < N:
            buf[j] += amp * fn(i / SR, i / (dur * SR))

def chirp(t0, f0=2400, f1=3200, amp=0.05):
    add(t0, 0.16, lambda t, u: math.sin(2 * math.pi * (f0 + (f1 - f0) * u) * t) * math.sin(math.pi * u) ** 2, amp)

# burung pagi di adegan luar (sekolah, rumah, gedung, hotel, profesi)
for t0 in [0.4, 1.3, 2.2, 3.5, 4.4, 15.2, 16.1, 20.2, 21.1, 25.6, 27.8, 28.7]:
    chirp(t0, 2200 + random.random() * 700, 3000 + random.random() * 700, 0.045)
    chirp(t0 + 0.22, 2600, 2100, 0.035)

# langkah kaki lorong apartemen (10,85-12,65) + masuk kamar (13,25-14,45)
for k in range(7):
    add(10.9 + k * 0.27, 0.09, lambda t, u: math.sin(2 * math.pi * 95 * t) * (1 - u) ** 2, 0.16)
for k in range(5):
    add(13.3 + k * 0.27, 0.09, lambda t, u: math.sin(2 * math.pi * 90 * t) * (1 - u) ** 2, 0.13)

# engsel pintu apartemen berderit halus (12,8-13,5) + klik gagang
add(12.82, 0.62, lambda t, u: math.sin(2 * math.pi * (620 + 260 * math.sin(u * 9)) * t) * math.sin(math.pi * u) * 0.5
    + math.sin(2 * math.pi * 1240 * t) * math.sin(math.pi * u) * 0.18, 0.05)
add(12.78, 0.05, lambda t, u: math.sin(2 * math.pi * 1800 * t) * (1 - u), 0.06)
add(14.62, 0.45, lambda t, u: math.sin(2 * math.pi * (700 - 180 * u) * t) * math.sin(math.pi * u), 0.03)

# dengung pabrik pelan (17-19,5)
add(17.0, 2.5, lambda t, u: (math.sin(2 * math.pi * 82 * t) * 0.5 + math.sin(2 * math.pi * 164 * t) * 0.22)
    * min(1, u * 6) * min(1, (1 - u) * 6), 0.05)
for k in range(4):  # denting logam jauh
    add(17.5 + k * 0.55, 0.22, lambda t, u: math.sin(2 * math.pi * (980 + k * 130) * t) * (1 - u) ** 2, 0.028)

# air mancur hotel (19,5-22): desis air lembut
noise = [random.uniform(-1, 1) for _ in range(N)]
smooth_n = 0.0
s0, s1 = int(19.5 * SR), int(22.0 * SR)
for j in range(s0, s1):
    smooth_n = smooth_n * 0.82 + noise[j] * 0.18
    u = (j - s0) / (s1 - s0)
    buf[j] += smooth_n * 0.05 * min(1, u * 5) * min(1, (1 - u) * 5)

# mesin motor biru halus (22-25): dengung rendah + putaran roda
add(22.0, 3.0, lambda t, u: (math.sin(2 * math.pi * (68 + 26 * u) * t) * 0.55
    + math.sin(2 * math.pi * (136 + 52 * u) * t) * 0.25) * min(1, u * 5) * min(1, (1 - u) * 4), 0.055)

# tepuk tangan penutup barisan profesi (28,2-29,4)
for k in range(26):
    t0 = 28.2 + k * 0.045 + random.random() * 0.02
    add(t0, 0.05, lambda t, u: random.uniform(-1, 1) * (1 - u) ** 2, 0.07)

peak = max(abs(x) for x in buf) or 1.0
gain = 0.82 / peak
import os
os.makedirs("final", exist_ok=True)
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    frames = b"".join(struct.pack("<hh", int(max(-1, min(1, x * gain)) * 32767),
                                   int(max(-1, min(1, x * gain)) * 32767)) for x in buf)
    w.writeframes(frames)
print("sfx pustaka:", DUR, "detik, peak", round(peak, 3))
