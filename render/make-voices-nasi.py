#!/usr/bin/env python3
"""Suara dialog film Demo Nasi Kotak: klip suara standar Muse.
Raka=vg_id_m22, Sinta=vg_id_f31, Ibu=vg_id_f32, Nara=vg_id_f37.
Klip di render/voices-nasi/."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-nasi/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-nasi/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
