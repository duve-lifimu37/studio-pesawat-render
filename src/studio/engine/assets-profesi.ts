// ============================================================
// PUSTAKA 50 PROFESI — SKILL ADEGAN LAMARAN (sumber utama)
// File tinggal di ~/workspace/custom-skills/adegan_lamaran/assets/
// Untuk render GitHub disalin apa adanya ke
// studio-pesawat-github-render/src/studio/engine/assets-profesi.ts
// Tepat 50 profesi terdaftar di PROFESI50 (dijaga assert di bawah):
// tiap profesi punya seragam warna/bentuk + aksesoris khas menempel
// pas (tidak melayang/tembus) + model rambut beda dari katalog 100.
// Wajah bersih tanpa jerawat, tanpa gigi tonggos (mesin karakter).
// ============================================================
import * as THREE from "three";
import { box, cyl, mat, mesh, sph, tube } from "../original/util";
import type { Gender, Hat, Look, Outfit, Tool } from "../catalog/looks";
import { makeStudioActor, type StudioActor } from "./character";
import { addHair100 } from "./hair100";

export type Aksesoris =
  | "stetoskop" | "badge" | "nameTag" | "dasi" | "syal" | "rompiReflektif"
  | "ransel" | "tasSelempang" | "headset" | "medali" | "ikatPinggangAlat"
  | "kacamataHitam" | "sarungTangan" | "mangkok" | "paket" | "benderaPemandu"
  | "celemekExtra" | "dasiKupu" | "kalungId" | "jamTangan" | "topiRansel";

export interface DefProfesi {
  nama: string;
  gender: Gender;
  outfit: Outfit;
  /** warna seragam atas */
  atas: string;
  /** warna bawahan */
  bawah: string;
  hat: Hat;
  /** alat di tangan kanan, menempel pas di genggaman */
  tool: Tool;
  /** nomor model rambut katalog 100 (1..100), beda tiap profesi */
  rambut: number;
  warnaRambut: string;
  aksesoris: Aksesoris[];
  /** warna aksen aksesoris */
  aksen: string;
  kacamata?: boolean;
  kumis?: boolean;
}

type Baris = [string, Gender, Outfit, string, string, Hat, Tool, number, Aksesoris[], string];

// [nama, gender, outfit, atas, bawah, topi, alat, rambut100, aksesoris, aksen]
const BARIS: Baris[] = [
  ["Dokter", "wanita", "jas", "#f4f6f8", "#3a5a7a", "none", "suntik", 43, ["stetoskop", "nameTag"], "#3a7ab8"],
  ["Perawat", "wanita", "seragam", "#eaf4f8", "#7ab0c8", "perawat", "tablet", 57, ["nameTag", "jamTangan"], "#4a9ab8"],
  ["Petani", "pria", "kemeja", "#7a9a5a", "#6a5a42", "caping", "cangkul", 4, ["syal"], "#c8a85a"],
  ["Guru", "wanita", "kemeja", "#5a7aa8", "#3a4258", "none", "buku", 61, ["kacamataHitam", "nameTag"], "#e8c87a"],
  ["Polisi", "pria", "seragam", "#2e4468", "#22304a", "polisi", "borgol", 1, ["badge", "ikatPinggangAlat"], "#d8b040"],
  ["Satpam", "pria", "seragam", "#3a5a7a", "#2e3238", "bisbol", "senter", 6, ["badge", "rompiReflektif"], "#c8d2da"],
  ["Pemadam Kebakaran", "pria", "seragam", "#8a4a42", "#3a3230", "pemadam", "selang", 2, ["rompiReflektif", "sarungTangan"], "#e8c87a"],
  ["Pilot", "pria", "jas", "#26344e", "#26344e", "pilot", "koper", 8, ["badge", "dasi"], "#d8b040"],
  ["Pramugari", "wanita", "dress", "#3a6a96", "#2e4a6e", "none", "koper", 65, ["syal", "nameTag"], "#e88bb0"],
  ["Nakhoda", "pria", "jas", "#f0f2f4", "#26344e", "pelaut", "teropong", 12, ["badge", "dasi"], "#d8b040"],
  ["Masinis", "pria", "seragam", "#3a6a5e", "#2e3a36", "bisbol", "kunci", 15, ["nameTag", "sarungTangan"], "#e8c87a"],
  ["Sopir", "pria", "kemeja", "#6a8ab0", "#3a4258", "bisbol", "kunci", 18, ["jamTangan"], "#d8b040"],
  ["Kurir", "pria", "kaos", "#2e9a7a", "#2e3a36", "bisbol", "none", 11, ["paket", "tasSelempang"], "#e8b45a"],
  ["Tukang Bakso", "pria", "apron", "#e8e2d2", "#5a4a3a", "bisbol", "none", 20, ["mangkok", "celemekExtra"], "#b06a48"],
  ["Pedagang", "wanita", "kemeja", "#c88a5a", "#6a4a3a", "jerami", "kantong", 44, ["tasSelempang"], "#7a9a5a"],
  ["Koki", "pria", "seragam", "#fafaf6", "#3a3f48", "koki", "spatula", 24, ["syal", "celemekExtra"], "#b85a52"],
  ["Pelayan", "wanita", "apron", "#f4f0e8", "#3a3230", "none", "nampan", 46, ["dasiKupu", "nameTag"], "#8a4a52"],
  ["Barista", "wanita", "apron", "#5a4a3e", "#3a3230", "bisbol", "none", 48, ["mangkok", "nameTag"], "#c8a06a"],
  ["Kasir", "wanita", "seragam", "#4a8ab8", "#2e3a4a", "none", "uang", 50, ["nameTag", "kalungId"], "#e8c87a"],
  ["Bankir", "pria", "jas", "#2e3a52", "#2e3a52", "none", "koper", 26, ["dasi", "jamTangan"], "#7a4a6a"],
  ["Pengacara", "wanita", "jas", "#3a3a44", "#3a3a44", "none", "koper", 52, ["kalungId", "nameTag"], "#b8c0cc"],
  ["Hakim", "pria", "jubah", "#26222e", "#26222e", "toga", "palu", 28, ["medali"], "#c8a85a"],
  ["Arsitek", "wanita", "kemeja", "#e8e2d2", "#5a5a6a", "proyek", "peta", 54, ["kalungId"], "#e8b45a"],
  ["Insinyur", "pria", "rompi", "#e8a83a", "#3a4258", "proyek", "tablet", 30, ["rompiReflektif", "ikatPinggangAlat"], "#c8d2da"],
  ["Programmer", "pria", "kaos", "#3a4a6a", "#2e3238", "none", "laptop", 32, ["headset", "ransel"], "#4ab0f0"],
  ["Fotografer", "wanita", "rompi", "#5a6a5a", "#3a3a32", "bisbol", "kamera", 56, ["tasSelempang"], "#3a3f48"],
  ["Wartawan", "pria", "kemeja", "#8ab0c8", "#4a4f5e", "none", "mikrofon", 34, ["kalungId", "tasSelempang"], "#b85a52"],
  ["Penyanyi", "wanita", "dress", "#8a5aa8", "#5a3a72", "none", "mikrofon", 58, ["medali"], "#e8c87a"],
  ["Atlet", "pria", "olahraga", "#2e8ab8", "#26344e", "none", "bola", 36, ["medali", "jamTangan"], "#e8c87a"],
  ["Nelayan", "pria", "kaos", "#5a8aa8", "#4a5a52", "jerami", "pancing", 38, ["rompiReflektif"], "#e8b45a"],
  ["Peternak", "pria", "kemeja", "#a87a52", "#5a4a3a", "koboi", "kantong", 40, ["syal", "ikatPinggangAlat"], "#7a4a34"],
  ["Tukang Kayu", "pria", "overall", "#8a6a4a", "#5a6a7a", "bisbol", "palu", 42, ["ikatPinggangAlat", "sarungTangan"], "#c8a06a"],
  ["Montir", "pria", "overall", "#4a5a6e", "#3a4250", "bisbol", "kunci", 45, ["nameTag", "sarungTangan"], "#e88a5a"],
  ["Tukang Listrik", "pria", "rompi", "#e8b45a", "#3a4258", "proyek", "gunting", 47, ["rompiReflektif", "ikatPinggangAlat", "sarungTangan"], "#c8d2da"],
  ["Tukang Ledeng", "pria", "overall", "#3a7a8a", "#2e4a52", "bisbol", "kunci", 49, ["ikatPinggangAlat"], "#8ac8d8"],
  ["Penjahit", "wanita", "dress", "#b87a9a", "#7a4a62", "none", "gunting", 60, ["syal"], "#e8c8d8"],
  ["Tukang Cukur", "pria", "apron", "#e8e2d2", "#3a3230", "none", "gunting", 51, ["celemekExtra", "nameTag"], "#4a6a8a"],
  ["Tentara", "pria", "seragam", "#4a6a4e", "#3a523e", "baret", "ransel" as unknown as Tool, 3, ["ransel", "badge", "ikatPinggangAlat"], "#c8b88a"],
  ["Dokter Hewan", "wanita", "jas", "#eaf2ea", "#4a7a62", "none", "stetoskop", 62, ["stetoskop", "nameTag"], "#57a86a"],
  ["Apoteker", "wanita", "jas", "#f4f8f4", "#3a6a62", "none", "suntik", 64, ["nameTag", "kalungId"], "#3a9a8a"],
  ["Pustakawan", "wanita", "kemeja", "#7a6a8a", "#4a4258", "none", "buku", 73, ["kacamataHitam", "kalungId"], "#c8b8d8"],
  ["Penjaga Toko", "wanita", "apron", "#7ab0a0", "#3a4a44", "none", "kantong", 66, ["nameTag", "celemekExtra"], "#e8c87a"],
  ["Tukang Kebun", "pria", "overall", "#6a9a5e", "#4a6a42", "jerami", "sapu", 53, ["sarungTangan", "ikatPinggangAlat"], "#8ac87a"],
  ["Petugas Kebersihan", "pria", "seragam", "#e88a4a", "#4a4a42", "bisbol", "sapu", 55, ["rompiReflektif", "sarungTangan"], "#c8d2da"],
  ["Tukang Pos", "pria", "seragam", "#4a7ab8", "#2e4468", "bisbol", "none", 59, ["tasSelempang", "paket", "badge"], "#e8c87a"],
  ["Pemandu Wisata", "wanita", "kemeja", "#e8b45a", "#5a6a7a", "jerami", "none", 68, ["benderaPemandu", "kalungId", "ransel"], "#b85a52"],
  ["Pengusaha", "pria", "jas", "#33404e", "#33404e", "none", "tablet", 22, ["dasi", "jamTangan", "kacamataHitam"], "#c8a85a"],
  ["Siswa SMA", "anak", "seragam", "#f4f6f8", "#3a5a8a", "none", "buku", 14, ["ransel", "dasi"], "#3a5a8a"],
  ["Siswi SMA", "anak", "seragam", "#f4f6f8", "#3a5a8a", "none", "buku", 70, ["ransel", "dasi"], "#3a5a8a"],
  ["Marinir", "pria", "seragam", "#2e4a62", "#22384a", "pelaut", "teropong", 5, ["badge", "ikatPinggangAlat"], "#d8b040"],
];

const WARNA_RAMBUT = ["#17110f", "#35200f", "#6b3a1f", "#8a5526", "#4c4f5a", "#2a2018"];

export const PROFESI50: DefProfesi[] = BARIS.map(
  ([nama, gender, outfit, atas, bawah, hat, tool, rambut, aksesoris, aksen], i) => ({
    nama, gender, outfit, atas, bawah, hat,
    tool: (tool as string) === "ransel" ? "none" : tool,
    rambut,
    warnaRambut: WARNA_RAMBUT[i % WARNA_RAMBUT.length],
    aksesoris, aksen,
    kacamata: ["Guru", "Pustakawan", "Programmer", "Bankir"].includes(nama),
    kumis: ["Nakhoda", "Peternak", "Tukang Bakso"].includes(nama),
  }),
);

// Bukti tepat 50 nama unik — gagal keras bila katalog berubah diam-diam.
if (PROFESI50.length !== 50) throw new Error(`Profesi harus tepat 50, dapat ${PROFESI50.length}`);
if (new Set(PROFESI50.map((p) => p.nama)).size !== 50) throw new Error("Nama profesi tidak unik");
if (new Set(PROFESI50.map((p) => p.rambut)).size !== 50) throw new Error("Model rambut profesi harus beda-beda");

export const profesiByName = (nama: string) =>
  PROFESI50.find((p) => p.nama.toLowerCase() === nama.toLowerCase()) ?? PROFESI50[0];

// ---------- aksesoris menempel pas di badan/kepala/tangan ----------
function pasangAksesoris(actor: StudioActor, def: DefProfesi) {
  const body = actor.body, head = actor.head;
  const aksen = mat(def.aksen, 0.55);
  const emas = mat("#d8b040", 0.3, undefined, 1, 0.7);
  const gelap = mat("#2e3238", 0.55);
  for (const a of def.aksesoris) {
    switch (a) {
      case "stetoskop": {
        tube([[-0.17, 1.72, 0.13], [-0.2, 1.38, 0.27], [0, 1.24, 0.3], [0.2, 1.38, 0.27], [0.17, 1.72, 0.13]],
          0.022, gelap, body, 20);
        const diafragma = cyl(0.075, 0.075, 0.04, mat("#b8c0cc", 0.3, undefined, 1, 0.7), 0.13, 1.3, 0.3, body, 16);
        diafragma.rotation.x = Math.PI / 2;
        cyl(0.045, 0.045, 0.045, aksen, 0.13, 1.3, 0.315, body, 12).rotation.x = Math.PI / 2;
        break;
      }
      case "badge": {
        const b = cyl(0.065, 0.065, 0.03, emas, -0.16, 1.52, 0.26, body, 14);
        b.rotation.x = Math.PI / 2;
        sph(0.028, aksen, -0.16, 1.52, 0.285, body, 8);
        break;
      }
      case "nameTag":
        box(0.17, 0.07, 0.025, mat("#ffffff", 0.5), 0.16, 1.54, 0.255, body);
        box(0.13, 0.025, 0.028, aksen, 0.16, 1.54, 0.256, body);
        break;
      case "dasi":
        box(0.09, 0.1, 0.04, aksen, 0, 1.66, 0.25, body);
        box(0.11, 0.42, 0.03, aksen, 0, 1.4, 0.265, body);
        break;
      case "dasiKupu":
        [-1, 1].forEach((s) => {
          const sayap = mesh(new THREE.ConeGeometry(0.07, 0.14, 4), aksen, s * 0.08, 1.68, 0.24, body);
          sayap.rotation.z = s * Math.PI / 2;
        });
        sph(0.035, aksen, 0, 1.68, 0.25, body, 8);
        break;
      case "syal": {
        const ring = mesh(new THREE.TorusGeometry(0.17, 0.065, 10, 22), aksen, 0, 1.72, 0.02, body);
        ring.rotation.x = Math.PI / 2 - 0.25;
        box(0.13, 0.34, 0.04, aksen, 0.1, 1.42, 0.26, body).rotation.z = 0.12;
        break;
      }
      case "rompiReflektif":
        [-1, 1].forEach((s) => {
          box(0.2, 0.56, 0.035, mat("#e8a83a", 0.75, "#c87a1a", 0.25), s * 0.17, 1.36, 0.245, body);
          box(0.2, 0.07, 0.04, mat("#eef2f4", 0.3, "#c8d2da", 0.7), s * 0.17, 1.28, 0.25, body);
          box(0.2, 0.07, 0.04, mat("#eef2f4", 0.3, "#c8d2da", 0.7), s * 0.17, 1.52, 0.25, body);
        });
        break;
      case "ransel":
        box(0.52, 0.68, 0.3, aksen, 0, 1.32, -0.36, body);
        box(0.4, 0.34, 0.12, mat(def.aksen, 0.7), 0, 1.18, -0.54, body);
        [-1, 1].forEach((s) =>
          tube([[s * 0.2, 1.66, -0.18], [s * 0.3, 1.5, 0.16], [s * 0.24, 1.14, 0.22]], 0.035, aksen, body, 10));
        break;
      case "tasSelempang":
        tube([[-0.26, 1.68, 0.2], [0, 1.34, 0.29], [0.34, 1.06, 0.18]], 0.032, gelap, body, 12);
        box(0.42, 0.4, 0.18, aksen, 0.42, 0.88, 0.1, body);
        box(0.44, 0.16, 0.2, mat(def.aksen, 0.65), 0.42, 1.06, 0.1, body);
        break;
      case "headset": {
        const band = mesh(new THREE.TorusGeometry(0.43, 0.035, 8, 24, Math.PI), gelap, 0, 0.06, 0, head);
        band.rotation.z = 0;
        [-1, 1].forEach((s) => cyl(0.11, 0.11, 0.08, gelap, s * 0.42, 0.02, 0, head, 14).rotation.z = Math.PI / 2);
        tube([[0.42, -0.04, 0.05], [0.4, -0.26, 0.3], [0.18, -0.3, 0.42]], 0.018, gelap, head, 10);
        sph(0.04, aksen, 0.16, -0.3, 0.43, head, 8);
        break;
      }
      case "medali":
        tube([[-0.13, 1.74, 0.14], [0, 1.34, 0.3], [0.13, 1.74, 0.14]], 0.028, aksen, body, 14);
        cyl(0.09, 0.09, 0.035, emas, 0, 1.3, 0.3, body, 18).rotation.x = Math.PI / 2;
        sph(0.04, mat("#e8c87a", 0.3, "#c89838", 0.6), 0, 1.3, 0.325, body, 10);
        break;
      case "ikatPinggangAlat":
        cyl(0.29, 0.3, 0.11, gelap, 0, 1.04, 0, body, 20).scale.z = 0.78;
        [-0.24, 0.24].forEach((x) => box(0.15, 0.2, 0.1, aksen, x, 0.94, 0.16, body));
        box(0.12, 0.09, 0.04, emas, 0, 1.04, 0.24, body);
        break;
      case "kacamataHitam":
        if (!def.kacamata) {
          [-1, 1].forEach((s) => box(0.17, 0.11, 0.04, gelap, s * 0.14, 0.05, 0.4, head));
          box(0.1, 0.03, 0.03, gelap, 0, 0.07, 0.4, head);
        }
        break;
      case "sarungTangan":
        actor.elbows.forEach((siku) => sph(0.098, aksen, 0, -0.36, 0, siku, 12));
        break;
      case "mangkok": {
        const tangan = actor.elbows[1];
        const mangkok = cyl(0.17, 0.09, 0.13, mat("#ffffff", 0.4), 0, -0.3, 0.14, tangan, 18);
        void mangkok;
        sph(0.13, mat("#e8c88a", 0.85), 0, -0.23, 0.14, tangan, 12).scale.y = 0.55;
        sph(0.06, mat("#7ab05e", 0.9), 0.06, -0.2, 0.18, tangan, 8);
        actor.elbows[1].rotation.x = -0.85;
        break;
      }
      case "paket": {
        const tangan = actor.elbows[1];
        box(0.44, 0.34, 0.34, mat("#c8a06a", 0.9), 0, -0.34, 0.2, tangan);
        box(0.46, 0.07, 0.36, mat("#a87a52", 0.9), 0, -0.24, 0.2, tangan);
        box(0.2, 0.13, 0.02, mat("#ffffff", 0.7), 0, -0.34, 0.38, tangan);
        actor.elbows[1].rotation.x = -0.95;
        break;
      }
      case "benderaPemandu": {
        const tangan = actor.elbows[1];
        cyl(0.018, 0.018, 0.95, mat("#8a909c", 0.4, undefined, 1, 0.6), 0, 0.05, 0.05, tangan, 8);
        const bendera = box(0.42, 0.28, 0.03, aksen, 0.22, 0.38, 0.05, tangan);
        bendera.rotation.y = 0.15;
        sph(0.05, mat("#ffffff", 0.6), 0.22, 0.38, 0.08, tangan, 8).scale.z = 0.5;
        actor.elbows[1].rotation.x = -0.55;
        break;
      }
      case "celemekExtra":
        box(0.46, 0.62, 0.035, mat("#f6f2e8", 0.92), 0, 1.02, 0.27, body);
        box(0.46, 0.07, 0.04, aksen, 0, 1.3, 0.275, body);
        break;
      case "kalungId":
        tube([[-0.12, 1.74, 0.15], [0, 1.4, 0.29], [0.12, 1.74, 0.15]], 0.016, aksen, body, 12);
        box(0.15, 0.21, 0.025, mat("#ffffff", 0.5), 0, 1.28, 0.29, body);
        box(0.11, 0.07, 0.028, aksen, 0, 1.33, 0.292, body);
        break;
      case "jamTangan": {
        const pergelangan = actor.elbows[0];
        const jam = mesh(new THREE.TorusGeometry(0.085, 0.028, 8, 18), gelap, 0, -0.3, 0, pergelangan);
        jam.rotation.x = Math.PI / 2;
        cyl(0.05, 0.05, 0.03, emas, 0, -0.3, 0.085, pergelangan, 12).rotation.x = Math.PI / 2;
        break;
      }
      case "topiRansel":
        break;
    }
  }
}

/** Buat aktor profesi lengkap: seragam + aksesoris + rambut katalog 100.
 *  `varian` menggeser warna kulit/rambut supaya aktor seprofesi beda. */
export function makeProfesi(
  namaAtauIndeks: string | number, varian = 0,
  opts: { tanpaTool?: boolean; tanpaRansel?: boolean; rambutOverride?: number } = {},
): { actor: StudioActor; def: DefProfesi } {
  const def = typeof namaAtauIndeks === "number"
    ? PROFESI50[((namaAtauIndeks % 50) + 50) % 50]
    : profesiByName(namaAtauIndeks);
  const indeks = PROFESI50.indexOf(def);
  const look: Look = {
    name: def.nama,
    gender: def.gender,
    skin: (indeks + varian) % 6,
    hairStyle: 5, // botak dulu, rambut dipasang dari katalog 100
    hairColor: 0,
    outfit: def.outfit,
    top: def.atas,
    bottom: def.bawah,
    hat: def.hat,
    tool: opts.tanpaTool ? "none" : def.tool,
    glasses: !!def.kacamata,
    mustache: !!def.kumis,
  };
  const actor = makeStudioActor(look);
  // topi menutupi rambut tinggi: pakai model rendah bila bertopi
  const rambutId = opts.rambutOverride ?? (def.hat !== "none" && def.rambut > 40 ? ((def.rambut - 1) % 24) + 1 : def.rambut);
  addHair100(actor, rambutId, def.warnaRambut, def.aksen);
  pasangAksesoris(actor, opts.tanpaRansel
    ? { ...def, aksesoris: def.aksesoris.filter((a) => a !== "ransel") }
    : def);
  if (def.gender === "anak") actor.root.scale.setScalar(0.92);
  return { actor, def };
}

// ---------- pose gerak alami (napas, goyang, jalan, lambai) ----------
export function poseIdleProfesi(actor: StudioActor, t: number, fase = 0, lambai = false) {
  const napas = Math.sin(t * 2.1 + fase);
  actor.body.position.y = napas * 0.018;
  actor.body.rotation.z = Math.sin(t * 1.3 + fase) * 0.022;
  actor.head.rotation.y = Math.sin(t * 0.8 + fase * 1.7) * 0.32;
  actor.head.rotation.x = Math.sin(t * 1.6 + fase) * 0.05;
  actor.arms[0].rotation.x = Math.sin(t * 1.9 + fase) * 0.14 - 0.05;
  actor.arms[0].rotation.z = 0.14 + napas * 0.03;
  actor.elbows[0].rotation.x = -0.32 + Math.sin(t * 2.3 + fase) * 0.12;
  if (lambai) {
    actor.arms[1].rotation.z = 2.55;
    actor.arms[1].rotation.x = -0.15;
    actor.elbows[1].rotation.z = Math.sin(t * 7 + fase) * 0.55;
    actor.elbows[1].rotation.x = -0.25;
    actor.face(Math.sin(t * 0.9 + fase) > 0 ? "happy" : "normal");
  } else {
    actor.arms[1].rotation.z = -0.14 - napas * 0.03;
    if (!actor.look.tool || actor.look.tool === "none") {
      actor.arms[1].rotation.x = Math.sin(t * 1.9 + fase + Math.PI) * 0.14 - 0.05;
      actor.elbows[1].rotation.x = -0.32 + Math.cos(t * 2.1 + fase) * 0.12;
    }
    actor.face(Math.sin(t * 0.7 + fase * 2.1) > 0.55 ? "happy" : "normal");
  }
}

/** Jalan manusia normal: kepala/badan/kaki searah arah jalan (+Z lokal),
 *  kaki melangkah ke depan bergantian, lutut menekuk, lengan berlawanan. */
export function poseJalanProfesi(actor: StudioActor, faseLangkah: number, semangat = 1) {
  const s = Math.sin(faseLangkah), c = Math.cos(faseLangkah);
  actor.body.position.y = Math.abs(c) * 0.055 * semangat;
  actor.body.rotation.x = 0.06 * semangat;
  actor.body.rotation.z = s * 0.035;
  actor.head.rotation.y = s * 0.08;
  actor.head.rotation.x = -0.04;
  actor.legs[0].rotation.x = -s * 0.62 * semangat;
  actor.legs[1].rotation.x = s * 0.62 * semangat;
  actor.knees[0].rotation.x = Math.max(0, -c) * 0.85 * semangat + 0.06;
  actor.knees[1].rotation.x = Math.max(0, c) * 0.85 * semangat + 0.06;
  actor.arms[0].rotation.x = s * 0.5 * semangat;
  actor.arms[0].rotation.z = 0.13;
  actor.elbows[0].rotation.x = -0.45 - Math.max(0, s) * 0.35;
  if (!actor.look.tool || actor.look.tool === "none") {
    actor.arms[1].rotation.x = -s * 0.5 * semangat;
    actor.elbows[1].rotation.x = -0.45 - Math.max(0, -s) * 0.35;
  }
  actor.arms[1].rotation.z = -0.13;
  actor.face("normal");
}

export function poseBerhentiProfesi(actor: StudioActor) {
  actor.legs.forEach((k) => (k.rotation.x = 0));
  actor.knees.forEach((k) => (k.rotation.x = 0.04));
  actor.body.rotation.x = 0;
}
