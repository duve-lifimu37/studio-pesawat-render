#!/usr/bin/env python3
"""Efek bunyi aksi film Tahun Baru Roy per adegan. TANPA musik latar.
Keramaian padat, kembang api, foto digeser, hujan, terminal, hening sedih, sorak payoff."""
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
def kembang(t0, vol=0.5):
    thud(t0, vol, 60); noise_burst(t0+0.05, 0.7, vol*0.7, decay=4, lp=0.4)
    for k in range(6): clink(t0+0.15+k*0.09, 0.08, 2800+k*300)
# 0 HOOK keramaian padat + kembang api + sorak
sorak(0.1,7.6,0.15); steps(0.1,7.8,0.34,0.1); claps(3.8,6.4,0.14)
kembang(0.4,0.4); kembang(3.2,0.35); kembang(6.0,0.3)
# 1 foto diturunkan: geser kayu, hening
noise_burst(8.8,1.4,0.1,decay=1.6,lp=0.12); thud(10.4,0.18,110)
# 2 warung: panci/kotak
for k in range(4): thud(17.0+k*1.2,0.16,120+k*10); clink(18.2+k*1.2,0.1,3400)
sorak(16.2,7.4,0.07)
# 3 hujan deras
gerimis(24.2,7.6,0.16); thud(27.5,0.3,70)
# 4 terminal padat
sorak(32.2,7.6,0.13); steps(32.2,39.8,0.36,0.11); thud(36.5,0.25,80)
# 5 kamar hening: resleting tas, napas
noise_burst(44.6,0.5,0.12,decay=8,lp=0.5); clink(45.2,0.08,3000)
# 6 patungan sorak + telepon
sorak(48.2,7.6,0.12); claps(50.0,55.5,0.16)
for k in range(3): clink(52.0+k*0.35,0.12,2400)
# 7 titik sedih teriak->tersedu: hening sebelum teriak, lalu isak
# tersedu-sedu (napas tersengal berirama + dengung tangis pelan,
# bukan musik) 58,95-60,4 keras lalu mereda di pelukan Ibu s/d 62,5.
def isak(t0, length, vol=0.16):
    state=[0.0]
    def fn(t,q):
        sob = max(0.0, math.sin(2*math.pi*1.75*t)) ** 2  # sengal ~1,75x/detik
        state[0] += 0.18*(rnd.uniform(-1,1)-state[0])
        dengung = math.sin(2*math.pi*(520+140*math.sin(2*math.pi*1.75*t))*t)*0.25
        return (state[0]*1.6 + dengung) * sob * (1-q*0.55)
    add(t0,length,fn,vol)
noise_burst(56.0,0.55,0.03,decay=0.7,lp=0.08)  # hening menahan luka
isak(58.95,1.55,0.20)   # runtuh tersedu-sedu setelah teriak
isak(60.5,2.1,0.09)     # isak mereda dipeluk Ibu
# 8 papan langkah: ketuk papan
for k in range(3): thud(66.0+k*1.1,0.2,140)
# 9 payoff jam 12 kembang api + sorak besar
kembang(72.3,0.55); kembang(74.6,0.5); kembang(77.2,0.45)
sorak(72.2,7.6,0.17); claps(76.0,79.8,0.2); steps(75.6,78.0,0.34,0.13)
# 10 penutup kelompok
sorak(80.2,7.6,0.15); claps(80.6,86.5,0.18); kembang(82.5,0.35); kembang(85.8,0.3)
peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.82 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi film Tahun Baru Roy 88s selesai, tanpa musik latar")
