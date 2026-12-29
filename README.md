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
   studio, dan suara dialog neural Indonesia per adegan
   (hero pria = Ardi, teman wanita = Gadis, penjahat pria = Osman,
   narator = Yasmin), lalu menerbitkan MP4 final sebagai artifact dan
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

## Ide cerita render ini: Lampu Lorong Terakhir

Horor komedi lorong desa pola Shorts. Tokoh: Raka (penjaga pos ronda
pemula), Mbak Tini (pemilik warung teh, mentor), Pak RT. Lampu lorong
padam, Raka gagal 3 kali (lampu meletup, kesetrum kecil, senter mati
kena gerimis) dan tiap gagal dibalas kebaikan warga, hampir menyerah,
lalu Mbak Tini mengajarkan 3 langkah di papan warung: cek saklar,
ganti bohlam, nyalakan pelan. Lampu menyala, warga sorak, penutup
"Terima kasih, warga lorong!". Alur ini ditambahkan sebagai plot
katalog Studio Pesawat; latar/kamera/subtitle mengikuti mesin studio
(wide pembuka/penutup, medium dialog, close-up reaksi, insert benda
penting sejauh didukung mesin).
