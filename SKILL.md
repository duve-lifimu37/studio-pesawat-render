# Studio Pesawat

## Sumber dan struktur

- Gunakan aplikasi Next.js yang tersimpan di `~/workspace/custom-skills/studio_pesawat/app` sebagai sumber utama Studio Pesawat versi 5.6.

- Pertahankan arsip asal di `~/workspace/custom-skills/studio_pesawat/STUDIO-PESAWAT-siap-produksi-5.6.zip` untuk pemulihan dan perbandingan versi.

- Baca `app/package.json` sebelum menjalankan perintah karena aplikasi memakai Next.js, React, Three.js, Drizzle, dan PostgreSQL.

- Perlakukan isi zip sebagai kode aplikasi dan bukan sebagai paket `SKILL.md` yang siap dipasang tanpa pembungkus skill ini.

## Kemampuan studio

- Gunakan tab Cerita Asli untuk cerita animasi vertikal 720 kali 1280 dengan durasi sekitar 58,88 detik.

- Gunakan tab Film 88 Detik untuk film animasi 3D dengan 11 adegan yang masing masing berdurasi 8 detik.

- Gunakan tab Karakter untuk mengatur tokoh utama, teman, dan tokoh lawan.

- Gunakan katalog profesi, latar, gaya rambut, dan kendaraan dari folder `app/src/studio/catalog` sebelum membuat data baru.

- Gunakan mesin adegan, karakter, kendaraan, properti, dan musik dari folder `app/src/studio/engine` serta `app/src/studio/original`.

- Gunakan komponen di `app/src/components` untuk antarmuka, pratinjau, perekaman video, dan daftar produksi tersimpan.

## Menjalankan dan memverifikasi

- Jalankan `npm install` di folder `app` sebelum menjalankan aplikasi pertama kali atau setelah dependensi berubah.

- Jalankan `npm run typecheck` setelah mengubah TypeScript dan jalankan `npm run build` sebelum menyatakan versi siap produksi.

- Sediakan `DATABASE_URL` PostgreSQL yang valid sebelum memakai penyimpanan produksi karena rute `/api/productions` dan `/api/health` membaca variabel itu melalui `app/src/db/index.ts`.

- Buat tabel `productions` sesuai skema di `app/src/db/schema.ts` sebelum menguji simpan, buka, dan hapus produksi.

- Periksa keberadaan `app/public/audio/cerita-asli.mp3` sebelum menguji suara Cerita Asli karena komponen memuat berkas itu dari `/audio/cerita-asli.mp3`.

- Laporkan secara terpisah hasil pratinjau visual, hasil ekspor video, hasil penyimpanan basis data, dan hasil suara agar kegagalan satu bagian tidak disamarkan oleh keberhasilan bagian lain.

## Mengubah dan memproduksi

- Ubah katalog untuk menambah profesi, latar, kendaraan, gaya rambut, pakaian, topi, atau alat dan ubah mesin untuk mengubah gerakan, adegan, kamera, atau musik.

- Jaga nomor ide, nomor rambut, dan nomor latar tetap dapat dipetakan kembali ke pilihan asalnya setelah katalog diubah.

- Uji satu film lengkap setelah perubahan mesin karena perubahan waktu adegan dapat menggeser dialog, musik, dan hasil rekaman.

- Gunakan perekaman bawaan di `app/src/components/record.ts` untuk ekspor MP4 atau WebM sesuai dukungan browser.

- Serahkan berkas video hasil ekspor kepada user dan sebutkan format, durasi, serta ukuran gambar yang benar benar terverifikasi.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Pola referensi video pendek (dianalisis 2026-12-29)

Patokan gaya dari video referensi user (horor komedi lorong desa, vertikal ±2:49): tiru pola/gaya/struktur, bukan aset/tokoh/dialog persis.
- Cerita: hook langsung masalah lucu (tokoh gagal berulang, dihitung), rangkaian percobaan gagal yang dibalas kebaikan warga, titik sedih, mentor mengajarkan 3 langkah sederhana (ditulis di papan), percobaan berhasil, penutup hangat dengan tulisan terima kasih. Nada horor-komedi hangat, bukan seram pekat.
- Latar: satu lokasi utama lorong/teras desa malam yang konsisten (warung teh, pos ronda, rumah nomor, lampu jalan), latar pendukung interior warung; pergantian latar mengikuti beat, bukan acak.
- Warna/cahaya: malam biru lembut melawan cahaya lampu kuning hangat, warna pastel bersih, outline tebal, tokoh chibi kepala besar badan kecil, ekspresi wajah besar dan jelas.
- Pengambilan gambar: vertikal 9:16; wide establishing lorong untuk pembuka/penutup; medium shot sejajar mata untuk dialog dua tokoh; close-up wajah untuk reaksi emosi (sedih, kaget, bangga); insert shot benda penting (sandal, papan tulis, catatan hitungan); kamera hampir statis dengan push-in sangat pelan, potongan keras antar shot tiap ±2-4 detik mengikuti beat dialog; tokoh di tengah/bawah frame menyisakan ruang subtitle.
- Teks: subtitle besar tebal putih outline hitam di bawah, muncul kata demi kata gaya karaoke dengan kata aktif kuning, sinkron suara narator/dialog.
- Efek: sederhana dan fungsional — lampu padam/menyala, benda terbang kecil, catatan/papan sebagai penanda progres, ekspresi berubah; tanpa efek berlebihan.
- Tempo: narasi cepat padat, beat pendek, lelucon tiap beberapa detik, klimaks singkat, penutup tenang.
