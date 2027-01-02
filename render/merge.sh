#!/usr/bin/env bash
# Gabungkan 5 segmen video + efek bunyi per adegan + suara dialog.
# TANPA musik latar sama sekali (aturan user).
set -euo pipefail
mkdir -p final
ls -la merge

# 1) Gabung segmen video (codec sama, tanpa encode ulang)
printf "file '%s'\n" "$PWD"/merge/segment-*.mp4 > concat.txt
sort -t- -k2 -n concat.txt -o concat.txt
cat concat.txt
ffmpeg -y -f concat -safe 0 -i concat.txt -c copy final/video.mp4

# Mode klip uji karakter Pak Wira + Perwira FUAD (10 detik): efek bunyi saja.
if [ "${MODE:-film}" = "pejabat" ] || [ "${MODE:-film}" = "jasbiru" ] || [ "${MODE:-film}" = "bertiga" ]; then
  python3 render/make-motif-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 10 -c:a pcm_s16le final/audio.wav
  OUT="final/pak-arka-jas-biru-dasi-merah-uji-vertikal-30fps.mp4"
  if [ "${MODE:-film}" = "pejabat" ]; then OUT="final/pak-wira-perwira-fuad-uji-vertikal-30fps.mp4"; fi
  if [ "${MODE:-film}" = "bertiga" ]; then OUT="final/karakter-bertiga-kartika-danendra-bagas-uji-vertikal-30fps.mp4"; fi
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 10 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode klip uji parade efek lamaran ANTI-SILAU (83,2 detik, 26 efek x 3,2 dtk): SFX lembut saja, tanpa dialog/musik.
if [ "${MODE:-film}" = "efek" ]; then
  python3 render/make-efek-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 83.2 -c:a pcm_s16le final/audio.wav
  OUT="final/parade-efek-lamaran-26efek-antisilau-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 83.2 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode klip uji motor (16 detik): efek bunyi motor saja, tanpa dialog/musik.
if [ "${MODE:-film}" = "motor" ]; then
  python3 render/make-motor-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 16 -c:a pcm_s16le final/audio.wav
  OUT="final/karakter-motor-rumah-uji-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 16 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi


# Mode klip uji pustaka aset lamaran (29,5 detik): efek bunyi adegan saja, tanpa dialog/musik.
if [ "${MODE:-film}" = "pustaka" ]; then
  python3 render/make-pustaka-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 29.5 -c:a pcm_s16le final/audio.wav
  OUT="final/pustaka-aset-lamaran-bangunan-50profesi-uji-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 29.5 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode klip uji parade motif baju lamaran (24 detik): efek bunyi adegan saja.
if [ "${MODE:-film}" = "motif" ]; then
  python3 render/make-motif-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 24 -c:a pcm_s16le final/audio.wav
  OUT="final/parade-motif-baju-lamaran-uji-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 24 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode parade anti-kembar (20 detik): efek bunyi saja.
if [ "${MODE:-film}" = "antikembar" ]; then
  python3 render/make-motif-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 20 -c:a pcm_s16le final/audio.wav
  OUT="final/parade-anti-kembar-lamaran-uji-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 20 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode klip uji dunia + kendaraan besar (48 detik): efek bunyi saja.
if [ "${MODE:-film}" = "dunia" ]; then
  python3 render/make-motif-sfx.py
  ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 48 -c:a pcm_s16le final/audio.wav
  OUT="final/dunia-kendaraan-besar-lamaran-uji-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 48 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

# Mode klip uji zoom berani dracin (19,6 detik): dialog + efek, tanpa musik.
if [ "${MODE:-film}" = "zoomberani" ]; then
  python3 render/make-sfx-zoom.py
  python3 render/make-voices-zoom.py
  python3 - <<'PYEOF'
import json, subprocess, re
timing = [t for t in json.load(open("voices/timing.json")) if t["text"]]
inputs = ["-i", "final/sfx.wav"]
for t in timing: inputs += ["-i", t["file"]]
filters, labels = [], []
for n, t in enumerate(timing, start=1):
    ms = int(t["start"] * 1000)
    filters.append(f"[{n}:a]apad=pad_dur=0.3,atrim=0:4.5,adelay={ms}|{ms}[v{n}]")
    labels.append(f"[v{n}]")
filters.append("".join(labels) + f"amix=inputs={len(labels)}:duration=longest:normalize=0,asplit=2[voice][sc]")
filters.append("[0:a]volume=0.6[sfxraw]")
filters.append("[sfxraw][sc]sidechaincompress=threshold=0.02:ratio=6:attack=60:release=500[ducked]")
filters.append("[ducked][voice]amix=inputs=2:duration=first:normalize=0[aout]")
subprocess.run(["ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","[aout]","-t","19.6","-c:a","pcm_s16le","final/premix.wav"], check=True)
meas = subprocess.run(["ffmpeg","-i","final/premix.wav","-af","loudnorm=I=-12:TP=-3:LRA=11:print_format=json","-f","null","-"], capture_output=True, text=True).stderr
m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", meas, re.S).group(0))
ln = (f"loudnorm=I=-12:TP=-3:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
      f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}"
      f":offset={m['target_offset']}:linear=true,aresample=48000,volume=-2dB,alimiter=limit=0.8")
subprocess.run(["ffmpeg","-y","-i","final/premix.wav","-af",ln,"-ar","48000","-t","19.6","-c:a","pcm_s16le","final/audio.wav"], check=True)
print("loudnorm measured", m)
PYEOF
  OUT="final/uji-zoom-berani-dracin-roy-laras-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/audio.wav \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
    -movflags +faststart -t 19.6 "$OUT"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
    -of default=noprint_wrappers=1 "$OUT"
  ls -la final
  echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
  exit 0
fi

DUR=88
if [ "${MODE:-film}" = "lamaran-mesinwaktu" ]; then DUR=92; fi
if [ "${MODE:-film}" = "lamaran-bussenja" ] || [ "${MODE:-film}" = "lamaran-bussenja-awal" ]; then DUR=92.5; fi
if [ "${MODE:-film}" = "lamaran-bussenja-duduk" ]; then DUR=52.6; fi
if [ "${MODE:-film}" = "lamaran-ditolak" ] || [ "${MODE:-film}" = "lamaran-ditolak-fix" ]; then DUR=148; fi
if [ "${MODE:-film}" = "lamaran-anakkaya" ] || [ "${MODE:-film}" = "lamaran-anakkaya-fix" ]; then DUR=193.3; fi
if [ "${MODE:-film}" = "lamaran-dikira" ] || [ "${MODE:-film}" = "lamaran-dikira-fix" ]; then DUR=246; fi
if [ "${MODE:-film}" = "lamaran-fuad" ] || [ "${MODE:-film}" = "lamaran-fuad2" ] || [ "${MODE:-film}" = "lamaran-fuad3" ]; then DUR=95; fi
export DUR
# 2) Efek bunyi aksi di dalam video, disesuaikan adegan per beat
if [ "${MODE:-film}" = "lamaran-roy" ]; then python3 render/make-sfx-roy.py;
elif [ "${MODE:-film}" = "lamaran-kursi" ]; then python3 render/make-sfx-kursi.py;
elif [ "${MODE:-film}" = "lamaran-nasi" ]; then python3 render/make-sfx-nasi.py;
elif [ "${MODE:-film}" = "lamaran-tahunbaru" ]; then python3 render/make-sfx-tahunbaru.py;
elif [ "${MODE:-film}" = "lamaran-mesinwaktu" ]; then python3 render/make-sfx-mesinwaktu.py;
elif [ "${MODE:-film}" = "lamaran-wahanaair" ]; then python3 render/make-sfx-wahanaair.py;
elif [ "${MODE:-film}" = "lamaran-becakkereta" ]; then python3 render/make-sfx-becakkereta.py;
elif [ "${MODE:-film}" = "lamaran-bussenja" ] || [ "${MODE:-film}" = "lamaran-bussenja-awal" ] || [ "${MODE:-film}" = "lamaran-bussenja-duduk" ]; then python3 render/make-sfx-bussenja.py;
elif [ "${MODE:-film}" = "lamaran-ditolak" ] || [ "${MODE:-film}" = "lamaran-ditolak-fix" ]; then python3 render/make-sfx-ditolak.py;
elif [ "${MODE:-film}" = "lamaran-anakkaya" ] || [ "${MODE:-film}" = "lamaran-anakkaya-fix" ]; then python3 render/make-sfx-anakkaya.py;
elif [ "${MODE:-film}" = "lamaran-dikira" ] || [ "${MODE:-film}" = "lamaran-dikira-fix" ]; then python3 render/make-sfx-dikira.py;
elif [ "${MODE:-film}" = "lamaran-fuad" ]; then python3 render/make-sfx-fuad.py;
elif [ "${MODE:-film}" = "lamaran-fuad2" ]; then python3 render/make-sfx-fuad2.py;
elif [ "${MODE:-film}" = "lamaran-fuad3" ]; then python3 render/make-sfx-fuad3.py;
else python3 render/make-sfx.py; fi

# 3) Suara dialog standar Muse per beat, dialog jelas di depan
if [ "${MODE:-film}" = "lamaran-roy" ]; then python3 render/make-voices-roy.py;
elif [ "${MODE:-film}" = "lamaran-kursi" ]; then python3 render/make-voices-kursi.py;
elif [ "${MODE:-film}" = "lamaran-nasi" ]; then python3 render/make-voices-nasi.py;
elif [ "${MODE:-film}" = "lamaran-tahunbaru" ]; then python3 render/make-voices-tahunbaru.py;
elif [ "${MODE:-film}" = "lamaran-mesinwaktu" ]; then python3 render/make-voices-mesinwaktu.py;
elif [ "${MODE:-film}" = "lamaran-wahanaair" ]; then python3 render/make-voices-wahanaair.py;
elif [ "${MODE:-film}" = "lamaran-becakkereta" ]; then python3 render/make-voices-becakkereta.py;
elif [ "${MODE:-film}" = "lamaran-bussenja" ] || [ "${MODE:-film}" = "lamaran-bussenja-awal" ] || [ "${MODE:-film}" = "lamaran-bussenja-duduk" ]; then python3 render/make-voices-bussenja.py;
elif [ "${MODE:-film}" = "lamaran-ditolak" ] || [ "${MODE:-film}" = "lamaran-ditolak-fix" ]; then python3 render/make-voices-ditolak.py;
elif [ "${MODE:-film}" = "lamaran-anakkaya" ] || [ "${MODE:-film}" = "lamaran-anakkaya-fix" ]; then python3 render/make-voices-anakkaya.py;
elif [ "${MODE:-film}" = "lamaran-dikira" ] || [ "${MODE:-film}" = "lamaran-dikira-fix" ]; then python3 render/make-voices-dikira.py;
elif [ "${MODE:-film}" = "lamaran-fuad" ]; then python3 render/make-voices-fuad.py;
elif [ "${MODE:-film}" = "lamaran-fuad2" ]; then python3 render/make-voices-fuad2.py;
elif [ "${MODE:-film}" = "lamaran-fuad3" ]; then python3 render/make-voices-fuad3.py;
else python3 render/make-voices.py; fi
python3 - <<'PY'
import json, subprocess, os
timing = [t for t in json.load(open("voices/timing.json")) if t["text"]]
inputs = ["-i", "final/sfx.wav"]
for t in timing:
    inputs += ["-i", t["file"]]
filters = []
labels = []
for n, t in enumerate(timing, start=1):
    ms = int(t["start"] * 1000)
    # batasi tiap suara maks 6,2 detik supaya tidak menabrak beat berikutnya
    tempo = ",atempo=1.26" if os.environ.get("MODE") in ("lamaran-fuad2","lamaran-fuad3") else ",atempo=1.38" if os.environ.get("MODE") in ("lamaran-ditolak","lamaran-ditolak-fix") else ",atempo=1.42" if os.environ.get("MODE") in ("lamaran-anakkaya","lamaran-anakkaya-fix","lamaran-dikira","lamaran-dikira-fix") else ""
    filters.append(f"[{n}:a]apad=pad_dur=0.3{tempo},atrim=0:6.2,adelay={ms}|{ms}[v{n}]")
    labels.append(f"[v{n}]")
filters.append("".join(labels) + f"amix=inputs={len(labels)}:duration=longest:normalize=0,asplit=2[voice][sc]")
filters.append("[0:a]volume=0.62[sfxraw]")
filters.append("[sfxraw][sc]sidechaincompress=threshold=0.02:ratio=6:attack=60:release=500[ducked]")
filters.append("[ducked][voice]amix=inputs=2:duration=first:normalize=0[aout]")
cmd = ["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters),
       "-map", "[aout]", "-t", os.environ.get("DUR","88"), "-c:a", "pcm_s16le", "final/premix.wav"]
subprocess.run(cmd, check=True)
# loudnorm dua pass terukur: -14 LUFS, true peak -1 dB
import re
meas = subprocess.run(["ffmpeg","-i","final/premix.wav","-af","loudnorm=I=-12:TP=-3:LRA=11:print_format=json","-f","null","-"],
                      capture_output=True, text=True).stderr
m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", meas, re.S).group(0))
ln = (f"loudnorm=I=-12:TP=-3:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
      f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}"
      f":offset={m['target_offset']}:linear=true,aresample=48000,volume=-2dB,alimiter=limit=0.8")
subprocess.run(["ffmpeg","-y","-i","final/premix.wav","-af",ln,"-ar","48000","-t",os.environ.get("DUR","88"),
                "-c:a","pcm_s16le","final/audio.wav"], check=True)
print("loudnorm measured", m)
PY

# Awal saja (nine: adegan yang sudah pas jangan render ulang):
# video baru 0-14 dtk (awal bus + cut muka Roy) + sisa film lama dari 9,5 dtk.
if [ "${MODE:-film}" = "lamaran-bussenja-awal" ]; then
  curl -sL -o final/film-lama.mp4 "https://github.com/duve-lifimu37/studio-pesawat-render/releases/download/render-106/roy-dan-senja-di-bus-sekolah-romantis-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/film-lama.mp4 -filter_complex "[0:v]trim=0:14,setpts=PTS-STARTPTS[v0];[1:v]trim=9.5:41,setpts=PTS-STARTPTS[v1];[0:v]trim=14:23,setpts=PTS-STARTPTS[v2];[1:v]trim=50,setpts=PTS-STARTPTS[v3];[v0][v1][v2][v3]concat=n=4:v=1:a=0[vout]" -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 30 -crf 18 -preset medium final/video-gabung.mp4
  mv final/video-gabung.mp4 final/video.mp4
fi

# Fix tembus/kamera Ditolak putaran 2: segmen baru 0-16,52 +
# 25,98-38,2 + 75,56-78,28 + 93,87-138,68 (76,21 dtk);
# adegan pas dipakai ulang render-121.
if [ "${MODE:-film}" = "lamaran-ditolak-fix" ]; then
  curl -sL -o final/film-lama.mp4 "https://github.com/duve-lifimu37/studio-pesawat-render/releases/download/render-121/ditolak-tiga-kali-ternyata-bukan-aku-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/film-lama.mp4 -filter_complex "[0:v]trim=0:16.52,setpts=PTS-STARTPTS[v0];[1:v]trim=16.52:25.98,setpts=PTS-STARTPTS[v1];[0:v]trim=16.52:28.74,setpts=PTS-STARTPTS[v2];[1:v]trim=38.2:75.56,setpts=PTS-STARTPTS[v3];[0:v]trim=28.74:31.46,setpts=PTS-STARTPTS[v4];[1:v]trim=78.28:93.87,setpts=PTS-STARTPTS[v5];[0:v]trim=31.46:76.21,setpts=PTS-STARTPTS[v6];[1:v]trim=138.68:148,setpts=PTS-STARTPTS[v7];[v0][v1][v2][v3][v4][v5][v6][v7]concat=n=8:v=1:a=0[vout]" -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 30 -crf 18 -preset medium final/video-gabung.mp4
  mv final/video-gabung.mp4 final/video.mp4
fi


# Fix penutup Anak Orang Kaya: hanya 184-193,3 dirender ulang,
# adegan pas dipakai ulang render-125.
if [ "${MODE:-film}" = "lamaran-anakkaya-fix" ]; then
  curl -sL -o final/film-lama.mp4 "https://github.com/duve-lifimu37/studio-pesawat-render/releases/download/render-125/anak-orang-kaya-memilih-tinggal-vertikal-30fps.mp4"
  ffmpeg -y -i final/film-lama.mp4 -i final/video.mp4 -filter_complex "[0:v]trim=0:184,setpts=PTS-STARTPTS[v0];[1:v]trim=0:9.3,setpts=PTS-STARTPTS[v1];[v0][v1]concat=n=2:v=1:a=0[vout]" -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 30 -crf 18 -preset medium final/video-gabung.mp4
  mv final/video-gabung.mp4 final/video.mp4
fi


# Fix Dikira: segmen baru 38-52 + 103-118 + 222-246 (53 dtk);
# adegan pas dipakai ulang render-128.
if [ "${MODE:-film}" = "lamaran-dikira-fix" ]; then
  curl -sL -o final/film-lama.mp4 "https://github.com/duve-lifimu37/studio-pesawat-render/releases/download/render-129/dikira-anak-orang-kaya-ternyata-bukan-vertikal-30fps.mp4"
  ffmpeg -y -i final/video.mp4 -i final/film-lama.mp4 -filter_complex "[0:v]trim=0:5,setpts=PTS-STARTPTS[v0];[1:v]trim=5:26,setpts=PTS-STARTPTS[v1];[0:v]trim=5:10,setpts=PTS-STARTPTS[v2];[1:v]trim=31:38,setpts=PTS-STARTPTS[v3];[0:v]trim=10:15,setpts=PTS-STARTPTS[v4];[1:v]trim=43:52,setpts=PTS-STARTPTS[v5];[0:v]trim=15:20,setpts=PTS-STARTPTS[v6];[1:v]trim=57:77,setpts=PTS-STARTPTS[v7];[0:v]trim=20:25,setpts=PTS-STARTPTS[v8];[1:v]trim=82:103,setpts=PTS-STARTPTS[v9];[0:v]trim=25:30,setpts=PTS-STARTPTS[v10];[1:v]trim=108:118,setpts=PTS-STARTPTS[v11];[0:v]trim=30:35,setpts=PTS-STARTPTS[v12];[1:v]trim=123:134,setpts=PTS-STARTPTS[v13];[0:v]trim=35:40,setpts=PTS-STARTPTS[v14];[1:v]trim=139:142,setpts=PTS-STARTPTS[v15];[0:v]trim=40:45,setpts=PTS-STARTPTS[v16];[1:v]trim=147:152,setpts=PTS-STARTPTS[v17];[0:v]trim=45:50,setpts=PTS-STARTPTS[v18];[1:v]trim=157:246,setpts=PTS-STARTPTS[v19];[v0][v1][v2][v3][v4][v5][v6][v7][v8][v9][v10][v11][v12][v13][v14][v15][v16][v17][v18][v19]concat=n=20:v=1:a=0[vout]" -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 30 -crf 18 -preset medium final/video-gabung.mp4
  mv final/video-gabung.mp4 final/video.mp4
fi

# 4) Mux video + audio jadi MP4 final
if [ "${MODE:-film}" = "lamaran-roy" ]; then
  OUT="final/film-roy-anak-sma-janji-setelah-lulus-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-kursi" ]; then
  OUT="final/kursi-geser-rumah-calon-mertua-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-nasi" ]; then
  OUT="final/demo-nasi-kotak-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-tahunbaru" ]; then
  OUT="final/tahun-baru-roy-mau-ayah-pulang-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-mesinwaktu" ]; then
  OUT="final/roy-menjemput-nadia-mesin-waktu-30-detik-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-wahanaair" ]; then
  OUT="final/roy-buat-wahana-air-di-halaman-tutorial-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-becakkereta" ]; then
  OUT="final/roy-ubah-becak-tua-jadi-kereta-mini-tutorial-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-bussenja" ] || [ "${MODE:-film}" = "lamaran-bussenja-awal" ] || [ "${MODE:-film}" = "lamaran-bussenja-duduk" ]; then
  OUT="final/roy-dan-senja-di-bus-sekolah-romantis-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-ditolak" ] || [ "${MODE:-film}" = "lamaran-ditolak-fix" ]; then
  OUT="final/ditolak-tiga-kali-ternyata-bukan-aku-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-anakkaya" ] || [ "${MODE:-film}" = "lamaran-anakkaya-fix" ]; then
  OUT="final/anak-orang-kaya-memilih-tinggal-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-dikira" ] || [ "${MODE:-film}" = "lamaran-dikira-fix" ]; then
  OUT="final/dikira-anak-orang-kaya-ternyata-bukan-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-fuad" ]; then
  OUT="final/fuad-ep1-lima-cewek-keluar-dari-kamar-fuad-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-fuad2" ]; then
  OUT="final/fuad-ep2-itu-pacarku-kafe-vertikal-30fps.mp4"
elif [ "${MODE:-film}" = "lamaran-fuad3" ]; then
  OUT="final/fuad-ep3-sopir-pengantin-salah-jemput-vertikal-30fps.mp4"
else
  IDEA=$(python3 -c "import json;print(json.load(open('merge/beats.json'))['idea'])")
  OUT="final/studio-pesawat-ide-${IDEA}-vertikal-30fps.mp4"
fi
ffmpeg -y -i final/video.mp4 -i final/audio.wav \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
  -movflags +faststart -t "$DUR" "$OUT"
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
  -of default=noprint_wrappers=1 "$OUT"
ls -la final
echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
