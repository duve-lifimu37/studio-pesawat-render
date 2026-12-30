// ============================================================
// PUSTAKA ASET BANGUNAN 3D — SKILL ADEGAN LAMARAN (sumber utama)
// File ini tinggal di ~/workspace/custom-skills/adegan_lamaran/assets/
// Untuk render GitHub, file disalin apa adanya ke
// studio-pesawat-github-render/src/studio/engine/assets-bangunan.ts
// (import relatif di bawah mengacu ke lokasi salinan itu).
// Semua bangunan dibangun dari KODE 3D, bervariasi warna/bentuk/gaya,
// terang enak ditonton, tanpa merah/kuning jenuh, dilarang tembus:
// pintu punya engsel sungguhan dan lorong/jalan masuk bebas halangan.
// ============================================================
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, mat, mesh, sph, texMat, tube } from "../original/util";
import { bubbleTree } from "./motor-rumah";
import { makeSekolahSMA } from "./sekolah-sma";

export interface VariasiBangunan {
  /** indeks gaya/palet warna 0,1,2,... (berputar) */
  gaya?: number;
  /** warna dinding utama (menimpa palet gaya) */
  warna?: string;
  /** warna aksen/atap */
  aksen?: string;
  /** skala keseluruhan */
  skala?: number;
}

export interface PintuEngsel {
  pivot: THREE.Group;
  /** k=0 tertutup rapat, k=1 terbuka ~105 derajat ke dalam */
  setOpen: (k: number) => void;
  lebar: number;
  tinggi: number;
}

export interface AsetBangunan {
  root: THREE.Group;
  update: (t: number) => void;
  pintu: PintuEngsel[];
}

const aset = (root: THREE.Group, update: (t: number) => void = () => {}, pintu: PintuEngsel[] = []): AsetBangunan =>
  ({ root, update, pintu });

const pick = <T,>(arr: T[], gaya = 0) => arr[((gaya % arr.length) + arr.length) % arr.length];

// ---------- material kaca & tekstur jendela ----------
export const kacaMat = (warna = "#a8d4ec") =>
  new THREE.MeshStandardMaterial({ color: warna, roughness: 0.12, metalness: 0.45, emissive: "#2a4a66", emissiveIntensity: 0.35 });

function teksturJendelaGedung(dinding: string, kaca: string, nyala: string, kolom = 8, baris = 10) {
  return canvasTex(512, 512, (c, W, H) => {
    c.fillStyle = dinding; c.fillRect(0, 0, W, H);
    const cw = W / kolom, ch = H / baris;
    let s = 12345;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let y = 0; y < baris; y++) for (let x = 0; x < kolom; x++) {
      const g = c.createLinearGradient(0, y * ch, 0, (y + 1) * ch);
      g.addColorStop(0, kaca); g.addColorStop(1, nyala);
      c.fillStyle = r() > 0.82 ? "#ffe9b8" : g;
      c.fillRect(x * cw + 5, y * ch + 6, cw - 10, ch - 12);
      c.fillStyle = "rgba(255,255,255,0.35)";
      c.fillRect(x * cw + 5, y * ch + 6, cw - 10, 5);
    }
  }, [1, 1]);
}

function teksturLantai(w1: string, w2: string, n = 8) {
  return canvasTex(512, 512, (c, W, H) => {
    const s = W / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      c.fillStyle = (x + y) % 2 ? w1 : w2;
      c.fillRect(x * s, y * s, s, s);
    }
  }, [6, 6]);
}

// ---------- pintu berengsel (bisa dibuka sungguhan) ----------
/** Pintu dengan pivot engsel di tepi kiri bukaan. Pasang pivot di
 *  (xKiriBukaan, 0, zDinding); panel menutup ke arah +X. setOpen memutar
 *  panel masuk ke ruangan (-Z) tanpa menembus kusen/dinding. */
export function makePintuEngsel(lebar = 1.05, tinggi = 2.3, warna = "#7a4a30", aksen = "#d8b040"): PintuEngsel {
  const pivot = new THREE.Group();
  const panel = new THREE.Group();
  panel.position.x = lebar / 2;
  pivot.add(panel);
  box(lebar, tinggi, 0.07, mat(warna, 0.55), 0, tinggi / 2, 0, panel);
  // panel hias timbul dua kotak + lis
  box(lebar * 0.68, tinggi * 0.34, 0.03, mat(warna, 0.45), 0, tinggi * 0.72, 0.045, panel);
  box(lebar * 0.68, tinggi * 0.34, 0.03, mat(warna, 0.45), 0, tinggi * 0.28, 0.045, panel);
  box(lebar * 0.68, tinggi * 0.34, 0.03, mat(warna, 0.45), 0, tinggi * 0.72, -0.045, panel);
  box(lebar * 0.68, tinggi * 0.34, 0.03, mat(warna, 0.45), 0, tinggi * 0.28, -0.045, panel);
  // gagang tuas emas di kedua sisi, menempel pas di panel
  [1, -1].forEach((s) => {
    cyl(0.035, 0.035, 0.05, mat(aksen, 0.3, undefined, 1, 0.7), lebar / 2 - 0.13, 1.05, s * 0.055, panel, 10).rotation.x = Math.PI / 2;
    const tuas = box(0.2, 0.035, 0.035, mat(aksen, 0.3, undefined, 1, 0.7), lebar / 2 - 0.22, 1.05, s * 0.09, panel);
    tuas.rotation.y = s * 0.15;
  });
  // engsel logam terlihat
  [0.35, tinggi - 0.35].forEach((y) => cyl(0.03, 0.03, 0.22, mat("#8a909c", 0.35, undefined, 1, 0.7), 0, y, 0, pivot, 8));
  return {
    pivot, lebar, tinggi,
    setOpen: (k: number) => { pivot.rotation.y = clamp(k) * 1.83; },
  };
}

/** Kusen + ambang untuk bukaan pintu di dinding setebal `tebal`. */
export function makeKusen(lebar: number, tinggi: number, warna = "#f4ecd8", tebal = 0.22) {
  const g = new THREE.Group();
  box(0.12, tinggi + 0.1, tebal + 0.06, mat(warna, 0.6), -lebar / 2 - 0.05, (tinggi + 0.1) / 2, 0, g);
  box(0.12, tinggi + 0.1, tebal + 0.06, mat(warna, 0.6), lebar / 2 + 0.05, (tinggi + 0.1) / 2, 0, g);
  box(lebar + 0.34, 0.14, tebal + 0.06, mat(warna, 0.6), 0, tinggi + 0.12, 0, g);
  return g;
}

// ---------- perabot reusable ----------
export function makeSofa(warna = "#3a6a8a", lebar = 2.2) {
  const g = new THREE.Group();
  const m = mat(warna, 0.9), m2 = mat(warna, 0.95);
  box(lebar, 0.42, 0.95, m, 0, 0.42, 0, g);
  box(lebar, 0.75, 0.24, m, 0, 0.85, -0.38, g);
  [-1, 1].forEach((s) => box(0.26, 0.62, 0.95, m, s * (lebar / 2 - 0.13), 0.68, 0, g));
  const n = Math.max(2, Math.round(lebar / 0.75));
  for (let i = 0; i < n; i++) {
    const x = -lebar / 2 + 0.42 + (i * (lebar - 0.84)) / Math.max(1, n - 1);
    const b = box(0.62, 0.16, 0.72, m2, x, 0.68, 0.06, g); b.rotation.x = -0.06;
    const sandar = box(0.6, 0.5, 0.16, m2, x, 0.98, -0.26, g); sandar.rotation.x = -0.16;
  }
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) =>
    cyl(0.035, 0.045, 0.22, mat("#5a4028", 0.5), sx * (lebar / 2 - 0.18), 0.11, sz * 0.36, g, 8)));
  return g;
}

export function makeMeja(w = 1.4, d = 0.8, h = 0.74, warna = "#8a5f3a") {
  const g = new THREE.Group();
  box(w, 0.07, d, mat(warna, 0.5), 0, h, 0, g);
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) =>
    box(0.07, h, 0.07, mat(warna, 0.6), sx * (w / 2 - 0.08), h / 2, sz * (d / 2 - 0.08), g)));
  return g;
}

export function makeKursi(warna = "#a8713a", sandaran = true) {
  const g = new THREE.Group();
  box(0.48, 0.07, 0.46, mat(warna, 0.6), 0, 0.46, 0, g);
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) =>
    cyl(0.028, 0.028, 0.46, mat("#5a4028", 0.5), sx * 0.19, 0.23, sz * 0.18, g, 8)));
  if (sandaran) {
    box(0.48, 0.55, 0.06, mat(warna, 0.6), 0, 0.82, -0.21, g);
    box(0.38, 0.34, 0.03, mat("#f0e4cc", 0.85), 0, 0.84, -0.17, g);
  }
  return g;
}

export function makeKursiKantor(warna = "#2e3a4a") {
  const g = new THREE.Group();
  box(0.55, 0.09, 0.52, mat(warna, 0.85), 0, 0.52, 0, g);
  const sandar = box(0.52, 0.72, 0.09, mat(warna, 0.85), 0, 1.02, -0.27, g);
  sandar.rotation.x = -0.1;
  cyl(0.04, 0.04, 0.42, mat("#8a909c", 0.35, undefined, 1, 0.7), 0, 0.28, 0, g, 10);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const kaki = box(0.34, 0.04, 0.06, mat("#3a3f48", 0.5), Math.sin(a) * 0.2, 0.07, Math.cos(a) * 0.2, g);
    kaki.rotation.y = a;
    sph(0.045, mat("#22262e", 0.5), Math.sin(a) * 0.36, 0.045, Math.cos(a) * 0.36, g, 8);
  }
  return g;
}

export function makeRanjang(seprei = "#7ab0d8", selimut = "#3a6a9a", lebar = 1.7) {
  const g = new THREE.Group();
  box(lebar, 0.32, 2.3, mat("#7a5230", 0.6), 0, 0.28, 0, g);
  box(lebar, 0.95, 0.14, mat("#7a5230", 0.6), 0, 0.75, -1.12, g);
  box(lebar - 0.1, 0.24, 2.18, mat("#f6f2e8", 0.95), 0, 0.55, 0, g);
  box(lebar - 0.06, 0.13, 1.5, mat(selimut, 0.95), 0, 0.66, 0.32, g);
  box(lebar - 0.06, 0.05, 0.34, mat(seprei, 0.95), 0, 0.71, -0.4, g);
  [-1, 1].forEach((s) => {
    const b = box(lebar / 2 - 0.22, 0.16, 0.44, mat("#ffffff", 0.95), s * (lebar / 4), 0.72, -0.82, g);
    b.rotation.x = -0.18;
  });
  return g;
}

export function makeLemari(warna = "#8a5f3a", w = 1.5, h = 2.3) {
  const g = new THREE.Group();
  box(w, h, 0.58, mat(warna, 0.55), 0, h / 2, 0, g);
  [-1, 1].forEach((s) => {
    box(w / 2 - 0.08, h - 0.18, 0.04, mat(warna, 0.45), s * w / 4, h / 2, 0.3, g);
    sph(0.04, mat("#d8b040", 0.3, undefined, 1, 0.7), s * 0.09, h / 2, 0.34, g, 8);
  });
  box(w + 0.1, 0.1, 0.64, mat(warna, 0.5), 0, h + 0.05, 0, g);
  return g;
}

const WARNA_BUKU = ["#5b9bd5", "#e88bb0", "#57b25e", "#e8b45a", "#8e6cc8", "#4ab0a8", "#d88a5a", "#7a9ac8"];
export function makeRakBuku(w = 1.6, h = 2.1, warna = "#7a5230", seed = 1) {
  const g = new THREE.Group();
  box(0.07, h, 0.36, mat(warna, 0.6), -w / 2, h / 2, 0, g);
  box(0.07, h, 0.36, mat(warna, 0.6), w / 2, h / 2, 0, g);
  box(w + 0.07, 0.07, 0.36, mat(warna, 0.6), 0, h, 0, g);
  box(w, h, 0.04, mat(warna, 0.8), 0, h / 2, -0.17, g);
  let s = seed * 977 + 13;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const tingkat = Math.floor(h / 0.52);
  for (let t = 0; t < tingkat; t++) {
    const y = 0.08 + t * 0.52;
    box(w, 0.05, 0.34, mat(warna, 0.6), 0, y, 0, g);
    let x = -w / 2 + 0.1;
    while (x < w / 2 - 0.16) {
      const bw = 0.05 + r() * 0.05, bh = 0.3 + r() * 0.13;
      if (r() > 0.12) box(bw, bh, 0.24, mat(WARNA_BUKU[Math.floor(r() * WARNA_BUKU.length)], 0.8), x + bw / 2, y + 0.03 + bh / 2, 0.02, g);
      x += bw + 0.012;
    }
  }
  return g;
}

export function makeLampuGantung(warna = "#e8c87a", skala = 1) {
  const g = new THREE.Group();
  cyl(0.02, 0.02, 0.7, mat("#8a7a4a", 0.4, undefined, 1, 0.6), 0, 0.35, 0, g, 8);
  sph(0.14, mat(warna, 0.3, "#ffdf9a", 1.6), 0, -0.05, 0, g, 14);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    tube([[0, 0.05, 0], [Math.sin(a) * 0.42, -0.12, Math.cos(a) * 0.42], [Math.sin(a) * 0.5, 0.08, Math.cos(a) * 0.5]],
      0.018, mat("#c8a85a", 0.35, undefined, 1, 0.7), g, 10);
    sph(0.055, mat("#fff2cc", 0.25, "#ffe9a8", 2), Math.sin(a) * 0.5, 0.16, Math.cos(a) * 0.5, g, 10);
    sph(0.035, mat("#e8f0f8", 0.15, "#cfe4ff", 0.8), Math.sin(a) * 0.34, -0.24, Math.cos(a) * 0.34, g, 8);
  }
  g.scale.setScalar(skala);
  return g;
}

export function makeTanamanPot(skala = 1, pot = "#b06a48") {
  const g = new THREE.Group();
  cyl(0.24, 0.17, 0.42, mat(pot, 0.85), 0, 0.21, 0, g, 14);
  cyl(0.26, 0.26, 0.08, mat(pot, 0.8), 0, 0.44, 0, g, 14);
  cyl(0.035, 0.05, 0.55, mat("#5a7a3a", 0.9), 0, 0.72, 0, g, 8);
  [[0, 1.25, 0, 0.42], [0.3, 1.05, 0.1, 0.3], [-0.3, 1.08, -0.08, 0.32], [0.08, 1.5, -0.12, 0.3], [-0.12, 1.45, 0.18, 0.28]]
    .forEach(([x, y, z, r]) => sph(r, mat("#4e9a4e", 0.95), x, y, z, g, 12));
  g.scale.setScalar(skala);
  return g;
}

export function makeLukisan(w = 1.3, h = 0.95, warna = "#7ab0d8", bingkai = "#c8a85a") {
  const g = new THREE.Group();
  box(w + 0.12, h + 0.12, 0.06, mat(bingkai, 0.4, undefined, 1, 0.5), 0, 0, 0, g);
  const tex = canvasTex(256, 192, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, warna); gr.addColorStop(1, "#eaf4e2");
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = "#fff3c8"; c.beginPath(); c.arc(W * 0.78, H * 0.26, 22, 0, 7); c.fill();
    c.fillStyle = "#5a9a5e";
    c.beginPath(); c.moveTo(0, H); c.quadraticCurveTo(W * 0.3, H * 0.45, W * 0.62, H); c.fill();
    c.fillStyle = "#47854e";
    c.beginPath(); c.moveTo(W * 0.35, H); c.quadraticCurveTo(W * 0.72, H * 0.5, W, H); c.fill();
  });
  const p = mesh(new THREE.PlaneGeometry(w, h), texMat(tex, 0.7), 0, 0, 0.04, g, false);
  void p;
  return g;
}

export function makeKarpet(w = 3.4, d = 2.4, warna = "#7a4a6a", aksen = "#e8d8b8") {
  const g = new THREE.Group();
  const tex = canvasTex(256, 192, (c, W, H) => {
    c.fillStyle = warna; c.fillRect(0, 0, W, H);
    c.strokeStyle = aksen; c.lineWidth = 7; c.strokeRect(14, 14, W - 28, H - 28);
    c.lineWidth = 3; c.strokeRect(30, 30, W - 60, H - 60);
    c.fillStyle = aksen;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
      const x = 52 + i * 38, y = 48 + j * 48;
      c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x + 13, y); c.lineTo(x, y + 13); c.lineTo(x - 13, y); c.fill();
    }
  });
  const p = mesh(new THREE.PlaneGeometry(w, d), texMat(tex, 0.98), 0, 0.015, 0, g, false);
  p.rotation.x = -Math.PI / 2;
  return g;
}

/** Mobil kota sederhana rapi untuk parkiran (menghadap +X). */
export function makeMobil(warna = "#4a7ab8") {
  const g = new THREE.Group();
  const cat = mat(warna, 0.32, undefined, 1, 0.35);
  const bodi = box(3.6, 0.62, 1.62, cat, 0, 0.62, 0, g);
  void bodi;
  box(3.7, 0.3, 1.66, cat, 0, 0.42, 0, g);
  const kabin = box(1.9, 0.58, 1.46, kacaMat("#9fd0ea"), -0.12, 1.18, 0, g);
  void kabin;
  box(2.0, 0.09, 1.52, cat, -0.12, 1.5, 0, g);
  [-1.18, 1.18].forEach((x) => [-0.78, 0.78].forEach((z) => {
    const roda = cyl(0.34, 0.34, 0.24, mat("#22262e", 0.85), x, 0.34, z, g, 18);
    roda.rotation.x = Math.PI / 2;
    const velg = cyl(0.17, 0.17, 0.26, mat("#c8ccd6", 0.3, undefined, 1, 0.7), x, 0.34, z, g, 12);
    velg.rotation.x = Math.PI / 2;
  }));
  [-0.55, 0.55].forEach((z) => {
    sph(0.11, mat("#fff2cc", 0.25, "#ffe9a8", 1.4), 1.83, 0.66, z, g, 10).scale.x = 0.5;
    box(0.05, 0.12, 0.34, mat("#c85a5a", 0.4, "#a83a3a", 0.5), -1.84, 0.68, z, g);
  });
  box(0.06, 0.22, 1.1, mat("#2e3238", 0.5), 1.86, 0.5, 0, g);
  return g;
}

/** Parkiran luas bergaris rapi + mobil berwarna beda-beda. */
export function makeParkiran(lebar = 16, baris = 2, seed = 3) {
  const g = new THREE.Group();
  const aspal = mesh(new THREE.PlaneGeometry(lebar, baris * 5.6 + 2), mat("#5c6068", 0.95), 0, 0.01, 0, g, false);
  aspal.rotation.x = -Math.PI / 2;
  const warnaMobil = ["#4a7ab8", "#e8e4da", "#3a3f48", "#7ab0a0", "#c88a6a", "#8a6ab8", "#5a9a6a", "#d8d2c4"];
  let s = seed * 331 + 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let b = 0; b < baris; b++) {
    const z = -((baris - 1) * 5.6) / 2 + b * 5.6;
    for (let x = -lebar / 2 + 1.4; x < lebar / 2 - 1; x += 2.8) {
      box(0.12, 0.02, 4.6, mat("#f4ecd2", 0.8), x - 1.4, 0.03, z, g);
      if (r() > 0.22) {
        const mobil = makeMobil(warnaMobil[Math.floor(r() * warnaMobil.length)]);
        mobil.position.set(x, 0, z + (b % 2 ? 0.1 : -0.1));
        mobil.rotation.y = Math.PI / 2 + (b % 2 ? Math.PI : 0);
        g.add(mobil);
      }
    }
  }
  return g;
}

/** Dinding interior terbuka depan (dollhouse): lantai, dinding belakang
 *  + samping pendek, plafon sebagian, jendela terang di belakang. */
export function makeRuang(w = 10, h = 4.2, d = 6, dinding = "#f2ead8", lantai1 = "#e2d4b8", lantai2 = "#d4c2a2") {
  const g = new THREE.Group();
  const lantai = mesh(new THREE.PlaneGeometry(w, d), texMat(teksturLantai(lantai1, lantai2), 0.9), 0, 0, 0, g, false);
  lantai.rotation.x = -Math.PI / 2;
  box(w, h, 0.22, mat(dinding, 0.92), 0, h / 2, -d / 2, g);
  [-1, 1].forEach((s) => box(0.22, h, d * 0.55, mat(dinding, 0.92), s * w / 2, h / 2, -d / 2 + d * 0.275, g));
  box(w, 0.18, d * 0.5, mat("#faf6ec", 0.9), 0, h, -d / 4, g);
  box(w, 0.16, 0.1, mat("#ffffff", 0.7), 0, 0.08, -d / 2 + 0.16, g);
  return g;
}

export function makeJendelaDinding(w = 1.6, h = 1.9, tirai = "#7ab0d8") {
  const g = new THREE.Group();
  box(w + 0.16, h + 0.16, 0.1, mat("#ffffff", 0.6), 0, 0, 0, g);
  box(w, h, 0.12, kacaMat("#bfe2f6"), 0, 0, 0.01, g);
  box(0.06, h, 0.14, mat("#ffffff", 0.6), 0, 0, 0.02, g);
  box(w, 0.06, 0.14, mat("#ffffff", 0.6), 0, 0, 0.02, g);
  [-1, 1].forEach((s) => {
    const t = box(0.34, h + 0.25, 0.08, mat(tirai, 0.95), s * (w / 2 + 0.1), 0.02, 0.09, g);
    t.rotation.z = s * 0.04;
  });
  cyl(0.03, 0.03, w + 0.7, mat("#c8a85a", 0.4, undefined, 1, 0.6), 0, h / 2 + 0.22, 0.1, g, 8).rotation.z = Math.PI / 2;
  return g;
}

// ============================================================
// 1) SEKOLAH SMA — eksterior memakai makeSekolahSMA() yang sudah ada
//    (patokan gedung krem-biru), ditambah interior kelas/perpus/kantin.
// ============================================================
export function makeSekolah(v: VariasiBangunan = {}): AsetBangunan {
  const s = makeSekolahSMA();
  const root = new THREE.Group();
  root.add(s.root);
  if (v.skala) root.scale.setScalar(v.skala);
  return aset(root, s.update);
}

export function makeInteriorKelas(gaya = 0): AsetBangunan {
  const palet = [
    { dinding: "#f2ead8", aksen: "#5b9bd5" },
    { dinding: "#e8f2e4", aksen: "#57a86a" },
    { dinding: "#f6ecdd", aksen: "#c88a5a" },
  ];
  const p = pick(palet, gaya);
  const g = new THREE.Group();
  g.add(makeRuang(10.5, 4.2, 6.4, p.dinding));
  // papan tulis besar + bingkai + tulisan garis kapur (bukan teks adegan)
  box(4.6, 1.9, 0.1, mat("#8a5f3a", 0.6), -1.2, 2.35, -3.05, g);
  box(4.35, 1.68, 0.12, mat("#2e5a4a", 0.85), -1.2, 2.35, -3.04, g);
  for (let i = 0; i < 4; i++) box(2.6 - i * 0.35, 0.05, 0.02, mat("#eaf4ee", 0.9), -1.9, 2.85 - i * 0.34, -2.96, g);
  box(0.5, 0.5, 0.02, mat("#eaf4ee", 0.9), 0.35, 2.5, -2.96, g);
  // jam dinding + poster warna (tanpa tulisan)
  const jam = cyl(0.34, 0.34, 0.07, mat("#ffffff", 0.5), 2.6, 3.35, -3.05, g, 24);
  jam.rotation.x = Math.PI / 2;
  box(0.04, 0.24, 0.02, mat("#2e3238"), 2.6, 3.45, -3.0, g);
  const jarum = box(0.035, 0.19, 0.02, mat("#2e3238"), 2.68, 3.3, -3.0, g); jarum.rotation.z = -0.9;
  [3.9, -4.35].forEach((x, i) => {
    const luk = makeLukisan(1.0, 1.3, i ? "#8ec8a8" : "#7ab0d8", "#ffffff");
    luk.position.set(x, 2.4, -3.05); g.add(luk);
  });
  // jendela kanan terang
  [-2.6, 0.2].forEach((x) => {
    const j = makeJendelaDinding(1.5, 1.9, p.aksen);
    j.position.set(x + 4.6, 2.45, -3.08); j.scale.setScalar(0.85); g.add(j);
  });
  // meja guru + kursi + buku + vas bunga
  const mg = makeMeja(1.7, 0.8, 0.76, "#8a5f3a"); mg.position.set(-1.2, 0, -1.9); g.add(mg);
  const kg = makeKursiKantor("#3a5a7a"); kg.position.set(-1.2, 0, -2.55); g.add(kg);
  box(0.34, 0.07, 0.26, mat("#5b9bd5", 0.8), -1.65, 0.83, -1.9, g);
  box(0.3, 0.06, 0.24, mat("#e88bb0", 0.8), -1.62, 0.9, -1.88, g);
  cyl(0.07, 0.09, 0.22, mat("#7ab0d8", 0.4), -0.62, 0.9, -1.95, g, 12);
  sph(0.11, mat("#e88bb0", 0.9), -0.62, 1.12, -1.95, g, 10);
  sph(0.09, mat("#f2c8d8", 0.9), -0.5, 1.05, -1.88, g, 10);
  // barisan meja-kursi siswa (jalan tengah bebas)
  const warnaMeja = ["#d8b88a", "#c8d8e8", "#e8d0b8"];
  for (let baris = 0; baris < 3; baris++) for (let kolom = 0; kolom < 4; kolom++) {
    const x = -3.6 + kolom * 2.35 + (kolom > 1 ? 0.5 : 0);
    const z = -0.55 + baris * 1.45;
    const meja = makeMeja(1.15, 0.62, 0.72, warnaMeja[(baris + kolom) % 3]);
    meja.position.set(x, 0, z); g.add(meja);
    [-0.3, 0.3].forEach((dx) => {
      const kursi = makeKursi(p.aksen);
      kursi.position.set(x + dx, 0, z + 0.58); kursi.rotation.y = Math.PI; g.add(kursi);
    });
    box(0.3, 0.05, 0.22, mat(WARNA_BUKU[(baris * 4 + kolom) % WARNA_BUKU.length], 0.8), x - 0.25, 0.78, z, g);
    cyl(0.05, 0.05, 0.2, mat("#7ab0d8", 0.4), x + 0.38, 0.85, z - 0.12, g, 10);
  }
  const rak = makeRakBuku(1.5, 2.0, "#8a5f3a", gaya + 2);
  rak.position.set(-4.55, 0, -2.2); rak.rotation.y = Math.PI / 2; g.add(rak);
  const pot = makeTanamanPot(0.9); pot.position.set(4.6, 0, -2.5); g.add(pot);
  return aset(g);
}

export function makeInteriorPerpustakaan(gaya = 0): AsetBangunan {
  const g = new THREE.Group();
  g.add(makeRuang(10.5, 4.4, 6.4, pick(["#f2ead8", "#eaf0e6", "#f6eedd"], gaya), "#d8c8a8", "#cbb894"));
  for (let i = 0; i < 4; i++) {
    const rak = makeRakBuku(1.9, 2.9, pick(["#7a5230", "#5a6a7a", "#8a6a48"], gaya + i), i + gaya * 3 + 1);
    rak.position.set(-3.9 + i * 2.6, 0, -2.75); g.add(rak);
  }
  [-3.4, 3.4].forEach((x, i) => {
    const rak = makeRakBuku(2.4, 2.2, "#7a5230", i + 7);
    rak.position.set(x, 0, -0.4); rak.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; g.add(rak);
  });
  // meja baca panjang + lampu baca + kursi
  [-1.6, 1.6].forEach((x) => {
    const meja = makeMeja(2.6, 1.0, 0.76, "#8a5f3a"); meja.position.set(x, 0, 1.15); g.add(meja);
    [-0.85, 0, 0.85].forEach((dx) => {
      const k1 = makeKursi("#5a7a9a"); k1.position.set(x + dx, 0, 1.95); k1.rotation.y = Math.PI; g.add(k1);
      const k2 = makeKursi("#5a7a9a"); k2.position.set(x + dx, 0, 0.35); g.add(k2);
      box(0.36, 0.05, 0.27, mat(WARNA_BUKU[Math.abs(Math.round(dx * 10)) % WARNA_BUKU.length], 0.8), x + dx, 0.82, 1.15, g);
    });
    cyl(0.03, 0.05, 0.42, mat("#3a5a4a", 0.5), x, 1.0, 1.15, g, 8);
    mesh(new THREE.ConeGeometry(0.2, 0.22, 16, 1, true), mat("#3a7a5a", 0.6, "#ffe9a8", 0.7), x, 1.28, 1.15, g);
  });
  const sofa = makeSofa("#7a9a6a", 2.0); sofa.position.set(0, 0, 2.9); sofa.rotation.y = Math.PI; g.add(sofa);
  const karpet = makeKarpet(3.6, 1.6, "#5a6a8a"); karpet.position.set(0, 0, 2.2); g.add(karpet);
  return aset(g);
}

export function makeInteriorKantin(gaya = 0): AsetBangunan {
  const aksen = pick(["#5b9bd5", "#57a86a", "#e0a05a"], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(10.5, 4.0, 6.4, "#f6efe0"));
  // gerai makanan: counter + etalase kaca + menu warna (tanpa tulisan) + panci
  [-3.1, 0, 3.1].forEach((x, i) => {
    box(2.7, 1.05, 0.9, mat(pick(["#a8713a", "#7a9a6a", "#5a7a9a"], i + gaya), 0.6), x, 0.53, -2.35, g);
    box(2.7, 0.08, 0.95, mat("#f4ecd8", 0.5), x, 1.09, -2.35, g);
    box(2.3, 0.62, 0.55, kacaMat("#cfe8f6"), x, 1.44, -2.5, g);
    for (let k = 0; k < 4; k++)
      sph(0.13, mat(WARNA_BUKU[(i + k) % WARNA_BUKU.length], 0.85), x - 0.8 + k * 0.52, 1.28, -2.5, g, 10).scale.y = 0.65;
    box(2.4, 0.75, 0.07, mat(aksen, 0.7), x, 2.85, -3.05, g);
    for (let k = 0; k < 3; k++) box(1.9 - k * 0.4, 0.09, 0.02, mat("#ffffff", 0.85), x - 0.15, 3.05 - k * 0.22, -3.0, g);
    cyl(0.24, 0.24, 0.3, mat("#b8c0cc", 0.3, undefined, 1, 0.7), x + 1.05, 1.28, -2.2, g, 16);
    cyl(0.25, 0.25, 0.05, mat("#8a909c", 0.35, undefined, 1, 0.7), x + 1.05, 1.45, -2.2, g, 16);
  });
  // meja-kursi makan warna ceria
  const warnaKursi = ["#e88bb0", "#5b9bd5", "#57b25e", "#e8b45a"];
  for (let i = 0; i < 6; i++) {
    const x = -3.9 + (i % 3) * 3.9, z = -0.5 + Math.floor(i / 3) * 2.3;
    cyl(0.62, 0.62, 0.07, mat("#f4ecd8", 0.5), x, 0.74, z, g, 20);
    cyl(0.06, 0.08, 0.72, mat("#8a909c", 0.4, undefined, 1, 0.6), x, 0.37, z, g, 10);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.4;
      const kursi = makeKursi(warnaKursi[(i + k) % 4]);
      kursi.position.set(x + Math.sin(a) * 0.95, 0, z + Math.cos(a) * 0.95);
      kursi.rotation.y = a + Math.PI; g.add(kursi);
    }
    cyl(0.16, 0.12, 0.06, mat("#ffffff", 0.4), x - 0.25, 0.8, z + 0.15, g, 14);
    cyl(0.16, 0.12, 0.06, mat("#ffffff", 0.4), x + 0.28, 0.8, z - 0.12, g, 14);
    cyl(0.05, 0.04, 0.16, mat("#e88a5a", 0.4), x + 0.05, 0.85, z + 0.3, g, 10);
  }
  return aset(g);
}

// ============================================================
// 2) RUMAH MEWAH + INTERIOR MEGAH
// ============================================================
const PALET_RUMAH = [
  { dinding: "#f4ecd8", aksen: "#8a6a48", atap: "#7a5a48", pintu: "#5a3d28" },
  { dinding: "#eef0ea", aksen: "#4a5a6a", atap: "#4e5a68", pintu: "#33404e" },
  { dinding: "#f6e8d8", aksen: "#9a7a5a", atap: "#96685a", pintu: "#6a4434" },
];

export function makeRumahMewah(v: VariasiBangunan = {}): AsetBangunan {
  const p = pick(PALET_RUMAH, v.gaya ?? 0);
  const dinding = v.warna ?? p.dinding, aksen = v.aksen ?? p.aksen;
  const g = new THREE.Group();
  // halaman rumput + jalan masuk paving + kolam samping
  const rumput = mesh(new THREE.PlaneGeometry(34, 26), mat("#69b45e", 0.95), 0, -0.03, 2, g, false);
  rumput.rotation.x = -Math.PI / 2;
  const jalan = mesh(new THREE.PlaneGeometry(3.6, 13), texMat(teksturLantai("#ddd0b4", "#cfc0a0"), 0.95), 0, 0.01, 4.5, g, false);
  jalan.rotation.x = -Math.PI / 2;
  // badan rumah 2 lantai
  const b = new THREE.Group(); b.position.z = -3.4; g.add(b);
  box(12.5, 3.4, 6, mat(dinding, 0.85), 0, 1.7, 0, b);
  box(12.5, 3.1, 6, mat(dinding, 0.85), 0, 4.95, 0, b);
  box(12.9, 0.3, 6.4, mat(aksen, 0.6), 0, 3.5, 0, b);
  box(12.9, 0.34, 6.4, mat(aksen, 0.6), 0, 6.6, 0, b);
  // atap perisai (limasan) bertingkat
  const atap1 = mesh(new THREE.ConeGeometry(8.6, 2.5, 4), mat(p.atap, 0.85), 0, 8.0, 0, b);
  atap1.rotation.y = Math.PI / 4; atap1.scale.set(1.06, 1, 0.62);
  box(3.2, 0.28, 1.1, mat(p.atap, 0.85), 0, 9.3, 0, b);
  // sayap garasi kanan + balkon kiri
  box(4.4, 2.9, 5.4, mat(dinding, 0.85), 8.2, 1.45, 0.2, b);
  const atapG = mesh(new THREE.ConeGeometry(3.6, 1.5, 4), mat(p.atap, 0.85), 8.2, 3.65, 0.2, b);
  atapG.rotation.y = Math.PI / 4; atapG.scale.set(1, 1, 0.95);
  box(3.4, 2.3, 0.14, mat("#e8e2d2", 0.6), 8.2, 1.15, 2.95, b);
  for (let i = 0; i < 4; i++) box(3.4, 0.06, 0.05, mat("#b8b0a0", 0.6), 8.2, 0.5 + i * 0.55, 3.03, b);
  // portico megah: 4 pilar tinggi + segitiga pedimen + tangga masuk
  [-2.7, -0.9, 0.9, 2.7].forEach((x) => {
    cyl(0.3, 0.34, 6.2, mat("#fbf7ec", 0.55), x, 3.1, 4.1, b, 16);
    box(0.85, 0.32, 0.85, mat(aksen, 0.6), x, 6.35, 4.1, b);
    box(0.85, 0.3, 0.85, mat(aksen, 0.6), x, 0.15, 4.1, b);
  });
  box(7.4, 0.4, 2.2, mat("#fbf7ec", 0.6), 0, 6.65, 3.7, b);
  const ped = mesh(new THREE.ExtrudeGeometry(
    new THREE.Shape([new THREE.Vector2(-3.7, 0), new THREE.Vector2(3.7, 0), new THREE.Vector2(0, 1.5)]),
    { depth: 0.5, bevelEnabled: false }), mat(dinding, 0.8), 0, 6.85, 4.35, b);
  void ped;
  const lambang = cyl(0.4, 0.4, 0.1, mat("#c8a85a", 0.35, undefined, 1, 0.6), 0, 7.35, 4.9, b, 20);
  lambang.rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) box(5.6 - i * 0.7, 0.18, 0.62, mat("#e8dfc8", 0.8), 0, 0.09 + i * 0.17, 5.15 - i * 0.55, b);
  // pintu utama ganda kayu + kaca samping (pintu kanan bisa dibuka)
  box(2.5, 3.1, 0.18, mat("#fbf7ec", 0.6), 0, 2.05, 3.02, b);
  const pintuKiri = makePintuEngsel(0.92, 2.85, p.pintu);
  pintuKiri.pivot.position.set(-0.95, 0.52, 3.12); pintuKiri.pivot.rotation.y = Math.PI; b.add(pintuKiri.pivot);
  const pintuKanan = makePintuEngsel(0.92, 2.85, p.pintu);
  pintuKanan.pivot.position.set(0.03, 0.52, 3.12); b.add(pintuKanan.pivot);
  // jendela besar dua lantai, lampu hangat dari dalam
  const jendela = (x: number, y: number, w = 1.7, h = 2.0) => {
    box(w + 0.2, h + 0.2, 0.12, mat("#fbf7ec", 0.6), x, y, 3.02, b);
    box(w, h, 0.14, new THREE.MeshStandardMaterial({ color: "#ffe2b0", roughness: 0.2, emissive: "#e8a85a", emissiveIntensity: 0.55 }), x, y, 3.04, b);
    box(0.07, h, 0.16, mat("#fbf7ec", 0.6), x, y, 3.05, b);
    box(w, 0.07, 0.16, mat("#fbf7ec", 0.6), x, y, 3.05, b);
  };
  [-5.1, -3.6, 3.6, 5.1].forEach((x) => { jendela(x, 1.95); jendela(x, 5.05, 1.5, 1.8); });
  jendela(0, 5.15, 2.2, 1.9);
  // balkon lantai 2 dengan pagar besi
  box(8.6, 0.18, 1.15, mat("#e8dfc8", 0.75), 0, 3.62, 3.55, b);
  for (let x = -4.15; x <= 4.16; x += 0.42) cyl(0.028, 0.028, 0.85, mat("#3a3f48", 0.5), x, 4.12, 4.05, b, 6);
  box(8.6, 0.07, 0.09, mat("#3a3f48", 0.5), 0, 4.58, 4.05, b);
  // kolam renang + dek kayu kiri, taman bunga, pohon, lampu taman
  const kolam = new THREE.Group(); kolam.position.set(-9.6, 0, 1.6); g.add(kolam);
  box(5.6, 0.5, 8.4, mat("#d8cbb2", 0.9), 0, 0.25, 0, kolam);
  const air = mesh(new THREE.PlaneGeometry(4.7, 7.5),
    new THREE.MeshStandardMaterial({ color: "#4ab8d8", roughness: 0.1, metalness: 0.3, emissive: "#1a6a8a", emissiveIntensity: 0.4 }),
    0, 0.52, 0, kolam, false);
  air.rotation.x = -Math.PI / 2;
  box(0.5, 0.08, 1.6, mat("#e8f0f4", 0.4), 0, 0.62, -4.6, kolam);
  [-2.2, 2.2].forEach((x) => {
    cyl(0.05, 0.05, 2.1, mat("#f4ecd8", 0.6), x, 1.05, 4.9, kolam, 8);
    mesh(new THREE.ConeGeometry(1.25, 0.55, 12), mat("#e8f0e4", 0.9), x, 2.25, 4.9, kolam);
    box(0.65, 0.16, 1.7, mat("#f4ecd8", 0.85), x, 0.42, 4.9, kolam);
  });
  [[-7.5, 6.5], [7.8, 5.5], [-13, -2], [13.5, 0], [5.5, 8.5]].forEach(([x, z], i) => {
    const pohon = bubbleTree(1.35, i + 3); pohon.position.set(x, 0, z); g.add(pohon);
  });
  [-3.4, 3.4].forEach((x) => {
    box(2.6, 0.4, 1.1, mat("#7a5a48", 0.9), x, 0.2, 7.6, g);
    for (let i = 0; i < 9; i++)
      sph(0.17, mat(["#e88bb0", "#f2c8d8", "#b8d88a", "#e8b45a"][i % 4], 0.95), x - 1.05 + (i % 5) * 0.52, 0.55, 7.6 + (i > 4 ? 0.28 : -0.28), g, 10);
    cyl(0.045, 0.045, 1.7, mat("#3a3f48", 0.5), x * 1.45, 0.85, 5.6, g, 8);
    sph(0.17, mat("#fff2cc", 0.3, "#ffe9a8", 1.8), x * 1.45, 1.82, 5.6, g, 12);
  });
  // pagar + gerbang besi depan (terbuka, jalan masuk bebas)
  [-1, 1].forEach((s) => {
    for (let x = 2.6; x < 15; x += 0.55) cyl(0.03, 0.03, 1.5, mat("#3a4a42", 0.55), s * x, 0.75, 10.6, g, 6);
    box(12.6, 0.07, 0.07, mat("#3a4a42", 0.55), s * 8.7, 1.48, 10.6, g);
    box(0.62, 2.1, 0.62, mat(dinding, 0.8), s * 2.25, 1.05, 10.6, g);
    sph(0.3, mat("#fff2cc", 0.3, "#ffe9a8", 1.6), s * 2.25, 2.38, 10.6, g, 14);
  });
  const mobil = makeMobil(pick(["#3a3f48", "#e8e4da", "#4a6a8a"], v.gaya ?? 0));
  mobil.position.set(5.6, 0, 3.4); mobil.rotation.y = -Math.PI / 2; g.add(mobil);
  if (v.skala) g.scale.setScalar(v.skala);
  return aset(g, () => {}, [pintuKanan]);
}

/** Interior ruang tamu megah: plafon tinggi, tangga melengkung, chandelier. */
export function makeInteriorMewah(gaya = 0): AsetBangunan {
  const p = pick([
    { dinding: "#f4ecd8", sofa: "#5a7a9a", karpet: "#6a4a6a", aksen: "#c8a85a" },
    { dinding: "#eef0ea", sofa: "#7a9a7a", karpet: "#4a5a6a", aksen: "#b8c0cc" },
    { dinding: "#f6ecdd", sofa: "#a87a6a", karpet: "#7a5a48", aksen: "#d8b878" },
  ], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(12, 6.4, 7.5, p.dinding, "#e8dcc2", "#dcc9a8"));
  // pilar dalam + balok plafon + chandelier besar
  [-4.6, 4.6].forEach((x) => {
    cyl(0.32, 0.36, 6.4, mat("#fbf7ec", 0.55), x, 3.2, -1.2, g, 16);
    box(0.9, 0.3, 0.9, mat(p.aksen, 0.5, undefined, 1, 0.4), x, 6.15, -1.2, g);
  });
  const chand = makeLampuGantung("#e8c87a", 1.9); chand.position.set(-0.6, 5.55, -0.6); g.add(chand);
  // jendela raksasa belakang dengan tirai
  [-3.4, 0.4].forEach((x) => {
    const j = makeJendelaDinding(2.3, 3.6, "#c8b8d8");
    j.position.set(x, 3.1, -3.62); g.add(j);
  });
  // tangga megah melengkung di kanan: anak tangga + pagar + karpet tangga
  const tangga = new THREE.Group(); tangga.position.set(3.1, 0, -2.9); g.add(tangga);
  for (let i = 0; i < 11; i++) {
    const t = i / 10, a = -0.5 + t * 1.5;
    const x = Math.sin(a) * 2.5, z = 2.6 - t * 2.2 + Math.cos(a) * 0.4;
    const anak = box(1.7, 0.16, 0.62, mat("#e8dfc8", 0.65), x, 0.22 + i * 0.34, z, tangga);
    anak.rotation.y = -a * 0.55;
    const karpetT = box(1.05, 0.05, 0.58, mat(p.karpet, 0.95), x, 0.33 + i * 0.34, z, tangga);
    karpetT.rotation.y = -a * 0.55;
    cyl(0.03, 0.03, 0.85, mat("#3a3f48", 0.5), x - 0.78, 0.65 + i * 0.34, z, tangga, 6);
  }
  tube([[ -1.9, 1.25, 2.75], [-0.6, 2.4, 1.9], [0.7, 3.6, 1.0], [1.75, 4.75, 0.55]],
    0.05, mat(p.aksen, 0.4, undefined, 1, 0.5), tangga, 24);
  box(3.4, 0.2, 1.6, mat("#e8dfc8", 0.7), 4.15, 4.05, -3.0, g); // bordes atas
  // set sofa mewah + meja marmer + karpet besar + perapian hias
  const karpet = makeKarpet(5.2, 3.6, p.karpet); karpet.position.set(-1.1, 0, 0.7); g.add(karpet);
  const sofa = makeSofa(p.sofa, 3.1); sofa.position.set(-1.1, 0, -0.75); g.add(sofa);
  [-3.35, 1.15].forEach((x) => {
    const kursi = makeSofa(p.sofa, 1.25);
    kursi.position.set(x, 0, 0.75); kursi.rotation.y = x < -1 ? Math.PI / 2 : -Math.PI / 2; g.add(kursi);
  });
  box(1.7, 0.12, 0.95, mat("#f4f0e8", 0.25, undefined, 1, 0.2), -1.1, 0.5, 0.75, g);
  box(1.45, 0.42, 0.7, mat(p.aksen, 0.4, undefined, 1, 0.5), -1.1, 0.24, 0.75, g);
  cyl(0.09, 0.12, 0.34, mat("#7ab0d8", 0.3), -1.5, 0.73, 0.75, g, 12);
  sph(0.17, mat("#e88bb0", 0.9), -1.5, 1.02, 0.75, g, 12);
  sph(0.13, mat("#f2c8d8", 0.9), -1.32, 0.95, 0.85, g, 10);
  box(0.44, 0.06, 0.32, mat("#5a4a6a", 0.8), -0.62, 0.59, 0.8, g);
  // perapian + lukisan besar di kiri
  box(1.9, 1.7, 0.5, mat("#e8dfc8", 0.7), -5.15, 0.85, -1.6, g);
  box(1.15, 1.0, 0.54, mat("#3a3230", 0.9), -5.15, 0.62, -1.58, g);
  const api = sph(0.34, mat("#f2a85a", 0.6, "#e87a2a", 2.2), -5.15, 0.45, -1.35, g, 12);
  api.scale.set(1.25, 0.85, 0.6);
  box(2.15, 0.14, 0.66, mat(p.aksen, 0.45, undefined, 1, 0.4), -5.15, 1.78, -1.6, g);
  const luk = makeLukisan(1.7, 1.25, "#7ab0d8"); luk.position.set(-5.15, 2.85, -1.82); g.add(luk);
  const piano = new THREE.Group(); piano.position.set(1.9, 0, 2.15); piano.rotation.y = -0.5; g.add(piano);
  box(1.5, 0.32, 1.15, mat("#22222a", 0.3, undefined, 1, 0.4), 0, 0.78, 0, piano);
  box(1.35, 0.07, 0.34, mat("#f6f2e8", 0.5), 0, 0.72, 0.68, piano);
  const tutup = box(1.45, 0.06, 1.05, mat("#22222a", 0.3), -0.1, 1.28, -0.25, piano); tutup.rotation.z = 0.42;
  [[-0.62, 0.45], [0.62, 0.45], [0.55, -0.45]].forEach(([x, z]) =>
    cyl(0.05, 0.06, 0.66, mat("#22222a", 0.4), x, 0.33, z, piano, 8));
  const pot1 = makeTanamanPot(1.25); pot1.position.set(-5.2, 0, 1.6); g.add(pot1);
  const pot2 = makeTanamanPot(1.05, "#8a9a7a"); pot2.position.set(5.3, 0, 1.9); g.add(pot2);
  return aset(g, (t) => { api.scale.y = 0.85 + Math.sin(t * 7) * 0.1; });
}

export function makeInteriorDapurMewah(gaya = 0): AsetBangunan {
  const kabinet = pick(["#3a5a6a", "#5a7a5a", "#7a6a8a"], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(10.5, 4.2, 6.4, "#f4eee0", "#e8e0cc", "#ddd0b4"));
  // kabinet bawah + atas sepanjang dinding, kompor, oven, kulkas besar
  box(7.6, 0.92, 0.78, mat(kabinet, 0.55), -0.9, 0.46, -2.75, g);
  box(7.8, 0.09, 0.86, mat("#f4f0e8", 0.3, undefined, 1, 0.2), -0.9, 0.97, -2.75, g);
  box(5.6, 1.05, 0.5, mat(kabinet, 0.55), -1.9, 3.05, -2.95, g);
  for (let i = 0; i < 5; i++) box(0.05, 0.5, 0.04, mat("#d8b040", 0.35, undefined, 1, 0.6), -3.9 + i * 1.35, 0.55, -2.34, g);
  box(1.05, 0.06, 0.68, mat("#22262e", 0.4), -2.6, 1.04, -2.75, g);
  [-0.26, 0.26].forEach((dx) => [-0.17, 0.17].forEach((dz) =>
    cyl(0.13, 0.13, 0.03, mat("#3a3f48", 0.5), -2.6 + dx, 1.08, -2.75 + dz, g, 16)));
  cyl(0.19, 0.19, 0.2, mat("#b8c0cc", 0.3, undefined, 1, 0.7), -2.86, 1.2, -2.92, g, 16);
  box(0.95, 0.75, 0.06, mat("#2e3238", 0.35, undefined, 1, 0.4), -2.6, 0.5, -2.34, g);
  box(1.25, 2.25, 0.85, mat("#c8ccd6", 0.3, undefined, 1, 0.65), 3.55, 1.13, -2.7, g);
  box(0.05, 1.5, 0.05, mat("#8a909c", 0.35, undefined, 1, 0.7), 3.32, 1.25, -2.24, g);
  box(0.05, 1.5, 0.05, mat("#8a909c", 0.35, undefined, 1, 0.7), 3.78, 1.25, -2.24, g);
  // wastafel + keran melengkung
  box(0.95, 0.16, 0.55, mat("#9aa2ae", 0.35, undefined, 1, 0.6), 0.35, 0.99, -2.75, g);
  tube([[0.35, 1.02, -3.05], [0.35, 1.5, -3.05], [0.35, 1.58, -2.72]], 0.035, mat("#b8c0cc", 0.3, undefined, 1, 0.7), g, 12);
  // island tengah + kursi bar + lampu gantung + buah
  box(3.3, 0.95, 1.25, mat(kabinet, 0.55), -0.5, 0.48, 0.35, g);
  box(3.6, 0.1, 1.5, mat("#f4f0e8", 0.3, undefined, 1, 0.2), -0.5, 1.0, 0.35, g);
  [-1.55, -0.5, 0.55].forEach((x) => {
    cyl(0.3, 0.3, 0.09, mat("#a8713a", 0.6), x, 0.78, 1.55, g, 16);
    cyl(0.04, 0.04, 0.74, mat("#3a3f48", 0.5), x, 0.38, 1.55, g, 8);
    const lampu = makeLampuGantung("#e8c87a", 0.55); lampu.position.set(x, 3.15, 0.35); g.add(lampu);
  });
  cyl(0.34, 0.22, 0.16, mat("#7ab0d8", 0.4), -0.5, 1.13, 0.35, g, 16);
  [["#e8a05a", -0.62, 0.28], ["#a8c86a", -0.42, 0.42], ["#e88bb0", -0.52, 0.22]].forEach(([c, x, z]) =>
    sph(0.11, mat(c as string, 0.7), x as number, 1.26, z as number, g, 12));
  // meja makan keluarga kanan
  const meja = makeMeja(2.2, 1.1, 0.76, "#8a5f3a"); meja.position.set(3.35, 0, 1.15); meja.rotation.y = Math.PI / 2; g.add(meja);
  [-0.7, 0, 0.7].forEach((dz) => [-1, 1].forEach((s) => {
    const kursi = makeKursi("#c8a87a");
    kursi.position.set(3.35 + s * 0.85, 0, 1.15 + dz); kursi.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(kursi);
  }));
  return aset(g);
}

export function makeInteriorKamarMewah(gaya = 0): AsetBangunan {
  const p = pick([
    { dinding: "#eef0f4", seprei: "#b8cfe8", selimut: "#5a7aa8", sofa: "#8aa8c8" },
    { dinding: "#f6eee8", seprei: "#f0d8c8", selimut: "#b88a7a", sofa: "#c8a894" },
    { dinding: "#ecf2ea", seprei: "#c8e0c8", selimut: "#6a9a72", sofa: "#94b894" },
  ], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(10.5, 4.3, 6.4, p.dinding, "#e2d4bc", "#d4c2a2"));
  const karpet = makeKarpet(4.6, 3.4, p.selimut); karpet.position.set(-1.4, 0, 0.2); g.add(karpet);
  const ranjang = makeRanjang(p.seprei, p.selimut, 2.1); ranjang.position.set(-1.4, 0, -1.55); g.add(ranjang);
  // headboard panel dinding + lampu dinding
  box(3.1, 2.3, 0.12, mat(p.sofa, 0.9), -1.4, 1.65, -3.08, g);
  [-3.35, 0.55].forEach((x) => {
    const nakas = makeMeja(0.62, 0.5, 0.58, "#8a5f3a"); nakas.position.set(x, 0, -2.55); g.add(nakas);
    cyl(0.05, 0.07, 0.34, mat("#c8a85a", 0.4, undefined, 1, 0.5), x, 0.78, -2.55, g, 10);
    mesh(new THREE.ConeGeometry(0.21, 0.26, 16, 1, true), mat("#f6ecd8", 0.8, "#ffe9a8", 0.9), x, 1.06, -2.55, g);
  });
  const lemari = makeLemari("#7a5f48", 2.2, 2.6); lemari.position.set(3.9, 0, -2.8); g.add(lemari);
  // meja rias + cermin oval + kursi
  const rias = makeMeja(1.5, 0.55, 0.76, "#f0e6d4"); rias.position.set(3.9, 0, -0.9); g.add(rias);
  const cermin = cyl(0.42, 0.42, 0.05, mat("#cfe4f2", 0.12, "#9ac8e8", 0.5, 0.6), 3.9, 1.55, -1.12, g, 24);
  cermin.rotation.x = Math.PI / 2; cermin.scale.y = 1; cermin.scale.x = 0.82;
  const kursi = makeKursi(p.sofa); kursi.position.set(3.9, 0, -0.25); kursi.rotation.y = Math.PI; g.add(kursi);
  const sofa = makeSofa(p.sofa, 1.9); sofa.position.set(2.9, 0, 1.95); sofa.rotation.y = Math.PI + 0.35; g.add(sofa);
  const j = makeJendelaDinding(2.0, 2.5, p.sofa); j.position.set(-4.35, 2.5, -3.08); g.add(j);
  const chand = makeLampuGantung("#e8c87a", 0.9); chand.position.set(-0.6, 3.55, 0.4); g.add(chand);
  const pot = makeTanamanPot(1.0); pot.position.set(-4.7, 0, 1.8); g.add(pot);
  return aset(g);
}

export function makeInteriorKamarMandiMewah(gaya = 0): AsetBangunan {
  const aksen = pick(["#7ab0c8", "#8ab89a", "#b8a8c8"], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(9.5, 4.0, 6.0, "#eef4f6", "#dfe9ec", "#cddde2"));
  // bathtub freestanding + keran
  const tub = new THREE.Group(); tub.position.set(-2.7, 0, -1.2); tub.rotation.y = 0.25; g.add(tub);
  const badan = cyl(0.85, 0.62, 0.72, mat("#ffffff", 0.3), 0, 0.44, 0, tub, 24);
  badan.scale.set(1.45, 1, 0.82);
  const airTub = cyl(0.76, 0.76, 0.06, new THREE.MeshStandardMaterial({ color: "#8ad0e8", roughness: 0.1, emissive: "#3a8ab0", emissiveIntensity: 0.35 }), 0, 0.76, 0, tub, 24);
  airTub.scale.set(1.45, 1, 0.82);
  tube([[1.35, 0.1, 0], [1.35, 1.15, 0], [1.0, 1.28, 0]], 0.04, mat("#b8c0cc", 0.3, undefined, 1, 0.7), tub, 12);
  // shower kaca sudut
  box(1.9, 2.6, 0.06, new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.35, roughness: 0.1 }), 3.55, 1.3, -1.55, g);
  box(0.06, 2.6, 1.7, new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.35, roughness: 0.1 }), 2.62, 1.3, -2.35, g);
  cyl(0.04, 0.04, 1.1, mat("#b8c0cc", 0.3, undefined, 1, 0.7), 4.25, 2.35, -2.85, g, 8);
  cyl(0.24, 0.24, 0.05, mat("#b8c0cc", 0.3, undefined, 1, 0.7), 4.25, 2.92, -2.85, g, 18);
  box(1.9, 0.12, 1.7, mat("#dfe9ec", 0.6), 3.55, 0.06, -2.35, g);
  // vanity ganda + cermin + wastafel
  box(2.9, 0.85, 0.72, mat("#7a5f48", 0.55), -0.2, 0.55, -2.72, g);
  box(3.05, 0.09, 0.8, mat("#f4f0e8", 0.3), -0.2, 1.02, -2.72, g);
  [-0.95, 0.55].forEach((x) => {
    cyl(0.3, 0.22, 0.18, mat("#ffffff", 0.3), x, 1.13, -2.72, g, 18);
    tube([[x, 1.06, -3.0], [x, 1.42, -3.0], [x, 1.48, -2.78]], 0.03, mat("#b8c0cc", 0.3, undefined, 1, 0.7), g, 10);
    const mir = cyl(0.44, 0.44, 0.05, mat("#cfe4f2", 0.12, "#9ac8e8", 0.5, 0.6), x, 2.05, -3.05, g, 24);
    mir.rotation.x = Math.PI / 2;
    const ring = mesh(new THREE.TorusGeometry(0.46, 0.03, 8, 28), mat("#c8a85a", 0.4, undefined, 1, 0.5), x, 2.05, -3.02, g);
    void ring;
  });
  // handuk di gantungan + tanaman + karpet mandi
  cyl(0.03, 0.03, 1.1, mat("#b8c0cc", 0.35, undefined, 1, 0.7), -4.35, 1.75, -2.2, g, 8).rotation.z = Math.PI / 2;
  box(0.5, 1.05, 0.07, mat(aksen, 0.98), -4.6, 1.22, -2.2, g);
  box(0.5, 0.9, 0.07, mat("#f4f0e8", 0.98), -4.05, 1.3, -2.2, g);
  const pot = makeTanamanPot(0.95, "#e8e2d2"); pot.position.set(4.35, 0, 1.4); g.add(pot);
  const karpet = makeKarpet(2.6, 1.5, aksen, "#ffffff"); karpet.position.set(-1.2, 0, 0.9); g.add(karpet);
  return aset(g);
}

// ============================================================
// 3) GEDUNG + INTERIOR KANTOR
// ============================================================
export function makeInteriorKantor(gaya = 0): AsetBangunan {
  const p = pick([
    { dinding: "#eef2f6", meja: "#e8e2d2", kursi: "#2e4a6a", aksen: "#4a8ab8" },
    { dinding: "#f2f0e8", meja: "#d8c8a8", kursi: "#3a6a5a", aksen: "#57a86a" },
    { dinding: "#f0eef4", meja: "#e2dce8", kursi: "#5a4a7a", aksen: "#8a6ab8" },
  ], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(12, 4.4, 7, p.dinding, "#d8dde2", "#c8cfd6"));
  // dinding kaca belakang pemandangan kota (kotak gedung jauh)
  box(11.4, 2.9, 0.1, kacaMat("#bfe0f2"), 0, 2.55, -3.42, g);
  for (let i = 0; i < 9; i++) box(0.09, 2.9, 0.13, mat("#8a909c", 0.45), -5.4 + i * 1.35, 2.55, -3.4, g);
  const kota = new THREE.Group(); kota.position.z = -7.5; g.add(kota);
  [[-5, 3.4], [-3.2, 4.6], [-1.2, 2.8], [0.9, 5.2], [3, 3.6], [4.9, 4.4]].forEach(([x, h], i) => {
    const t = box(1.5, h, 1.2, texMat(teksturJendelaGedung("#9ab8cc", "#cfe8f6", "#7aa8c8", 4, 8), 0.6), x, h / 2, -i * 0.4, kota);
    void t;
  });
  // meja resepsionis melengkung + logo lingkaran dinding
  const resep = new THREE.Group(); resep.position.set(-4.15, 0, 1.9); resep.rotation.y = 0.5; g.add(resep);
  box(2.5, 1.08, 0.8, mat(p.aksen, 0.5), 0, 0.54, 0, resep);
  box(2.65, 0.09, 0.95, mat("#f4f0e8", 0.35), 0, 1.12, 0, resep);
  box(1.7, 0.5, 0.05, mat("#f4f0e8", 0.6), 0, 0.62, 0.42, resep);
  const logo = cyl(0.42, 0.42, 0.07, mat(p.aksen, 0.4, p.aksen, 0.35), -4.9, 3.15, -3.38, g, 24);
  logo.rotation.x = Math.PI / 2;
  sph(0.18, mat("#ffffff", 0.5), -4.9, 3.15, -3.32, g, 12).scale.z = 0.4;
  // barisan meja kerja + komputer + kursi kantor (lorong tengah bebas)
  const layar = ["#4ab0f0", "#57c8a8", "#e8b45a", "#b88ad8"];
  for (let baris = 0; baris < 2; baris++) for (let kolom = 0; kolom < 3; kolom++) {
    const x = -2.9 + kolom * 2.85, z = -1.55 + baris * 2.15;
    const meja = makeMeja(2.3, 0.95, 0.76, p.meja); meja.position.set(x, 0, z); g.add(meja);
    [-0.58, 0.58].forEach((dx, k) => {
      box(0.72, 0.46, 0.05, mat("#22262e", 0.4), x + dx, 1.18, z - 0.22, g);
      box(0.64, 0.38, 0.055, mat(layar[(baris + kolom + k) % 4], 0.25, layar[(baris + kolom + k) % 4], 0.55), x + dx, 1.18, z - 0.21, g);
      box(0.09, 0.3, 0.09, mat("#3a3f48", 0.5), x + dx, 0.92, z - 0.24, g);
      box(0.52, 0.035, 0.2, mat("#e8e8e8", 0.6), x + dx, 0.81, z + 0.12, g);
      const kursi = makeKursiKantor(p.kursi);
      kursi.position.set(x + dx, 0, z + 0.78); kursi.rotation.y = Math.PI + (k ? 0.18 : -0.14); g.add(kursi);
    });
    cyl(0.06, 0.05, 0.14, mat("#e88a5a", 0.5), x + 1.0, 0.86, z + 0.25, g, 10);
  }
  // ruang rapat kaca kanan: meja oval + kursi + layar presentasi
  const rapat = new THREE.Group(); rapat.position.set(4.55, 0, 2.05); rapat.rotation.y = -0.32; g.add(rapat);
  box(3.1, 2.7, 0.06, new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.32, roughness: 0.12 }), 0, 1.35, -1.15, rapat);
  const mejaR = cyl(1.05, 1.05, 0.09, mat("#8a5f3a", 0.5), 0, 0.76, 0, rapat, 24);
  mejaR.scale.set(1.35, 1, 0.8);
  cyl(0.14, 0.2, 0.72, mat("#5a4028", 0.55), 0, 0.37, 0, rapat, 12);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const kursi = makeKursiKantor(p.kursi);
    kursi.position.set(Math.sin(a) * 1.55, 0, Math.cos(a) * 1.05);
    kursi.rotation.y = a + Math.PI; rapat.add(kursi);
  }
  box(1.7, 1.0, 0.06, mat("#22262e", 0.4), 0, 1.95, -1.45, rapat);
  box(1.56, 0.86, 0.065, mat("#eaf4fc", 0.3, "#bfe0f2", 0.5), 0, 1.95, -1.44, rapat);
  [0.35, 0.6, 0.45, 0.8].forEach((h, i) =>
    box(0.2, h * 0.7, 0.02, mat(layar[i], 0.6), -0.55 + i * 0.36, 1.62 + h * 0.35, -1.4, rapat));
  // tanaman, dispenser, rak berkas, lampu plafon
  [[-5.5, -2.6], [5.6, -2.6], [-5.6, 3.0]].forEach(([x, z]) => {
    const pot = makeTanamanPot(1.05); pot.position.set(x, 0, z); g.add(pot);
  });
  box(0.42, 1.05, 0.42, mat("#e8ecef", 0.5), 5.65, 0.53, 0.4, g);
  cyl(0.17, 0.19, 0.42, new THREE.MeshStandardMaterial({ color: "#8ac8e8", transparent: true, opacity: 0.75, roughness: 0.2 }), 5.65, 1.28, 0.4, g, 14);
  const rak = makeRakBuku(1.7, 2.2, "#8a909c", gaya + 4); rak.position.set(-5.55, 0, -0.6); rak.rotation.y = Math.PI / 2; g.add(rak);
  [-3.5, 0, 3.5].forEach((x) => box(2.0, 0.07, 0.5, mat("#ffffff", 0.4, "#fff2cc", 1.1), x, 4.32, -0.4, g));
  return aset(g);
}

// ============================================================
// 4) APARTEMEN — pintu kamar BISA DIBUKA (engsel), interior
//    BERBEDA tiap kamar, karakter bisa masuk tanpa tembus.
// ============================================================
const GAYA_KAMAR_APARTEMEN = [
  { nama: "Studio Biru Laut", dinding: "#e6f0f8", aksen: "#3a7ab8", sofa: "#4a8ac8", seprei: "#b8d8f0", selimut: "#3a6a9a" },
  { nama: "Hangat Terakota", dinding: "#f8ece0", aksen: "#c87a52", sofa: "#d89a72", seprei: "#f0d8c0", selimut: "#b06a48" },
  { nama: "Hijau Segar", dinding: "#eaf4e6", aksen: "#4a9a5e", sofa: "#6ab87a", seprei: "#c8e8c8", selimut: "#4a8a58" },
  { nama: "Lavender Lembut", dinding: "#f0eaf8", aksen: "#8a6ab8", sofa: "#a88ad0", seprei: "#ddd0f2", selimut: "#7a5aa8" },
  { nama: "Kuning Mentega", dinding: "#faf3dc", aksen: "#d8a83a", sofa: "#e8c86a", seprei: "#f6e8b8", selimut: "#c89838" },
  { nama: "Pink Sakura", dinding: "#fbeaf0", aksen: "#d87a9a", sofa: "#e89ab8", seprei: "#f8d8e4", selimut: "#c86a8a" },
];

/** Satu kamar apartemen (studio): ranjang/sofa/dapur mini/meja,
 *  gaya & warna berbeda per indeks. Pintu masuk di dinding depan
 *  (z=0) tengah; jalan dari pintu ke dalam bebas perabot. */
export function makeKamarApartemen(gaya = 0, lebar = 3.6, dalam = 4.6, tinggi = 3.1): AsetBangunan {
  const p = pick(GAYA_KAMAR_APARTEMEN, gaya);
  const g = new THREE.Group();
  const lantai = mesh(new THREE.PlaneGeometry(lebar, dalam), texMat(teksturLantai("#e2d4b8", "#d4c2a2"), 0.9), 0, 0, -dalam / 2, g, false);
  lantai.rotation.x = -Math.PI / 2;
  box(lebar, tinggi, 0.18, mat(p.dinding, 0.92), 0, tinggi / 2, -dalam, g);
  [-1, 1].forEach((s) => box(0.16, tinggi, dalam, mat(p.dinding, 0.92), s * lebar / 2, tinggi / 2, -dalam / 2, g));
  box(lebar, 0.14, dalam, mat("#faf6ec", 0.9), 0, tinggi, -dalam / 2, g);
  // jendela belakang + tirai warna aksen
  const j = makeJendelaDinding(1.5, 1.7, p.aksen); j.position.set(-lebar / 4, 1.95, -dalam + 0.12); g.add(j);
  const luk = makeLukisan(0.95, 0.72, p.aksen); luk.position.set(lebar / 4 + 0.25, 2.05, -dalam + 0.12); g.add(luk);
  // ranjang di kiri belakang, sofa kanan, karpet tengah (jalur pintu bebas)
  const ranjang = makeRanjang(p.seprei, p.selimut, 1.35);
  ranjang.position.set(-lebar / 2 + 0.85, 0, -dalam + 1.25); g.add(ranjang);
  const sofa = makeSofa(p.sofa, 1.65);
  sofa.position.set(lebar / 2 - 0.62, 0, -2.5); sofa.rotation.y = -Math.PI / 2; g.add(sofa);
  const karpet = makeKarpet(1.9, 2.4, p.aksen); karpet.position.set(0.25, 0, -2.7); g.add(karpet);
  // dapur mini kanan belakang + kulkas kecil
  box(1.5, 0.88, 0.62, mat(p.aksen, 0.6), lebar / 2 - 0.85, 0.44, -dalam + 0.42, g);
  box(1.56, 0.07, 0.68, mat("#f4f0e8", 0.4), lebar / 2 - 0.85, 0.92, -dalam + 0.42, g);
  cyl(0.16, 0.16, 0.05, mat("#22262e", 0.5), lebar / 2 - 1.15, 0.98, -dalam + 0.42, g, 14);
  box(0.62, 1.35, 0.6, mat("#e8ecef", 0.4), lebar / 2 - 0.42, 0.68, -dalam + 1.25, g);
  // meja belajar kiri depan + kursi + rak + TV di dinding kanan
  const meja = makeMeja(1.25, 0.6, 0.74, "#a87a52");
  meja.position.set(-lebar / 2 + 0.72, 0, -1.15); meja.rotation.y = Math.PI / 2; g.add(meja);
  box(0.55, 0.36, 0.04, mat("#22262e", 0.4), -lebar / 2 + 0.55, 1.05, -1.15, g).rotation.y = Math.PI / 2;
  box(0.49, 0.3, 0.045, mat(p.aksen, 0.3, p.aksen, 0.5), -lebar / 2 + 0.56, 1.05, -1.15, g).rotation.y = Math.PI / 2;
  const kursi = makeKursiKantor(p.aksen); kursi.position.set(-lebar / 2 + 1.25, 0, -1.15); kursi.rotation.y = -Math.PI / 2; g.add(kursi);
  box(1.25, 0.72, 0.06, mat("#22262e", 0.4), lebar / 2 - 0.12, 1.85, -2.5, g).rotation.y = -Math.PI / 2;
  box(1.14, 0.62, 0.065, mat("#7ab8e8", 0.3, "#4a8ac8", 0.6), lebar / 2 - 0.13, 1.85, -2.5, g).rotation.y = -Math.PI / 2;
  const rak = makeRakBuku(1.0, 1.7, "#8a6a48", gaya + 1);
  rak.position.set(-lebar / 2 + 0.32, 0, -3.1); rak.rotation.y = Math.PI / 2; g.add(rak);
  const pot = makeTanamanPot(0.8); pot.position.set(lebar / 2 - 0.45, 0, -0.55); g.add(pot);
  const lampu = makeLampuGantung("#e8c87a", 0.6); lampu.position.set(0, tinggi - 0.62, -2.3); g.add(lampu);
  return aset(g);
}

/** Lorong apartemen dengan kamar-kamar di belakang dinding.
 *  Setiap pintu berengsel (pintu[i].setOpen), warna pintu beda,
 *  interior tiap kamar beda gaya. Karakter berjalan di lorong
 *  (z>0) lalu masuk lewat bukaan pintu tanpa menembus dinding. */
export function makeApartemen(v: VariasiBangunan = {}): AsetBangunan & { kamarX: number[]; dindingZ: number } {
  const jumlah = 4;
  const lebarKamar = 3.6, dalamKamar = 4.6, tinggi = 3.2;
  const totalLebar = jumlah * lebarKamar;
  const warnaPintu = ["#3a7ab8", "#c87a52", "#4a9a5e", "#8a6ab8", "#d8a83a", "#d87a9a"];
  const g = new THREE.Group();
  // lantai lorong + karpet panjang
  const lantai = mesh(new THREE.PlaneGeometry(totalLebar + 3, 4.6), texMat(teksturLantai("#ddd2ba", "#cfc0a2"), 0.92), 0, 0, 2.3, g, false);
  lantai.rotation.x = -Math.PI / 2;
  const karpet = makeKarpet(totalLebar - 1, 1.7, pick(["#5a6a8a", "#7a5a6a", "#4a7a6a"], v.gaya ?? 0));
  karpet.position.set(0, 0, 1.75); g.add(karpet);
  // plafon lorong sebagian + lampu lorong
  box(totalLebar + 3, 0.16, 2.6, mat("#faf6ec", 0.9), 0, tinggi + 0.55, 1.0, g);
  for (let i = 0; i < jumlah; i++) {
    const x = -totalLebar / 2 + lebarKamar * (i + 0.5);
    sph(0.16, mat("#fff2cc", 0.3, "#ffe9a8", 1.7), x, tinggi + 0.32, 1.5, g, 12);
    cyl(0.025, 0.025, 0.24, mat("#8a7a4a", 0.5), x, tinggi + 0.5, 1.5, g, 6);
  }
  const pintu: PintuEngsel[] = [];
  const kamarX: number[] = [];
  const lebarPintu = 1.08, tinggiPintu = 2.32;
  for (let i = 0; i < jumlah; i++) {
    const cx = -totalLebar / 2 + lebarKamar * (i + 0.5);
    kamarX.push(cx);
    const gayaKamar = (v.gaya ?? 0) + i;
    // kamar di belakang dinding (z<0)
    const kamar = makeKamarApartemen(gayaKamar, lebarKamar - 0.12, dalamKamar, tinggi);
    kamar.root.position.set(cx, 0, -0.11);
    g.add(kamar.root);
    // dinding depan kamar: segmen kiri/kanan bukaan + lintel di atas pintu
    const sisi = (lebarKamar - lebarPintu) / 2;
    box(sisi, tinggi, 0.22, mat("#f2ead8", 0.92), cx - lebarPintu / 2 - sisi / 2, tinggi / 2, 0, g);
    box(sisi, tinggi, 0.22, mat("#f2ead8", 0.92), cx + lebarPintu / 2 + sisi / 2, tinggi / 2, 0, g);
    box(lebarPintu, tinggi - tinggiPintu, 0.22, mat("#f2ead8", 0.92), cx, tinggiPintu + (tinggi - tinggiPintu) / 2, 0, g);
    // lis warna + nomor kamar lingkaran (tanpa tulisan) + keset
    box(lebarKamar - 0.1, 0.22, 0.06, mat(pick(warnaPintu, gayaKamar), 0.7), cx, tinggi - 0.28, 0.13, g);
    const nomor = cyl(0.17, 0.17, 0.05, mat(pick(warnaPintu, gayaKamar), 0.5), cx + lebarPintu / 2 + 0.42, 2.0, 0.14, g, 18);
    nomor.rotation.x = Math.PI / 2;
    sph(0.07, mat("#ffffff", 0.5), cx + lebarPintu / 2 + 0.42, 2.0, 0.18, g, 10).scale.z = 0.45;
    const keset = makeKarpet(1.25, 0.62, pick(warnaPintu, gayaKamar), "#f4ecd8");
    keset.position.set(cx, 0, 0.55); g.add(keset);
    // kusen + pintu berengsel (engsel di kiri bukaan, membuka ke dalam kamar)
    const kusen = makeKusen(lebarPintu, tinggiPintu, "#fbf7ec", 0.22);
    kusen.position.set(cx, 0, 0); g.add(kusen);
    const p = makePintuEngsel(lebarPintu - 0.04, tinggiPintu - 0.03, pick(warnaPintu, gayaKamar));
    p.pivot.position.set(cx - lebarPintu / 2 + 0.02, 0.015, 0);
    g.add(p.pivot);
    pintu.push(p);
    // tanaman pot di lorong antar pintu (tidak menghalangi jalan)
    if (i < jumlah - 1) {
      const pot = makeTanamanPot(0.85);
      pot.position.set(cx + lebarKamar / 2, 0, 0.62); g.add(pot);
    }
  }
  // ujung lorong: jendela terang kiri, lukisan kanan
  const j = makeJendelaDinding(1.7, 2.2, "#7ab0d8");
  j.position.set(-totalLebar / 2 - 1.45, 2.0, 0.9); j.rotation.y = Math.PI / 2; g.add(j);
  box(0.22, tinggi + 0.6, 4.6, mat("#f2ead8", 0.92), -totalLebar / 2 - 1.55, (tinggi + 0.6) / 2, 2.3, g);
  box(0.22, tinggi + 0.6, 4.6, mat("#f2ead8", 0.92), totalLebar / 2 + 1.55, (tinggi + 0.6) / 2, 2.3, g);
  if (v.skala) g.scale.setScalar(v.skala);
  return { ...aset(g, () => {}, pintu), kamarX, dindingZ: 0 };
}

// ============================================================
// 5) GEDUNG KANTOR BERTINGKAT KACA + LOBI + PARKIRAN
// ============================================================
export function makeGedungKantorKaca(v: VariasiBangunan = {}): AsetBangunan {
  const p = pick([
    { dinding: "#7aa8c8", kaca: "#cfe8f6", dalam: "#5a8ab0", aksen: "#3a6a96" },
    { dinding: "#8ab8a8", kaca: "#d8f2e4", dalam: "#5a9880", aksen: "#3a7a62" },
    { dinding: "#a8a8c8", kaca: "#e4e0f6", dalam: "#7a7ab0", aksen: "#5a5a96" },
  ], v.gaya ?? 0);
  const g = new THREE.Group();
  const rumput = mesh(new THREE.PlaneGeometry(40, 30), mat("#69b45e", 0.95), 0, -0.03, 3, g, false);
  rumput.rotation.x = -Math.PI / 2;
  // menara kaca bertingkat (tekstur jendela kode) + sirip vertikal
  const menara = new THREE.Group(); menara.position.set(-1.5, 0, -6); g.add(menara);
  const tinggiMenara = 17;
  const badan = box(10.5, tinggiMenara, 7.5,
    texMat(teksturJendelaGedung(v.warna ?? p.dinding, p.kaca, p.dalam, 9, 14), 0.35), 0, tinggiMenara / 2 + 1.6, 0, menara);
  void badan;
  for (let i = 0; i < 7; i++) box(0.22, tinggiMenara, 0.3, mat("#eef2f4", 0.5), -4.8 + i * 1.6, tinggiMenara / 2 + 1.6, 3.82, menara);
  box(11.1, 0.5, 8.1, mat(p.aksen, 0.55), 0, tinggiMenara + 1.85, 0, menara);
  box(4.2, 1.1, 3.4, mat(p.aksen, 0.6), 0, tinggiMenara + 2.6, 0, menara);
  cyl(0.05, 0.05, 2.6, mat("#8a909c", 0.4, undefined, 1, 0.6), 1.6, tinggiMenara + 4.2, 0, menara, 6);
  sph(0.13, mat("#e88a7a", 0.4, "#d86a5a", 1.2), 1.6, tinggiMenara + 5.55, 0, menara, 10);
  // podium lobi kaca + kanopi + tangga + pilar
  box(13.5, 3.4, 9, mat("#eef2f4", 0.7), -1.5, 1.7, -5.2, g);
  box(12.6, 2.7, 0.16, kacaMat("#bfe2f6"), -1.5, 1.62, -0.62, g);
  for (let i = 0; i < 8; i++) box(0.14, 2.7, 0.2, mat("#8a909c", 0.45), -7.2 + i * 1.62, 1.62, -0.6, g);
  box(7.5, 0.28, 2.6, mat(p.aksen, 0.5), -1.5, 3.35, 0.55, g);
  [-4.9, 1.9].forEach((x) => cyl(0.17, 0.19, 3.2, mat("#dfe6ea", 0.45), x, 1.6, 1.65, g, 12));
  // pintu putar lobi (kaca, bisa berputar lewat update)
  const putar = new THREE.Group(); putar.position.set(-1.5, 0, -0.55); g.add(putar);
  cyl(1.05, 1.05, 0.16, mat(p.aksen, 0.5), 0, 2.62, 0, putar, 24);
  const sayap = new THREE.Group(); putar.add(sayap);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const daun = box(0.95, 2.45, 0.05, new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.55, roughness: 0.15 }),
      Math.sin(a) * 0.48, 1.28, Math.cos(a) * 0.48, sayap);
    daun.rotation.y = a;
  }
  cyl(0.07, 0.07, 2.55, mat("#8a909c", 0.4, undefined, 1, 0.6), 0, 1.28, 0, sayap, 10);
  for (let i = 0; i < 3; i++) box(6.4 - i * 0.8, 0.16, 0.6, mat("#d8dee2", 0.8), -1.5, 0.08 + i * 0.15, 1.35 - i * 0.5, g);
  // plaza + air mancur kecil + pohon + parkiran kanan
  const plaza = mesh(new THREE.PlaneGeometry(15, 7), texMat(teksturLantai("#ddd6c4", "#cfc4ac"), 0.95), -1.5, 0.01, 4.6, g, false);
  plaza.rotation.x = -Math.PI / 2;
  cyl(1.5, 1.65, 0.55, mat("#d8dee2", 0.7), -6.8, 0.28, 5.2, g, 22);
  cyl(1.32, 1.32, 0.08, new THREE.MeshStandardMaterial({ color: "#6ac2e2", roughness: 0.12, emissive: "#2a7aa2", emissiveIntensity: 0.4 }), -6.8, 0.56, 5.2, g, 22);
  cyl(0.16, 0.24, 0.9, mat("#d8dee2", 0.7), -6.8, 0.95, 5.2, g, 12);
  sph(0.3, mat("#bfe8f8", 0.2, "#8ad0f0", 0.8), -6.8, 1.62, 5.2, g, 12).scale.y = 1.35;
  [[-8.6, 1.2], [5.6, 1.2], [-8.6, 7.6], [5.6, 7.6]].forEach(([x, z], i) => {
    const pohon = bubbleTree(1.2, i + 8); pohon.position.set(x, 0, z); g.add(pohon);
  });
  const parkir = makeParkiran(11, 2, (v.gaya ?? 0) + 5);
  parkir.position.set(11.8, 0, 3.4); parkir.rotation.y = Math.PI / 2; g.add(parkir);
  if (v.skala) g.scale.setScalar(v.skala);
  return aset(g, (t) => { sayap.rotation.y = t * 0.55; });
}

// ============================================================
// 6) PABRIK — cerobong asap tinggi, gudang, tangki, pipa,
//    conveyor, truk, forklift, pagar + pos satpam
// ============================================================
export function makePabrik(v: VariasiBangunan = {}): AsetBangunan {
  const p = pick([
    { dinding: "#e2e6ea", atap: "#5a7a96", aksen: "#3a7ab8", tangki: "#c8d2da" },
    { dinding: "#eae4d8", atap: "#7a8a6a", aksen: "#57a86a", tangki: "#d8d2c4" },
    { dinding: "#e4e8f0", atap: "#6a6a96", aksen: "#7a6ab8", tangki: "#ccd2e2" },
  ], v.gaya ?? 0);
  const g = new THREE.Group();
  const tanah = mesh(new THREE.PlaneGeometry(42, 30), mat("#b8c4a8", 0.97), 0, -0.03, 2, g, false);
  tanah.rotation.x = -Math.PI / 2;
  const beton = mesh(new THREE.PlaneGeometry(30, 17), texMat(teksturLantai("#c9cdd2", "#bcc1c8", 6), 0.95), 0, 0.01, 0.5, g, false);
  beton.rotation.x = -Math.PI / 2;
  // gudang utama atap gergaji (sawtooth) + pintu rolling besar
  const gudang = new THREE.Group(); gudang.position.set(-3.4, 0, -5.2); g.add(gudang);
  box(15, 4.6, 7, mat(v.warna ?? p.dinding, 0.8), 0, 2.3, 0, gudang);
  for (let i = 0; i < 4; i++) {
    const miring = box(3.9, 0.16, 7.4, mat(p.atap, 0.7), -5.7 + i * 3.8, 5.35, 0, gudang);
    miring.rotation.z = 0.34;
    box(0.14, 1.25, 7.0, kacaMat("#bfe2f6"), -3.95 + i * 3.8, 5.15, 0, gudang);
  }
  box(15.3, 0.35, 7.3, mat(p.aksen, 0.6), 0, 4.72, 0, gudang);
  [-4.6, 0.2].forEach((x) => {
    box(3.3, 3.5, 0.16, mat("#9aa6b2", 0.55, undefined, 1, 0.4), x, 1.75, 3.55, gudang);
    for (let i = 0; i < 6; i++) box(3.3, 0.07, 0.05, mat("#7c8894", 0.55), x, 0.45 + i * 0.55, 3.65, gudang);
    box(3.6, 0.32, 0.3, mat(p.aksen, 0.6), x, 3.72, 3.6, gudang);
  });
  for (let i = 0; i < 5; i++) {
    box(1.7, 1.15, 0.12, mat("#ffffff", 0.6), -6.2 + i * 3.1, 3.85, 3.53, gudang);
    box(1.5, 0.95, 0.14, kacaMat("#a8d4ec"), -6.2 + i * 3.1, 3.85, 3.54, gudang);
  }
  // cerobong asap tinggi + asap halus naik (update)
  const cerobong = new THREE.Group(); cerobong.position.set(6.4, 0, -7.6); g.add(cerobong);
  cyl(0.85, 1.25, 12.5, mat("#d8c8b8", 0.85), 0, 6.25, 0, cerobong, 20);
  cyl(0.92, 0.92, 0.7, mat(p.aksen, 0.6), 0, 12.15, 0, cerobong, 20);
  cyl(0.88, 0.98, 0.55, mat("#f4f0e8", 0.7), 0, 10.9, 0, cerobong, 20);
  cyl(1.55, 1.75, 0.8, mat("#b8bcc2", 0.85), 0, 0.4, 0, cerobong, 20);
  const asap: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.MeshStandardMaterial({ color: "#f2f4f6", transparent: true, opacity: 0.32, roughness: 1 });
    const s = mesh(new THREE.SphereGeometry(0.55, 12, 10), m, 0, 13, 0, cerobong, false);
    asap.push(s);
  }
  // tangki silo + pipa penghubung ke gudang
  [9.8, 12.3].forEach((x, i) => {
    cyl(1.25, 1.25, 5.6, mat(p.tangki, 0.4, undefined, 1, 0.45), x, 3.1, -6.4, g, 22);
    mesh(new THREE.ConeGeometry(1.38, 1.0, 22), mat(p.aksen, 0.55), x, 6.4, -6.4, g);
    [-0.85, 0.85].forEach((dx) => [-0.85, 0.85].forEach((dz) =>
      cyl(0.09, 0.09, 0.75, mat("#6a727c", 0.6), x + dx, 0.38, -6.4 + dz, g, 8)));
    tube([[x, 4.9, -6.4], [x - 1.6, 5.3, -5.6], [4.6, 5.1, -5.2]], 0.17, mat("#9aa6b2", 0.4, undefined, 1, 0.55), g, 16);
    void i;
  });
  tube([[6.4, 2.2, -7.6], [6.4, 1.1, -4.6], [4.2, 1.1, -3.4]], 0.24, mat("#8a96a2", 0.45, undefined, 1, 0.5), g, 16);
  // conveyor miring dari gudang ke truk + kotak berjalan (update)
  const conveyor = new THREE.Group(); conveyor.position.set(1.8, 0, 0.4); conveyor.rotation.y = -0.22; g.add(conveyor);
  const sabuk = box(6.4, 0.16, 0.95, mat("#3a3f48", 0.8), 0, 1.55, 0, conveyor);
  sabuk.rotation.z = -0.3;
  [-0.52, 0.52].forEach((z) => {
    const rel = box(6.4, 0.22, 0.07, mat(p.aksen, 0.55), 0, 1.72, z, conveyor);
    rel.rotation.z = -0.3;
  });
  [[-2.7, 2.35], [0, 1.55], [2.7, 0.75]].forEach(([x, h]) => {
    [-0.42, 0.42].forEach((z) => cyl(0.06, 0.06, h, mat("#6a727c", 0.55), x, h / 2, z, conveyor, 8));
  });
  const kotakJalan: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const k = box(0.62, 0.52, 0.62, mat("#c8a06a", 0.9), 0, 0, 0, conveyor);
    kotakJalan.push(k);
  }
  // truk boks menunggu di ujung conveyor
  const truk = new THREE.Group(); truk.position.set(6.9, 0, 1.9); truk.rotation.y = -0.22; g.add(truk);
  box(4.6, 2.3, 2.0, mat("#f4f6f8", 0.55), -0.7, 1.75, 0, truk);
  box(4.65, 0.4, 2.05, mat(p.aksen, 0.55), -0.7, 2.75, 0, truk);
  box(1.5, 1.55, 1.95, mat(p.aksen, 0.45), 2.35, 1.18, 0, truk);
  box(0.08, 0.72, 1.7, kacaMat("#9fd0ea"), 3.12, 1.55, 0, truk);
  [[-2.2, 0.95], [-2.2, -0.95], [2.3, 0.95], [2.3, -0.95]].forEach(([x, z]) => {
    const roda = cyl(0.46, 0.46, 0.3, mat("#22262e", 0.85), x, 0.46, z, truk, 18);
    roda.rotation.x = Math.PI / 2;
    const velg = cyl(0.22, 0.22, 0.32, mat("#c8ccd6", 0.35, undefined, 1, 0.6), x, 0.46, z, truk, 12);
    velg.rotation.x = Math.PI / 2;
  });
  // forklift + palet kotak + drum
  const fork = new THREE.Group(); fork.position.set(-7.6, 0, 1.6); fork.rotation.y = 0.65; g.add(fork);
  box(1.9, 0.85, 1.05, mat("#e8b45a", 0.55), 0, 0.72, 0, fork);
  box(1.15, 0.12, 1.0, mat("#3a3f48", 0.6), -0.25, 2.05, 0, fork);
  [[-0.75, 0.44], [-0.75, -0.44], [0.28, 0.44], [0.28, -0.44]].forEach(([x, z]) =>
    cyl(0.045, 0.045, 1.0, mat("#3a3f48", 0.6), x, 1.55, z, fork, 8));
  [-0.44, 0.44].forEach((z) => box(0.09, 2.3, 0.09, mat("#3a3f48", 0.6), 1.05, 1.15, z, fork));
  box(0.09, 0.09, 0.95, mat("#3a3f48", 0.6), 1.05, 2.28, 0, fork);
  [-0.3, 0.3].forEach((z) => box(1.15, 0.06, 0.16, mat("#8a909c", 0.4, undefined, 1, 0.6), 1.62, 0.32, z, fork));
  box(0.95, 0.85, 0.95, mat("#c8a06a", 0.9), 1.62, 0.82, 0, fork);
  [[-0.62, 0.55], [-0.62, -0.55], [0.68, 0.55], [0.68, -0.55]].forEach(([x, z]) => {
    const roda = cyl(0.34, 0.34, 0.24, mat("#22262e", 0.85), x, 0.34, z, fork, 16);
    roda.rotation.x = Math.PI / 2;
  });
  [[-10.6, -0.6], [-10.6, 0.65], [-9.4, 0.05]].forEach(([x, z], i) => {
    box(1.15, 0.14, 1.15, mat("#a87a52", 0.9), x, 0.08, z, g);
    box(1.0, 0.8, 1.0, mat("#c8a06a", 0.9), x, 0.56, z, g);
    if (i === 2) box(0.85, 0.7, 0.85, mat("#b8905c", 0.9), x, 1.32, z, g);
  });
  [[11.8, -1.6], [12.7, -1.2], [12.25, -0.5]].forEach(([x, z], i) =>
    cyl(0.36, 0.36, 0.95, mat(pick(["#4a8ab8", "#57a86a", "#8a9ab0"], i), 0.55), x, 0.48, z, g, 16));
  // pagar keliling + gerbang + pos satpam
  const pagar = (x: number, z: number, len: number, rotY: number) => {
    const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rotY; g.add(grp);
    for (let px = -len / 2; px <= len / 2; px += 0.62) cyl(0.028, 0.028, 1.7, mat("#5a6a62", 0.55), px, 0.85, 0, grp, 6);
    box(len, 0.07, 0.07, mat("#5a6a62", 0.55), 0, 1.68, 0, grp);
    box(len, 0.07, 0.07, mat("#5a6a62", 0.55), 0, 0.5, 0, grp);
  };
  pagar(-9.2, 8.6, 13.5, 0); pagar(9.6, 8.6, 12.5, 0);
  pagar(-16, 0.5, 16.5, Math.PI / 2); pagar(16, 0.5, 16.5, Math.PI / 2);
  const pos = new THREE.Group(); pos.position.set(2.15, 0, 7.7); g.add(pos);
  box(1.7, 2.5, 1.7, mat("#f2ead8", 0.85), 0, 1.25, 0, pos);
  box(1.35, 0.95, 0.1, kacaMat("#a8d4ec"), 0, 1.72, 0.87, pos);
  box(0.1, 0.95, 1.1, kacaMat("#a8d4ec"), -0.87, 1.72, 0, pos);
  const atapPos = mesh(new THREE.ConeGeometry(1.75, 0.85, 4), mat(p.aksen, 0.7), 0, 2.95, 0, pos);
  atapPos.rotation.y = Math.PI / 4;
  box(0.72, 1.85, 0.09, mat("#5a4028", 0.6), 0.45, 0.93, 0.87, pos);
  // palang gerbang terbuka miring ke atas (jalan masuk bebas)
  const palang = new THREE.Group(); palang.position.set(-1.9, 0, 8.6); g.add(palang);
  box(0.42, 1.05, 0.42, mat(p.aksen, 0.6), 0, 0.53, 0, palang);
  const lengan = new THREE.Group(); lengan.position.set(0, 1.0, 0); lengan.rotation.z = 1.15; palang.add(lengan);
  for (let i = 0; i < 5; i++) box(0.72, 0.13, 0.13, mat(i % 2 ? "#f4f0e8" : "#d88a6a", 0.6), 0.4 + i * 0.72, 0, 0, lengan);
  if (v.skala) g.scale.setScalar(v.skala);
  return aset(g, (t) => {
    asap.forEach((s, i) => {
      const u = ((t * 0.14 + i / asap.length) % 1);
      s.position.set(Math.sin(u * 5 + i) * 0.35 + u * 2.4, 12.9 + u * 4.6, Math.cos(u * 4 + i) * 0.25);
      const skala = 0.55 + u * 1.7;
      s.scale.setScalar(skala);
      (s.material as THREE.MeshStandardMaterial).opacity = 0.34 * (1 - u) + 0.04;
    });
    kotakJalan.forEach((k, i) => {
      const u = ((t * 0.11 + i / kotakJalan.length) % 1);
      const x = -2.9 + u * 5.8;
      k.position.set(x, 1.55 - Math.tan(0.3) * x + 0.36, 0);
      k.rotation.z = -0.3;
    });
  });
}

// ============================================================
// 7) HOTEL MEWAH — parkiran luas, lobi megah, kamar, restoran,
//    kolam renang
// ============================================================
export function makeHotelMewah(v: VariasiBangunan = {}): AsetBangunan {
  const p = pick([
    { dinding: "#f4ecd8", aksen: "#8a6a48", kaca: "#a8d4ec", atap: "#6a5a4a" },
    { dinding: "#eef2f4", aksen: "#4a6a8a", kaca: "#bfe2f6", atap: "#4e5a68" },
    { dinding: "#f6ecdd", aksen: "#9a7a6a", kaca: "#c8e2f0", atap: "#7a6258" },
  ], v.gaya ?? 0);
  const g = new THREE.Group();
  const rumput = mesh(new THREE.PlaneGeometry(46, 34), mat("#69b45e", 0.95), 0, -0.03, 4, g, false);
  rumput.rotation.x = -Math.PI / 2;
  // badan hotel 5 lantai + sayap
  const b = new THREE.Group(); b.position.z = -7.5; g.add(b);
  box(17, 13.5, 7, mat(v.warna ?? p.dinding, 0.85), 0, 6.75, 0, b);
  box(17.5, 0.45, 7.5, mat(p.aksen, 0.6), 0, 13.7, 0, b);
  const atap = mesh(new THREE.ConeGeometry(11.5, 2.6, 4), mat(p.atap, 0.85), 0, 15.2, 0, b);
  atap.rotation.y = Math.PI / 4; atap.scale.set(1.08, 1, 0.5);
  box(5.5, 9, 6.4, mat(v.warna ?? p.dinding, 0.85), -11.2, 4.5, 0.3, b);
  box(5.5, 9, 6.4, mat(v.warna ?? p.dinding, 0.85), 11.2, 4.5, 0.3, b);
  [-11.2, 11.2].forEach((x) => {
    const a2 = mesh(new THREE.ConeGeometry(4.6, 1.9, 4), mat(p.atap, 0.85), x, 9.95, 0.3, b);
    a2.rotation.y = Math.PI / 4; a2.scale.set(1, 1, 0.85);
  });
  // jendela kamar + balkon tiap lantai
  for (let lantai = 0; lantai < 4; lantai++) {
    const y = 4.6 + lantai * 2.55;
    box(17.2, 0.22, 7.2, mat(p.aksen, 0.65), 0, y - 1.28, 0, b);
    for (let i = 0; i < 7; i++) {
      const x = -7.2 + i * 2.4;
      box(1.55, 1.95, 0.14, mat("#fbf7ec", 0.6), x, y, 3.53, b);
      box(1.35, 1.78, 0.16, new THREE.MeshStandardMaterial({
        color: (i + lantai) % 3 ? p.kaca : "#ffe2b0", roughness: 0.18,
        emissive: (i + lantai) % 3 ? "#3a6a8a" : "#e8a85a", emissiveIntensity: 0.4,
      }), x, y, 3.55, b);
      box(1.8, 0.12, 0.75, mat("#e8dfc8", 0.75), x, y - 1.05, 3.85, b);
      for (let rI = 0; rI < 5; rI++) cyl(0.022, 0.022, 0.62, mat("#3a3f48", 0.55), x - 0.8 + rI * 0.4, y - 0.68, 4.18, b, 6);
      box(1.8, 0.06, 0.07, mat("#3a3f48", 0.55), x, y - 0.35, 4.18, b);
    }
    [-11.2, 11.2].forEach((sx) => [-1.3, 1.3].forEach((dx) => {
      if (lantai > 2) return;
      box(1.35, 1.8, 0.14, mat("#fbf7ec", 0.6), sx + dx, y, 3.53, b);
      box(1.16, 1.64, 0.16, kacaMat(p.kaca), sx + dx, y, 3.55, b);
    }));
  }
  // lobi lantai dasar kaca + porte-cochere megah berpilar + karpet merah lembut
  box(11, 3.1, 0.18, kacaMat("#cfe8f6"), 0, 1.62, 3.55, b);
  for (let i = 0; i < 7; i++) box(0.15, 3.1, 0.22, mat(p.aksen, 0.55), -5.4 + i * 1.8, 1.62, 3.56, b);
  box(9.5, 0.42, 4.6, mat(p.aksen, 0.55), 0, 3.85, 5.6, b);
  box(9.9, 0.22, 5.0, mat("#fbf7ec", 0.6), 0, 4.16, 5.6, b);
  [-4.2, -1.4, 1.4, 4.2].forEach((x) => {
    cyl(0.3, 0.34, 3.7, mat("#fbf7ec", 0.55), x, 1.85, 7.5, b, 16);
    box(0.85, 0.3, 0.85, mat(p.aksen, 0.6), x, 3.72, 7.5, b);
  });
  const karpetMasuk = mesh(new THREE.PlaneGeometry(3.2, 6.5), mat("#a85a62", 0.97), 0, 0.03, 6.4, b, false);
  karpetMasuk.rotation.x = -Math.PI / 2;
  const pintuHotel = makePintuEngsel(1.15, 2.7, "#5a3d28");
  pintuHotel.pivot.position.set(-0.58, 0.05, 3.68); b.add(pintuHotel.pivot);
  // air mancur bundaran depan + bendera-bendera kecil
  const bundaran = new THREE.Group(); bundaran.position.set(0, 0, 5.6); g.add(bundaran);
  const aspalB = mesh(new THREE.CircleGeometry(5.6, 36), mat("#5c6068", 0.95), 0, 0.01, 0, bundaran, false);
  aspalB.rotation.x = -Math.PI / 2;
  cyl(2.1, 2.3, 0.6, mat("#e8dfc8", 0.75), 0, 0.3, 0, bundaran, 26);
  cyl(1.88, 1.88, 0.09, new THREE.MeshStandardMaterial({ color: "#5ab8dc", roughness: 0.12, emissive: "#2a7aa2", emissiveIntensity: 0.45 }), 0, 0.62, 0, bundaran, 26);
  cyl(0.28, 0.42, 1.15, mat("#e8dfc8", 0.75), 0, 1.1, 0, bundaran, 14);
  cyl(0.85, 0.65, 0.24, mat("#e8dfc8", 0.75), 0, 1.78, 0, bundaran, 20);
  sph(0.42, mat("#bfe8f8", 0.2, "#8ad0f0", 0.9), 0, 2.35, 0, bundaran, 14).scale.y = 1.5;
  [-7.6, 7.6].forEach((x, i) => {
    cyl(0.06, 0.08, 6.4, mat("#c8ccd6", 0.4, undefined, 1, 0.6), x, 3.2, 1.2, g, 10);
    const bendera = box(1.5, 0.85, 0.04, mat(pick(["#4a8ac8", "#57a86a", "#c8a85a"], (v.gaya ?? 0) + i), 0.9), x + 0.78, 5.85, 1.2, g);
    bendera.rotation.y = 0.18;
  });
  // parkiran luas kiri-kanan + kolam renang kanan depan + palem
  const parkirKiri = makeParkiran(13, 2, (v.gaya ?? 0) + 9);
  parkirKiri.position.set(-12.6, 0, 7.5); g.add(parkirKiri);
  const parkirKanan = makeParkiran(13, 2, (v.gaya ?? 0) + 13);
  parkirKanan.position.set(12.6, 0, 10.5); g.add(parkirKanan);
  const kolam = new THREE.Group(); kolam.position.set(13.2, 0, -1.5); g.add(kolam);
  box(8.6, 0.45, 6.4, mat("#e8dfc8", 0.9), 0, 0.23, 0, kolam);
  const air = mesh(new THREE.PlaneGeometry(7.6, 5.4),
    new THREE.MeshStandardMaterial({ color: "#45b5dc", roughness: 0.1, metalness: 0.25, emissive: "#1a6a8a", emissiveIntensity: 0.45 }),
    0, 0.48, 0, kolam, false);
  air.rotation.x = -Math.PI / 2;
  [-2.8, 0, 2.8].forEach((x) => {
    cyl(0.045, 0.045, 2.0, mat("#f4ecd8", 0.6), x, 1.0, 3.9, kolam, 8);
    mesh(new THREE.ConeGeometry(1.3, 0.55, 12), mat("#f2e8d8", 0.9), x, 2.15, 3.9, kolam);
    box(0.66, 0.16, 1.75, mat("#f4ecd8", 0.85), x, 0.4, 3.9, kolam);
  });
  const palem = (x: number, z: number, s = 1) => {
    const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.scale.setScalar(s); g.add(grp);
    const batang = cyl(0.13, 0.2, 3.6, mat("#8a6a4a", 0.9), 0, 1.8, 0, grp, 10);
    batang.rotation.z = 0.07;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      tube([[0.25, 3.65, 0], [0.25 + Math.sin(a) * 1.15, 4.25, Math.cos(a) * 1.15], [0.25 + Math.sin(a) * 2.0, 3.55, Math.cos(a) * 2.0]],
        0.07, mat("#4e9a4e", 0.95), grp, 10);
    }
    sph(0.17, mat("#7a5a34", 0.9), 0.12, 3.5, 0.14, grp, 10);
    sph(0.15, mat("#7a5a34", 0.9), 0.38, 3.46, -0.1, grp, 10);
  };
  palem(-8.8, 3.2, 1.15); palem(8.8, 3.2, 1.05); palem(-9.4, -2.5, 0.95); palem(18.6, 3.4, 1.1); palem(-18.6, 12, 1.0);
  [[-6.2, 10.8], [6.2, 10.8]].forEach(([x, z], i) => {
    const pohon = bubbleTree(1.25, i + 14); pohon.position.set(x, 0, z); g.add(pohon);
  });
  if (v.skala) g.scale.setScalar(v.skala);
  return aset(g, () => {}, [pintuHotel]);
}

export function makeInteriorLobiHotel(gaya = 0): AsetBangunan {
  const p = pick([
    { dinding: "#f4ecd8", sofa: "#7a5a7a", karpet: "#8a4a52", aksen: "#c8a85a" },
    { dinding: "#eef2f4", sofa: "#4a6a8a", karpet: "#4a5a7a", aksen: "#b8c0cc" },
    { dinding: "#f6ecdd", sofa: "#6a8a6a", karpet: "#6a5a48", aksen: "#d8b878" },
  ], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(13, 6.2, 8, p.dinding, "#e8dcc2", "#dcc9a8"));
  [-5.2, 5.2].forEach((x) => {
    cyl(0.36, 0.4, 6.2, mat("#fbf7ec", 0.55), x, 3.1, -1.4, g, 18);
    box(1.0, 0.32, 1.0, mat(p.aksen, 0.5, undefined, 1, 0.4), x, 5.95, -1.4, g);
    box(1.0, 0.3, 1.0, mat(p.aksen, 0.5, undefined, 1, 0.4), x, 0.15, -1.4, g);
  });
  const chand = makeLampuGantung("#e8c87a", 2.1); chand.position.set(0, 5.35, -0.5); g.add(chand);
  // meja resepsionis panjang + dinding aksen + jam-jam kota
  box(5.6, 1.18, 0.95, mat("#6a4a34", 0.5), 0, 0.59, -2.9, g);
  box(5.85, 0.1, 1.1, mat("#f4f0e8", 0.3, undefined, 1, 0.2), 0, 1.23, -2.9, g);
  box(4.4, 0.62, 0.06, mat(p.aksen, 0.45, undefined, 1, 0.45), 0, 0.66, -2.4, g);
  box(6.4, 3.1, 0.14, mat(p.sofa, 0.85), 0, 3.35, -3.85, g);
  [-1.9, 0, 1.9].forEach((x, i) => {
    const jam = cyl(0.4, 0.4, 0.08, mat("#ffffff", 0.5), x, 3.6, -3.76, g, 22);
    jam.rotation.x = Math.PI / 2;
    const jarum = box(0.045, 0.28, 0.02, mat("#2e3238"), x, 3.72, -3.7, g);
    jarum.rotation.z = -0.7 - i * 0.9;
  });
  const logo = cyl(0.55, 0.55, 0.09, mat(p.aksen, 0.35, p.aksen, 0.5, 0.5), 0, 5.15, -3.82, g, 26);
  logo.rotation.x = Math.PI / 2;
  // area duduk: sofa melengkung dua sisi + karpet + meja bundar + bunga
  const karpet = makeKarpet(6.4, 3.8, p.karpet); karpet.position.set(0, 0, 1.15); g.add(karpet);
  const sofa1 = makeSofa(p.sofa, 3.4); sofa1.position.set(-2.9, 0, 1.15); sofa1.rotation.y = Math.PI / 2; g.add(sofa1);
  const sofa2 = makeSofa(p.sofa, 3.4); sofa2.position.set(2.9, 0, 1.15); sofa2.rotation.y = -Math.PI / 2; g.add(sofa2);
  cyl(0.85, 0.85, 0.09, mat("#f4f0e8", 0.3, undefined, 1, 0.2), 0, 0.55, 1.15, g, 24);
  cyl(0.14, 0.2, 0.52, mat(p.aksen, 0.45, undefined, 1, 0.45), 0, 0.27, 1.15, g, 12);
  cyl(0.11, 0.14, 0.4, mat("#7ab0d8", 0.3), 0, 0.8, 1.15, g, 12);
  sph(0.24, mat("#e88bb0", 0.9), 0, 1.16, 1.15, g, 14);
  sph(0.18, mat("#f2c8d8", 0.9), 0.2, 1.05, 1.28, g, 12);
  sph(0.16, mat("#b8d88a", 0.9), -0.2, 1.06, 1.02, g, 12);
  // tangga megah kiri + troli koper emas kanan + piano
  for (let i = 0; i < 9; i++) box(1.9, 0.17, 0.58, mat("#e8dfc8", 0.65), -5.35, 0.24 + i * 0.36, 2.6 - i * 0.56, g);
  tube([[-4.35, 1.2, 2.9], [-4.35, 2.5, 0.6], [-4.35, 3.8, -1.7]], 0.05, mat(p.aksen, 0.4, undefined, 1, 0.5), g, 16);
  const troli = new THREE.Group(); troli.position.set(4.9, 0, 2.5); troli.rotation.y = -0.4; g.add(troli);
  box(1.15, 0.09, 0.7, mat("#a85a52", 0.85), 0, 0.32, 0, troli);
  [-0.52, 0.52].forEach((x) => [-0.3, 0.3].forEach((z) => {
    cyl(0.035, 0.035, 1.65, mat("#c8a85a", 0.35, undefined, 1, 0.65), x, 1.15, z, troli, 8);
    sph(0.09, mat("#3a3f48", 0.6), x, 0.09, z, troli, 10);
  }));
  box(1.15, 0.07, 0.7, mat("#c8a85a", 0.4, undefined, 1, 0.6), 0, 1.98, 0, troli);
  box(0.72, 0.95, 0.34, mat("#4a6a8a", 0.7), -0.12, 0.86, 0, troli);
  box(0.6, 0.42, 0.3, mat("#c87a52", 0.7), 0.18, 1.55, 0.05, troli);
  const pot1 = makeTanamanPot(1.3); pot1.position.set(-5.6, 0, -3.1); g.add(pot1);
  const pot2 = makeTanamanPot(1.3, "#8a9a7a"); pot2.position.set(5.6, 0, -3.1); g.add(pot2);
  return aset(g);
}

export function makeKamarHotel(gaya = 0): AsetBangunan {
  const kamar = makeInteriorKamarMewah(gaya);
  const g = kamar.root;
  // tambahan khas hotel: nampan sarapan di ranjang + handuk angsa + minibar
  cyl(0.34, 0.34, 0.04, mat("#c8ccd6", 0.35, undefined, 1, 0.6), -1.9, 0.82, -0.75, g, 18);
  cyl(0.09, 0.07, 0.12, mat("#ffffff", 0.4), -2.02, 0.9, -0.82, g, 12);
  cyl(0.13, 0.1, 0.07, mat("#e8b45a", 0.7), -1.74, 0.88, -0.66, g, 12);
  const angsa = sph(0.2, mat("#ffffff", 0.95), -0.85, 0.82, -0.7, g, 14);
  angsa.scale.set(1.25, 0.75, 0.9);
  tube([[-0.68, 0.9, -0.7], [-0.6, 1.18, -0.7], [-0.72, 1.3, -0.7]], 0.055, mat("#ffffff", 0.95), g, 10);
  box(0.85, 1.05, 0.62, mat("#6a4a34", 0.55), 5.05, 0.53, -0.9, g);
  box(0.68, 0.62, 0.05, mat("#2e3238", 0.4), 5.05, 0.52, -0.57, g);
  return aset(g, kamar.update);
}

export function makeRestoranHotel(gaya = 0): AsetBangunan {
  const aksen = pick(["#8a5a6a", "#4a6a8a", "#6a8a5a"], gaya);
  const g = new THREE.Group();
  g.add(makeRuang(12, 4.6, 7.5, "#f6efe2", "#e2d4bc", "#d4c2a2"));
  [-3.6, 0, 3.6].forEach((x) => {
    const j = makeJendelaDinding(2.1, 2.7, aksen); j.position.set(x, 2.55, -3.62); g.add(j);
    const lampu = makeLampuGantung("#e8c87a", 0.8); lampu.position.set(x, 3.95, 0.4); g.add(lampu);
  });
  // buffet panjang belakang
  box(7.6, 0.98, 0.85, mat("#6a4a34", 0.55), 0, 0.49, -2.85, g);
  box(7.85, 0.09, 0.98, mat("#f4f0e8", 0.35), 0, 1.02, -2.85, g);
  for (let i = 0; i < 6; i++) {
    const x = -3.1 + i * 1.24;
    cyl(0.34, 0.34, 0.16, mat("#c8ccd6", 0.3, undefined, 1, 0.65), x, 1.15, -2.85, g, 18);
    sph(0.3, mat("#dfe6ea", 0.25, undefined, 1, 0.7), x, 1.24, -2.85, g, 16).scale.y = 0.62;
    sph(0.05, mat("#8a909c", 0.4), x, 1.47, -2.85, g, 8);
  }
  // meja makan bundar taplak putih + kursi + lilin
  const posisi: [number, number][] = [[-4.1, -0.4], [-1.4, 0.15], [1.4, -0.4], [4.1, 0.15], [-2.7, 2.35], [0, 2.6], [2.7, 2.35]];
  posisi.forEach(([x, z], i) => {
    cyl(0.78, 0.62, 0.78, mat("#fbf7ec", 0.95), x, 0.39, z, g, 22);
    cyl(0.82, 0.82, 0.06, mat("#ffffff", 0.9), x, 0.8, z, g, 22);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + i * 0.35;
      const kursi = makeKursi(aksen);
      kursi.position.set(x + Math.sin(a) * 1.18, 0, z + Math.cos(a) * 1.18);
      kursi.rotation.y = a + Math.PI; g.add(kursi);
      cyl(0.15, 0.11, 0.04, mat("#ffffff", 0.4), x + Math.sin(a) * 0.52, 0.85, z + Math.cos(a) * 0.52, g, 14);
    }
    cyl(0.035, 0.045, 0.22, mat("#f6ecd8", 0.7), x, 0.94, z, g, 8);
    sph(0.045, mat("#ffdf9a", 0.4, "#e8a85a", 2), x, 1.1, z, g, 8).scale.y = 1.6;
    sph(0.13, mat("#e88bb0", 0.9), x + 0.3, 0.92, z + 0.18, g, 10);
  });
  const pot = makeTanamanPot(1.15); pot.position.set(-5.5, 0, 2.9); g.add(pot);
  const pot2 = makeTanamanPot(1.15, "#8a9a7a"); pot2.position.set(5.5, 0, 2.9); g.add(pot2);
  return aset(g);
}

// ============================================================
// KATALOG BANGUNAN (terdaftar di kode, bisa dihitung)
// ============================================================
export interface EntriKatalogBangunan {
  id: string;
  nama: string;
  deskripsi: string;
  variasi: string[];
  buat: (v?: VariasiBangunan) => AsetBangunan;
  interior: { nama: string; buat: (gaya?: number) => AsetBangunan }[];
}

export const KATALOG_BANGUNAN: EntriKatalogBangunan[] = [
  {
    id: "sekolah-sma", nama: "Sekolah SMA",
    deskripsi: "Gedung 2 lantai krem-biru, genteng cokelat, tiang bendera, gerbang pilar, kantin + perpustakaan kanan, parkir motor kiri (makeSekolahSMA).",
    variasi: ["Krem-Biru patokan", "Interior kelas hijau", "Interior kelas terakota"],
    buat: (v) => makeSekolah(v),
    interior: [
      { nama: "Ruang Kelas", buat: (g) => makeInteriorKelas(g) },
      { nama: "Perpustakaan", buat: (g) => makeInteriorPerpustakaan(g) },
      { nama: "Kantin Sekolah", buat: (g) => makeInteriorKantin(g) },
    ],
  },
  {
    id: "rumah-mewah", nama: "Rumah Mewah",
    deskripsi: "Portico 4 pilar, balkon, garasi, kolam renang, taman, pagar + gerbang, pintu utama bisa dibuka; interior megah tangga melengkung + chandelier, dapur, kamar, kamar mandi.",
    variasi: ["Krem-Cokelat Klasik", "Putih-Abu Modern", "Krem-Terakota Hangat"],
    buat: (v) => makeRumahMewah(v),
    interior: [
      { nama: "Ruang Tamu Megah", buat: (g) => makeInteriorMewah(g) },
      { nama: "Dapur Mewah", buat: (g) => makeInteriorDapurMewah(g) },
      { nama: "Kamar Tidur Mewah", buat: (g) => makeInteriorKamarMewah(g) },
      { nama: "Kamar Mandi Mewah", buat: (g) => makeInteriorKamarMandiMewah(g) },
    ],
  },
  {
    id: "gedung-kantor-interior", nama: "Gedung + Interior Kantor",
    deskripsi: "Meja kerja berkomputer, kursi kantor, ruang rapat kaca, resepsionis, pemandangan kota dari jendela.",
    variasi: ["Biru Korporat", "Hijau Segar", "Ungu Kreatif"],
    buat: (v) => makeInteriorKantor(v?.gaya ?? 0),
    interior: [{ nama: "Kantor Terbuka + Ruang Rapat", buat: (g) => makeInteriorKantor(g) }],
  },
  {
    id: "apartemen", nama: "Apartemen Kamar-Kamar",
    deskripsi: "Lorong 4 kamar, PINTU BERENGSEL bisa dibuka/tutup, karakter bisa masuk tanpa tembus, interior BERBEDA tiap kamar (biru laut, terakota, hijau, lavender; gaya 4-5 kuning mentega & pink sakura).",
    variasi: ["Mulai Biru Laut", "Mulai Terakota", "Mulai Hijau Segar", "Mulai Lavender"],
    buat: (v) => makeApartemen(v),
    interior: GAYA_KAMAR_APARTEMEN.map((k, i) => ({
      nama: `Kamar ${k.nama}`, buat: () => makeKamarApartemen(i),
    })),
  },
  {
    id: "gedung-kantor-kaca", nama: "Gedung Kantor Bertingkat Kaca",
    deskripsi: "Menara kaca 5+ lantai, podium lobi kaca, pintu putar berputar, plaza air mancur, parkiran samping.",
    variasi: ["Kaca Biru", "Kaca Hijau", "Kaca Ungu"],
    buat: (v) => makeGedungKantorKaca(v),
    interior: [{ nama: "Interior Kantor", buat: (g) => makeInteriorKantor(g) }],
  },
  {
    id: "pabrik", nama: "Pabrik",
    deskripsi: "Gudang atap gergaji, cerobong asap tinggi berasap halus, tangki silo + pipa, conveyor kotak berjalan, truk, forklift, pagar + pos satpam + palang gerbang.",
    variasi: ["Biru Industri", "Hijau Industri", "Ungu Industri"],
    buat: (v) => makePabrik(v),
    interior: [],
  },
  {
    id: "hotel-mewah", nama: "Hotel Mewah Parkiran Luas",
    deskripsi: "Hotel 5 lantai balkon, porte-cochere berpilar, bundaran air mancur, parkiran luas dua sisi mobil rapi, kolam renang + palem; lobi megah, kamar hotel, restoran.",
    variasi: ["Krem-Emas Klasik", "Putih-Biru Modern", "Krem-Terakota"],
    buat: (v) => makeHotelMewah(v),
    interior: [
      { nama: "Lobi Megah", buat: (g) => makeInteriorLobiHotel(g) },
      { nama: "Kamar Hotel", buat: (g) => makeKamarHotel(g) },
      { nama: "Restoran Hotel", buat: (g) => makeRestoranHotel(g) },
    ],
  },
];

if (KATALOG_BANGUNAN.length !== 7) throw new Error(`Katalog bangunan harus 7, dapat ${KATALOG_BANGUNAN.length}`);
export const bangunanById = (id: string) => KATALOG_BANGUNAN.find((b) => b.id === id) ?? KATALOG_BANGUNAN[0];
