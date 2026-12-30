#!/usr/bin/env python3
"""Efek bunyi aksi film Roy per adegan. TANPA musik latar (aturan user).
Cincin berdenting menggelinding, kotak dibuka, bel sekolah, kantin berisik,
gerimis + payung, mic mati feedback, susun seserahan, hening sedih,
ketukan papan, tepuk tangan + sorak, confetti."""
import math, random, struct, wave
rate, dur = 48000, 88
N = rate * dur
buf = [0.0] * N
rnd = random.Random(7)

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

def bell(t0, vol=0.22, f=1560):
    add(t0, 1.1, lambda t, q: (math.sin(2 * math.pi * f * t) + 0.4 * math.sin(2 * math.pi * f * 2.76 * t)) * math.exp(-3.2 * t), vol)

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

# 1 hook gerbang: kotak pop, cincin jatuh berdenting menggelinding, kaget warga
noise_burst(0.05, 0.18, 0.5, decay=18, lp=0.5); clink(0.08, 0.3, 4200)
thud(0.45, 0.35, 140)
for k in range(9):
    clink(0.5 + k * 0.42, 0.34 - k * 0.025, 3000 + k * 220)
    noise_burst(0.5 + k * 0.42, 0.06, 0.12, decay=28, lp=0.4)
noise_burst(0.6, 1.6, 0.12, decay=1.6, lp=0.15)  # gumaman kaget
steps(4.6, 6.4, 0.4, 0.15)
# 2 rumah Roy: langkah Ibu, kotak seserahan ditaruh, teh berdenting
steps(8.3, 10.2, 0.44, 0.15); thud(12.6, 0.3, 110); clink(13.0, 0.18, 3900); clink(13.3, 0.14, 4300)
# 3 kelas: bel sekolah, kursi geser, kapur papan
bell(16.25); bell(16.95, 0.16)
noise_burst(19.5, 0.5, 0.14, decay=4, lp=0.2)
for k in range(6): noise_burst(20.4 + k * 0.4, 0.12, 0.1, decay=20, lp=0.6)
# 4 kantin: piring/gelas berdenting, kotak bekal dibuka pop
for k in range(8): clink(24.4 + k * 0.75, 0.16, 2600 + (k % 4) * 350)
noise_burst(26.9, 0.16, 0.45, decay=18, lp=0.5); clink(27.05, 0.25, 4600)
steps(28.5, 30.5, 0.4, 0.14); claps(30.8, 31.8, 0.16)
# 5 teras gerimis: hujan halus, payung dibuka whoosh, tetes di payung
noise_burst(32.0, 8.0, 0.14, decay=0.02, lp=0.35)
state = [0.0]
def whoosh(t, q):
    state[0] += 0.09 * (rnd.uniform(-1, 1) - state[0])
    return state[0] * math.sin(math.pi * q)
add(33.0, 0.7, whoosh, 0.55)
for k in range(14): clink(33.8 + k * 0.42, 0.07, 5200)
# 6 balai: mic feedback mati, ketukan mic, kursi
add(40.3, 0.55, lambda t, q: math.sin(2 * math.pi * (2400 + 900 * q) * t) * math.sin(math.pi * q), 0.16)
thud(41.0, 0.3, 160); thud(41.35, 0.24, 150)
steps(42.2, 44.0, 0.44, 0.15); noise_burst(45.5, 0.6, 0.13, decay=4, lp=0.2)
# 7 perpustakaan: susun kotak, pita, halaman buku, kotak cincin dibuka
for k in range(5): thud(48.7 + k * 0.85, 0.26, 120 + k * 12)
for k in range(4): noise_burst(49.2 + k * 1.1, 0.35, 0.16, decay=5, lp=0.45)
noise_burst(53.6, 0.16, 0.4, decay=18, lp=0.5); clink(53.8, 0.28, 4400)
# 8 kamar sedih: hening, jam dinding pelan, angin jendela halus
noise_burst(56.0, 8.0, 0.02, decay=0.02, lp=0.05)
for k in range(7): clink(56.8 + k * 1.0, 0.045, 2100)
# 9 papan 3 langkah: bel kecil + ketukan papan tiap langkah
bell(64.25, 0.16)
for tt in [67.6, 68.5, 69.4]:
    thud(tt, 0.36, 150); noise_burst(tt, 0.06, 0.2, decay=36, lp=0.4)
claps(70.6, 71.7, 0.18)
# 10 acara: kotak dibuka, hening sebentar, sorak + tepuk tangan + confetti pop
noise_burst(72.5, 0.18, 0.42, decay=18, lp=0.5); clink(72.7, 0.3, 4500)
noise_burst(77.45, 0.25, 0.5, decay=14, lp=0.6)
claps(77.6, 79.9, 0.34)
noise_burst(77.6, 2.4, 0.13, decay=0.7, lp=0.18)  # sorak keluarga
# 11 lapangan: tepuk tangan hangat, bel sekolah jauh, sorak penutup
bell(80.3, 0.13)
claps(82.8, 87.6, 0.24)
noise_burst(83.0, 3.5, 0.09, decay=0.6, lp=0.16)

peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.82 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi film Roy 88s selesai, tanpa musik latar")
