// ============================================================
// BAHAN TUTORIAL WAHANA (nine 2026-12-31: "kamu siapkan
// bahannya"). Pola channel tutorial: narasi langkah 1-2-3
// cepat ceria, tiap langkah proses buatnya DITUNJUKKAN visual
// (ukur, potong, pasang, sambung, uji), masalah muncul lalu
// diperbaiki langkah berikutnya, barang boleh dibesarkan /
// dikecilkan / dimunculkan tiba-tiba dengan skala animasi
// halus pop-in agar jelas, tetangga mengejek lalu akhirnya
// ikut main, penutup tanya komentar buat tutorial apa lagi.
// BUKAN salju. Tema contoh: wahana air mini halaman tropis.
// Semua aset kode 3D orisinal, terang tidak silau, anti-tembus.
// ============================================================
import * as THREE from "three";
import { box, clamp, cyl, mat, mesh, sph, tube } from "../original/util";

/** Skala pop-in halus (easeOutBack) untuk barang tutorial yang
 * dimunculkan/dibesarkan tiba-tiba agar jelas di kamera. */
export function skalaPopIn(t: number, t0: number, dur = 0.55): number {
  const u = clamp((t - t0) / dur);
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
}

export interface BahanTutorial {
  nama: string;
  fungsi: string;
  bisaDibesarkan: boolean;
}
/** Katalog bahan tutorial wahana air mini halaman tropis. */
export const KATALOG_BAHAN_TUTORIAL: BahanTutorial[] = [
  { nama: "meteran ukur", fungsi: "langkah 1 ukur halaman, tandai tempat kolam", bisaDibesarkan: true },
  { nama: "kolam karet", fungsi: "kolam wahana, ring tiup + air lembut", bisaDibesarkan: true },
  { nama: "seluncuran air", fungsi: "ramp melengkung dari menara ke kolam", bisaDibesarkan: false },
  { nama: "menara seluncuran + tangga", fungsi: "platform atas + tangga naik aman", bisaDibesarkan: false },
  { nama: "perahu karet", fungsi: "kendaraan wahana dinaiki berdua", bisaDibesarkan: true },
  { nama: "kincir air sepeda bekas", fungsi: "sepeda bekas dipakai ulang jadi pengangkat perahu", bisaDibesarkan: true },
  { nama: "pompa sepeda", fungsi: "pompa air tenaga kayuh", bisaDibesarkan: true },
  { nama: "selang air", fungsi: "sambungan keran ke atas seluncuran", bisaDibesarkan: false },
  { nama: "ember/baskom besar", fungsi: "wadah air, bisa dibesarkan pop-in untuk tutorial", bisaDibesarkan: true },
  { nama: "keran + pipa", fungsi: "sumber air rumah", bisaDibesarkan: true },
  { nama: "karung uji", fungsi: "uji seluncuran sebelum manusia naik", bisaDibesarkan: true },
  { nama: "tambal karet", fungsi: "perbaiki bocor kolam", bisaDibesarkan: true },
  { nama: "tali pengangkat", fungsi: "tali kincir menarik perahu naik", bisaDibesarkan: false },
];

/** Pola langkah tutorial: masalah -> perbaikan langkah berikut. */
export const POLA_TUTORIAL_WAHANA = {
  pola: "tutorial bangun wahana langkah demi langkah, bukan sekadar cerita",
  langkah: [
    "1 ukur halaman + tandai tempat (tetangga mengejek dari jemuran)",
    "2 pasang kolam karet + isi air pelan-pelan",
    "masalah: kolam bocor muncrat",
    "3 tambal bocor tekan sampai rapat",
    "masalah: pompa lemah",
    "4 sambung pompa sepeda bekas, kayuh",
    "masalah: air muncrat ke jemuran tetangga",
    "5 belokkan selang ke atas seluncuran",
    "masalah: seluncuran terlalu licin",
    "6 uji dulu pakai karung biar aman",
    "7 pasang kincir sepeda bekas jadi pengangkat perahu",
    "8 naik berdua pegangan kuat, tetangga pengejek ikut naik tertawa",
    "penutup: tanya komentar besok buat tutorial apa lagi",
  ],
  aturan: [
    "narasi langkah diucapkan + subtitle karaoke, tanpa title card/tulisan adegan besar",
    "tiap langkah proses buat ditunjukkan: ukur, potong, pasang, sambung, uji",
    "barang boleh dibesarkan/dikecilkan/dimunculkan pop-in skala halus agar jelas",
    "kendaraan lokal bekas dipakai ulang jadi wahana (sepeda -> kincir pengangkat)",
    "uji karung/boneka dulu sebelum manusia naik",
    "tetangga mengejek di awal, akhirnya ikut main",
  ],
} as const;

/** Kolam karet: ring tiup dua tingkat + air biru lembut beriak. */
export function makeKolamKaret(r = 1.9) {
  const g = new THREE.Group();
  const ring1 = mesh(new THREE.TorusGeometry(r, 0.24, 14, 44), mat("#3a9ad8", 0.55), 0, 0.24, 0, g);
  ring1.rotation.x = Math.PI / 2;
  const ring2 = mesh(new THREE.TorusGeometry(r, 0.22, 14, 44), mat("#57b8e8", 0.55), 0, 0.58, 0, g);
  ring2.rotation.x = Math.PI / 2;
  const alas = cyl(r + 0.1, r + 0.16, 0.1, mat("#2e7ab8", 0.7), 0, 0.05, 0, g, 44);
  void alas;
  const air = mesh(new THREE.CircleGeometry(r - 0.05, 44),
    new THREE.MeshStandardMaterial({ color: "#8fd4f2", roughness: 0.25, transparent: true, opacity: 0.88 }),
    0, 0.52, 0, g, false);
  air.rotation.x = -Math.PI / 2;
  air.name = "air-kolam";
  // tambal karet (muncul langkah 3)
  const tambal = box(0.55, 0.4, 0.06, mat("#f2a65a", 0.7), r * 0.72, 0.42, r * 0.72, g);
  tambal.rotation.y = Math.PI / 4;
  tambal.name = "tambal";
  return { group: g, air, tambal };
}

/** Menara seluncuran: 4 tiang, platform, pagar, tangga. */
export function makeMenaraSeluncuran(tinggi = 2.25) {
  const g = new THREE.Group();
  const kayu = mat("#b07a4a", 0.8), kayu2 = mat("#96653a", 0.8);
  [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]].forEach(([x, z]) =>
    box(0.14, tinggi, 0.14, kayu, x, tinggi / 2, z, g));
  box(1.45, 0.12, 1.45, kayu2, 0, tinggi, 0, g);
  // pagar platform tiga sisi (sisi seluncuran terbuka +x)
  box(0.07, 0.07, 1.4, kayu, -0.68, tinggi + 0.62, 0, g);
  box(1.4, 0.07, 0.07, kayu, 0, tinggi + 0.62, -0.68, g);
  box(1.4, 0.07, 0.07, kayu, 0, tinggi + 0.62, 0.68, g);
  [[-0.68, -0.68], [-0.68, 0.68], [0.68, -0.68], [0.68, 0.68]].forEach(([x, z]) =>
    box(0.08, 0.66, 0.08, kayu, x, tinggi + 0.33, z, g));
  // atap kanopi lembut
  const atap = box(1.45, 0.09, 1.45, mat("#57b2a8", 0.75), 0, tinggi + 2.15, 0, g);
  atap.rotation.z = 0.08;
  [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([x, z]) =>
    cyl(0.04, 0.04, 1.25, kayu2, x, tinggi + 1.5, z, g, 8));
  // tangga belakang (-x)
  for (let i = 0; i < 6; i++)
    box(0.34, 0.07, 0.9, kayu2, -0.85 - i * 0.3, tinggi - 0.32 - i * 0.36, 0, g);
  const rel = tube([[-0.8, tinggi + 0.55, -0.5], [-1.7, tinggi - 0.5, -0.5], [-2.55, 0.75, -0.5]], 0.035, kayu, g);
  void rel;
  return g;
}

/** Seluncuran air melengkung dari titik atas ke kolam.
 * Mengembalikan grup + fungsi titik di jalur (u 0..1). */
export function makeSeluncuranAir(
  atas: [number, number, number], bawah: [number, number, number],
) {
  const g = new THREE.Group();
  const titik = (u: number): THREE.Vector3 => {
    const x = atas[0] + (bawah[0] - atas[0]) * u;
    const z = atas[2] + (bawah[2] - atas[2]) * u;
    const y = atas[1] + (bawah[1] - atas[1]) * (u * u * (3 - 2 * u)) + Math.sin(u * Math.PI) * 0.12;
    return new THREE.Vector3(x, y, z);
  };
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = titik(i / N), b = titik((i + 1) / N);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    // LEBAR 2,05: perahu berdua muat, tidak tembus dinding samping
    const seg = box(2.05, 0.09, a.distanceTo(b) + 0.06, mat(i % 2 ? "#57b8e8" : "#3a9ad8", 0.45), mid.x, mid.y, mid.z, g);
    seg.lookAt(b.x, b.y, b.z); // ramp halus, bukan tangga
  }
  // dinding samping seluncuran (tube mengikuti jalur)
  const arah = new THREE.Vector3(bawah[0] - atas[0], 0, bawah[2] - atas[2]).normalize();
  const samping = new THREE.Vector3(-arah.z, 0, arah.x);
  [-1.06, 1.06].forEach((off) => { // dinding samping di luar lebar perahu (setengah lebar perahu 0,94)
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 10; i++) {
      const p = titik(i / 10).addScaledVector(samping, off);
      pts.push([p.x, p.y + 0.2, p.z]);
    }
    tube(pts, 0.07, mat("#2e7ab8", 0.5), g, 24);
  });
  return { group: g, titik };
}

/** Perahu karet dinaiki berdua: ring oval, lantai, dua bangku,
 * pegangan sisi. */
export function makePerahuKaret() {
  const g = new THREE.Group();
  const ring = mesh(new THREE.TorusGeometry(0.78, 0.24, 14, 36), mat("#f2994a", 0.55), 0, 0.26, 0, g);
  ring.rotation.x = Math.PI / 2;
  ring.scale.set(1.35, 1, 1);
  const lantai = cyl(0.78, 0.78, 0.09, mat("#d97f36", 0.7), 0, 0.1, 0, g, 32);
  lantai.scale.set(1.35, 1, 1);
  box(0.5, 0.16, 1.05, mat("#f6c453", 0.65), -0.42, 0.34, 0, g); // bangku belakang
  box(0.5, 0.16, 1.05, mat("#f6c453", 0.65), 0.42, 0.34, 0, g);  // bangku depan
  [-0.72, 0.72].forEach((z) => {
    const peg = mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 18, Math.PI), mat("#8a5a34", 0.6), 0, 0.48, z, g);
    peg.rotation.y = Math.PI / 2;
  });
  sph(0.09, mat("#57b2a8", 0.5), 1.02, 0.42, 0, g, 10); // hidung perahu
  return g;
}

/** Sepeda bekas jadi kincir air pengangkat: rangka sepeda,
 * roda kincir besar berdayung, pedal berputar, gulungan tali. */
export function makeKincirSepeda() {
  const g = new THREE.Group();
  const besi = mat("#5a7fa8", 0.45, undefined, 1, 0.35);
  // rangka sepeda sederhana
  tube([[0, 0.55, 0], [0.55, 1.05, 0], [0.95, 0.55, 0]], 0.045, besi, g);
  tube([[0, 0.55, 0], [0.35, 1.08, 0]], 0.045, besi, g);
  tube([[0.35, 1.08, 0], [0.95, 0.55, 0]], 0.04, besi, g);
  tube([[0.95, 0.55, 0], [1.05, 1.12, 0]], 0.04, besi, g);
  box(0.42, 0.08, 0.3, mat("#8a5a34", 0.7), 0.32, 1.16, 0, g); // sadel
  const stang = cyl(0.03, 0.03, 0.62, besi, 1.05, 1.16, 0, g, 8);
  stang.rotation.x = Math.PI / 2;
  // roda belakang kecil + roda depan kincir besar
  const rodaKecil = mesh(new THREE.TorusGeometry(0.42, 0.05, 10, 28), mat("#3a3f4a", 0.8), 0, 0.45, 0, g);
  void rodaKecil;
  const kincir = new THREE.Group();
  kincir.position.set(1.55, 0.95, 0);
  g.add(kincir);
  const ringK = mesh(new THREE.TorusGeometry(0.85, 0.055, 10, 36), mat("#3a9ad8", 0.5), 0, 0, 0, kincir);
  void ringK;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const dayung = box(0.34, 0.5, 0.06, mat(i % 2 ? "#57b2a8" : "#f2994a", 0.6),
      Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0, kincir);
    dayung.rotation.z = a + Math.PI / 2;
    const jari = cyl(0.025, 0.025, 0.85, besi, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0, kincir, 6);
    jari.rotation.z = a - Math.PI / 2;
  }
  cyl(0.11, 0.11, 0.3, mat("#8a5a34", 0.6), 0, 0, 0, kincir, 12).rotation.x = Math.PI / 2;
  // penyangga kincir
  tube([[1.55, 0.95, 0.25], [1.15, 0.02, 0.55]], 0.04, besi, g);
  tube([[1.55, 0.95, -0.25], [1.15, 0.02, -0.55]], 0.04, besi, g);
  tube([[1.55, 0.95, 0.25], [1.95, 0.02, 0.55]], 0.04, besi, g);
  tube([[1.55, 0.95, -0.25], [1.95, 0.02, -0.55]], 0.04, besi, g);
  // pedal
  const pedal = new THREE.Group();
  pedal.position.set(0.42, 0.55, 0);
  g.add(pedal);
  cyl(0.16, 0.16, 0.05, besi, 0, 0, 0, pedal, 18).rotation.x = Math.PI / 2;
  box(0.05, 0.62, 0.05, besi, 0, 0, 0.14, pedal);
  box(0.24, 0.05, 0.14, mat("#3a3f4a", 0.8), 0, 0.33, 0.2, pedal);
  box(0.24, 0.05, 0.14, mat("#3a3f4a", 0.8), 0, -0.33, -0.2, pedal);
  return { group: g, kincir, pedal };
}

/** Ember/baskom yang bisa dibesarkan pop-in untuk tutorial. */
export function makeEmberBesar(warna = "#57b2a8") {
  const g = new THREE.Group();
  cyl(0.42, 0.32, 0.55, mat(warna, 0.6), 0, 0.28, 0, g, 24);
  const bibir = mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 28), mat(warna, 0.55), 0, 0.56, 0, g);
  bibir.rotation.x = Math.PI / 2;
  const air = mesh(new THREE.CircleGeometry(0.38, 24),
    new THREE.MeshStandardMaterial({ color: "#8fd4f2", roughness: 0.25, transparent: true, opacity: 0.9 }),
    0, 0.5, 0, g, false);
  air.rotation.x = -Math.PI / 2;
  const gagang = mesh(new THREE.TorusGeometry(0.4, 0.03, 8, 24, Math.PI), mat("#8a94a4", 0.45), 0, 0.56, 0, g);
  void gagang;
  return g;
}

/** Keran + pipa di dinding rumah. */
export function makeKeranPipa() {
  const g = new THREE.Group();
  cyl(0.055, 0.055, 0.85, mat("#8a94a4", 0.4, undefined, 1, 0.4), 0, 0.42, 0, g, 10);
  const leher = cyl(0.05, 0.05, 0.34, mat("#b8c4d4", 0.35, undefined, 1, 0.45), 0, 0.86, 0.14, g, 10);
  leher.rotation.x = Math.PI / 2.6;
  cyl(0.045, 0.055, 0.16, mat("#b8c4d4", 0.35, undefined, 1, 0.45), 0, 0.78, 0.3, g, 10);
  const putaran = mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 20), mat("#3a9ad8", 0.5), 0, 0.98, 0.05, g);
  putaran.rotation.x = Math.PI / 2;
  return g;
}

/** Selang air mengikuti titik-titik (tube lembut hijau). */
export function makeSelang(pts: [number, number, number][]) {
  const g = new THREE.Group();
  tube(pts, 0.055, mat("#3f9a6a", 0.65), g, 32);
  const ujung = pts[pts.length - 1];
  cyl(0.07, 0.055, 0.18, mat("#f2a65a", 0.5), ujung[0], ujung[1], ujung[2], g, 10);
  return g;
}

/** Karung uji seluncuran. */
export function makeKarungUji() {
  const g = new THREE.Group();
  const badan = sph(0.34, mat("#d8c49a", 0.9), 0, 0.3, 0, g, 14);
  badan.scale.set(1, 0.85, 0.8);
  cyl(0.13, 0.2, 0.22, mat("#c4a878", 0.9), 0, 0.62, 0, g, 12);
  const ikat = mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 18), mat("#8a5a34", 0.8), 0, 0.54, 0, g);
  ikat.rotation.x = Math.PI / 2;
  return g;
}

/** Meteran ukur dibentangkan di tanah + kotak meteran di ujung. */
export function makeMeteran(panjang = 3.4) {
  const g = new THREE.Group();
  box(panjang, 0.03, 0.16, mat("#f6c453", 0.6), panjang / 2, 0.03, 0, g);
  for (let i = 0; i <= 10; i++)
    box(0.03, 0.04, 0.16, mat("#3a3f4a", 0.7), (i / 10) * panjang, 0.035, 0, g);
  box(0.34, 0.3, 0.24, mat("#3a3f4a", 0.6), -0.1, 0.17, 0, g);
  sph(0.07, mat("#f2994a", 0.5), -0.1, 0.36, 0, g, 10);
  return g;
}

/** Skala BESAR penonton puas (nine 2026-12-31 koreksi film
 * pertama: "ukuran kolam nya harus besar biar penonton puas
 * seluncuran kurang tinggi, nanti ada kamera drone sorot
 * adegan kolam dari atas meluncur ke bawah itu baru seru" +
 * "kita harus utamakan cerita penonton puas"). */
export const SKALA_WAHANA_BESAR = {
  kolamRadius: 3.3,          // diameter 6,6 memenuhi halaman
  menaraTinggi: 4.6,         // seluncuran jauh lebih tinggi
  seluncuranAtas: [-3.55, 4.68, -1.55],
  seluncuranBawah: [0.1, 0.62, 1.05],
  drone: "sorot dari atas ikuti karung/perahu/Bimo meluncur ke bawah splash, turun mendekat; dialog tetap zoom berani",
  aturan: "jangan tanggung: wahana besar memuaskan penonton usia 6-18, karakter kecil dibanding kolam saat drone/establishing",
} as const;
