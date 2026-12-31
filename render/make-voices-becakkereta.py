#!/usr/bin/env python3
"""Suara tutorial Becak Kereta: Roy m41, Rania f31, Bimo m31 (standar Muse)."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-becakkereta/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-becakkereta/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 4000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
