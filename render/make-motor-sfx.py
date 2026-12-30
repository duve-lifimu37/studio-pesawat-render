#!/usr/bin/env python3
"""Efek bunyi motor untuk klip uji 16 detik. TANPA musik latar.
Mesin bebek berputar mengikuti kecepatan adegan (berangkat, jalan, melambat,
berhenti), angin halus, klik standar samping, burung pagi pelan di akhir."""
import math, random, struct, wave

rate, dur = 48000, 16
N = rate * dur
buf = [0.0] * N
rnd = random.Random(7)

def speed(t):
    # sama dengan smoothstep rideX di motor-rumah.ts (13 detik perjalanan)
    if t >= 13:
        return 0.0
    u = t / 13.0
    return 6 * u * (1 - u)  # turunan smoothstep, puncak 1.5 di tengah

phase = 0.0
wind_state = 0.0
for i in range(N):
    t = i / rate
    sp = speed(t)
    # rpm mesin: idle pelan saat berhenti di akhir, naik saat jalan
    rpm = 28 + sp * 34 if t < 13.4 else max(0.0, 28 * (1 - (t - 13.4) / 0.8))
    phase += 2 * math.pi * rpm / rate
    putter = (math.sin(phase) * 0.55 + math.sin(phase * 2.02) * 0.3
              + math.sin(phase * 3.97) * 0.16) * (0.16 + 0.30 * min(1.0, sp))
    # letupan knalpot halus tiap putaran
    putter += math.sin(phase * 0.5) ** 9 * 0.10 * min(1.0, sp + 0.3)
    wind_state += 0.02 * (rnd.uniform(-1, 1) - wind_state)
    wind = wind_state * 0.35 * min(1.0, sp)
    buf[i] = putter + wind

def add(t0, length, fn, vol=1.0):
    s = int(t0 * rate)
    for i in range(int(length * rate)):
        j = s + i
        if 0 <= j < N:
            buf[j] += fn(i / rate, i / max(1, int(length * rate))) * vol

# klik standar samping + bunyi berhenti
add(13.15, 0.12, lambda t, q: math.sin(2 * math.pi * 2400 * t) * math.exp(-30 * t), 0.25)
add(13.3, 0.3, lambda t, q: math.sin(2 * math.pi * 95 * t) * math.exp(-9 * t), 0.35)
# burung pagi pelan setelah berhenti (ambience adegan, bukan musik)
for t0, f0 in [(14.0, 3200), (14.55, 3700), (15.2, 3000)]:
    add(t0, 0.32, lambda t, q, f0=f0: math.sin(2 * math.pi * (f0 + 700 * math.sin(2 * math.pi * 9 * t)) * t)
        * math.sin(math.pi * q), 0.045)

peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.8 / peak)
frames = []
for v in buf:
    x = int(max(-1, min(1, v * gain)) * 32767)
    frames.append(struct.pack("<hh", x, int(x * 0.97)))
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("efek bunyi motor 16s selesai, tanpa musik latar")
