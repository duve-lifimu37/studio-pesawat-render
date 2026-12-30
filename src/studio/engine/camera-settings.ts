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
 *   hookCloseUp      2.10->1.85  =>  1.50->1.15
 *   mediumDialog     2.90->2.60  =>  2.00->1.70 (medium close-up default)
 *   reactionCloseUp  1.95->1.80  =>  1.45->1.25
 *   pushInDialog     2.80->2.00  =>  2.00->1.20 (push-in dramatis dalam)
 *   wideEstablishing 6.50->6.20  =>  5.20->4.80, maks 1,5 detik saja
 *   BARU extremeCloseUp 0.95->0.85 (mata/alis/hidung/bibir titik emosi)
 *   BARU overShoulder   1.90->1.65 (bahu+kepala depan buram, lawan bicara tajam)
 *   FOV 28 => 23 (lensa panjang, wajah besar, latar terkompresi lembut)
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

/** Watermark nama channel sendiri (nine, 2026-12-30): KECIL di TENGAH
 * frame, semi transparan halus, tidak mengganggu wajah/subtitle.
 * Bukan watermark platform lain (itu tetap dilarang). */
export const WATERMARK_CHANNEL = {
  teks: "Dunia Bloxe",
  posisi: "tengah frame",
  ukuranPx720: 26,
  alpha: 0.38,
  gaya: "putih semi transparan, bayangan lembut tipis, kecil saja",
  aturan: "selalu tampil di video episode selanjutnya, tidak menutupi subtitle karaoke di bawah",
} as const;

export const CAMERA_SETTINGS = {
  format: { width: 720, height: 1280, fps: 30, aspect: "9:16" },
  /** ZOOM BERANI: lensa panjang FOV 23 (dari 28 tanggung). Wajah memenuhi
   * frame saat dialog/emosi, latar terkompresi lembut ala dracin. */
  fovDeg: 23,
  gaya: "zoom berani ala dracin sinematik (SeaDreams 2.5 diperketat)",
  aturanZoomBerani: [
    "hook detik pertama: wajah besar memenuhi frame, situasi kaget langsung terlihat, tanpa tulisan pembuka",
    "dialog default medium close-up (visibleHeight 2,0->1,7), bukan medium jauh",
    "emosi: reaction close-up 1,45->1,25 bergantian cepat 1,5-2,5 detik antar pemeran",
    "titik emosi puncak: extreme close-up 0,95->0,85 mata/alis/hidung/bibir (alis+hidung ikut akting)",
    "push-in dramatis dalam 2,0->1,2 pada dialog penting/klimaks, easing halus tidak lompat",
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
    hookCloseUp: { visibleHeight: [1.5, 1.15], yawDeg: 0, pitchDeg: 3, move: "push-in", shotSeconds: [1.5, 2.5], note: "detik pertama wajah besar memenuhi frame, situasi kaget, tanpa tulisan pembuka" },
    extremeCloseUp: { visibleHeight: [0.95, 0.85], yawDeg: 4, pitchDeg: 2, move: "push-in", shotSeconds: [1.5, 2.5], note: "titik emosi: mata berkaca, alis, hidung kerut/kembang, bibir gemetar memenuhi frame" },
    overShoulder: { visibleHeight: [1.9, 1.65], yawDeg: 14, pitchDeg: 3, move: "drift", shotSeconds: [2, 3], note: "dialog dua orang ala dracin: bahu+kepala belakang pemeran depan di tepi frame, wajah lawan bicara besar" },
    pullBackWide: { visibleHeight: [1.6, 4.8], yawDeg: 14, pitchDeg: 12, move: "pull-back", shotSeconds: [1.5, 2], note: "tarik mundur singkat saja setelah hook, jangan lama jauh" },
    mediumDialog: { visibleHeight: [2.0, 1.7], yawDeg: 0, pitchDeg: 2, move: "drift", shotSeconds: [2, 3], note: "medium close-up default dialog, wajah+bahu besar sejajar mata" },
    wideEstablishing: { visibleHeight: [5.2, 4.8], yawDeg: 20, pitchDeg: 14, move: "pan", shotSeconds: [1, 1.5], note: "tempat baru pindah adegan ala dracin, SANGAT singkat <=1,5 detik lalu potong close-up" },
    highAngle: { visibleHeight: [5.0, 4.6], yawDeg: 26, pitchDeg: 34, move: "orbit", shotSeconds: [1.5, 2], note: "skala lokasi/keramaian singkat saja" },
    lowAngleHero: { visibleHeight: [1.9, 1.55], yawDeg: -10, pitchDeg: -9, move: "push-in", shotSeconds: [2, 3], note: "tokoh heroik dekat, wajah besar dari bawah lembut" },
    insertBenda: { visibleHeight: [1.15, 0.95], yawDeg: 8, pitchDeg: 14, move: "push-in", shotSeconds: [1.5, 2.5], note: "cincin, HP, kunci, seserahan dipegang pas, besar memenuhi frame" },
    trackingJalan: { visibleHeight: [3.2, 3.0], yawDeg: 50, pitchDeg: 7, move: "tracking", shotSeconds: [2, 3], note: "mengikuti jalan 360 derajat lebih dekat, kepala/badan/kaki searah jalan" },
    trackingMotor360: { visibleHeight: [3.6, 3.4], yawDeg: 58, pitchDeg: 9, move: "tracking", shotSeconds: [2, 3], note: "motor biru belok mengikuti jalan lebih dekat, lean terlihat" },
    orbitDolly: { visibleHeight: [2.6, 2.2], yawDeg: 34, pitchDeg: 7, move: "orbit", shotSeconds: [2, 3], note: "orbit/dolly rapat mengelilingi tokoh, SeaDreams mengalir" },
    pushInDialog: { visibleHeight: [2.0, 1.2], yawDeg: 5, pitchDeg: 3, move: "push-in", shotSeconds: [2.5, 3.5], note: "push-in dramatis DALAM dialog penting/klimaks sampai wajah memenuhi frame" },
    reactionCloseUp: { visibleHeight: [1.45, 1.25], yawDeg: -7, pitchDeg: 3, move: "drift", shotSeconds: [1.5, 2.5], note: "close-up reaksi bergantian cepat antar pemeran, mimik/alis/hidung terbaca jelas" },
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
