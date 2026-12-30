#!/usr/bin/env python3
"""Suara dialog film Roy: klip suara standar Muse, BUKAN Edge TTS.
Roy=vg_id_m22 remaja energik, Sinta=vg_id_f31 cewek muda ceria,
Ibu=vg_id_f32 dewasa hangat, Pak Guru=vg_id_m41 tegas melunak,
Dimas=vg_id_m31 sahabat beda + CTA energik. Klip di render/voices-roy/,
jeda di "…" menyatu, sedih lambat, klimaks semangat, pitch natural."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-roy/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-roy/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
