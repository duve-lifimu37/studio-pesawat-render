// ============================================================
// 200 KARAKTER CLONE LAMARAN — SKILL ADEGAN LAMARAN (sumber utama)
// User 2026-12-30: "dari 10 karakter itu jadi kan 200 karakter baru
// dengan skin berbeda dan kamu bisa ganti ganti skin dan rambut
// sesuai kebutuhan film" + "clone skill itu karakternya di
// variasikan saja jangan ganti model animasinya".
// 10 basis makeCast asli (hero/girl/papa/friend/mom/mc/aunt/cousin/
// sis/uncle) x 20 varian = tepat 200 karakter. Model animasi,
// proporsi, mimik, gerakan TIDAK diganti. Variasi hanya skin dalam
// palet asli pemeran lamaran, rambut model asli sesuai gender/umur,
// outfit/motif. Wajah bersih tanpa jerawat/tonggos.
// Pakai: new Character(specKarakter200(nomor 1..200))
// Ganti sesuai film: specKarakter200(7, { skin: "#c98052",
// hairStyle: "curly", hair: "#2d1812", outfit: "navy" })
// ============================================================
import type { Spec } from "./lamaran-character";

export type KelompokKarakter =
  | "laki-laki muda" | "laki-laki tua" | "perempuan muda" | "perempuan tua";

export interface Karakter200 {
  id: number; // 1..200
  nama: string;
  basis: string; // nama pemeran asli makeCast
  kelompok: KelompokKarakter;
  spec: Spec;
  motif: number; // motif baju bawaan 1..65
}

// Palet skin ASLI pemeran lamaran (makeCast), varian di antaranya.
const PALET_SKIN_ASLI = [
  "#d98a57", "#eaa878", "#bd7046", "#bd7147", "#c27a4e",
  "#b86e44", "#d28c5c", "#c98052", "#d4905f", "#b06a42",
] as const;
const PALET_RAMBUT_ASLI = [
  "#17131a", "#1b1114", "#5d5558", "#2d1812", "#1c1215",
  "#19131a", "#24151a", "#222222", "#4a2d1a", "#3a2418",
] as const;

interface Basis {
  nama: string;
  kelompok: KelompokKarakter;
  spec: Spec;
  rambut: Spec["hairStyle"][]; // model rambut asli sesuai gender/umur
  outfit: string[];
}

const OUTFIT_COWOK = ["green", "plaid", "navy", "jacket", "maroon", "brown"];
const OUTFIT_CEWEK = ["kebayaG", "kebayaM", "mustard", "kebayaC"];

const BASIS: Basis[] = [
  { nama: "hero", kelompok: "laki-laki muda", rambut: ["swoop", "curly", "short"], outfit: OUTFIT_COWOK,
    spec: { skin: "#d98a57", hair: "#17131a", hairStyle: "swoop", outfit: "green", freckles: false } },
  { nama: "girl", kelompok: "perempuan muda", rambut: ["long", "bun"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#eaa878", hair: "#1b1114", hairStyle: "long", outfit: "kebayaG", female: true, pins: true, scale: 0.98 } },
  { nama: "papa", kelompok: "laki-laki tua", rambut: ["gray", "short"], outfit: OUTFIT_COWOK,
    spec: { skin: "#bd7046", hair: "#5d5558", hairStyle: "gray", outfit: "maroon", glasses: true, mustache: true, scale: 1.04 } },
  { nama: "friend", kelompok: "laki-laki muda", rambut: ["curly", "swoop", "short"], outfit: OUTFIT_COWOK,
    spec: { skin: "#bd7147", hair: "#2d1812", hairStyle: "curly", outfit: "plaid" } },
  { nama: "mom", kelompok: "perempuan tua", rambut: ["bun", "hijab"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#c27a4e", hair: "#1c1215", hairStyle: "bun", outfit: "kebayaM", female: true, scale: 0.97 } },
  { nama: "mc", kelompok: "laki-laki tua", rambut: ["curly", "short", "gray"], outfit: OUTFIT_COWOK,
    spec: { skin: "#b86e44", hair: "#1b1214", hairStyle: "curly", outfit: "brown", mustache: true, peci: true } },
  { nama: "aunt", kelompok: "perempuan tua", rambut: ["hijab", "bun"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#d28c5c", hair: "#222222", hairStyle: "hijab", outfit: "mustard", female: true, scale: 0.95 } },
  { nama: "cousin", kelompok: "laki-laki muda", rambut: ["curly", "swoop", "short"], outfit: OUTFIT_COWOK,
    spec: { skin: "#c98052", hair: "#19131a", hairStyle: "curly", outfit: "navy", scale: 0.94 } },
  { nama: "sis", kelompok: "perempuan muda", rambut: ["bun", "long"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#d4905f", hair: "#24151a", hairStyle: "bun", outfit: "kebayaC", female: true, scale: 0.95 } },
  { nama: "uncle", kelompok: "laki-laki tua", rambut: ["short", "gray"], outfit: OUTFIT_COWOK,
    spec: { skin: "#b06a42", hair: "#1b1214", hairStyle: "short", outfit: "brown", peci: true } },
];

function campurSkin(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

export const KARAKTER200: Karakter200[] = BASIS.flatMap((basis, bi) =>
  Array.from({ length: 20 }, (_, v) => {
    const id = bi * 20 + v + 1;
    // skin berbeda tiap varian: campuran palet asli pemeran lamaran
    const skin = v === 0
      ? basis.spec.skin
      : campurSkin(
          PALET_SKIN_ASLI[(bi + v) % PALET_SKIN_ASLI.length],
          PALET_SKIN_ASLI[(bi + v * 3 + 1) % PALET_SKIN_ASLI.length],
          (v % 5) / 5,
        );
    const hairStyle = basis.rambut[v % basis.rambut.length];
    const spec: Spec = {
      ...basis.spec,
      skin,
      hair: hairStyle === "gray" ? "#5d5558" : PALET_RAMBUT_ASLI.filter((c) => c !== "#5d5558")[(bi + v * 2) % 9],
      hairStyle,
      outfit: basis.outfit[(bi + v) % basis.outfit.length],
      freckles: false, // wajah bersih tanpa jerawat
      scale: (basis.spec.scale ?? 1) * (0.97 + (v % 4) * 0.02),
    };
    return {
      id,
      nama: `${basis.nama} varian ${v + 1}`,
      basis: basis.nama,
      kelompok: basis.kelompok,
      spec,
      motif: ((id - 1) % 65) + 1,
    };
  }),
);

// Penjaga katalog: tepat 200, nama unik, kombinasi skin+rambut+outfit unik per basis.
if (KARAKTER200.length !== 200) throw new Error("Katalog karakter harus tepat 200");
if (new Set(KARAKTER200.map((k) => k.nama)).size !== 200) throw new Error("Nama karakter 200 harus unik");
for (const basis of BASIS) {
  const grup = KARAKTER200.filter((k) => k.basis === basis.nama);
  const kunci = new Set(grup.map((k) => `${k.spec.skin}|${k.spec.hair}|${k.spec.hairStyle}|${k.spec.outfit}`));
  if (grup.length !== 20 || kunci.size !== 20) throw new Error(`Varian ${basis.nama} harus 20 unik`);
}

export function karakter200(id: number): Karakter200 {
  return KARAKTER200[Math.max(1, Math.min(200, Math.round(id))) - 1];
}

/** Spec siap Character; skin/rambut/outfit bisa diganti sesuai kebutuhan film. */
export function specKarakter200(
  id: number,
  ganti: Partial<Pick<Spec, "skin" | "hair" | "hairStyle" | "outfit" | "scale">> = {},
): Spec {
  return { ...karakter200(id).spec, ...ganti, freckles: false };
}

export function karakterKelompok(kelompok: KelompokKarakter): Karakter200[] {
  return KARAKTER200.filter((k) => k.kelompok === kelompok);
}
