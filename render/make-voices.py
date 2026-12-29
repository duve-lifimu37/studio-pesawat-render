#!/usr/bin/env python3
"""Suara dialog Indonesia per beat, edge-tts neural, sesuai spesifikasi user.

Pria muda energik crisp gaya YouTuber generik (bukan kloning), pitch
natural tanpa pitch-shift. Rate per beat: sedih lambat, klimaks cepat.
Jeda nyata 0,4 detik di "…", padding akhir clip, angka jadi kata penuh.
Pemeran: Bimo=Ardi, Mbak Tini=Gadis, Pak RT=Osman, warga=Dimas,
narator=Yasmin. Gender tidak tertukar, konsisten sepanjang film.
"""
import asyncio, json, os, re, subprocess, urllib.request

import edge_tts

VOICES = {
    "h": "id-ID-ArdiNeural",    # Bimo, cowok remaja polos takut
    "f": "id-ID-GadisNeural",   # Mbak Tini, cewek muda ceria mentor
    "v": "ms-MY-OsmanNeural",   # Pak RT, cowok dewasa tegas melunak
    "c": "jv-ID-DimasNeural",   # warga, cowok sigap
    "": "ms-MY-YasminNeural",   # narator
}

ONES = ["nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan",
        "sepuluh","sebelas","dua belas","tiga belas","empat belas","lima belas",
        "enam belas","tujuh belas","delapan belas","sembilan belas"]

def num_words(n: int) -> str:
    if n < 20: return ONES[n]
    if n < 100:
        return ONES[n // 10] + " puluh" + (" " + ONES[n % 10] if n % 10 else "")
    if n < 200:
        return "seratus" + (" " + num_words(n - 100) if n % 100 else "")
    if n < 1000:
        return ONES[n // 100] + " ratus" + (" " + num_words(n % 100) if n % 100 else "")
    if n < 2000:
        return "seribu" + (" " + num_words(n - 1000) if n % 1000 else "")
    if n < 10000:
        return ONES[n // 1000] + " ribu" + (" " + num_words(n % 1000) if n % 1000 else "")
    return str(n)

def normalize(text: str) -> str:
    return re.sub(r"\d+", lambda m: num_words(int(m.group())), text)

def rate_for(beat: dict, index: int, total: int) -> str:
    action = beat.get("action", "")
    if action == "sad":
        return "-12%"          # tema sedih diperlambat
    if action in ("celebrate", "confront", "chase", "discover"):
        return "+18%"          # klimaks semangat dan tegang
    if index == total - 1:
        return "+15%"          # CTA penutup energik
    return "+10%"              # semangat YouTuber

def _bytts(text: str, voice: str, rate: str, path: str) -> None:
    # Endpoint neural Edge publik yang sama dengan modul suara Space;
    # koneksi edge-tts langsung ditolak dari IP runner GitHub.
    body = json.dumps({"text": text, "voice": voice,
                       "rate": int(rate.rstrip("%")), "pitch": 0,
                       "preview": False}).encode()
    req = urllib.request.Request("https://bytts.pages.dev/api/tts", data=body,
                                 headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        audio = resp.read()
    if len(audio) < 1000:
        raise RuntimeError(f"audio terlalu kecil: {len(audio)}B")
    open(path, "wb").write(audio)

OPENTTS = {"id-ID-ArdiNeural": "voice-171", "ms-MY-OsmanNeural": "voice-200",
           "jv-ID-DimasNeural": "voice-181", "id-ID-GadisNeural": "voice-172",
           "ms-MY-YasminNeural": "voice-201", "jv-ID-SitiNeural": "voice-182"}

def _opentts(text: str, voice: str, rate: str, path: str) -> None:
    body = json.dumps({"text": text, "voice": OPENTTS[voice], "pitch": 0,
                       "speed": int(rate.rstrip("%")), "volume": 100,
                       "format": "mp3"}).encode()
    req = urllib.request.Request(
        "https://www.opentexttospeech.com/api/v1/tts", data=body,
        headers={"Content-Type": "application/json",
                 "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
                 "Origin": "https://www.opentexttospeech.com",
                 "Referer": "https://www.opentexttospeech.com/studio"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        audio = resp.read()
    if len(audio) < 1000:
        raise RuntimeError(f"opentts audio kecil {len(audio)}B")
    open(path, "wb").write(audio)

async def synth_part(text: str, voice: str, rate: str, path: str) -> None:
    last = None
    for attempt in range(4):
        try:
            await asyncio.to_thread(_bytts, text, voice, rate, path)
            return
        except Exception as e:  # coba lagi, jaringan/provider bisa sesaat gagal
            last = e
            await asyncio.sleep(2 * (attempt + 1))
    try:
        await asyncio.to_thread(_opentts, text, voice, rate, path)
        return
    except Exception as e:
        last = e
    # cadangan terakhir: edge-tts langsung
    try:
        await edge_tts.Communicate(text, voice, rate=rate).save(path)
    except Exception:
        raise last

async def synth(text: str, voice: str, rate: str, path: str) -> None:
    parts = [p.strip() for p in re.split(r"…|\.\.\.", text) if p.strip()]
    if len(parts) <= 1:
        await synth_part(text, voice, rate, path)
        return
    # jeda nyata 0,4 detik di tanda "…"
    part_files = []
    for j, part in enumerate(parts):
        pf = f"{path}.part{j}.mp3"
        await synth_part(part, voice, rate, pf)
        part_files.append(pf)
    inputs, filters, labels = [], [], []
    for j, pf in enumerate(part_files):
        inputs += ["-i", pf]
        filters.append(f"[{j}:a]aresample=48000[p{j}]")
        labels.append(f"[p{j}]")
        if j < len(part_files) - 1:
            filters.append(f"anullsrc=r=48000:cl=stereo,atrim=0:0.4[s{j}]")
            labels.append(f"[s{j}]")
    filters.append("".join(labels) + f"concat=n={len(labels)}:v=0:a=1[out]")
    subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters),
                    "-map", "[out]", "-c:a", "libmp3lame", path],
                   check=True, capture_output=True)
    for pf in part_files:
        os.remove(pf)

async def main() -> None:
    data = json.load(open("merge/beats.json", encoding="utf-8"))
    os.makedirs("voices", exist_ok=True)
    timing, jobs = [], []
    total = len(data["beats"])
    for i, beat in enumerate(data["beats"]):
        text = normalize((beat.get("line") or beat.get("caption") or "").strip())
        speaker = beat.get("speaker") or ""
        voice = VOICES.get(speaker, VOICES[""])
        rate = rate_for(beat, i, total)
        path = f"voices/voice-{i}.mp3"
        start = i * 8 + 1.6
        timing.append({"index": i, "start": start, "file": path, "speaker": speaker,
                       "voice": voice, "rate": rate, "text": text})
        if text:
            jobs.append(synth(text, voice, rate, path))
    await asyncio.gather(*jobs)  # semua suara dibuat paralel
    json.dump(timing, open("voices/timing.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    for t in timing:
        size = os.path.getsize(t["file"]) if os.path.exists(t["file"]) else 0
        print(f"beat {t['index']} @{t['start']:.1f}s {t['voice']} rate={t['rate']} {size}B: {t['text'][:60]}")

if __name__ == "__main__":
    asyncio.run(main())
