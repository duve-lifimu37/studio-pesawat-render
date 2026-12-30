/**
 * Setting kamera skill lamaran (user, 2026-12-30) — ikut paket ZIP siap install.
 * Preset kamera kode untuk film vertikal ala dracin / SeaDreams 2.5.
 * Satuan: posisi/target dalam meter dunia 3D, visibleHeight = tinggi area
 * terlihat di bidang fokus (makin kecil makin close-up), yaw/pitch derajat.
 */

export type CamPresetName =
  | "hookCloseUp"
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
  /** durasi shot khas detik (potongan keras 2-4 detik) */
  shotSeconds: [number, number];
  note: string;
}

export const CAMERA_SETTINGS = {
  format: { width: 720, height: 1280, fps: 30, aspect: "9:16" },
  /** lensa panjang dracin: FOV sempit, wajah besar, latar lembut */
  fovDeg: 28,
  framing: {
    /** tokoh di tengah-bawah, ruang atas langit, ruang bawah subtitle */
    subjectY: 0.62,
    subtitleSafeBottom: 0.18,
    headroomTop: 0.3,
  },
  exposure: {
    toneMapping: "Neutral",
    exposure: 1.15,
    sunIntensity: 2.8,
    hemiIntensity: 1.25,
    fillIntensity: 0.45,
    note: "terang enak ditonton, jangan gelap, tanpa merah/kuning jenuh",
  },
  cuts: { hardCutSeconds: [2, 4], easing: "easeInOutCubic", driftAmplitude: 0.04 },
  presets: {
    hookCloseUp: { visibleHeight: [2.6, 2.3], yawDeg: 0, pitchDeg: 4, move: "push-in", shotSeconds: [2, 3], note: "detik pertama situasi kaget, wajah besar emosi kuat, tanpa tulisan pembuka" },
    pullBackWide: { visibleHeight: [2.8, 6.5], yawDeg: 18, pitchDeg: 14, move: "pull-back", shotSeconds: [3, 4], note: "setelah hook tarik mundur naik memperlihatkan lokasi" },
    mediumDialog: { visibleHeight: [3.6, 3.3], yawDeg: 0, pitchDeg: 2, move: "drift", shotSeconds: [2, 4], note: "dua tokoh sejajar mata untuk dialog" },
    wideEstablishing: { visibleHeight: [7.5, 7.0], yawDeg: 24, pitchDeg: 16, move: "pan", shotSeconds: [2, 3], note: "tempat baru pindah adegan ala dracin, momen sudah di tempat lain" },
    highAngle: { visibleHeight: [6.0, 5.6], yawDeg: 30, pitchDeg: 38, move: "orbit", shotSeconds: [2, 3], note: "skala lokasi/keramaian/peta kota menyambung" },
    lowAngleHero: { visibleHeight: [3.2, 2.9], yawDeg: -12, pitchDeg: -10, move: "push-in", shotSeconds: [2, 3], note: "tokoh terasa heroik saat berhasil" },
    insertBenda: { visibleHeight: [1.6, 1.4], yawDeg: 10, pitchDeg: 18, move: "push-in", shotSeconds: [2, 2.5], note: "cincin, HP, papan 3 langkah, kunci, seserahan dipegang pas" },
    trackingJalan: { visibleHeight: [4.2, 4.2], yawDeg: 55, pitchDeg: 8, move: "tracking", shotSeconds: [3, 4], note: "mengikuti jalan 360 derajat, kepala/badan/kaki searah jalan" },
    trackingMotor360: { visibleHeight: [4.8, 4.8], yawDeg: 65, pitchDeg: 10, move: "tracking", shotSeconds: [3, 4], note: "motor biru belok mengikuti jalan, lean terlihat, setang berputar" },
    orbitDolly: { visibleHeight: [3.8, 3.5], yawDeg: 40, pitchDeg: 8, move: "orbit", shotSeconds: [3, 4], note: "orbit/dolly melengkung mengelilingi tokoh, SeaDreams mengalir" },
    pushInDialog: { visibleHeight: [3.4, 2.5], yawDeg: 6, pitchDeg: 3, move: "push-in", shotSeconds: [3, 4], note: "push-in pelan dialog penting/klimaks" },
    reactionCloseUp: { visibleHeight: [2.4, 2.2], yawDeg: -8, pitchDeg: 3, move: "drift", shotSeconds: [2, 3], note: "close-up reaksi aktor lain, aktor ganti-ganti fokus" },
  } satisfies Record<CamPresetName, CamPreset>,
  /** urutan shot khas 1 beat: tempat baru -> pembicara -> reaksi -> sudut berlawanan */
  beatShotOrder: ["wideEstablishing", "pushInDialog", "reactionCloseUp", "mediumDialog"] as CamPresetName[],
} as const;

export const easeInOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** interpolasi visibleHeight preset pada progres shot u 0..1 dengan easing */
export function presetVisibleHeight(name: CamPresetName, u: number): number {
  const [a, b] = CAMERA_SETTINGS.presets[name].visibleHeight;
  return a + (b - a) * easeInOutCubic(Math.min(1, Math.max(0, u)));
}
