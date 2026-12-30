// ============================================================
// KONFIGURASI LENGKAP FILM LAMARAN — tinggal install langsung
// buat film tanpa setting ulang (user 2026-12-30).
// ============================================================
export const KONFIGURASI_FILM = {
  resolusi: { lebar: 720, tinggi: 1280, fps: 30, rasio: "9:16 vertikal", codec: "H.264 + AAC 48kHz" },
  formatFleksibel: {
    sekarang: "Shorts vertikal 720x1280 atau 1080x1920, durasi pendek",
    nanti: "video panjang 16:9 1280x720 atau 1920x1080, durasi bebas sesuai kebutuhan",
    kamera: "framing menyesuaikan format: vertikal rapat tokoh tengah-bawah, 16:9 lebih lebar establishing + kelompok",
  },
  kamera: {
    gaya: "SeaDreams 2.5 ala dracin, framing rapat vertikal",
    fov: 50, potonganDetik: [2, 4],
    shot: ["close-up hook emosi", "medium dialog sejajar mata", "wide establishing", "insert benda penting", "low-angle menengadah bulan bintang", "tracking kendaraan 360"],
    gerak: "push-in pelan, orbit drift, pan easing, tidak diam kaku",
  },
  cahaya: {
    siang: "biru terang cerah enak ditonton",
    malam: "biru lembut + lampu hangat + bulan berkawah + bintang berkelip, tidak gelap pekat",
    larangan: "tanpa latar/cuaca merah-kuning jenuh menyakitkan mata",
    exposure: 1.62,
  },
  suara: {
    dialog: "suara standar Muse 3 cowok + 3 cewek berbeda per pemeran, gender tidak tertukar",
    gaya: "Indonesia muda energik crisp YouTuber generik, pitch natural tidak diturunkan",
    jedaElipsisDetik: [0.3, 0.5], angka: "diucapkan kata penuh Bahasa Indonesia",
    musikLatar: "TIDAK ADA", efek: "bunyi aksi sesuai adegan, tidak random, bukan game",
    loudnessLUFS: -14, truePeakDb: -1, mixing: "kering tanpa echo/reverb/artifact",
  },
  subtitle: {
    gaya: "karaoke kata aktif kuning, putih tebal outline hitam",
    tulisanAdegan: "DILARANG, full film tepi-tepi, hanya subtitle dialog",
    hook: "situasi mengejutkan detik pertama, bukan tulisan judul",
  },
  cerita: {
    dunia: "utama di Bumi kota/desa Indonesia; luar angkasa hanya roket/mimpi/menengadah",
    pola: "masalah hook, mentor, gangguan berulang dibalas kebaikan, proses kerja, titik sedih, keberhasilan nyata, penutup kelompok hangat",
    latar: "pindah-pindah dracin banyak tempat, potongan kamera momen baru, bukan berjalan antar tempat",
    aktor: "ganti-ganti fokus, clone 200 karakter lamaran, mayoritas ganteng/cantik muda",
    barang: "dipegang pas di tangan, dilarang melayang/tembus",
    jalan: "manusia normal kepala/badan/kaki searah, kaki depan bergantian",
  },
  katalog: {
    karakter: "200 clone lamaran (assets/karakter200.ts)",
    motifBaju: 65, rambut: 100, profesi: 50,
    kendaraan: "21 entri: bus 20, kereta 8x30=240, kapal besar 500, pesawat 300/90/capung2, heli 2/8, tempur 1, roket 5, semua gerak 360",
    dunia: "alam, hewan, ikan per habitat, pasar ikan, bangunan+ pemerintahan, komplek rumah+jalan, tata surya, langit malam (assets/assets-dunia.ts)",
    kegiatan: "semua kegiatan + profesi suasana pas + suasana keramaian demo/antri",
    emosiGerakan: "preset emosi natural + katalog gerakan manusia data AI",
  },
  render: {
    lokal: "DILARANG render video di komputer lokal Muse",
    jalur: "GitHub Actions 5 job paralel repo public, atau file jadi server Meta/Space",
    hasil: "hanya link https full video tanpa gambar/kartu",
  },
} as const;
