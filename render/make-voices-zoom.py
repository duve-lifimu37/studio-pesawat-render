#!/usr/bin/env python3
"""Suara dialog klip uji zoom berani: klip suara standar Muse.
Roy=vg_id_m41, Laras=vg_id_f31, Sinta=vg_id_f37. Di render/voices-zoom/."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-zoom/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-zoom/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
