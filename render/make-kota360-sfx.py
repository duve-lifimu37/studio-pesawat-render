#!/usr/bin/env python3
"""Efek bunyi klip uji kota 360 (42,5 dtk), TANPA musik latar.
Sumber: skill adegan_lamaran/assets/ (disalin ke repo render).
Bunyi mengikuti adegan: burung pagi, langkah kaki jalan 360 + zebra
cross, bunyi penyeberangan, mesin motor biru (bundaran, belok
perempatan, masuk komplek), air mancur bundaran, palang gerbang
komplek + peluit satpam pelan, suasana kota siang lembut."""
import math, os, random, struct, wave

SR = 48000
DUR = 42.5
N = int(SR * DUR)
buf = [0.0] * N
random.seed(11)

def add(t0, dur, fn, amp=1.0):
    s = int(t0 * SR)
    for i in range(int(dur * SR)):
        j = s + i
        if 0 <= j < N:
            buf[j] += amp * fn(i / SR, i / (dur * SR))

def chirp(t0, f0=2400, f1=3200, amp=0.04):
    add(t0, 0.16, lambda t, u: math.sin(2 * math.pi * (f0 + (f1 - f0) * u) * t) * math.sin(math.pi * u) ** 2, amp)

# burung pagi sepanjang klip luar ruang
for t0 in [0.5, 1.6, 3.1, 4.8, 6.4, 8.6, 11.2, 13.8, 16.2, 20.5, 26.0, 31.5, 34.8, 37.2, 39.5, 41.3]:
    chirp(t0, 2200 + random.random() * 700, 3000 + random.random() * 700, 0.04)
    chirp(t0 + 0.22, 2600, 2100, 0.03)

# langkah kaki: jalan 360 (2,5-8), zebra+trotoar (8-12,5), perempatan-apartemen (12,5-17,5)
for start, end, jeda in [(2.7, 7.9, 0.30), (8.2, 12.4, 0.27), (12.7, 17.3, 0.28)]:
    t = start
    while t < end:
        add(t, 0.09, lambda tt, u: math.sin(2 * math.pi * 92 * tt) * (1 - u) ** 2, 0.13)
        t += jeda

# bunyi penyeberangan zebra cross (9,3-11,3)
for k in range(5):
    add(9.3 + k * 0.42, 0.12, lambda t, u: math.sin(2 * math.pi * 1560 * t) * math.sin(math.pi * u), 0.035)

# mesin motor biru: berangkat sekolah-bundaran-hotel (17,5-24),
# belok perempatan-kantor (24-30,5), masuk komplek berhenti (30,5-38)
def mesin(t0, dur, f_awal, f_puncak, f_akhir, amp=0.06):
    def fn(t, u):
        if u < 0.25:
            f = f_awal + (f_puncak - f_awal) * (u / 0.25)
        elif u > 0.8:
            f = f_puncak + (f_akhir - f_puncak) * ((u - 0.8) / 0.2)
        else:
            f = f_puncak + 14 * math.sin(u * 22)  # naik-turun gas di belokan
        fase = 2 * math.pi * f * t
        return (math.sin(fase) * 0.55 + math.sin(2 * fase) * 0.28 + math.sin(3 * fase) * 0.12) \
            * min(1, u * 7) * min(1, (1 - u) * 6)
    add(t0, dur, fn, amp)

mesin(17.5, 6.5, 52, 96, 78)
mesin(24.0, 6.5, 78, 98, 46)
mesin(30.5, 7.5, 50, 84, 40)

# air mancur bundaran saat motor memutar (19,2-21,6)
noise = [random.uniform(-1, 1) for _ in range(N)]
halus = 0.0
s0, s1 = int(19.2 * SR), int(21.6 * SR)
for j in range(s0, s1):
    halus = halus * 0.82 + noise[j] * 0.18
    u = (j - s0) / (s1 - s0)
    buf[j] += halus * 0.045 * min(1, u * 5) * min(1, (1 - u) * 5)

# peluit satpam pelan + palang gerbang komplek terangkat (31,9-33,2)
add(31.9, 0.32, lambda t, u: math.sin(2 * math.pi * (2350 + 120 * math.sin(t * 60)) * t) * math.sin(math.pi * u), 0.045)
add(32.3, 0.8, lambda t, u: math.sin(2 * math.pi * (480 + 300 * u) * t) * math.sin(math.pi * u) * 0.6, 0.035)
add(33.15, 0.06, lambda t, u: math.sin(2 * math.pi * 1500 * t) * (1 - u), 0.05)

# suasana kota siang sangat lembut (desis angin/daun)
halus = 0.0
for j in range(N):
    halus = halus * 0.94 + noise[j] * 0.06
    buf[j] += halus * 0.016

peak = max(abs(x) for x in buf) or 1.0
gain = 0.82 / peak
os.makedirs("final", exist_ok=True)
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    frames = b"".join(struct.pack("<hh", int(max(-1, min(1, x * gain)) * 32767),
                                   int(max(-1, min(1, x * gain)) * 32767)) for x in buf)
    w.writeframes(frames)
print("sfx kota360:", DUR, "detik, peak", round(peak, 3))
