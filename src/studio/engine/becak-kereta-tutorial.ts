// Bahan tutorial: Roy ubah becak tua jadi kereta mini keliling
// komplek (nine pilih cerita 3, 2026-12-31). Storyboard di
// project-becak-kereta/STORYBOARD.md, BELUM render, tunggu acc.
// Pola: hook mustahil detik 1, satu gang komplek berubah tahap
// demi tahap, langkah 1-2-3 ditunjukkan, masalah->perbaikan
// berantai, tetangga mengejek lalu antre naik, skala BESAR
// penonton puas, uji karung dulu, tanya komentar.
// Kamera: transportasi depan->samping->belakang
// (PRESET_KAMERA_BERMOTOR), objek berisi dari atas memutar
// gerbong/ember tiket (PRESET_KAMERA_OBJEK_BERISI), drone dari
// atas rel/kereta keliling komplek (PRESET_KAMERA_DRONE).
// Aturan: tanpa gigi, anti-tembus pas naik/berjalan (duduk
// gerbong, sambungan, roda di rel, peron), motion bang-motion,
// watermark DUNIA BLOXE jelas kecil tengah, tidak silau.

export const POLA_TUTORIAL_BECAK_KERETA = {
  judul: "Roy Ubah Becak Tua Jadi Kereta Mini Keliling Komplek",
  durasiDetik: 88,
  hook: "becak tua berkarat di gang sempit jadi kereta keliling komplek",
  skalaBesar:
    "lokomotif becak + 3 gerbong warna-warni, rel melingkar penuh keliling komplek lewat gerbang/taman/pos satpam, penumpang banyak, jangan tanggung",
  langkah: [
    "ukur gang rute rel",
    "cuci cat lokomotif cerobong lonceng",
    "ganti roda kereta besi",
    "pasang rel melingkar keliling komplek",
    "luruskan belokan bantalan kayu",
    "sambung tiga gerbong",
    "uji karung depan-samping-belakang",
    "rantai pengaman stasiun mini",
    "penumpang duduk kereta berangkat",
  ],
  masalahPerbaikan: [
    "ban kempes miring -> roda besi",
    "rel bengkok belokan -> bantalan kayu",
    "gerbong lepas -> rantai pengaman",
  ],
  penutup: "tetangga antre naik, ejekan ditarik, tanya komentar tutorial apa lagi",
} as const;

export const BAHAN_BECAK_KERETA = [
  "becak tua basis makeBecak assets-transportasi",
  "lokomotif becak cat cerah cerobong mini lonceng",
  "roda kereta besi pas di rel",
  "rel melingkar keliling komplek bantalan kayu",
  "tiga gerbong warna-warni bangku penumpang pegangan",
  "sambungan gerbong kait + rantai pengaman celah aman",
  "stasiun mini peron atap papan nama properti",
  "ember tiket daun (objek berisi dari atas memutar)",
  "karung uji aman",
  "meteran semprot air cat palu kayu baut",
  "komplek perumahan gerbang taman pos satpam assets-kota360",
] as const;

import * as THREE from "three";
import { box, clamp, cyl, mat, mesh, sph, tube } from "../original/util";
export { skalaPopIn } from "./wahana-air-tutorial";

/** Lokomotif dari becak tua: badan becak + cerobong + lonceng.
 * Menghadap +Z lokal. oldGroup = becak kusam, newGroup = cat cerah. */
export function makeLokomotifBecak() {
  const g = new THREE.Group();
  const oldG = new THREE.Group(); g.add(oldG);
  const newG = new THREE.Group(); g.add(newG);
  const build = (parent: THREE.Group, body: string, trim: string) => {
    box(1.5, 0.55, 2.3, mat(body, 0.6), 0, 0.72, 0, parent);            // badan becak/loko
    box(1.34, 0.5, 0.9, mat(trim, 0.55), 0, 1.18, 0.62, parent);       // moncong depan
    box(1.5, 0.14, 2.4, mat("#5a4632", 0.8), 0, 0.42, 0, parent);       // rangka bawah
    box(1.3, 0.16, 0.85, mat("#7a4a34", 0.75), 0, 1.02, -0.62, parent); // bangku masinis
    box(1.3, 0.72, 0.14, mat("#7a4a34", 0.75), 0, 1.38, -1.02, parent); // sandaran
    // kanopi becak di atas bangku
    const kanopi = mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.44, 18, 1, true, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: trim, roughness: 0.7, side: THREE.DoubleSide }), 0, 1.78, -0.62, parent);
    kanopi.rotation.z = Math.PI / 2; kanopi.rotation.y = Math.PI / 2;
    [-0.68, 0.68].forEach((x) => cyl(0.035, 0.035, 1.05, mat("#6a6a72", 0.45), x, 1.35, -0.18, parent, 8));
    sph(0.17, mat("#ffe9a8", 0.3, "#ffdf8a", 0.7), 0, 1.18, 1.12, parent, 14); // lampu depan lembut
  };
  build(oldG, "#8a7a68", "#6f6255");
  build(newG, "#2e9e8f", "#f2a541");
  // cerobong + lonceng (muncul langkah 2)
  const cerobong = new THREE.Group(); g.add(cerobong);
  cyl(0.16, 0.2, 0.72, mat("#3a3f4a", 0.5), 0, 1.78, 0.72, cerobong, 16);
  cyl(0.26, 0.18, 0.2, mat("#3a3f4a", 0.5), 0, 2.2, 0.72, cerobong, 16);
  const lonceng = sph(0.17, mat("#f6c453", 0.3), 0.52, 1.62, 0.35, cerobong, 16);
  lonceng.scale.y = 1.15;
  // roda becak karet (langkah 1-2) vs roda kereta besi (langkah 3+)
  const rodaKaret = new THREE.Group(); g.add(rodaKaret);
  const rodaBesi = new THREE.Group(); g.add(rodaBesi);
  const wheel = (parent: THREE.Group, x: number, z: number, r: number, col: string) => {
    const w = cyl(r, r, 0.12, mat(col, 0.45), x, r, z, parent, 20);
    w.rotation.z = Math.PI / 2;
    const hub = cyl(r * 0.32, r * 0.32, 0.16, mat("#c8ccd4", 0.35), x, r, z, parent, 12);
    hub.rotation.z = Math.PI / 2;
    return w;
  };
  const banKiri = wheel(rodaKaret, -0.72, 0.72, 0.42, "#2c2c30");
  wheel(rodaKaret, 0.72, 0.72, 0.42, "#2c2c30");
  wheel(rodaKaret, 0, -0.95, 0.38, "#2c2c30");
  const besi: THREE.Mesh[] = [];
  [-0.62, 0.62].forEach((x) => { besi.push(wheel(rodaBesi, x, 0.72, 0.4, "#4a505c")); besi.push(wheel(rodaBesi, x, -0.78, 0.4, "#4a505c")); });
  return { group: g, oldG, newG, cerobong, rodaKaret, rodaBesi, banKiri, besi };
}

/** Gerbong penumpang terbuka warna-warni, menghadap +Z. */
export function makeGerbong(warna: string, aksen: string) {
  const g = new THREE.Group();
  box(1.5, 0.5, 2.1, mat(warna, 0.55), 0, 0.68, 0, g);
  box(1.5, 0.13, 2.2, mat("#5a4632", 0.8), 0, 0.4, 0, g);
  [-0.42, 0.38].forEach((z) => {
    box(1.3, 0.15, 0.62, mat(aksen, 0.7), 0, 0.98, z, g);        // bangku
    box(1.3, 0.6, 0.12, mat(aksen, 0.7), 0, 1.3, z - 0.34, g);   // sandaran
  });
  [-0.72, 0.72].forEach((x) => [-0.95, 0.95].forEach((z) =>
    cyl(0.04, 0.04, 1.15, mat("#6a6a72", 0.45), x, 1.45, z, g, 8)));
  const atap = box(1.66, 0.1, 2.3, mat(aksen, 0.65), 0, 2.08, 0, g);
  atap.rotation.x = 0.03;
  const wheels: THREE.Mesh[] = [];
  [-0.62, 0.62].forEach((x) => [-0.72, 0.72].forEach((z) => {
    const w = cyl(0.36, 0.36, 0.11, mat("#4a505c", 0.45), x, 0.36, z, g, 20);
    w.rotation.z = Math.PI / 2; wheels.push(w);
  }));
  // pegangan samping
  [-0.78, 0.78].forEach((x) => tube([[x, 1.18, -0.95], [x, 1.24, 0], [x, 1.18, 0.95]], 0.032, mat("#c8ccd4", 0.35), g, 12));
  return { group: g, wheels };
}

/** Rel melingkar elips keliling komplek + bantalan kayu.
 * segments[i] bisa dimunculkan bertahap (pop-in langkah 4). */
export function makeRelMelingkar(rx: number, rz: number, cz: number) {
  const g = new THREE.Group();
  const segments: THREE.Group[] = [];
  const N = 64;
  const pt = (a: number, off: number): [number, number, number] => {
    const x = Math.cos(a) * (rx + off), z = cz + Math.sin(a) * (rz + off * rz / rx);
    return [x, 0.1, z];
  };
  for (let i = 0; i < N; i++) {
    const seg = new THREE.Group(); g.add(seg); segments.push(seg);
    const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2, am = (a0 + a1) / 2;
    [-0.62, 0.62].forEach((off) => tube([pt(a0, off), pt(am, off), pt(a1, off)], 0.045, mat("#8a929e", 0.35), seg, 6));
    const [bx, , bz] = pt(am, 0);
    const bantalan = box(1.62, 0.09, 0.34, mat("#8a6242", 0.85), bx, 0.045, bz, seg);
    bantalan.rotation.y = -am + Math.PI / 2;
  }
  return { group: g, segments, pt };
}

/** Stasiun mini + peron (properti papan nama boleh, bukan caption). */
export function makeStasiunMini() {
  const g = new THREE.Group();
  box(7.5, 0.32, 1.7, mat("#e6d9bd", 0.9), 0, 0.16, 0, g);            // peron
  box(7.5, 0.1, 0.24, mat("#f2a541", 0.7), 0, 0.36, -0.72, g);        // garis aman peron
  [-3.3, 3.3].forEach((x) => cyl(0.07, 0.07, 2.6, mat("#57b2a8", 0.6), x, 1.6, 0.55, g, 10));
  const atap = box(7.8, 0.14, 2.1, mat("#2e9e8f", 0.65), 0, 2.95, 0.15, g);
  atap.rotation.x = 0.1;
  box(3.6, 0.62, 0.1, mat("#fdf6ec", 0.7), 0, 2.42, 0.62, g);         // papan nama properti
  [-2.4, 0, 2.4].forEach((x) => box(1.3, 0.12, 0.45, mat("#8a6242", 0.8), x, 0.62, 0.5, g));
  return g;
}

/** Ember tiket daun (objek berisi dari atas memutar). */
export function makeEmberTiket() {
  const g = new THREE.Group();
  cyl(0.42, 0.33, 0.55, mat("#e86a92", 0.6), 0, 0.28, 0, g, 20);
  const ring = mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 28), mat("#f2a7c3", 0.55), 0, 0.56, 0, g);
  ring.rotation.x = Math.PI / 2;
  for (let i = 0; i < 9; i++) {
    const daun = box(0.3, 0.03, 0.18, mat(i % 2 ? "#57b25e" : "#7ac74f", 0.8),
      Math.sin(i * 2.4) * 0.2, 0.58 + (i % 3) * 0.035, Math.cos(i * 2.4) * 0.2, g);
    daun.rotation.y = i * 0.9; daun.rotation.z = Math.sin(i) * 0.25;
  }
  return g;
}
