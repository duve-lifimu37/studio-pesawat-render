#!/usr/bin/env python3
"""Buat suara dialog Indonesia per beat dengan edge-tts (neural).

Tokoh: hero=Budi (pria) -> Ardi, friend=Sari (wanita) -> Gadis,
villain=Joni (pria) -> Osman, crowd/narator -> Yasmin (wanita).
Beat tanpa dialog dibacakan narator dari caption.
Keluar: voices/voice-<i>.mp3 + voices/timing.json (detik mulai tiap beat).
"""
import asyncio, json, os, sys

import edge_tts

VOICES = {
    "h": "id-ID-ArdiNeural",    # hero, pria
    "f": "id-ID-GadisNeural",   # friend, wanita
    "v": "ms-MY-OsmanNeural",   # villain, pria
    "c": "ms-MY-YasminNeural",  # crowd, wanita
    "": "ms-MY-YasminNeural",   # narator
}

async def synth(text: str, voice: str, path: str) -> None:
    await edge_tts.Communicate(text, voice, rate="+10%").save(path)

async def main() -> None:
    data = json.load(open("merge/beats.json", encoding="utf-8"))
    os.makedirs("voices", exist_ok=True)
    timing = []
    jobs = []
    for i, beat in enumerate(data["beats"]):
        text = (beat.get("line") or beat.get("caption") or "").strip()
        speaker = beat.get("speaker") or ""
        voice = VOICES.get(speaker, VOICES[""])
        path = f"voices/voice-{i}.mp3"
        start = i * 8 + 1.6
        timing.append({"index": i, "start": start, "file": path, "speaker": speaker, "voice": voice, "text": text})
        if text:
            jobs.append(synth(text, voice, path))
    await asyncio.gather(*jobs)  # semua suara dibuat paralel
    json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    for t in timing:
        size = os.path.getsize(t["file"]) if os.path.exists(t["file"]) else 0
        print(f"beat {t['index']} @{t['start']:.1f}s {t['voice']} {size}B: {t['text'][:60]}")

if __name__ == "__main__":
    asyncio.run(main())
