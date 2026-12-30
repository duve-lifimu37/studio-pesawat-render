# Studio Pesawat — Render di GitHub Actions

Repo public untuk me-render **Film 88 Detik** dari skill Studio Pesawat
langsung di GitHub Actions, bukan di komputer lokal.

## Cara kerja

1. Film 88 detik vertikal 720×1280, 30 fps = 2.640 frame.
2. Workflow `.github/workflows/render.yml` membagi frame ke **5 job paralel**
   (matrix shard 0–4). Tiap job me-render potongannya dengan Chrome headless
   (WebGL SwiftShader) memakai mesin film asli Studio Pesawat di `src/studio`,
   lalu meng-encode segmen MP4 dengan ffmpeg.
3. Job terakhir menggabungkan 5 segmen, menambahkan musik soundtrack asli
   studio, dan suara dialog standar Muse per adegan (klip di render/voices-muse), lalu menerbitkan MP4 final sebagai artifact dan
   GitHub Release yang bisa diunduh siapa saja.

## Soal CPU (jujur)

Runner standar GitHub untuk repo public adalah **4 vCPU per job**.
Di sini bukan 5 CPU dalam satu runner, melainkan **5 runner/job bekerja
paralel sekaligus** (total 5 × 4 = 20 vCPU tersebar), sehingga satu render
selesai jauh lebih cepat daripada satu mesin. Jumlah CPU tiap runner
dicetak di log langkah "Info runner" supaya bisa dicek.

## Menjalankan

- Push ke `main`, atau
- tab **Actions → Render Studio Pesawat → Run workflow**
  (boleh isi nomor ide, kosong = ide bawaan studio).

Hasil MP4 ada di artifact `studio-pesawat-mp4` dan di tab **Releases**.

## Ide cerita render ini: Hantu Penjaga Warung (ide 4)

Horor komedi lorong desa pola Shorts. Bimo disuruh menjaga warung teh
semalam, ada bunyi aneh dari dapur dikira hantu. Gagal 1: lari
kesandung kursi. Gagal 2: senter jatuh. Gagal 3: pintu terkunci dari
luar. Tiap gagal warga datang menenangkan/membantu. Bimo hampir
menyerah, lalu mentor Mbak Tini menunjukkan 3 langkah di papan warung:
dengarkan, nyalakan lampu, buka pelan. Ternyata kucing warung
menjatuhkan panci, semua tertawa, penutup terima kasih. Pak RT tokoh
pendukung. Alur ini plot katalog Studio Pesawat; latar/kamera/subtitle
mengikuti mesin studio sejauh didukung (wide pembuka/penutup, medium
dialog, close-up reaksi, insert benda penting).

## Spesifikasi suara

Suara dialog memakai suara standar Muse yang disetujui user
(3 cowok + 3 cewek Indonesia), bukan Edge TTS. Bimo remaja polos
takut, Mbak Tini cewek muda ceria, Pak RT dewasa tegas melunak,
warga sigap hangat, penutup energik. Pitch natural tidak
diturunkan, sedih lebih lambat, klimaks semangat, jeda 0,4 detik
di "...", angka kata penuh, mixing kering tanpa echo/reverb.
Musik latar film lembut (pad piano hangat + ambience malam),
bukan suara latar video game, pelan dengan ducking di bawah
dialog, loudness -14 LUFS true peak -1 dB.

## Aturan visual

Tanpa latar cuaca merah/kuning menyakitkan mata. Latar hanya
terang siang cerah atau malam biru lembut berlampu hangat
secukupnya, enak ditonton, tokoh jelas, subtitle terbaca.
Gerakan tokoh alami dan halus seperti film: bernapas, bergoyang,
kepala menoleh, jalan luwes, gestur bicara berlapis, tidak ada
pose membeku, kamera mengalir sinematik.

## Mode lamaran-roy: Film Roy Anak SMA (2026-12-30)

Workflow dispatch dengan `mode=lamaran-roy` me-render film 88 detik
"Roy Anak SMA — Janji Setelah Lulus" (`src/studio/engine/lamaran-roy.ts`),
dengan sekolah SMA dibangun dari kode 3D `makeSekolahSMA()`
(`src/studio/engine/sekolah-sma.ts`), suara standar Muse di
`render/voices-roy/`, efek bunyi per adegan tanpa musik latar.
Push ke main tidak lagi otomatis me-render; jalankan lewat workflow dispatch
supaya mode film yang dipilih jelas.
