#!/usr/bin/env python3
"""Suara dialog film ini: klip suara standar Muse yang sudah disetujui user
(3 cowok + 3 cewek Indonesia), BUKAN Edge TTS / suara AI lama.
Dodi=vg_id_m22 cowok muda sigap, Bu Sari=vg_id_f31 cewek muda ceria,
Pak RT=vg_id_m41 dewasa tegas melunak, warga=vg_id_m31 sigap.
Klip ada di render/voices-muse/, jeda 0,4 dtk di "..." sudah menyatu,
rate sedih lambat, klimaks semangat, pitch natural tanpa pitch-shift.
"""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-muse/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-muse/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"beat {t['index']} @{t['start']:.1f}s {t['label']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
