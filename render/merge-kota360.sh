#!/usr/bin/env bash
# Gabungkan 5 segmen klip uji Kota 360 + efek bunyi adegan.
# TANPA musik latar, tanpa dialog (aturan user). File terpisah supaya
# merge film Roy/pustaka tidak berubah.
set -euo pipefail
mkdir -p final
ls -la merge

printf "file '%s'\n" "$PWD"/merge/segment-*.mp4 > concat.txt
sort -t- -k2 -n concat.txt -o concat.txt
cat concat.txt
ffmpeg -y -f concat -safe 0 -i concat.txt -c copy final/video.mp4

python3 render/make-kota360-sfx.py
ffmpeg -y -i final/sfx.wav -af "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" -ar 48000 -t 42.5 -c:a pcm_s16le final/audio.wav
OUT="final/kota360-lamaran-jalan-motor-peta-komplek-uji-vertikal-30fps.mp4"
ffmpeg -y -i final/video.mp4 -i final/audio.wav \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 -ac 2 \
  -movflags +faststart -t 42.5 "$OUT"
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,channels \
  -of default=noprint_wrappers=1 "$OUT"
ls -la final
echo "FINAL_FILE=$OUT" >> "$GITHUB_ENV"
