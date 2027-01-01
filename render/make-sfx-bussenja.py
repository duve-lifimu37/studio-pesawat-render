#!/usr/bin/env python3
"""Audio Roy dan Senja 88s — revisi nine 2027-01-01.

HAPUS semua suara latar tidak jelas/bising (mesin bus, gerimis, wiper,
langkah, burung, angin, kertas, isak). Tinggal:
- dialog jelas di depan (dicampur di merge.sh, sidechain ducking), dan
- alunan piano romantis ORISINAL pelan HANYA di momen tertentu
  (jeda sesudah dialog penting, momen sedih, happy ending bangku taman),
  TIDAK di semua dialog. Di luar momen itu: hening bersih.
Piano mengikuti emosi (pola KerjaBae secara umum): pelan di awal,
naik di puncak sedih/berhadapan/happy ending, tidak menutupi dialog
(sidechain ducking di merge.sh). Piano disintesis dari nada dasar (harmonik piano lembut, decay alami),
tanpa sampel/lagu berhak cipta. Volume rendah jauh di bawah dialog.
"""
import math, struct, wave, os

rate, dur = 48000, 92.5
N = int(rate * dur)
buf = [0.0] * N

def note(t0, midi, vol=0.10, length=2.6):
    """Satu nada piano lembut: fundamental + harmonik menurun, attack halus."""
    f = 440.0 * 2 ** ((midi - 69) / 12)
    s = int(t0 * rate); n = int(length * rate)
    for i in range(n):
        j = s + i
        if not (0 <= j < N):
            continue
        t = i / rate
        attack = min(1.0, t / 0.012)
        env = attack * math.exp(-2.1 * t)
        v = (math.sin(2 * math.pi * f * t)
             + 0.42 * math.sin(2 * math.pi * f * 2 * t) * math.exp(-1.6 * t)
             + 0.18 * math.sin(2 * math.pi * f * 3 * t) * math.exp(-2.6 * t)
             + 0.07 * math.sin(2 * math.pi * f * 4 * t) * math.exp(-3.6 * t))
        buf[j] += v * env * vol

def phrase(t0, chords, vol=0.085, step=0.42):
    """Arpeggio romantis pelan: tiap akor dimainkan naik satu-satu."""
    t = t0
    for chord in chords:
        for k, midi in enumerate(chord):
            note(t + k * step, midi, vol=vol if k else vol * 1.25, length=2.8)
        t += step * len(chord) + 0.18
    return t

# Akor orisinal lembut (C - Am - F - G dan variasinya), register tengah.
C  = [48, 55, 60, 64]   # C3 G3 C4 E4
Am = [45, 52, 57, 60]   # A2 E3 A3 C4
F  = [41, 48, 53, 57]   # F2 C3 F3 A3
G  = [43, 50, 55, 59]   # G2 D3 G3 B3
Em = [40, 47, 52, 55]
Dm = [38, 45, 50, 53]

# Piano HANYA di jeda/momen ini (dialog timing dari voices-bussenja):
phrase(21.35, [C], vol=0.070)            # sesudah permen malu merona (dialog selesai 16.72)
phrase(30.25, [Am], vol=0.065)           # hati di embun kaca (dialog selesai 25.58)
phrase(39.95, [F], vol=0.060)            # buku isyarat Senja (dialog selesai 35.27)
phrase(48.5, [Am, F], vol=0.090)  # Senja pergi, jeda penjiwaan naik            # tekad belajar isyarat (dialog selesai 43.80)
phrase(53.35, [Am, Em], vol=0.115)  # puncak kursi kosong       # kursi kosong hening (dialog selesai 48.66)
phrase(62.2, [Dm], vol=0.070)           # sesudah teriak di gerbang (dialog selesai 57.51)
phrase(67.25, [Am, F], vol=0.110)  # puncak kasur sedih           # kasur sedih dielus Ibu (dialog selesai 62.59)
phrase(71.7, [F], vol=0.070)            # surat Senja (dialog selesai 67.03)
phrase(80.55, [C, G], vol=0.105)  # puncak berhadapan            # berhadapan di jalan (dialog selesai 75.87)
phrase(84.7, [G], vol=0.060)            # balas isyarat hati (dialog selesai 80.01)
phrase(88.75, [F, C, G, C], vol=0.125)  # puncak happy ending   # happy ending bangku taman matahari tenggelam
# Di luar momen di atas: hening bersih, tanpa suara latar apa pun.

peak = max(1e-9, max(abs(v) for v in buf))
gain = min(1.0, 0.38 / peak)  # naik di puncak emosi, tetap di bawah dialog + ducking merge  # piano pelan, jauh di bawah dialog
frames = [struct.pack("<hh",
                      int(max(-1, min(1, v * gain)) * 32767),
                      int(max(-1, min(1, v * gain * 0.97)) * 32767)) for v in buf]
os.makedirs("final", exist_ok=True)
with wave.open("final/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(frames))
print(f"sfx roy senja 88s: dialog + piano romantis pelan momen tertentu saja, "
      f"tanpa suara latar, peak piano {peak*gain:.3f}")
