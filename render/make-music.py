#!/usr/bin/env python3
"""Musik latar film/Shorts lembut (bukan video game): pad piano hangat
pelan + ambience malam desa halus. Tanpa chiptune/square/saw/kick game."""
import math, struct, wave
rate, dur = 48000, 88
# Am - F - C - G, nada dasar lembut
chords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63],
          [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]]
melody = [440.0, 523.25, 659.25, 523.25, 349.23, 440.0, 523.25, 440.0,
          392.0, 523.25, 659.25, 783.99, 587.33, 493.88, 587.33, 392.0]
frames = []
for n in range(rate * dur):
    t = n / rate
    bar = int(t // 4) % 4
    bt = t % 4
    env = min(1.0, bt / 1.2) * min(1.0, (4 - bt) / 1.2 + 0.25)
    v = 0.0
    for f in chords[bar]:
        v += math.sin(2 * math.pi * f * t) * 0.05
        v += math.sin(2 * math.pi * f * 2 * t) * 0.012
    # melodi piano lembut jarang, decay panjang
    step = int(t // 2)
    mt = t % 2
    mf = melody[step % len(melody)]
    v += math.sin(2 * math.pi * mf * t) * 0.045 * math.exp(-mt * 1.4)
    v += math.sin(2 * math.pi * mf * 2 * t) * 0.01 * math.exp(-mt * 2.2)
    # ambience malam: desis sangat halus + jangkrik jauh pelan
    v += math.sin(2 * math.pi * 4200 * t) * 0.0022 * (0.5 + 0.5 * math.sin(2 * math.pi * 0.7 * t))
    fade = min(1.0, t / 2, (dur - t) / 3)
    v *= env * 0.55 * fade
    frames.append(struct.pack("<hh", int(max(-1, min(1, v)) * 32767),
                              int(max(-1, min(1, v * 0.96)) * 32767)))
with wave.open("final/music.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print("musik film lembut 88s selesai")
