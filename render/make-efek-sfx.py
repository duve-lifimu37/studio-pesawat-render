#!/usr/bin/env python3
"""Efek bunyi klip parade efek lamaran ANTI-SILAU (83,2 dtk, 26 efek x 3,2 dtk, bunyi lembut).
TANPA musik latar. Bunyi mengikuti tiap efek: whoosh lari, dentum
angkat, teleport naik, petir, angin, gunung, ombak, mesin waktu,
terbang, api, es, pusaran, retak, ledakan lembut, portal, aura,
slow motion, hujan, badai, salju, kabut, kembang api, penyembuh,
perisai, jurus cahaya. Sumber: skill adegan_lamaran/assets/."""
import math, random, struct, wave

SR = 48000
DUR = 83.2
SKALA_WAKTU = 1.6  # 2,0 -> 3,2 dtk per efek, bunyi lebih pelan/jelas
N = int(SR * DUR)
buf = [0.0] * N
random.seed(31)

def add(t0, dur, fn, amp=1.0):
    t0 *= SKALA_WAKTU; dur *= SKALA_WAKTU; amp *= 0.8  # lembut, tidak mengagetkan
    s = int(t0 * SR)
    for i in range(int(dur * SR)):
        j = s + i
        if 0 <= j < N:
            buf[j] += amp * fn(i / SR / SKALA_WAKTU, i / (dur * SR))  # bentuk bunyi sama, direntangkan pelan

def noise(t0, dur, amp=0.2, lp=0.25):
    state = [0.0]
    def fn(t, u):
        state[0] += lp * ((random.random() * 2 - 1) - state[0])
        return state[0] * math.sin(math.pi * min(1.0, u)) ** 1.5
    add(t0, dur, fn, amp)

def tone(t0, dur, f0, f1, amp=0.16, wave_type="sin"):
    def fn(t, u):
        f = f0 + (f1 - f0) * u
        ph = 2 * math.pi * (f0 * t + (f1 - f0) * t * t / (2 * dur))
        v = math.sin(ph) if wave_type == "sin" else math.sin(ph) + 0.35 * math.sin(2 * ph)
        return v * math.sin(math.pi * min(1.0, u)) ** 1.2
    add(t0, dur, fn, amp)

def dentum(t0, amp=0.5, f=70):
    add(t0, 0.7, lambda t, u: math.sin(2 * math.pi * f * t) * math.exp(-t * 7), amp)
    noise(t0, 0.35, amp * 0.5, 0.12)

# urutan sama dengan KATALOG_EFEK (26 x 3,2 dtk sesudah SKALA_WAKTU)
for idx in range(26):
    t0 = idx * 2.0
    if idx == 0:    # lari flash: whoosh berulang cepat
        for k in range(5): noise(t0 + 0.15 + k * 0.36, 0.3, 0.34, 0.5); tone(t0 + 0.15 + k * 0.36, 0.3, 900, 2400, 0.07)
    elif idx == 1:  # kekuatan super: geraman naik + dentum
        tone(t0 + 0.1, 1.5, 90, 210, 0.3, "harm"); dentum(t0 + 1.35, 0.45, 60)
    elif idx == 2:  # teleport: naik lalu turun
        tone(t0 + 0.1, 0.8, 500, 2600, 0.16); tone(t0 + 1.05, 0.8, 2600, 600, 0.16)
    elif idx == 3:  # petir: retak + gemuruh
        noise(t0 + 0.25, 0.25, 0.55, 0.85); noise(t0 + 0.4, 1.4, 0.4, 0.06); noise(t0 + 1.3, 0.2, 0.4, 0.8)
    elif idx == 4:  # angin kencang
        noise(t0, 2.0, 0.42, 0.18)
    elif idx == 5:  # gunung meletus: gemuruh dalam + batu
        noise(t0, 2.0, 0.5, 0.045); dentum(t0 + 0.3, 0.5, 48)
        for k in range(4): noise(t0 + 0.5 + k * 0.38, 0.16, 0.25, 0.3)
    elif idx == 6:  # ombak: desis besar naik-turun
        noise(t0, 2.0, 0.46, 0.22); dentum(t0 + 1.1, 0.3, 55)
    elif idx == 7:  # mesin waktu: dengung + putaran
        tone(t0, 2.0, 220, 440, 0.13, "harm"); tone(t0 + 0.2, 1.6, 1400, 700, 0.08)
    elif idx == 8:  # perpindahan waktu: sapuan
        tone(t0, 2.0, 400, 2000, 0.14); tone(t0 + 0.9, 1.0, 2000, 500, 0.1)
    elif idx == 9:  # terbang: angin lembut
        noise(t0, 2.0, 0.3, 0.3); tone(t0 + 0.3, 1.4, 700, 1100, 0.05)
    elif idx == 10: # api: gemeretak
        noise(t0, 2.0, 0.22, 0.35)
        for k in range(14): noise(t0 + random.random() * 1.8, 0.05, 0.3, 0.9)
    elif idx == 11: # es: denting kristal
        for k, f in enumerate([2100, 2700, 3300, 2600]): tone(t0 + 0.2 + k * 0.42, 0.5, f, f * 0.92, 0.1)
        noise(t0, 1.6, 0.1, 0.6)
    elif idx == 12: # pusaran air
        noise(t0, 2.0, 0.4, 0.28); tone(t0, 2.0, 300, 620, 0.07)
    elif idx == 13: # tanah retak
        dentum(t0 + 0.35, 0.6, 52); noise(t0 + 0.35, 1.2, 0.42, 0.1)
        for k in range(5): noise(t0 + 0.6 + k * 0.26, 0.14, 0.28, 0.4)
    elif idx == 14: # ledakan lembut
        dentum(t0 + 0.3, 0.65, 58); noise(t0 + 0.3, 1.5, 0.42, 0.09)
    elif idx == 15: # portal: dengung berputar
        tone(t0, 2.0, 520, 780, 0.12, "harm"); tone(t0, 2.0, 1040, 1560, 0.05)
    elif idx == 16: # aura kekuatan: dengung naik
        tone(t0, 2.0, 160, 420, 0.24, "harm"); noise(t0 + 0.4, 1.5, 0.16, 0.4)
    elif idx == 17: # slow motion: nada rendah lambat
        tone(t0, 2.0, 320, 180, 0.18); tone(t0 + 0.6, 1.2, 640, 420, 0.07)
    elif idx == 18: # hujan deras
        noise(t0, 2.0, 0.4, 0.55)
    elif idx == 19: # badai
        noise(t0, 2.0, 0.5, 0.3); noise(t0 + 1.2, 0.25, 0.4, 0.8); noise(t0 + 1.35, 0.6, 0.3, 0.06)
    elif idx == 20: # salju: hening + denting lembut
        noise(t0, 2.0, 0.07, 0.5)
        for k, f in enumerate([1800, 2300, 2000]): tone(t0 + 0.3 + k * 0.55, 0.6, f, f, 0.05)
    elif idx == 21: # kabut: burung jauh + angin tipis
        noise(t0, 2.0, 0.1, 0.2)
        for k in range(3): tone(t0 + 0.4 + k * 0.5, 0.18, 2400, 3000, 0.045)
    elif idx == 22: # kembang api: luncur + letup
        for k in range(3):
            tone(t0 + k * 0.62, 0.4, 900, 2200, 0.07)
            dentum(t0 + 0.42 + k * 0.62, 0.4, 75); noise(t0 + 0.42 + k * 0.62, 0.4, 0.3, 0.5)
    elif idx == 23: # cahaya penyembuh: nada hangat
        for k, f in enumerate([523, 659, 784]): tone(t0 + 0.2 + k * 0.45, 1.0, f, f, 0.11)
    elif idx == 24: # perisai: dengung + pantulan batu
        tone(t0, 2.0, 440, 440, 0.1, "harm"); tone(t0 + 0.95, 0.5, 1500, 900, 0.14); dentum(t0 + 0.95, 0.25, 110)
    elif idx == 25: # jurus cahaya: charge + tembak
        tone(t0, 0.55, 300, 1500, 0.16); noise(t0 + 0.55, 1.35, 0.42, 0.65); tone(t0 + 0.55, 1.35, 1800, 900, 0.1)

puncak = max(0.001, max(abs(x) for x in buf))
skala = 0.72 / puncak  # puncak lembut
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    frames = b"".join(struct.pack("<hh", int(max(-1, min(1, x * skala)) * 32767),
                                   int(max(-1, min(1, x * skala)) * 32767)) for x in buf)
    w.writeframes(frames)
print("sfx efek parade anti-silau 83,2 dtk ditulis, puncak", round(puncak, 3))
