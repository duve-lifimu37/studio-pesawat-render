#!/usr/bin/env python3
"""Suara dialog film Tahun Baru Roy: klip suara standar Muse.
Roy=vg_id_m41, Laras=vg_id_f31, Bimo=vg_id_m31, Sinta=vg_id_f37,
Ibu=vg_id_f32, Ayah=vg_id_m22. Klip 16 Roy TERIAK 'Aku cuma mau
Ayah pulang!' suara Roy yang sama (vg_id_m41) digain +7dB limiter
supaya pecah keras, mulai 56,6 dtk lalu tersedu (isak di sfx).
Bisik jaket klip 10 di 44,6 dtk. Klip di render/voices-tahunbaru/."""
import json, os, shutil
os.makedirs("voices", exist_ok=True)
timing = json.load(open("render/voices-tahunbaru/timing.json", encoding="utf-8"))
for t in timing:
    src = f"render/voices-tahunbaru/voice-{t['index']}.mp3"
    assert os.path.getsize(src) > 5000, src
    shutil.copy(src, t["file"])
    print(f"klip {t['index']} @{t['start']:.1f}s {t['speaker']} {t['duration']}s: {t['text']}")
json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
