#!/usr/bin/env python3
"""Efek bunyi aksi film Demo Nasi Kotak per adegan. TANPA musik latar.
Sorak demo damai, kotak jatuh, gerimis, antrian, panci masak, tepuk."""
import math, random, struct, wave
rate, dur = 48000, 88
N = rate * dur
buf = [0.0] * N
rnd = random.Random(23)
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
def sorak(t0, length, vol=0.14):
    state=[0.0]
    def fn(t,q):
        state[0] += 0.05*(rnd.uniform(-1,1)-state[0])
        return state[0]*math.sin(math.pi*min(1,q*1.2))*(0.7+0.3*math.sin(2*math.pi*3.1*t))
    add(t0,length,fn,vol)
def gerimis(t0,length,vol=0.1):
    state=[0.0]
    def fn(t,q):
        state[0] += 0.5*(rnd.uniform(-1,1)-state[0])
        return state[0]*0.5
    add(t0,length,fn,vol)
def burung(t0,length,vol=0.04):
    def fn(t,q):
        chirp = 1.0 if (t*1.7)%1 < 0.3 else 0.1
        return math.sin(2*math.pi*(2900+700*math.sin(2*math.pi*6*t))*t)*chirp*0.5
    add(t0,length,fn,vol)
# 1 HOOK demo: sorak, kotak jatuh gedebuk, kaget
sorak(0.1,7.5,0.16); claps(0.4,2.2,0.16)
thud(1.35,0.55,85); noise_burst(1.35,0.35,0.4,decay=10,lp=0.3)
noise_burst(1.7,1.2,0.13,decay=1.8,lp=0.15)
steps(2.7,4.2,0.4,0.13); clink(4.3,0.14,3900)
# 2 dapur relawan: panci, kotak ditumpuk
burung(8.2,7.4,0.035)
for k in range(4): thud(9.0+k*1.1,0.2,120+k*10); noise_burst(9.0+k*1.1,0.12,0.16,decay=16,lp=0.3)
clink(13.5,0.15,3600)
# 3 bagi nasi antrian rapi
sorak(16.2,7.4,0.08); steps(17.0,21.0,0.5,0.11)
for k in range(3): thud(18.4+k*1.6,0.18,125); clink(18.55+k*1.6,0.12,4100)
# 4 GAGAL1 gerimis
gerimis(24.2,7.4,0.09); burung(24.2,3.0,0.02)
for k in range(5): noise_burst(25.0+k*1.2,0.2,0.2,decay=8,lp=0.45)
thud(29.5,0.24,110)
# 5 GAGAL2 antrian berebut
sorak(32.2,5.2,0.17); steps(32.4,36.5,0.32,0.16)
for k in range(4): thud(33.2+k*0.9,0.22,115+k*8)
claps(37.2,39.6,0.15)
# 6 GAGAL3 kotak habis, langkah nenek pelan
burung(40.2,7.4,0.04); steps(41.6,44.4,0.55,0.12)
thud(45.2,0.2,105); noise_burst(46.0,0.8,0.08,decay=2,lp=0.15)
# 7 PROSES masak bungkus
sorak(48.2,7.4,0.09)
for k in range(6): clink(49.2+k*0.95,0.16,3300+k*160); thud(49.5+k*0.95,0.16,130)
gerimis(48.4,7.0,0.03)  # desis panci pelan
claps(54.8,55.7,0.16)
# 8 titik sedih sore
burung(56.2,7.4,0.045)
clink(57.1,0.09,2800); clink(57.32,0.08,3400)
# 9 papan 3 langkah
for tt in [67.6,68.5,69.4]:
    thud(tt,0.36,150); noise_burst(tt,0.06,0.2,decay=36,lp=0.4)
claps(70.6,71.7,0.18); burung(64.2,7.2,0.03)
# 10 lamaran diterima
noise_burst(73.9,0.18,0.42,decay=18,lp=0.5); clink(74.1,0.3,4500)
noise_burst(77.35,0.25,0.5,decay=14,lp=0.6)
claps(77.5,79.8,0.34); sorak(77.5,2.4,0.15)
# 11 makan bersama + loop kotak
claps(80.6,86.5,0.2); sorak(80.8,5.5,0.09)
for k in range(5): clink(81.5+k*1.0,0.1,3800+k*120)
thud(86.6,0.3,95); noise_burst(86.6,0.25,0.25,decay=12,lp=0.35)
peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.82 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi film Demo Nasi Kotak 88s selesai, tanpa musik latar")
