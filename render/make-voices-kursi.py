#!/usr/bin/env python3
"""Suara dialog film Kursi Geser: klip suara standar Muse, BUKAN Edge TTS.
Bimo=vg_id_m22 muda energik, Laras=vg_id_f31 cewek muda ceria,
Ibu=vg_id_f32 dewasa hangat, Pak RT=vg_id_m41 tegas berwibawa,
Nara=vg_id_f37 anak kecil ceria. Klip di render/voices-kursi/,
jeda di "…" menyatu, sedih lambat, klimaks semangat, pitch natural."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-kursi/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-kursi/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
