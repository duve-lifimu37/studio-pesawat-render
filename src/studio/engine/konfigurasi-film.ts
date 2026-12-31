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
    gaya: "ZOOM BERANI ala dracin sinematik (SeaDreams 2.5 diperketat, nine 2026-12-30 koreksi Tahun Baru: zoom tanggung kurang dekat)",
    fov: 23, zoomAkting: "wajah besar UTUH memenuhi frame saat dialog/emosi; hook 2,55->2,35, medium close-up default 2,5->2,32, reaksi 2,45->2,3 bergantian 1,5-2,5 detik, punch-in emosi 2,4->2,22 mata/alis/hidung/bibir, push-in dramatis 2,6->2,24, over-shoulder 2,6->2,4, wide HANYA establishing <=1,5 detik lalu potong tempat lain ala dracin (visibleHeight, preset lengkap assets/camera-settings.ts)",
    kameraPembicara: "MENGIKAT (nine 2026-12-30): kamera semua adegan selalu terarah penuh ke karakter bicara/beremosi seperti Roy, wajah utuh tidak terpotong kiri/kanan/atas headroom aman, visibleHeight single minimal 2,22 (kepala lebar ~1,05m), shot list per pembicara mengikuti timing dialog, shot-reverse-shot dracin 2-4 detik reaksi 1,5-2,5, over-shoulder tidak menutup wajah pembicara, two-shot hanya bila dua wajah utuh, Ibu/Ayah sorotan penuh sama seperti pemeran utama, verifikasi frame semua pembicara dari MP4 jadi sebelum kirim",
    potonganDetik: [2, 4], reaksiDetik: [1.5, 2.5], punchIn: "punch-in/push-in dalam saat emosi memuncak, medium close-up default wajah besar",
    shot: ["hook wajah besar detik pertama", "over-shoulder dialog", "reaction close-up bergantian cepat", "extreme close-up mata/alis/hidung/bibir", "push-in dramatis klimaks", "wide establishing sangat singkat", "insert benda besar", "low-angle menengadah bulan bintang", "tracking kendaraan 360 rapat"],
    gerak: "push-in dalam easing halus, orbit drift rapat, pan easing, tidak diam kaku, tidak lompat",
    latar: "lembut sederhana terang + vignette/glow sinematik halus (mesin belum DOF/bokeh sungguhan, jangan latar ramai tajam bersaing wajah)",
    cahayaWajah: "bersih mengkilap terang key+fill lembut, tanpa merah/kuning jenuh, tanpa gelap",
  },
  watermark: {
    teks: "Dunia Bloxe", posisi: "KECIL di TENGAH frame", alpha: 0.62, ukuranPx720: 32,
    aturan: "nama channel sendiri semi transparan JELAS TERLIHAT (alpha 0,62, 32px, outline+shadow gelap kuat; nine 2026-12-31 watermark lama terlalu samar) di semua video, tidak mengganggu wajah/subtitle; watermark platform lain tetap dilarang",
  },
  cahaya: {
    siang: "biru terang cerah enak ditonton",
    malam: "biru lembut + lampu hangat + bulan berkawah + bintang berkelip, tidak gelap pekat",
    larangan: "tanpa latar/cuaca merah-kuning jenuh menyakitkan mata",
    exposure: 1.35,
    antiSilau: "MENGIKAT (nine 2026-12-31 'adegan jangan silau ya' + 'susah di tonton'): tanpa flash putih menyilaukan di semua adegan/efek; glow opacity maks 0,52, partikel maks 0,55 jumlah dipangkas 55% ukuran x0,72, cahaya titik maks 1,6, emissive maks 0,45, warna pastel lembut putih murni dilarang, gerak efek x0,55 fade lembut awal-akhir — ditegakkan kode ANTI_SILAU di assets/efek-pustaka.ts; petir/teleport/portal/jurus cahaya/kembang api/ledakan/aura lembut enak mata",
    mudahDitonton: "MENGIKAT: satu efek fokus tiap adegan, karakter besar terbaca utuh tidak terpotong (zoom berani dracin tetap), kamera stabil tidak goyang berlebihan, kontras lembut, partikel tidak ramai/menutupi karakter, durasi efek cukup lama dipahami (parade 3,2 dtk/efek = 83,2 dtk), latar siang terang/malam biru lembut, tanpa musik latar, SFX lembut per efek, subtitle hanya bila dialog, watermark Dunia Bloxe kecil di tengah, anti-tembus + anti-kembar tetap",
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
    jalan: "manusia normal kepala/badan/kaki searah, kaki depan bergantian lutut menekuk ayunan lengan berlawanan, fase langkah dari jarak tempuh, easing berangkat/berhenti",
    motionTidakKaku: "MENGIKAT (nine 2026-12-31, prinsip referensi bang-motion implementasi orisinal): karakter berakting bukan pose digeser, follow-through berlapis mata mendahului kepala lalu badan-kepala-rambut/aksesoris berayun settle, springy pegas lembut overshoot kecil, overlapping action tidak membeku, kamera follow lag berpegas, dunia berkesinambungan subjek persisten dalam adegan;  gerakan alami manusia — bernapas dada mengembang, goyangan berat badan, kepala menoleh halus, gestur berlapis beda fase, easing lembut, antisipasi+follow-through, transisi pose dihaluskan antar frame di mesin karakter (pose smoothing), tidak membeku/patah-patah/video-game; amplitudo goyangan kecil agar tangan kontak tetap menempel (anti-tembus)",
    tanpaGigi: "MENGIKAT (nine 2026-12-31): SEMUA karakter TANPA GIGI terlihat sama sekali — mulut/bibir saja di senyum/ketawa/teriak/nangis/bicara/kaget, rongga gelap lembut+lidah samar; smileVariant hanya lebar/tebal/warna bibir, lesung pipi, bentuk mulut",
  },
  ekspresi11: "malu merona, tidur, jatuh cinta (mata hati), gugup berkeringat, kaget, galak, tertawa, menangis, tekad, sombong, sedih — Pose.ekspresi, katalog EKSPRESI11 preset-emosi.ts, visual jelas di wajah",
  bajuBerlayer: "seragam, cardigan, jaket denim, sweater vest, hoodie, jas, toga — Pose.layer di atas motif, anti-kembar layer antar pemeran, katalog LAYER_BAJU",
  penampilan: {
    aturan: "ATURAN PENAMPILAN DI FILM (nine 2026-12-30) mengikat, lihat SKILL.md",
    patokan: "look asli pemeran lamaran ganteng/cantik bersih tanpa jerawat, TANPA GIGI terlihat, model animasi tidak diganti",
    antiKembar: "DILARANG rambut/skin/senyum-bibir tanpa gigi/mimik/alis/hidung/motif/suara kembar; rambut perempuan campur panjang+sanggul; akting alis (kaget/marah/sedih/curiga/senang) + hidung (kembang/kerut/cium); wajib pilihCastAntiKembar() assert gagal keras",
    rambut: "katalog 34 gaya rambut dunia data AI, disesuaikan gender/umur/profesi/adegan jangan sembarangan (SMA rapi, tua uban, hijab/sanggul sesuai)",
    skin: "bermacam natural terang-kuning langsat-sawo-cokelat, gelap sedikit saja, mayoritas ganteng/cantik",
    pakaian: "65 motif fashion dunia beda tiap pemeran, seragam profesi dikenali, celana/rok/kaki/sepatu padat tidak tembus",
    aksesoris: "sesuai tokoh (kacamata/kumis/peci/hijab/pins), konsisten sepanjang film",
    verifikasi: "checklist frame zoom wajah sebelum selesai; cast kembar = render ditolak/diperbaiki",
  },
  katalog: {
    karakter: "200 clone lamaran (assets/karakter200.ts)",
    motifBaju: 65, rambut: "34 gaya dunia + varian bentuk/warna (GAYA_RAMBUT_DUNIA)", profesi: 50,
    kendaraan: "21 entri: bus 20, kereta 8x30=240, kapal besar 500, pesawat 300/90/capung2, heli 2/8, tempur 1, roket 5, semua gerak 360",
    dunia: "alam, hewan, ikan per habitat, pasar ikan, bangunan+ pemerintahan, komplek rumah+jalan, tata surya, langit malam (assets/assets-dunia.ts)",
    kegiatan: "semua kegiatan + profesi suasana pas + suasana keramaian demo/antri",
    efek: "26 efek bagus ANTI-SILAU siap pakai (assets/efek-pustaka.ts KATALOG_EFEK + ANTI_SILAU + MUDAH_DITONTON + buatEfek(id, {intensitas maks 1,0 bawaan 0,85, warna, skala})): lari-flash, kekuatan-super, teleport, petir, angin-kencang, gunung-meletus, ombak-kencang, mesin-waktu, perpindahan-waktu, terbang, api, es-beku, air-pusaran, tanah-retak, ledakan-lembut, portal, aura-kekuatan, slow-motion, hujan-deras, badai, salju, kabut, kembang-api, cahaya-penyembuh, perisai-energi, jurus-cahaya — parade uji assets/efek-parade-test.ts mode efek 83,2 detik (3,2 dtk/efek, karakter besar, kamera stabil)",
    emosiGerakan: "preset emosi natural + katalog gerakan manusia data AI + preset emosi dalam orisinal (assets/preset-emosi.ts): takutDitinggal/sedihDalam/malu/marahDitahan/bahagiaHaru — pemicu kecil, diam membeku, detail benda bercerita, benda kesayangan, bisik polos, luluh; tunjukkan jangan jelaskan, jeda hening, close-up zoom wajah utuh, emosi naik bertahap; BARU teriakMenahanLukaTersedu (nine 2026-12-30): tahan luka diam -> TERIAK satu kalimat inti suara keras pecah punch-in wajah utuh -> runtuh tersedu-sedu bahu naik-turun air mata deras isak -> orang dewasa reaksi penuh memeluk mengelus",
  },
  jarakAman: {
    aturan: "MENGIKAT (nine 2026-12-30): dilarang tembus antar karakter, karakter-objek/properti, karakter-latar/bangunan/perabot, objek-objek — semua dilarang tembus (assets/jarak-aman.ts)",
    antarKarakter: "jarak pusat >= 1,28 m (kepala lebar 1,05 m + celah); duduk samping/pelukan rapat >= 1,12 m hanya bila dinyatakan sebagai kontak berisiko, tangan di permukaan bahu/punggung/kepala bukan masuk badan",
    keramaian: "satu lane kecepatan sama + slot tetap >= 1,32 m tidak menyusul menembus; lane z -4,8/-3,6/-2,4/2,2 terpisah >= 1,0 m dari zona pemeran; lane depan hanya wide establishing",
    objekLatar: "badan karakter tidak masuk kotak perabot/bangunan/pagar/pohon/kendaraan; kontak disengaja (duduk kasur/kursi/jok) dinyatakan eksplisit per pasangan; perabot cukup lebar (kasur dua orang 2,7 m + bantal/selimut terpisah)",
    properti: "properti dipeluk/dipegang celah kecil dari dada, tangan menggenggam sisi/tepi permukaan properti bukan di dalam kotak; tangan kontak menempel permukaan sasaran tidak masuk tidak melayang",
    validasi: "WAJIB sebelum render: daftar pasangan kontak berisiko + posisi pemeran/kotak objek per adegan, validasiJarakAmanAdegan() throw = render ditolak/diperbaiki; sesudah render cek frame zoom titik kontak (pelukan kasur, keramaian, gerbang, warung, terminal)",
  },
  render: {
    lokal: "DILARANG render video di komputer lokal Muse",
    jalur: "GitHub Actions 5 job paralel repo public, atau file jadi server Meta/Space",
    hasil: "hanya link https full video tanpa gambar/kartu",
  },
} as const;

export const TREND_SHORTS_DAN_ALGORITMA = {
  hook: "gerakan + masalah 1-3 detik pertama, tanpa intro/judul",
  shot: "zoom berani dracin: ganti shot/angle tiap 1,5-2,5 detik, wajah besar, reaction+extreme close-up, over-shoulder, push-in dalam, wide <=1,5 detik, insert benda besar",
  subtitle: "karaoke kata aktif kuning di safe zone, tidak tertutup UI platform",
  struktur: "twist tengah, payoff akhir memuaskan, frame akhir nyambung frame awal untuk loop",
  cta: "ajakan komentar yang nyambung cerita, kata trend secukupnya jika dibutuhkan",
  algoritma: {
    ujiAwal: "platform menguji video ke kelompok kecil dulu, performa awal menentukan sebaran",
    sinyalTerkuat: "retensi/watch time, tonton sampai akhir, loop/replay, share/save/komentar lebih kuat dari like",
    topik: "satu topik jelas per video, judul/caption/hashtag sesuai adegan",
    distribusi: "satu edit bersih tanpa watermark platform lain untuk Shorts, TikTok, Facebook Reels",
    konsistensi: "seri karakter/tempat yang sama membantu penonton kembali",
  },
  catatan: "versi orisinal pola umum, aturan nine tetap utama: full film, tanpa musik latar, terang, barang dipegang pas",
} as const;

export const RANGKUMAN_SEMUA_DATA_AI = [
  "dunia Bumi kota/desa Indonesia, luar angkasa adegan khusus",
  "ukuran nyata bangunan/jalan/hewan/ikan",
  "200 karakter clone lamaran mayoritas ganteng/cantik",
  "ekspresi FACS, emosi natural, gerakan manusia data AI",
  "semua kegiatan + profesi suasana pas",
  "kendaraan 21 entri kapasitas benar gerak 360",
  "bangunan, komplek rumah, jalan, pemerintahan Indonesia",
  "suasana demo+nasi kotak, antri beras/gas/BPJS",
  "horor lorong malam kursi geser lampu berkedip",
  "komedi Hollywood+sinetron Indonesia shot design",
  "kata trend secukupnya aman anak",
  "hook/retensi/loop algoritma Shorts TikTok Facebook",
  "kamera SeaDreams dracin, suara standar Muse 3+3, subtitle karaoke",
  "format fleksibel Shorts vertikal sekarang, video panjang 16:9 nanti",
] as const;

export const PRESET_EKSPOR_PLATFORM = {
  youtubeShorts: { rasio: "9:16", judul: "judul jelas + hook kata pertama", cta: "subscribe + komentar", loop: "frame akhir nyambung awal", safeZone: "subtitle di atas 18% bawah layar" },
  tiktok: { rasio: "9:16", caption: "caption + hashtag trend sesuai adegan", kataTrend: "secukupnya jika dibutuhkan", safeZone: "hindari kanan bawah tombol interaksi" },
  facebookReels: { rasio: "9:16", judul: "judul jelas untuk penonton keluarga", cta: "share ke keluarga/teman", safeZone: "subtitle tengah-bawah aman" },
  semua: "tanpa watermark platform lain, satu master bersih, versi per platform hanya jika dibutuhkan",
} as const;

// Pustaka efek bagus (nine, 2026-12-30): tinggal pilih id, pasang
// buatEfek(id) dari assets/efek-pustaka.ts, update(u, t) tiap frame.
export const EFEK_FILM = {
  jumlah: 26,
  katalog: "assets/efek-pustaka.ts — KATALOG_EFEK (id, nama, kategori, kapan dipakai, aturan aman) + buatEfek(id, { warna, warna2, intensitas, skala, seed }) -> { group, update(u, t) } deterministik aman shard",
  utama: ["lari-flash", "kekuatan-super", "teleport", "petir", "angin-kencang", "gunung-meletus", "ombak-kencang", "mesin-waktu", "perpindahan-waktu"],
  tambahan: ["terbang", "api", "es-beku", "air-pusaran", "tanah-retak", "ledakan-lembut", "portal", "aura-kekuatan", "slow-motion", "hujan-deras", "badai", "salju", "kabut", "kembang-api", "cahaya-penyembuh", "perisai-energi", "jurus-cahaya"],
  amanMata: "ANTI-SILAU MENGIKAT (nine 2026-12-31): tanpa flash putih menyilaukan; opacity glow maks 0,52 partikel maks 0,55 (jumlah -55%, ukuran x0,72), cahaya titik maks 1,6, emissive maks 0,45, pastel lembut, gerak x0,55, fade awal-akhir; TANPA latar merah/kuning jenuh (lava/api oranye-persik lembut), siang terang/malam biru lembut + bulan bintang",
  mudahDitonton: "satu efek fokus tiap adegan, karakter besar utuh visibleHeight parade 5,2-6,5, kamera stabil yaw +-2,5 derajat push-in pelan, partikel tidak menutupi karakter, 3,2 detik per efek",
  antiTembus: "jarak-aman tetap berlaku: cincin/aura/perisai/kolom radius >= 0,8 m dari pusat karakter, petir dan sinar menyamping dari badan, partikel di sekitar tidak menembus wajah/badan secara kasar, barang angkatan di atas tangan tidak menembus kepala",
  kamera: "zoom berani dracin ke pembicara tetap; adegan efek karakter besar utuh + efek fokus terlihat, kamera stabil tidak goyang berlebihan, wide hanya establishing singkat gunung/ombak/kembang api",
  teks: "tanpa tulisan keterangan adegan; subtitle karaoke saja bila ada dialog; watermark kecil Dunia Bloxe di tengah",
  bunyi: "efek bunyi mengikuti efek visual (whoosh, petir, ombak, portal, jurus), tanpa musik latar",
  uji: "assets/efek-parade-test.ts mode render efek: 26 efek x 3,2 detik = 83,2 detik vertikal 720x1280 30fps Roy+Laras besar anti-kembar anti-silau mudah ditonton, render GitHub Actions 5 job paralel, komputer lokal dilarang render; verifikasi frame + kecerahan signalstats, tidak ada frame putih menyilaukan",
} as const;

export const POLA_TUTORIAL_WAHANA_KONFIG = {
  pola: "TUTORIAL bangun wahana langkah demi langkah (nine 2026-12-31): narasi langkah 1-2-3 cepat ceria, proses buat ditunjukkan (ukur/potong/pasang/sambung/uji), masalah->perbaikan langkah berikut, barang dibesarkan/dimunculkan pop-in skala halus, kendaraan lokal bekas dipakai ulang, uji karung dulu, tetangga mengejek->ikut, penutup tanya komentar buat tutorial apa lagi; BUKAN salju; nomor langkah hanya narasi/subtitle karaoke tanpa title card",
  bahan: "assets/wahana-air-tutorial.ts KATALOG_BAHAN_TUTORIAL + builder kolam/seluncuran/perahu karet/kincir sepeda bekas/pompa/selang/ember besar/keran pipa/meteran/karung uji",
  filmContoh: "Roy Buat Wahana Air di Halaman 88 detik mode lamaran-wahanaair",
};

export const PENONTON_PUAS_SKALA_BESAR = {
  aturan: "UTAMAKAN CERITA PENONTON PUAS (nine 2026-12-31): skala wahana/bangunan/kolam harus BESAR memuaskan, seluncuran TINGGI, jangan versi kecil tanggung; karakter terlihat kecil dibanding wahana saat establishing/drone, wajah tetap besar saat dialog",
  drone: "kamera drone sorot dari atas mengikuti aksi meluncur ke bawah sampai splash (PRESET_KAMERA_DRONE di camera-settings.ts), hanya adegan aksi/kolam, dialog tetap zoom berani wajah utuh",
  contoh: "Wahana Air revisi: kolam diameter 6,6 memenuhi halaman, menara seluncuran tinggi 4,6, drone di karung uji + perahu berdua + Bimo meluncur + kolam besar",
} as const;
export const KAMERA_BEBAS_HALANGAN = {
  aturan: "MENGIKAT (nine 2026-12-31 21:07:57 CST): dilarang ada barang apa pun menghalangi jika sedang ambil gambar film, seperti pohon menghalangi kereta berjalan direkam; pohon/jemuran/rumah/pilar gerbang/pos/stasiun/properti latar dipindah keluar jalur kamera dan keluar koridor jalur kendaraan",
  preset: "PRESET_KAMERA_BEBAS_HALANGAN di camera-settings.ts; taman tengah lingkaran rel hanya semak rendah, pohon tinggi hanya latar jauh belakang rumah",
  validasi: "validasiJalurKameraBebasHalangan + validasiKoridorJalurBebasPenghalang di jarak-aman.ts wajib sebelum render (throw = render ditolak), cek frame kereta/kendaraan berjalan sesudah render: tidak ada pohon/barang menutup subjek",
} as const;
