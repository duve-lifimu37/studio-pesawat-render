#!/usr/bin/env python3
"""Suara FUAD Ep3 standar Muse beda per tokoh, tempo wajar."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing=json.load(open("render/voices-fuad3/timing.json",encoding="utf-8"))
for t in timing:
    src=f"render/voices-fuad3/voice-{t['index']}.mp3"
    assert os.path.getsize(src)>3000, src
    shutil.copy(src,t["file"]); print(t["index"],t["speaker"],t["text"])
json.dump(timing,open("voices/timing.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
