#!/usr/bin/env python3
"""Efek bunyi aksi di dalam video, disesuaikan adegan per beat.
TANPA musik latar sama sekali (aturan user). Bunyi aksi nyata:
gerbang roboh, senter menggelinding, langkah patroli, engsel berderit,
kunci berdenting, pagar bergetar, senter berkedip mati, baut/rantai,
hening malam, klik kunci, tepuk tangan, sorak, pesawat kertas.
Dialog tetap jelas di depan; efek tidak menutupi dialog.
"""
import math, random, struct, wave
rate, dur = 48000, 88
N = rate * dur
buf = [0.0] * N
rnd = random.Random(42)

def add(t0, length, fn, vol=1.0):
    s = int(t0 * rate); n = int(length * rate)
    for i in range(n):
        j = s + i
        if 0 <= j < N:
            buf[j] += fn(i / rate, i / max(1, n)) * vol

def noise_burst(t0, length, vol, decay=6.0, lp=0.25):
    state = [0.0]
    def fn(t, q):
        state[0] += lp * (rnd.uniform(-1, 1) - state[0])
        return state[0] * math.exp(-decay * t) * (1 - q * 0.3)
    add(t0, length, fn, vol)

def thud(t0, vol=0.9, f0=70):
    add(t0, 0.55, lambda t, q: math.sin(2 * math.pi * (f0 * math.exp(-3 * t)) * t) * math.exp(-7 * t), vol)

def clink(t0, vol=0.32, f=3200):
    add(t0, 0.28, lambda t, q: (math.sin(2 * math.pi * f * t) + 0.6 * math.sin(2 * math.pi * f * 1.51 * t)) * math.exp(-22 * t), vol)

def creak(t0, length=0.8, vol=0.16, f0=180, f1=90):
    add(t0, length, lambda t, q: math.sin(2 * math.pi * (f0 + (f1 - f0) * q) * t + 2.5 * math.sin(2 * math.pi * 13 * t)) * math.sin(math.pi * q), vol)

def step(t0, vol=0.20):
    noise_burst(t0, 0.11, vol, decay=26, lp=0.12)
    thud(t0, vol * 0.35, 95)

def steps(t0, t1, every=0.45, vol=0.20):
    t = t0
    while t < t1:
        step(t, vol); t += every

def claps(t0, t1, vol=0.30):
    t = t0
    while t < t1:
        for k in range(5):
            noise_burst(t + rnd.uniform(0, 0.09), 0.07, vol * rnd.uniform(0.6, 1.0), decay=34, lp=0.55)
        t += rnd.uniform(0.34, 0.5)

# Beat 1 (0-8) hook: BRAK gerbang roboh, debu, senter menggelinding
noise_burst(0.12, 0.9, 1.15, decay=5.5, lp=0.3)
thud(0.12, 1.0, 62); thud(0.45, 0.55, 52)
creak(0.05, 0.35, 0.22, 240, 120)
for k in range(7):
    clink(0.55 + k * 0.32, 0.30 - k * 0.03, 2600 + k * 180)
    noise_burst(0.55 + k * 0.32, 0.08, 0.16, decay=24, lp=0.3)
noise_burst(0.2, 1.8, 0.20, decay=2.2, lp=0.05)  # debu beterbangan halus
# Beat 2 (8-16) Bu Sari datang: langkah, cangkir teh berdenting
steps(8.4, 11.0, 0.42, 0.18)
clink(11.3, 0.22, 3900); clink(11.55, 0.16, 4300)
# Beat 3 (16-24) rencana patroli: langkah menyamping + engsel
steps(17.0, 23.4, 0.45, 0.20)
creak(20.2, 0.9, 0.15)
# Beat 4 (24-32) kunci hilang: jingle jatuh, patroli mencari
for k in range(4):
    clink(24.35 + k * 0.14, 0.34 - k * 0.06, 3400 + k * 260)
steps(25.2, 31.4, 0.45, 0.20)
creak(28.6, 0.8, 0.13)
# Beat 5 (32-40) pagar terkunci bergetar, tangga, patroli
for k in range(6):
    clink(32.3 + k * 0.11, 0.26, 2100 + (k % 3) * 300)
noise_burst(32.3, 0.55, 0.4, decay=8, lp=0.35)
thud(34.2, 0.4, 80); clink(34.25, 0.2, 2400)  # tangga ditaruh
steps(34.8, 39.4, 0.45, 0.19)
# Beat 6 (40-48) senter berkedip lalu mati, langkah pelan
for k, tt in enumerate([40.3, 40.75, 41.15, 41.7, 42.4]):
    clink(tt, 0.20, 5200)  # klik saklar senter
steps(42.8, 47.4, 0.52, 0.16)
creak(45.5, 0.9, 0.12)
# Beat 7 (48-56) proses kerja: baut, rantai, percikan kecil
for k in range(9):
    clink(48.6 + k * 0.62, 0.24, 2900 + (k % 4) * 220)  # ratchet baut
    noise_burst(48.6 + k * 0.62, 0.05, 0.13, decay=40, lp=0.7)  # percikan
for k in range(5):
    clink(52.2 + k * 0.3, 0.22, 2300 + k * 160)  # rantai pengaman
creak(54.6, 1.0, 0.14, 150, 210)  # gerbang diangkat tegak
# Beat 8 (56-64) titik sedih: hening, bunyi malam halus saja
add(56.0, 8.0, lambda t, q: math.sin(2 * math.pi * 4300 * t) * 0.010 * (0.5 + 0.5 * math.sin(2 * math.pi * 0.6 * t)) * math.sin(math.pi * q))
noise_burst(56.0, 8.0, 0.012, decay=0.05, lp=0.02)
# Beat 9 (64-72) mentor papan: ketukan papan tiap langkah
for tt in [65.7, 66.5, 67.3]:
    thud(tt, 0.34, 150); noise_burst(tt, 0.06, 0.2, decay=36, lp=0.4)
steps(69.0, 70.4, 0.45, 0.15)
# Beat 10 (72-80) berhasil: klik kunci, gerbang kokoh, tepuk tangan sorak
clink(72.55, 0.4, 3600); thud(72.6, 0.5, 120)
creak(73.0, 0.7, 0.13, 130, 190)
claps(74.2, 79.6, 0.32)
noise_burst(74.2, 3.5, 0.10, decay=0.8, lp=0.18)  # sorak warga halus
# Beat 11 (80-88) penutup: pesawat kertas whoosh, tepuk tangan lembut
state = [0.0]
def whoosh(t, q):
    state[0] += 0.08 * (rnd.uniform(-1, 1) - state[0])
    return state[0] * math.sin(math.pi * q)
add(80.8, 3.2, whoosh, 0.5)
claps(83.5, 87.4, 0.20)

peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.82 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi per adegan 88s selesai, tanpa musik latar")
