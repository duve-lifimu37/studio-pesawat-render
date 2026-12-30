#!/usr/bin/env python3
"""Efek bunyi aksi film Kursi Geser per adegan. TANPA musik latar.
Kursi seret, lampu berkedip dengung, pintu berderit, jangkrik malam,
angin halus, bayangan whoosh, kucing mengeong, tepuk tangan sorak."""
import math, random, struct, wave
rate, dur = 48000, 88
N = rate * dur
buf = [0.0] * N
rnd = random.Random(11)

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
    add(t0, 0.5, lambda t, q: math.sin(2 * math.pi * (f0 * math.exp(-3 * t)) * t) * math.exp(-7 * t), vol)

def clink(t0, vol=0.3, f=3400):
    add(t0, 0.3, lambda t, q: (math.sin(2 * math.pi * f * t) + 0.6 * math.sin(2 * math.pi * f * 1.51 * t)) * math.exp(-20 * t), vol)

def steps(t0, t1, every=0.42, vol=0.16):
    t = t0
    while t < t1:
        noise_burst(t, 0.1, vol, decay=26, lp=0.12); thud(t, vol * 0.3, 95); t += every

def claps(t0, t1, vol=0.3):
    t = t0
    while t < t1:
        for k in range(5):
            noise_burst(t + rnd.uniform(0, 0.09), 0.07, vol * rnd.uniform(0.6, 1.0), decay=34, lp=0.55)
        t += rnd.uniform(0.34, 0.5)

def seret_kursi(t0, length=1.9, vol=0.4):
    # bunyi kaki kursi kayu diseret di lantai: derit + gesekan
    state = [0.0]
    def fn(t, q):
        state[0] += 0.16 * (rnd.uniform(-1, 1) - state[0])
        creak = math.sin(2 * math.pi * (210 + 130 * math.sin(2 * math.pi * 2.3 * t)) * t) * 0.35
        return (state[0] * 1.6 + creak) * math.sin(math.pi * min(1, q * 1.15)) * (0.7 + 0.3 * math.sin(2 * math.pi * 9 * t))
    add(t0, length, fn, vol)

def dengung_lampu(t0, length, vol=0.05):
    add(t0, length, lambda t, q: math.sin(2 * math.pi * 120 * t) * (0.6 + 0.4 * math.sin(2 * math.pi * 13 * t)), vol)

def jangkrik(t0, length, vol=0.05):
    def fn(t, q):
        chirp = 1.0 if (t * 2.2) % 1 < 0.45 else 0.15
        return math.sin(2 * math.pi * 4300 * t) * chirp * 0.5
    add(t0, length, fn, vol)

def derit_pintu(t0, length=1.7, vol=0.3):
    def fn(t, q):
        f = 320 + 260 * q + 60 * math.sin(2 * math.pi * 3 * t)
        return (math.sin(2 * math.pi * f * t) + 0.5 * math.sin(2 * math.pi * f * 1.97 * t)) * math.sin(math.pi * q) * 0.5
    add(t0, length, fn, vol)

def meong(t0, vol=0.22, f0=720):
    def fn(t, q):
        f = f0 * (1 + 0.55 * math.sin(math.pi * q))
        return (math.sin(2 * math.pi * f * t) + 0.35 * math.sin(2 * math.pi * f * 2 * t)) * math.sin(math.pi * q)
    add(t0, 0.55, fn, vol)

def whoosh(t0, length=1.4, vol=0.4):
    state = [0.0]
    def fn(t, q):
        state[0] += 0.07 * (rnd.uniform(-1, 1) - state[0])
        return state[0] * math.sin(math.pi * q)
    add(t0, length, fn, vol)

# 1 HOOK ruang tamu: kotak cincin pop, kursi seret, lampu berkedip, kaget
noise_burst(0.1, 0.16, 0.42, decay=18, lp=0.5); clink(0.25, 0.26, 4400)
seret_kursi(0.55, 2.1, 0.5); dengung_lampu(0.4, 7.2, 0.045)
noise_burst(1.2, 1.5, 0.13, decay=1.5, lp=0.15)  # gumaman kaget keluarga
thud(3.0, 0.3, 120); meong(5.6, 0.1, 820)  # meong samar dari bawah kursi
# 2 teras: jangkrik, langkah Bimo, angin halus
jangkrik(8.2, 7.4, 0.045); steps(8.3, 10.4, 0.42, 0.15); whoosh(12.8, 1.6, 0.18)
# 3 pos ronda: teh berdenting, ketukan bangku
clink(16.5, 0.16, 3900); clink(16.85, 0.13, 4300); thud(19.8, 0.28, 130); thud(21.2, 0.24, 125)
jangkrik(16.2, 7.4, 0.035)
# 4 GAGAL 1 lorong: langkah, pintu derit terbuka sendiri, lari
steps(24.2, 26.0, 0.42, 0.15); derit_pintu(25.1, 1.9, 0.34); dengung_lampu(24.4, 7.0, 0.04)
steps(28.7, 30.8, 0.3, 0.2); derit_pintu(29.7, 1.1, 0.22)
# 5 GAGAL 2 seserahan: kotak goyang berdenting, lampu berkedip
dengung_lampu(32.4, 7.0, 0.05)
for k in range(6):
    thud(33.5 + k * 0.55, 0.2, 115 + k * 8); clink(33.65 + k * 0.55, 0.14, 3600 + k * 180)
noise_burst(37.2, 0.5, 0.16, decay=4, lp=0.2)
# 6 GAGAL 3 halaman: jangkrik, bayangan whoosh, daun bergesek
jangkrik(40.2, 7.4, 0.055); steps(40.3, 41.9, 0.4, 0.15)
whoosh(41.6, 3.4, 0.5); noise_burst(42.4, 2.6, 0.14, decay=0.7, lp=0.3)
thud(45.0, 0.26, 105)
# 7 PROSES periksa: langkah pelan, kursi seret kecil, meong samar
steps(48.5, 50.5, 0.5, 0.12); seret_kursi(51.5, 1.5, 0.34); dengung_lampu(48.4, 6.8, 0.035)
meong(53.8, 0.13, 780); clink(54.6, 0.14, 4100)
# 8 titik sedih: hening, jangkrik pelan, angin, notif HP pelan
jangkrik(56.2, 7.4, 0.04); whoosh(58.5, 2.2, 0.16)
clink(57.0, 0.1, 2800); clink(57.22, 0.09, 3400)
# 9 papan 3 langkah: ketukan papan tiap langkah
for tt in [67.5, 68.4, 69.3]:
    thud(tt, 0.36, 150); noise_burst(tt, 0.06, 0.2, decay=36, lp=0.4)
claps(70.5, 71.6, 0.18); jangkrik(64.2, 7.2, 0.03)
# 10 acara: kucing keluar meong, kotak dibuka, sorak + tepuk + confetti
meong(72.7, 0.24, 760); meong(73.5, 0.16, 840)
noise_burst(73.9, 0.18, 0.42, decay=18, lp=0.5); clink(74.1, 0.3, 4500)
noise_burst(77.35, 0.25, 0.5, decay=14, lp=0.6)
claps(77.5, 79.8, 0.34); noise_burst(77.5, 2.4, 0.13, decay=0.7, lp=0.18)
# 11 penutup: tepuk hangat, sorak, kursi seret loop + meong lucu
claps(80.6, 87.5, 0.24); noise_burst(81.0, 3.5, 0.09, decay=0.6, lp=0.16)
seret_kursi(85.7, 1.7, 0.36); meong(86.9, 0.2, 800)

peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.82 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi film Kursi Geser 88s selesai, tanpa musik latar")
