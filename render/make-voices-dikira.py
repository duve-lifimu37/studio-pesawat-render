#!/usr/bin/env python3
"""Suara Dikira Anak Orang Kaya standar Muse beda per tokoh."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing=json.load(open("render/voices-dikira/timing.json",encoding="utf-8"))
for t in timing:
    src=f"render/voices-dikira/voice-{t['index']}.mp3"
    assert os.path.getsize(src)>4000, src
    shutil.copy(src,t["file"]); print(t["index"],t["speaker"],t["text"])
json.dump(timing,open("voices/timing.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
