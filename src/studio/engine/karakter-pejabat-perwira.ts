// ============================================================
// KARAKTER PEJABAT + PERWIRA FIKTIF — SKILL ADEGAN LAMARAN
// Nine 2027-01-02 kirim gambar referensi: "buatkan karakter
// seperti ini ya bisa". Ini versi ORISINAL gaya gambar itu —
// tokoh fiktif, BUKAN orang asli, tanpa nama/logo/lambang asli:
//  1. Pak Wira — pria tua berwibawa: peci hitam, kemeja krem
//     lengan panjang dua saku dada + kancing, celana krem,
//     kacamata hitam, keriput hangat, badan tegap.
//  2. Perwira "FUAD" (nama fiktif di papan nama) — perwira
//     militer: baret hijau emblem fiktif, seragam hijau lengan
//     pendek, kacamata hitam, kumis tipis, bintang bahu,
//     wing + medali fiktif, sabuk gesper emas, lengan kekar.
// Basis karakter lamaran (patokan nine): model animasi tidak
// diganti, wajah bersih, TANPA GIGI, anti-kembar (skin/rambut/
// alis/hidung/senyum beda), gerak GERAKAN.md (jalan searah,
// napas, follow-through), anti-tembus aksesoris menempel pas.
// Untuk render GitHub salin ke src/studio/engine/ (outfit
// kemejaKrem + seragamHijau ada di lamaran-character.ts).
// ============================================================
import * as THREE from "three";
import { box, cyl, mat, sph, textPlane } from "../original/util";
import { Character, type Pose, type Spec } from "./lamaran-character";

export const SPEC_PAK_WIRA: Spec = {
  skin: "#c98a5e", hair: "#4a4245", hairStyle: "short",
  hairVariant: 7, smileVariant: 11, mimicVariant: 5,
  browVariant: 9, noseVariant: 13, keriput: 2,
  outfit: "kemejaKrem", peci: true, scale: 1.05,
};
export const SPEC_PERWIRA_FUAD: Spec = {
  skin: "#6e4023", hair: "#191211", hairStyle: "buzz",
  hairVariant: 3, smileVariant: 17, mimicVariant: 14,
  browVariant: 19, noseVariant: 6, keriput: 0,
  outfit: "seragamHijau", mustache: true, scale: 1.08, // tinggi kekar diatur di makePerwiraFuad
};

const hitam = () => mat("#141216", 0.35);
const emas = () => mat("#c8a85a", 0.3, "#c8a85a", 0.25, 0.7);

/** Cari grup kepala (y=1.09 di torso) / torso (y=0.9) agar
 *  aksesoris mengikuti gerak kepala/badan, tidak melayang. */
function grupDiY(c: Character, y: number): THREE.Object3D {
  // Kepala y=1.09 anak torso; torso = parent kepala (grup kaki
  // juga y=0.9, jangan sampai aksesoris menempel di kaki).
  let kepala: THREE.Object3D = c.root;
  c.root.traverse((o) => { if (Math.abs(o.position.y - 1.09) < 0.001 && o !== c.root) kepala = o; });
  return y === 1.09 ? kepala : (kepala.parent ?? c.root);
}

/** Kacamata hitam gaya gambar: lensa gelap lebar + gagang ke telinga. */
function kacamataHitam(kepala: THREE.Object3D) {
  const g = new THREE.Group(); g.name = "kacamata-fuad";
  for (const sx of [-1, 1]) {
    const lensa = sph(0.145, mat("#0d0d10", 0.12, undefined, 1, 0.4), sx * 0.175, 0.01, 0.44, g);
    lensa.scale.set(1.15, 0.92, 0.42);
    box(0.02, 0.03, 0.5, hitam(), sx * 0.47, 0.05, 0.2, g).rotation.y = sx * 0.32;
  }
  box(0.11, 0.03, 0.03, hitam(), 0, 0.045, 0.475, g);
  kepala.add(g);
  return g;
}

export function makePakWira(): Character {
  const c = new Character(SPEC_PAK_WIRA);
  const kepala = grupDiY(c, 1.09), torso = grupDiY(c, 0.9);
  kacamataHitam(kepala); // peci hitam dari spec.peci
  // Dua saku dada kemeja krem + kancing + kerah (menempel dada)
  for (const sx of [-1, 1]) {
    box(0.17, 0.19, 0.025, mat("#e7dbc2", 0.65), sx * 0.155, 0.38, 0.27, torso).rotation.x = -0.1;
    box(0.17, 0.05, 0.03, mat("#ded0b2", 0.65), sx * 0.155, 0.49, 0.265, torso).rotation.x = -0.1;
    sph(0.016, mat("#8a7a5c", 0.4), sx * 0.155, 0.44, 0.262, torso);
  }
  for (let i = 0; i < 4; i++) sph(0.018, mat("#d8c9a8", 0.4), 0, 0.52 - i * 0.15, 0.252 + (i > 1 ? 0.012 : 0), torso);
  const kerah = cyl(0.13, 0.16, 0.09, mat("#e7dbc2", 0.65), 0, 0.66, 0.01, torso, 24);
  kerah.scale.z = 0.85;
  sph(0.028, emas(), 0.19, 0.56, 0.225, torso); // pin kecil fiktif
  return c;
}

export function makePerwiraFuad(): Character {
  const c = new Character(SPEC_PERWIRA_FUAD);
  const kepala = grupDiY(c, 1.09), torso = grupDiY(c, 0.9);
  // FUAD tinggi kekar, lebih tinggi dari karakter lain (nine):
  // skala tegak 1.26 (Pak Wira 1.05) + lebar 1.16 badan kekar.
  c.root.scale.set(1.16, 1.26, 1.16);
  kacamataHitam(kepala);
  // Bahu/deltoid kekar seragam hijau menempel torso
  for (const sx of [-1, 1]) {
    const bahu = sph(0.145, mat("#2e4a34", 0.62), sx * 0.32, 0.52, 0, torso);
    bahu.scale.set(1.05, 1.25, 1.05);
  }
  // Baret hijau miring + emblem emas fiktif (bukan lambang asli)
  const baret = new THREE.Group();
  const topi = sph(0.5, mat("#2e5a3a", 0.8), 0, 0, 0, baret);
  topi.scale.set(1.02, 0.34, 1.0);
  cyl(0.47, 0.49, 0.09, mat("#274e33", 0.8), 0, -0.1, 0, baret, 36);
  const emblem = cyl(0.075, 0.075, 0.03, emas(), 0.3, -0.02, 0.4, baret, 24);
  emblem.rotation.x = Math.PI / 2 - 0.25; emblem.rotation.z = -0.5;
  sph(0.035, mat("#7a2e2e", 0.5), 0.3, -0.01, 0.425, baret);
  baret.position.set(0.05, 0.42, -0.02);
  baret.rotation.z = -0.14; baret.rotation.x = -0.06;
  kepala.add(baret);
  // Papan nama fiktif + wing + medali + saku dada
  const nama = textPlane("FUAD", 0.24, 0.07, "#f2ead2", "#1c2a20", "bold 72px Arial, sans-serif");
  nama.position.set(-0.16, 0.44, 0.285); nama.rotation.x = -0.1; torso.add(nama);
  for (const sx of [-1, 1]) {
    box(0.16, 0.18, 0.025, mat("#2a4430", 0.65), sx * 0.155, 0.26, 0.25, torso).rotation.x = -0.08;
    // Bintang bahu di epaulet (fiktif)
    box(0.2, 0.035, 0.13, mat("#223c28", 0.7), sx * 0.3, 0.6, 0, torso).rotation.z = sx * -0.18;
    for (let i = 0; i < 3; i++) {
      const bintang = sph(0.028, emas(), sx * (0.24 + i * 0.065), 0.632 - i * 0.012, 0, torso);
      bintang.scale.set(1, 0.45, 1);
    }
  }
  // Wing dada + barisan medali warna lembut (fiktif)
  box(0.2, 0.045, 0.02, emas(), 0.16, 0.47, 0.255, torso).rotation.x = -0.1;
  sph(0.035, emas(), 0.16, 0.47, 0.265, torso);
  const warnaMedali = ["#8a4a3a", "#3a5a7a", "#7a6a3a", "#4a6a4a", "#6a4a6a", "#8a7a4a"];
  warnaMedali.forEach((w, i) => box(0.055, 0.04, 0.018, mat(w, 0.55),
    0.085 + (i % 3) * 0.062, 0.4 - Math.floor(i / 3) * 0.048, 0.256, torso).rotation.x = -0.1);
  sph(0.045, emas(), -0.16, 0.14, 0.255, torso); // lencana saku
  // Sabuk hitam + gesper emas besar
  const sabuk = cyl(0.315, 0.325, 0.09, hitam(), 0, 0.02, 0, torso, 36);
  sabuk.scale.z = 0.84;
  box(0.14, 0.1, 0.035, emas(), 0, 0.02, 0.265, torso);
  return c;
}

/** Pose jalan berdua searah gaya gambar (tegap, lengan ayun
 *  berlawanan, kaki melangkah ke depan — GERAKAN.md). */
export function poseJalanPejabatPerwira(
  wira: Character, fuad: Character, t: number, p: [number, number, number], ry = 0,
) {
  const jalan = (c: Character, x: number, fase: number, tegap: number): Pose => {
    const s = Math.sin(t * 4.4 + fase), s2 = Math.sin(t * 4.4 + fase + Math.PI);
    return {
      p: [p[0] + x, p[1] + Math.abs(Math.cos(t * 4.4 + fase)) * 0.03, p[2]],
      ry, lean: 0.04, mouth: "flat", alis: "netral",
      head: [0.02, tegap, 0],
      l: [0.44, -0.02 + s2 * 0.05, 0.05 + s2 * 0.16],
      r: [-0.44, -0.02 + s * 0.05, 0.05 + s * 0.16],
      lf: [0.15, 0.075 + Math.max(0, s) * 0.09, s * 0.24],
      rf: [-0.15, 0.075 + Math.max(0, s2) * 0.09, s2 * 0.24],
    };
  };
  wira.pose(jalan(wira, -0.85, 0, 0.12), t);
  fuad.pose(jalan(fuad, 0.92, 0.6, -0.18), t);
}

export const SPEC_PAK_ARKA: Spec = {
  skin: "#b97a52", hair: "#171312", hairStyle: "crew",
  hairVariant: 0, smileVariant: 8, mimicVariant: 11,
  browVariant: 14, noseVariant: 9, keriput: 2,
  outfit: "jacket", scale: 1.02,
};

/** Pak Arka — tokoh fiktif orisinal gaya foto nine: pria kurus
 *  berwibawa, rambut hitam belah samping, wajah tenang, jas biru,
 *  kemeja putih, dasi merah, pin dada kecil fiktif. Bukan orang asli. */
export function makePakArka(): Character {
  const c = new Character(SPEC_PAK_ARKA);
  c.root.scale.set(0.92, 1.04, 0.92); // badan kurus tegap
  const torso = grupDiY(c, 0.9);
  const biru = mat("#174a8b", 0.48), biruGelap = mat("#123a70", 0.5);
  // Badan jas biru menempel torso + bahu
  const jas = cyl(0.31, 0.35, 0.72, biru, 0, 0.32, 0, torso, 36); jas.scale.z = 0.84;
  for (const sx of [-1, 1]) {
    // Lapel jas
    box(0.15, 0.38, 0.035, biruGelap, sx * 0.14, 0.48, 0.255, torso).rotation.z = sx * -0.38;
    // Saku jas + kancing
    box(0.14, 0.035, 0.025, biruGelap, sx * 0.18, 0.08, 0.255, torso);
  }
  // Kemeja putih segitiga dada + kerah
  box(0.15, 0.52, 0.03, mat("#ffffff", 0.55), 0, 0.42, 0.262, torso);
  for (const sx of [-1, 1]) box(0.13, 0.07, 0.035, mat("#ffffff", 0.55), sx * 0.1, 0.66, 0.24, torso).rotation.z = sx * -0.45;
  // Dasi merah: simpul + badan dasi runcing
  box(0.09, 0.1, 0.04, mat("#d92323", 0.45), 0, 0.62, 0.285, torso);
  box(0.085, 0.5, 0.035, mat("#d92323", 0.45), 0, 0.34, 0.29, torso);
  // Pin dada kecil fiktif merah-putih + medali bulat
  box(0.045, 0.11, 0.02, mat("#ffffff", 0.5), 0.2, 0.5, 0.27, torso);
  box(0.045, 0.055, 0.022, mat("#d92323", 0.5), 0.2, 0.53, 0.272, torso);
  sph(0.032, emas(), 0.2, 0.42, 0.275, torso);
  sph(0.025, biruGelap, 0, 0.02, 0.27, torso); // kancing jas
  return c;
}

// ============================================================
// TIGA KARAKTER BERTIGA FIKTIF (nine 2027-01-02 kirim foto
// bertiga: "ini bisa muse jadi karakter"). Versi ORISINAL gaya
// foto itu — tokoh fiktif, BUKAN orang asli, tanpa nama/logo/
// lambang asli:
//  1. Bu Kartika — ibu tua berwibawa: rambut hitam bob pendek,
//     kacamata, blazer merah, atasan hitam, kalung, melambai.
//  2. Pak Danendra — pria kurus tenang: rambut hitam belah
//     samping, kemeja hitam lengan panjang, pin dada kecil.
//  3. Pak Bagas — pria ramah: peci hitam, kemeja merah lengan
//     panjang, papan nama fiktif "BAGAS", pin bulat kecil.
// Anti-kembar: skin/rambut/alis/hidung/senyum beda, cewek tanpa
// kumis, cowok celana panjang bukan rok, tanpa gigi.
// ============================================================
export const SPEC_BU_KARTIKA: Spec = {
  skin: "#d99a6c", hair: "#171214", hairStyle: "bob",
  hairVariant: 5, smileVariant: 3, mimicVariant: 8,
  browVariant: 6, noseVariant: 11, keriput: 2,
  outfit: "blazerMerah", female: true, glasses: true, scale: 0.98,
};
export const SPEC_PAK_DANENDRA: Spec = {
  skin: "#b97a52", hair: "#171312", hairStyle: "parting",
  hairVariant: 2, smileVariant: 14, mimicVariant: 17,
  browVariant: 11, noseVariant: 4, keriput: 2,
  outfit: "kemejaHitam", scale: 1.03,
};
export const SPEC_PAK_BAGAS: Spec = {
  skin: "#c98a5e", hair: "#1b1214", hairStyle: "short",
  hairVariant: 9, smileVariant: 20, mimicVariant: 2,
  browVariant: 16, noseVariant: 18, keriput: 1,
  outfit: "kemejaMerah", peci: true, scale: 1.0,
};

/** Bu Kartika — ibu fiktif blazer merah atasan hitam, kacamata. */
export function makeBuKartika(): Character {
  const c = new Character(SPEC_BU_KARTIKA);
  const torso = grupDiY(c, 0.9);
  const merah = mat("#c81e1e", 0.5), merahGelap = mat("#a31414", 0.52);
  const blazer = cyl(0.32, 0.37, 0.74, merah, 0, 0.3, 0, torso, 36); blazer.scale.z = 0.84;
  for (const sx of [-1, 1]) {
    box(0.16, 0.42, 0.035, merahGelap, sx * 0.16, 0.46, 0.25, torso).rotation.z = sx * -0.34; // lapel
    box(0.15, 0.035, 0.025, merahGelap, sx * 0.19, 0.05, 0.255, torso); // saku
    const bahu = sph(0.13, merah, sx * 0.31, 0.56, 0, torso); bahu.scale.set(1, 0.9, 1);
  }
  box(0.17, 0.56, 0.03, mat("#16141a", 0.55), 0, 0.4, 0.262, torso); // atasan hitam
  // Kalung manik kecil di leher + liontin
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.15 + 0.7 * (i / 8));
    sph(0.02, mat("#2a2a30", 0.35), Math.cos(a) * 0.13, 0.62 - Math.sin(a) * 0.1, 0.26, torso);
  }
  sph(0.035, emas(), 0, 0.5, 0.285, torso);
  sph(0.025, merahGelap, 0, -0.02, 0.27, torso); // kancing blazer
  return c;
}

/** Pak Danendra — pria fiktif kurus kemeja hitam, pin dada kecil. */
export function makePakDanendra(): Character {
  const c = new Character(SPEC_PAK_DANENDRA);
  c.root.scale.set(0.92, 1.05, 0.92); // kurus tegap
  const torso = grupDiY(c, 0.9);
  const hitamKemeja = mat("#1c1a20", 0.55);
  const kemeja = cyl(0.31, 0.34, 0.74, hitamKemeja, 0, 0.31, 0, torso, 36); kemeja.scale.z = 0.84;
  for (const sx of [-1, 1]) {
    box(0.15, 0.18, 0.025, mat("#26242c", 0.6), sx * 0.155, 0.34, 0.255, torso).rotation.x = -0.08; // saku dada
    box(0.12, 0.06, 0.03, hitamKemeja, sx * 0.09, 0.68, 0.22, torso).rotation.z = sx * -0.4; // kerah
  }
  for (let i = 0; i < 5; i++) sph(0.016, mat("#3a3842", 0.4), 0, 0.58 - i * 0.14, 0.272, torso); // kancing
  box(0.04, 0.1, 0.02, mat("#ffffff", 0.5), 0.2, 0.52, 0.262, torso); // pin fiktif
  box(0.04, 0.05, 0.022, mat("#d92323", 0.5), 0.2, 0.545, 0.264, torso);
  return c;
}

/** Pak Bagas — pria fiktif peci hitam kemeja merah, papan nama BAGAS. */
export function makePakBagas(): Character {
  const c = new Character(SPEC_PAK_BAGAS);
  const torso = grupDiY(c, 0.9);
  const merah = mat("#c81e1e", 0.52);
  const kemeja = cyl(0.33, 0.36, 0.74, merah, 0, 0.31, 0, torso, 36); kemeja.scale.z = 0.85;
  for (const sx of [-1, 1]) {
    box(0.15, 0.17, 0.025, mat("#ad1616", 0.58), sx * 0.16, 0.3, 0.26, torso).rotation.x = -0.08;
    box(0.12, 0.06, 0.03, merah, sx * 0.09, 0.68, 0.23, torso).rotation.z = sx * -0.4;
  }
  for (let i = 0; i < 5; i++) sph(0.016, mat("#7a0f0f", 0.4), 0, 0.58 - i * 0.14, 0.28, torso);
  const nama = textPlane("BAGAS", 0.22, 0.065, "#ffffff", "#8a1010", "bold 72px Arial, sans-serif");
  nama.position.set(-0.16, 0.47, 0.278); nama.rotation.x = -0.08; torso.add(nama);
  const pin = cyl(0.05, 0.05, 0.02, mat("#ffffff", 0.45), 0.2, 0.47, 0.272, torso, 24);
  pin.rotation.x = Math.PI / 2 - 0.08;
  sph(0.028, mat("#c81e1e", 0.45), 0.2, 0.47, 0.285, torso);
  return c;
}

export const KARAKTER_PEJABAT_PERWIRA = [
  { id: "pak-wira", nama: "Pak Wira", peran: "pejabat tua berpeci kemeja krem kacamata hitam (fiktif)", buat: makePakWira },
  { id: "perwira-fuad", nama: "Perwira FUAD", peran: "perwira militer hijau baret kacamata hitam, kulit gelap, tinggi kekar paling tinggi (fiktif)", buat: makePerwiraFuad },
  { id: "pak-arka", nama: "Pak Arka", peran: "pejabat fiktif kurus berwibawa rambut belah samping jas biru dasi merah", buat: makePakArka },
  { id: "bu-kartika", nama: "Bu Kartika", peran: "ibu fiktif tua berwibawa rambut bob kacamata blazer merah atasan hitam melambai", buat: makeBuKartika },
  { id: "pak-danendra", nama: "Pak Danendra", peran: "pria fiktif kurus tenang rambut belah samping kemeja hitam pin dada kecil", buat: makePakDanendra },
  { id: "pak-bagas", nama: "Pak Bagas", peran: "pria fiktif ramah peci hitam kemeja merah papan nama BAGAS", buat: makePakBagas },
] as const;
