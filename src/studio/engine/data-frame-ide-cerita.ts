// ============================================================
// DATA FRAME IDE CERITA POLA LAMARAN (user 2026-12-30)
// Template siap isi: hook, tokoh 200 karakter, profesi, tempat
// dunia, kendaraan kapasitas, masalah, mentor, gagal 1-2-3,
// proses, titik sedih, 3 langkah, berhasil, penutup loop+CTA,
// dialog+suara, ekspresi, kegiatan, suasana genre, kata trend,
// versi platform. Cerita utama di Bumi, pola referensi lamaran.
// ============================================================
export interface FrameIdeCerita {
  judul: string;
  hookDetik1_3: string; // situasi mengejutkan, bukan tulisan judul
  tokoh: { nama: string; nomorKarakter200: number; profesi: string; suara: string }[];
  tempatDunia: string[]; // pindah-pindah dracin, potongan kamera
  kendaraan: string; // kapasitas benar, gerak 360
  masalah: string;
  mentor: string;
  gagal: [string, string, string]; // dibalas kebaikan warga/keluarga
  prosesKerja: string[];
  titikSedih: string;
  tigaLangkahMentor: [string, string, string];
  berhasilNyata: string;
  penutupLoopCTA: string;
  dialog: { pembicara: string; teks: string; ekspresi: string }[];
  kegiatan: string[];
  suasanaGenre: string; // drama/komedi/horor/romantis dll
  kataTrend: string[]; // secukupnya jika dibutuhkan, aman anak
  versiPlatform: { shorts: string; tiktok: string; facebookReels: string };
  // Pola Shorts referensi (nine 2026-12-30, orisinal jangan salin):
  premisSatuKalimat?: string; // hook lucu-sedih 1 kalimat
  pengorbananKecilBerulang?: string; // detail kecil sama tiap hari -> payoff
  penghalangGalak?: string; // satu tokoh galak jelas
  detailPencarian?: string; // benda/hewan kecil dicari sampai akhir
  pertanyaanDuaPilihan?: string; // mis. nikah dulu atau mapan dulu
  ekspresiBergantian?: string; // 11 ekspresi medium close-up punch-in
  layerBaju?: string; // seragam/cardigan/denim/vest/hoodie/jas/toga anti-kembar
}

export const KOLOM_DATA_FRAME = [
  "judul", "hook 1-3 detik", "tokoh nomor 1-200", "profesi", "tempat dunia",
  "kendaraan kapasitas", "masalah", "mentor", "gagal 1-2-3", "proses kerja",
  "titik sedih", "3 langkah mentor", "berhasil nyata", "penutup loop+CTA",
  "dialog+suara 3+3", "ekspresi FACS", "kegiatan", "suasana genre",
  "kata trend", "versi platform Shorts/TikTok/FB Reels",
  "premis 1 kalimat", "pengorbanan kecil berulang", "penghalang galak",
  "detail pencarian sampai akhir", "pertanyaan dua pilihan komentar",
  "ekspresi 11 bergantian punch-in", "layer baju anti-kembar",
] as const;

export const CONTOH_IDE_LAMARAN: FrameIdeCerita[] = [
  {
    judul: "Cincin Lamaran di Pasar Ikan",
    hookDetik1_3: "Cincin lamaran jatuh ke lapak es ikan, ikan tongkol melompat, semua kaget",
    tokoh: [
      { nama: "Rian", nomorKarakter200: 5, profesi: "Kurir", suara: "cowok muda energik" },
      { nama: "Sinta", nomorKarakter200: 35, profesi: "Pedagang", suara: "cewek muda ceria" },
      { nama: "Pak Haji", nomorKarakter200: 65, profesi: "Pedagang", suara: "cowok tua hangat pelan" },
    ],
    tempatDunia: ["pasar ikan", "komplek perumahan", "KUA", "balai warga", "warung teh"],
    kendaraan: "motor biru 2 orang gerak 360 jalan komplek 6m",
    masalah: "Cincin untuk melamar Sinta hilang di pasar ikan pagi acara",
    mentor: "Pak Haji penjual ikan tua",
    gagal: ["cari di lapak es tidak ketemu, dibantu penjual lain", "cincin dikira di ember lele, ternyata kosong, diberi teh", "hujan ringan, acara hampir batal, warga pinjamkan tenda"],
    prosesKerja: ["tanya tiap lapak", "periksa timbangan dan nampan es", "umumkan lewat megafon pasar"],
    titikSedih: "Rian menunduk, merasa gagal, mata berkaca di depan keluarga",
    tigaLangkahMentor: ["tenang dan ingat urutan", "cek tempat terakhir cincin terlihat", "minta bantuan semua orang dengan jujur"],
    berhasilNyata: "Cincin ditemukan di kantong celemek Sinta yang tadi membungkus ikan, lamaran diterima",
    penutupLoopCTA: "Keluarga tertawa, cincin berkilau close-up seperti hook, CTA: komentar, cincin kalian pernah hilang di mana?",
    dialog: [
      { pembicara: "Rian", teks: "Hihu… cincinnya jatuh ke es ikan!", ekspresi: "kaget" },
      { pembicara: "Sinta", teks: "Bestie, gas cari bareng, jangan panik.", ekspresi: "senang" },
      { pembicara: "Pak Haji", teks: "Tenang, Nak. Jujur dan sabar, pasti ketemu.", ekspresi: "bangga" },
    ],
    kegiatan: ["belanja pasar", "tawar-menawar", "lamaran seserahan"],
    suasanaGenre: "komedi romantis keluarga, lighting terang",
    kataTrend: ["hihu", "bestie", "gas"],
    versiPlatform: { shorts: "judul + CTA subscribe, loop cincin", tiktok: "caption + hashtag lamaran pasar", facebookReels: "judul jelas + share ke keluarga" },
  },
  {
    judul: "Antri Gas Demi Lamaran",
    hookDetik1_3: "Tabung gas hijau terakhir direbut dua keluarga, Raka terlonjak",
    tokoh: [
      { nama: "Raka", nomorKarakter200: 9, profesi: "Tukang Bakso", suara: "cowok remaja polos" },
      { nama: "Dewi", nomorKarakter200: 41, profesi: "Guru", suara: "cewek muda ceria" },
      { nama: "Bu RT", nomorKarakter200: 101, profesi: "Pedagang", suara: "cewek tua hangat" },
    ],
    tempatDunia: ["pangkalan gas antri LPG", "dapur rumah", "balai warga", "masjid", "komplek perumahan"],
    kendaraan: "angkot + jalan kaki normal, tabung dijinjing pas",
    masalah: "Gas habis saat masak hidangan lamaran, antri panjang",
    mentor: "Bu RT",
    gagal: ["antri lama tabung habis, diberi kupon tetangga", "tabung bocor halus ditukar, dibantu petugas", "kompor mati, warga pinjamkan kompor"],
    prosesKerja: ["antri tertib bawa tabung kosong", "tukar tabung 3kg", "masak bersama keluarga"],
    titikSedih: "Raka duduk lelah, takut lamaran gagal karena hidangan belum jadi",
    tigaLangkahMentor: ["catat kebutuhan", "minta bantuan warga", "masak yang sederhana tapi tulus"],
    berhasilNyata: "Hidangan selesai, lamaran diterima, warga makan bersama",
    penutupLoopCTA: "Tabung gas hijau close-up seperti hook, CTA komentar pengalaman antri gas",
    dialog: [
      { pembicara: "Raka", teks: "Eak… gas terakhir, jangan sampai lepas!", ekspresi: "kaget" },
      { pembicara: "Bu RT", teks: "Santuy, Nak. Warga sini saling bantu.", ekspresi: "senang" },
    ],
    kegiatan: ["antri gas LPG", "masak", "makan bersama", "lamaran"],
    suasanaGenre: "drama komedi keluarga",
    kataTrend: ["eak eak", "santuy"],
    versiPlatform: { shorts: "hook tabung + loop", tiktok: "hashtag antri gas lamaran", facebookReels: "share pengalaman antri" },
  },
  {
    judul: "Streamer Melamar di Kelas Guru",
    hookDetik1_3: "Ring light jatuh saat live, chat penonton meledak, Dimas kaget",
    tokoh: [
      { nama: "Dimas", nomorKarakter200: 17, profesi: "Programmer", suara: "cowok muda energik" },
      { nama: "Nadia", nomorKarakter200: 52, profesi: "Guru", suara: "cewek muda ceria" },
      { nama: "Pak Guru", nomorKarakter200: 72, profesi: "Guru", suara: "cowok dewasa tegas melunak" },
    ],
    tempatDunia: ["kamar streaming", "kelas sekolah SMA", "perpustakaan", "taman kota", "rumah keluarga"],
    kendaraan: "bus 20 penumpang ke sekolah, gerak 360",
    masalah: "Dimas mau melamar Nadia tapi malu bicara di depan kelas",
    mentor: "Pak Guru",
    gagal: ["live gagal mic mati, penonton beri semangat", "latihan pidato tertukar kata, murid tertawa baik", "cincin tertinggal di kamar streaming, kurir antar"],
    prosesKerja: ["latihan bicara jujur", "siapkan bunga dan cincin", "minta izin keluarga"],
    titikSedih: "Dimas menunduk, merasa tidak pantas",
    tigaLangkahMentor: ["jujur apa adanya", "hormati keluarga", "berani bicara pelan jelas"],
    berhasilNyata: "Lamaran diterima di kelas, murid tepuk tangan",
    penutupLoopCTA: "Ring light menyala lagi seperti hook, CTA komentar dukungan",
    dialog: [
      { pembicara: "Dimas", teks: "Spill dikit… hari ini aku mau melamar, bestie.", ekspresi: "malu" },
      { pembicara: "Nadia", teks: "Fix, aku terima. No debat.", ekspresi: "jatuh cinta" },
    ],
    kegiatan: ["streaming", "mengajar", "lamaran"],
    suasanaGenre: "komedi romantis trend Shorts",
    kataTrend: ["spill", "bestie", "fix", "no debat"],
    versiPlatform: { shorts: "hook ring light loop", tiktok: "kata trend + hashtag streamer", facebookReels: "judul jelas keluarga" },
  },
  {
    judul: "Hantu Warung dan Seserahan",
    hookDetik1_3: "Kursi warung bergeser sendiri, lampu berkedip, Bimo terlonjak",
    tokoh: [
      { nama: "Bimo", nomorKarakter200: 23, profesi: "Pedagang", suara: "cowok remaja polos" },
      { nama: "Mbak Tini", nomorKarakter200: 133, profesi: "Pedagang", suara: "cewek tua hangat" },
      { nama: "Laras", nomorKarakter200: 169, profesi: "Perawat", suara: "cewek muda ceria" },
    ],
    tempatDunia: ["lorong desa malam bulan bintang", "warung teh", "sumur tua", "rumah keluarga", "balai warga"],
    kendaraan: "sepeda setang+pedal belok 360 lorong desa",
    masalah: "Seserahan hilang malam sebelum lamaran, warung terasa angker",
    mentor: "Mbak Tini",
    gagal: ["kursi geser sendiri, warga menenangkan", "lampu padam, diberi senter", "bayangan lewat, ternyata kucing"],
    prosesKerja: ["periksa warung pelan", "nyalakan lampu", "cek gudang seserahan"],
    titikSedih: "Bimo hampir menyerah, takut acara batal",
    tigaLangkahMentor: ["dengarkan dulu", "nyalakan lampu", "buka pelan-pelan"],
    berhasilNyata: "Seserahan ketemu, hantu ternyata kucing, lamaran lancar",
    penutupLoopCTA: "Kursi diam, lampu terang, kelompok tertawa, loop ke kursi hook",
    dialog: [
      { pembicara: "Bimo", teks: "Hi-huu… kursinya jalan sendiri!", ekspresi: "takut" },
      { pembicara: "Mbak Tini", teks: "Tenang, Nak. Lihat dulu, jangan lari.", ekspresi: "senang" },
    ],
    kegiatan: ["jaga warung", "lamaran seserahan", "menengadah bulan bintang"],
    suasanaGenre: "horor komedi lorong malam biru lembut",
    kataTrend: ["hi-huu"],
    versiPlatform: { shorts: "hook kursi geser loop", tiktok: "hashtag horor lucu", facebookReels: "share cerita warung" },
  },
];

export function buatFrameIdeKosong(judul: string): FrameIdeCerita {
  return {
    judul, hookDetik1_3: "", tokoh: [], tempatDunia: [], kendaraan: "",
    masalah: "", mentor: "", gagal: ["", "", ""], prosesKerja: [],
    titikSedih: "", tigaLangkahMentor: ["", "", ""], berhasilNyata: "",
    penutupLoopCTA: "", dialog: [], kegiatan: [], suasanaGenre: "",
    kataTrend: [], versiPlatform: { shorts: "", tiktok: "", facebookReels: "" },
  };
}
