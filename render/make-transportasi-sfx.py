#!/usr/bin/env python3
"""Efek bunyi klip uji transportasi + pintu + aksi lamaran (49 dtk),
TANPA musik latar. Sumber aset: skill adegan_lamaran/assets/
(disalin ke repo render). Bunyi mengikuti adegan:
0-4,2 pesawat di bandara (burung, langkah tangga, tuas pintu, dengung mesin)
4,2-7,8 interior kabin (dengung halus, langkah lorong)
7,8-12,2 kapal (ombak, langkah dek, pintu kabin, klakson kapal lembut)
12,2-16,6 mobil (handle pintu, pintu ditutup, klik sabuk, mesin menyala)
16,6-20,6 mobil jalan belok (mesin + ban jalan)
20,6-24,6 bus (pintu lipat berdesis, langkah naik, bel bus)
24,6-28,6 kereta (rel berderak, pintu geser, bel peron)
28,6-32,6 parade (bel sepeda, mesin angkot/truk lewat)
32,6-37,2 gerbang + pintu rumah (cincin gerbang, engsel, klik tuas)
37,2-40,6 ngintip jendela (tirai bergeser, burung)
40,6-44,8 membungkuk (kunci berdenting, langkah)
44,8-49 HP (ketuk layar, nada dering lembut, jepret kamera)
"""
import math, os, random, struct, wave

SR = 48000
DUR = 49.0
N = int(SR * DUR)
buf = [0.0] * N
random.seed(23)
noise = [random.uniform(-1, 1) for _ in range(N)]


def add(t0, dur, fn, amp=1.0):
    s = int(t0 * SR)
    for i in range(int(dur * SR)):
        j = s + i
        if 0 <= j < N:
            buf[j] += amp * fn(i / SR, i / (dur * SR))


def chirp(t0, f0=2400, f1=3200, amp=0.04):
    add(t0, 0.16, lambda t, u: math.sin(2 * math.pi * (f0 + (f1 - f0) * u) * t) * math.sin(math.pi * u) ** 2, amp)


def langkah(t0, n, jeda=0.27, amp=0.13, f=92):
    for k in range(n):
        add(t0 + k * jeda, 0.09, lambda t, u: math.sin(2 * math.pi * f * t) * (1 - u) ** 2, amp)


def klik(t0, f=1700, amp=0.06):
    add(t0, 0.05, lambda t, u: math.sin(2 * math.pi * f * t) * (1 - u), amp)


def derit(t0, dur=0.55, amp=0.035):
    add(t0, dur, lambda t, u: math.sin(2 * math.pi * (560 + 240 * math.sin(u * 9)) * t)
        * math.sin(math.pi * u), amp)


def dengung(t0, dur, f0, f1, amp=0.05):
    add(t0, dur, lambda t, u: (math.sin(2 * math.pi * (f0 + (f1 - f0) * u) * t) * 0.55
        + math.sin(2 * math.pi * (2 * f0 + 2 * (f1 - f0) * u) * t) * 0.25)
        * min(1, u * 6) * min(1, (1 - u) * 5), amp)


def desis(t0, dur, amp=0.04, halus=0.82):
    s0, s1 = int(t0 * SR), int((t0 + dur) * SR)
    sm = 0.0
    for j in range(s0, min(s1, N)):
        sm = sm * halus + noise[j] * (1 - halus)
        u = (j - s0) / max(1, s1 - s0)
        buf[j] += sm * amp * min(1, u * 5) * min(1, (1 - u) * 5)


# 1) pesawat bandara
for t0 in [0.4, 1.6, 3.4]:
    chirp(t0, 2300, 3100, 0.04)
langkah(0.15, 4)
langkah(1.25, 5, 0.22, 0.11, 120)          # naik tangga logam
klik(2.45, 1500, 0.07)                     # tuas pintu pesawat
derit(2.55, 0.6, 0.04)
klik(3.85, 900, 0.08)                      # pintu ditutup rapat
dengung(0.2, 3.9, 72, 84, 0.04)            # mesin pesawat jauh
# 2) interior kabin
dengung(4.2, 3.6, 96, 104, 0.045)
langkah(4.7, 7, 0.4, 0.07, 85)             # pramugari lorong
klik(5.6, 2100, 0.03); klik(6.3, 2100, 0.03)  # ketuk layar HP
# 3) kapal
desis(7.8, 4.4, 0.05, 0.94)                # ombak
langkah(8.0, 4)
langkah(8.95, 5, 0.2, 0.11, 110)           # tangga kapal
langkah(9.9, 4, 0.24, 0.1, 100)            # dek kayu
klik(10.85, 1400, 0.06); derit(10.95, 0.5, 0.035)
add(11.9, 0.7, lambda t, u: math.sin(2 * math.pi * 196 * t) * math.sin(math.pi * u) ** 1.5, 0.05)  # klakson kapal lembut
# 4) mobil pintu
langkah(12.35, 4)
klik(13.15, 1800, 0.07)                    # handle pintu mobil
derit(13.25, 0.55, 0.03)
add(15.75, 0.16, lambda t, u: math.sin(2 * math.pi * 78 * t) * (1 - u) ** 1.5, 0.22)  # pintu ditutup
klik(16.15, 2200, 0.05)                    # klik sabuk
dengung(16.25, 0.35, 55, 92, 0.07)         # mesin menyala
# 5) mobil jalan belok
dengung(16.6, 4.0, 82, 118, 0.06)
desis(16.6, 4.0, 0.028, 0.7)               # ban di aspal
klik(18.2, 2400, 0.025)                    # sein
klik(18.55, 2400, 0.025)
# 6) bus
langkah(20.8, 4)
desis(21.7, 0.7, 0.06, 0.55)               # pintu lipat berdesis udara
langkah(22.5, 5, 0.22, 0.12, 115)
desis(23.8, 0.7, 0.05, 0.55)
add(24.35, 0.22, lambda t, u: math.sin(2 * math.pi * 880 * t) * math.sin(math.pi * u), 0.045)  # bel bus
# 7) kereta
for k in range(9):                         # derak rel
    add(24.9 + k * 0.42, 0.09, lambda t, u: math.sin(2 * math.pi * 140 * t) * (1 - u) ** 2, 0.09)
    add(25.08 + k * 0.42, 0.09, lambda t, u: math.sin(2 * math.pi * 125 * t) * (1 - u) ** 2, 0.08)
desis(25.3, 1.1, 0.035, 0.6)               # pintu geser
add(27.9, 0.35, lambda t, u: math.sin(2 * math.pi * 1175 * t) * math.sin(math.pi * u), 0.04)  # bel peron
# 8) parade sepeda/becak/angkot/truk
for t0 in [29.2, 30.6, 31.8]:
    add(t0, 0.28, lambda t, u: math.sin(2 * math.pi * 2093 * t) * (1 - u) ** 1.5, 0.05)  # bel sepeda
dengung(28.6, 4.0, 68, 96, 0.045)
desis(28.6, 4.0, 0.025, 0.72)
# 9) gerbang + pintu rumah
langkah(32.75, 4)
klik(33.55, 2600, 0.05)                    # cincin gerbang
derit(33.65, 0.65, 0.04)
klik(34.55, 1100, 0.06)
langkah(34.85, 5, 0.24, 0.11)
klik(35.55, 1700, 0.06)                    # tuas pintu rumah
derit(35.65, 0.55, 0.035)
klik(36.95, 950, 0.07)                     # pintu rumah ditutup
# 10) ngintip jendela
langkah(37.35, 4, 0.24, 0.09)
desis(38.2, 0.9, 0.045, 0.6)               # tirai bergeser
for t0 in [37.6, 39.4, 40.1]:
    chirp(t0, 2500, 3300, 0.04)
# 11) membungkuk
add(41.15, 0.3, lambda t, u: math.sin(2 * math.pi * 3200 * t) * (1 - u) ** 2, 0.05)  # kunci berdenting
klik(41.55, 2800, 0.04)
langkah(42.3, 2, 0.3, 0.08)
# 12) HP
for t0 in [45.1, 45.7, 46.15]:
    klik(t0, 2300, 0.035)                  # ketuk layar
for k in range(3):                         # nada dering lembut
    add(46.45 + k * 0.42, 0.3, lambda t, u: math.sin(2 * math.pi * 1047 * t)
        * math.sin(math.pi * u) * 0.7 + math.sin(2 * math.pi * 1319 * t) * math.sin(math.pi * u) * 0.3, 0.045)
add(48.35, 0.12, lambda t, u: (random.uniform(-1, 1)) * (1 - u) ** 2, 0.09)  # jepret kamera
klik(48.4, 3000, 0.05)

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
print("sfx transportasi:", DUR, "detik, peak", round(peak, 3))
