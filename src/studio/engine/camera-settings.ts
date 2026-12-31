/**
 * Setting kamera skill lamaran — ZOOM BERANI ALA DRACIN SINEMATIK
 * (nine, 2026-12-30, koreksi film Tahun Baru: "zoomnya tanggung muse
 * kurang deket untuk eps selanjutnya harus lebih berani zoom" +
 * "ala dracin sinematic"). Menggantikan preset lama FOV 28 yang
 * tanggung. Ikut paket ZIP siap install + tampil di Space.
 *
 * Satuan: posisi/target meter dunia 3D, visibleHeight = tinggi area
 * terlihat di bidang fokus (makin kecil makin close-up), yaw/pitch
 * derajat. Kepala karakter lamaran tinggi ~0,89 m, pusat kepala
 * y~1,99 (hipY 0,9 + 1,09). Jadi visibleHeight 1,15 = wajah mengisi
 * ~77% tinggi frame; 0,85 = extreme close-up mata/alis/hidung/bibir.
 *
 * Tabel lama -> baru (visibleHeight):
 *   hookCloseUp      2.10->1.85  =>  2.55->2.35 (wajah utuh, lihat bawah)
 *   mediumDialog     2.90->2.60  =>  2.50->2.32 (medium close-up default)
 *   reactionCloseUp  1.95->1.80  =>  2.45->2.30
 *   pushInDialog     2.80->2.00  =>  2.60->2.24 (punch-in emosi wajah utuh)
 *   wideEstablishing 6.50->6.20  =>  5.80->5.40, maks 1,5 detik saja
 *   extremeCloseUp   0.95->0.85  =>  2.40->2.22 (punch-in emosi, wajah UTUH)
 *   overShoulder     1.90->1.65  =>  2.60->2.40 (bahu depan tepi, wajah lawan utuh)
 *   FOV 28 => 23 (lensa panjang, wajah besar, latar terkompresi lembut)
 *
 * ATURAN KAMERA TERARAH PENUH KE PEMBICARA (mengikat, nine
 * 2026-12-30 koreksi Tahun Baru: "adegan ibunya banyak terpotong
 * tidak tersorot ke ibunya, ayahnya juga tidak tersorot seharusnya
 * kamera semua adegan seperti roy selalu terarah dengan baik penuh
 * ke karakter bicara seperti kamera dracin"):
 * - Kamera SEMUA adegan selalu terarah penuh ke karakter yang
 *   bicara/beremosi pada detik itu, seperti Roy selama ini.
 *   DILARANG kamera mengunci tokoh utama/tengah beat sementara
 *   pembicara lain bicara di tepi/luar frame.
 * - Wajah pembicara UTUH tidak terpotong tepi frame kiri/kanan/
 *   atas, headroom aman di atas rambut. Kepala lamaran lebar
 *   ~1,0-1,1 m dan frame vertikal lebar = visibleHeight*9/16,
 *   jadi visibleHeight single dialog MINIMAL 2,22 (lebar frame
 *   1,25 m). Extreme lama 0,85-1,45 memotong sisi wajah: DILARANG
 *   untuk dialog/emosi, hanya insert benda.
 * - Shot list ditulis per pembicara mengikuti timing dialog
 *   (siapa bicara/beremosi tiap beat), target = pusat kepala
 *   pembicara, lookY = pusatKepala - 0,18*visibleHeight, yaw
 *   mengikuti arah hadap tokoh supaya wajah frontal.
 * - Shot-reverse-shot dracin potongan 2-4 detik, reaksi
 *   1,5-2,5 detik; over-shoulder tidak boleh menutup wajah
 *   pembicara; two-shot hanya bila DUA wajah utuh masuk frame
 *   (visibleHeight >= 3,75 untuk pasangan duduk rapat);
 *   punch-in saat emosi memuncak sampai wajah besar utuh.
 * - Ibu/Ayah/pembicara pendukung dapat sorotan penuh yang sama
 *   seperti pemeran utama saat bicara/reaksi, termasuk adegan
 *   pelukan (bergantian single penuh lalu two-shot utuh).
 * - Verifikasi frame SEMUA pembicara dari MP4 jadi sebelum
 *   kirim: wajah utuh tidak terpotong; ada yang terpotong =
 *   perbaiki kamera dan render ulang, jangan dikirim.
 */

export type CamPresetName =
  | "hookCloseUp"
  | "extremeCloseUp"
  | "overShoulder"
  | "pullBackWide"
  | "mediumDialog"
  | "wideEstablishing"
  | "highAngle"
  | "lowAngleHero"
  | "insertBenda"
  | "trackingJalan"
  | "trackingMotor360"
  | "orbitDolly"
  | "pushInDialog"
  | "reactionCloseUp";

export interface CamPreset {
  /** tinggi area terlihat awal -> akhir (push-in/pull-back) */
  visibleHeight: [number, number];
  yawDeg: number;
  pitchDeg: number;
  /** gerakan kamera selama shot */
  move: "push-in" | "pull-back" | "orbit" | "tracking" | "pan" | "drift" | "static-drift";
  /** durasi shot khas detik; reaksi bergantian cepat 1,5-2,5 dtk */
  shotSeconds: [number, number];
  note: string;
}

/** Watermark nama channel sendiri (nine, 2026-12-30; dipertegas
 * 2026-12-31 "watermark DUNIA BLOXE mana" karena alpha 0,38/26px
 * terlalu samar di latar terang): KECIL di TENGAH frame, semi
 * transparan TAPI JELAS TERLIHAT (alpha 0,62, 32px di 720x1280,
 * outline+shadow gelap kuat), tidak mengganggu wajah/subtitle.
 * Bukan watermark platform lain (itu tetap dilarang). */
export const WATERMARK_CHANNEL = {
  teks: "Dunia Bloxe",
  posisi: "tengah frame",
  ukuranPx720: 32,
  alpha: 0.62,
  gaya: "putih semi transparan alpha 0,62, outline+shadow gelap kuat, kecil saja tapi jelas terbaca di latar terang",
  aturan: "selalu tampil di video episode selanjutnya, tidak menutupi subtitle karaoke di bawah",
} as const;

export const CAMERA_SETTINGS = {
  format: { width: 720, height: 1280, fps: 30, aspect: "9:16" },
  /** ZOOM BERANI: lensa panjang FOV 23 (dari 28 tanggung). Wajah memenuhi
   * frame saat dialog/emosi, latar terkompresi lembut ala dracin. */
  fovDeg: 23,
  gaya: "zoom berani ala dracin sinematik (SeaDreams 2.5 diperketat)",
  aturanZoomBerani: [
    "keramaian lane depan dilarang lewat di depan single pembicara (kepala keramaian menutup wajah); saat single keramaian hanya lane belakang, lane depan hanya di wide establishing singkat",
    "KAMERA TERARAH PENUH KE PEMBICARA: semua adegan kamera ke karakter bicara/beremosi, wajah utuh tidak terpotong kiri/kanan/atas, headroom aman, visibleHeight single minimal 2,22, shot list per pembicara mengikuti timing dialog, Ibu/Ayah sorotan penuh sama seperti pemeran utama",
    "hook detik pertama: wajah besar utuh memenuhi frame, situasi kaget langsung terlihat, tanpa tulisan pembuka",
    "dialog default medium close-up wajah utuh (visibleHeight 2,5->2,32), bukan medium jauh",
    "emosi: reaction close-up wajah utuh 2,45->2,3 bergantian cepat 1,5-2,5 detik antar pemeran (shot-reverse-shot dracin)",
    "titik emosi puncak: punch-in 2,4->2,22 wajah besar UTUH mata/alis/hidung/bibir terbaca (alis+hidung ikut akting), dilarang extreme memotong sisi wajah",
    "push-in dramatis 2,6->2,24 pada dialog penting/klimaks wajah tetap utuh, easing halus tidak lompat",
    "over-shoulder 1,9->1,65 untuk dialog dua orang: bahu/kepala depan di tepi frame, wajah lawan bicara besar tajam",
    "wide HANYA establishing tempat baru sangat singkat <=1,5 detik, lalu potong masuk close-up; potongan tempat pindah-pindah ala dracin",
    "latar lembut: mesin render saat ini tanpa depth-of-field/bokeh sungguhan, jadi latar dibuat sederhana lembut terang + vignette/glow sinematik halus di overlay; jangan latar ramai tajam yang bersaing dengan wajah",
    "cahaya bersih mengkilap terang di wajah (key+fill lembut), tanpa merah/kuning jenuh, tanpa gelap",
    "watermark kecil 'Dunia Bloxe' semi transparan di tengah frame",
  ],
  latarLembut: {
    depthOfField: "tidak didukung mesin render canvas saat ini (tanpa post-processing DOF/bokeh)",
    pengganti: "latar sederhana warna lembut terang, sedikit detail, jarak latar jauh dari tokoh, vignette+glow sinematik halus di overlay, FOV 23 mengompresi latar",
  },
  watermark: WATERMARK_CHANNEL,
  framing: {
    /** wajah di tengah-atas, ruang bawah subtitle karaoke */
    subjectY: 0.58,
    subtitleSafeBottom: 0.18,
    headroomTop: 0.12,
  },
  exposure: {
    toneMapping: "Neutral",
    exposure: 1.2,
    sunIntensity: 2.8,
    hemiIntensity: 1.35,
    fillIntensity: 0.7,
    note: "cahaya bersih mengkilap terang di wajah, jangan gelap, tanpa merah/kuning jenuh",
  },
  cuts: { hardCutSeconds: [1.5, 2.5], easing: "easeInOutCubic", driftAmplitude: 0.025 },
  presets: {
    hookCloseUp: { visibleHeight: [2.55, 2.35], yawDeg: 0, pitchDeg: 3, move: "push-in", shotSeconds: [1.5, 2.5], note: "detik pertama wajah besar memenuhi frame, situasi kaget, tanpa tulisan pembuka" },
    extremeCloseUp: { visibleHeight: [2.4, 2.22], yawDeg: 4, pitchDeg: 2, move: "push-in", shotSeconds: [1.5, 2.5], note: "titik emosi: mata berkaca, alis, hidung kerut/kembang, bibir gemetar memenuhi frame" },
    overShoulder: { visibleHeight: [2.6, 2.4], yawDeg: 14, pitchDeg: 3, move: "drift", shotSeconds: [2, 3], note: "dialog dua orang ala dracin: bahu+kepala belakang pemeran depan di tepi frame, wajah lawan bicara besar" },
    pullBackWide: { visibleHeight: [2.4, 5.4], yawDeg: 14, pitchDeg: 12, move: "pull-back", shotSeconds: [1.5, 2], note: "tarik mundur singkat saja setelah hook, jangan lama jauh" },
    mediumDialog: { visibleHeight: [2.5, 2.32], yawDeg: 0, pitchDeg: 2, move: "drift", shotSeconds: [2, 3], note: "medium close-up default dialog, wajah+bahu besar sejajar mata" },
    wideEstablishing: { visibleHeight: [5.8, 5.4], yawDeg: 20, pitchDeg: 14, move: "pan", shotSeconds: [1, 1.5], note: "tempat baru pindah adegan ala dracin, SANGAT singkat <=1,5 detik lalu potong close-up" },
    highAngle: { visibleHeight: [5.0, 4.6], yawDeg: 26, pitchDeg: 34, move: "orbit", shotSeconds: [1.5, 2], note: "skala lokasi/keramaian singkat saja" },
    lowAngleHero: { visibleHeight: [2.5, 2.3], yawDeg: -10, pitchDeg: -9, move: "push-in", shotSeconds: [2, 3], note: "tokoh heroik dekat, wajah besar dari bawah lembut" },
    insertBenda: { visibleHeight: [1.15, 0.95], yawDeg: 8, pitchDeg: 14, move: "push-in", shotSeconds: [1.5, 2.5], note: "cincin, HP, kunci, seserahan dipegang pas, besar memenuhi frame" },
    trackingJalan: { visibleHeight: [3.2, 3.0], yawDeg: 50, pitchDeg: 7, move: "tracking", shotSeconds: [2, 3], note: "mengikuti jalan 360 derajat lebih dekat, kepala/badan/kaki searah jalan" },
    trackingMotor360: { visibleHeight: [3.6, 3.4], yawDeg: 58, pitchDeg: 9, move: "tracking", shotSeconds: [2, 3], note: "motor biru belok mengikuti jalan lebih dekat, lean terlihat" },
    orbitDolly: { visibleHeight: [2.7, 2.35], yawDeg: 34, pitchDeg: 7, move: "orbit", shotSeconds: [2, 3], note: "orbit/dolly rapat mengelilingi tokoh, SeaDreams mengalir" },
    pushInDialog: { visibleHeight: [2.6, 2.24], yawDeg: 5, pitchDeg: 3, move: "push-in", shotSeconds: [2.5, 3.5], note: "push-in dramatis DALAM dialog penting/klimaks sampai wajah memenuhi frame" },
    reactionCloseUp: { visibleHeight: [2.45, 2.3], yawDeg: -7, pitchDeg: 3, move: "drift", shotSeconds: [1.5, 2.5], note: "close-up reaksi bergantian cepat antar pemeran, mimik/alis/hidung terbaca jelas" },
  } satisfies Record<CamPresetName, CamPreset>,
  /** urutan shot khas 1 beat zoom berani: wide singkat -> over-shoulder ->
   * reaksi lawan -> extreme emosi -> push-in klimaks */
  beatShotOrder: ["wideEstablishing", "overShoulder", "reactionCloseUp", "extremeCloseUp", "pushInDialog"] as CamPresetName[],
} as const;

export const easeInOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** interpolasi visibleHeight preset pada progres shot u 0..1 dengan easing */
export function presetVisibleHeight(name: CamPresetName, u: number): number {
  const [a, b] = CAMERA_SETTINGS.presets[name].visibleHeight;
  return a + (b - a) * easeInOutCubic(Math.min(1, Math.max(0, u)));
}

/** jarak kamera dari titik fokus untuk visibleHeight tertentu pada FOV 23 */
export function jarakKamera(visibleHeight: number): number {
  return visibleHeight / (2 * Math.tan(((CAMERA_SETTINGS.fovDeg / 2) * Math.PI) / 180));
}

/** Preset kamera DRONE (nine 2026-12-31: "ada kamera drone
 * sorot adegan kolam dari atas meluncur ke bawah itu baru
 * seru" + "utamakan cerita penonton puas"). Drone HANYA untuk
 * adegan aksi/kolam/wahana besar: sorot dari atas (aerial
 * top-down miring), ikuti subjek meluncur/bergerak ke bawah,
 * turun mendekat saat splash, lalu potong balik ke zoom
 * berani wajah pembicara untuk dialog. Skala wahana harus
 * BESAR memuaskan penonton, jangan tanggung. */
export const PRESET_KAMERA_DRONE = {
  nama: "droneAtasMeluncur",
  tinggiAwal: 9.5,        // di atas target saat mulai meluncur
  turun: 3.2,             // turun mendekat sampai splash
  offsetSamping: [2.6, 6.8],
  ikut: "target = titik jalur seluncuran/aksi tiap frame, kamera pegas halus mengikuti, tidak goyang kasar",
  kapan: "meluncur seluncuran tinggi, splash kolam besar, wahana/bangunan besar dibuka, keramaian dari atas singkat",
  larangan: "jangan drone untuk dialog (wajah harus besar utuh zoom berani), jangan terlalu lama jauh, jangan silau",
} as const;
/** Preset kamera BEBAS HALANGAN (mengikat, nine 2026-12-31
 * 21:07:57 CST: "perbaiki bug kamera dilarang ada barang
 * apapun menghalangi jika sedang ambil gambar film seperti
 * tadi banyak pohon menghalangi kereta berjalan di rekam").
 * Berlaku SEMUA shot, terutama kendaraan berjalan (depan ->
 * samping -> belakang + drone): segmen kamera -> subjek
 * tidak boleh melewati pohon, jemuran, rumah, pilar gerbang,
 * pos satpam, stasiun, pagar, lampu, atau properti latar
 * tinggi apa pun. Pohon/properti latar dipindah keluar
 * koridor jalur kendaraan DAN keluar jalur kamera; taman
 * tengah lingkaran rel hanya semak rendah di bawah garis
 * pandang. Wajib validasiJalurKameraBebasHalangan() +
 * validasiKoridorJalurBebasPenghalang() (jarak-aman.ts)
 * sebelum render (throw = render ditolak) dan cek frame
 * kendaraan berjalan sesudah render: tidak ada pohon/barang
 * menutup subjek, ada yang menutup = perbaiki + render ulang. */
export const PRESET_KAMERA_BEBAS_HALANGAN = {
  nama: "kameraBebasHalangan",
  aturan: "dilarang ada barang apa pun menghalangi saat ambil gambar film; pohon/jemuran/rumah/pilar/pos/stasiun/properti latar tidak boleh berada di antara kamera dan subjek (kereta berjalan, pembicara, objek berisi)",
  koridor: "penghalang tinggi wajib di luar koridor jalur kendaraan (jarak ke rel/jalan >= 2,4 m + radius penghalang) dan di luar segmen kamera->target semua shot dengan celah 0,35 m",
  taman: "tengah lingkaran rel/jalan hanya semak/bunga/bangku rendah di bawah garis pandang kamera; pohon tinggi hanya latar jauh di belakang rumah, bukan di sisi rel",
  kameraKendaraan: "depan/samping/belakang/drone: kamera di sisi dalam lingkaran yang bersih, jarak cukup dekat supaya kamera tidak masuk rumah/pohon, subjek selalu utuh tidak tertutup foreground",
  validasi: "validasiJalurKameraBebasHalangan + validasiKoridorJalurBebasPenghalang di jarak-aman.ts sebelum render, throw = render ditolak; cek frame kendaraan berjalan sesudah render sebelum kirim",
} as const;
