// Pure data: safe to import on the server and the client.

/** 40 hair shapes. Each one is built from different geometry in engine/character.ts */
export const HAIR_STYLES = [
  "Pendek Rapi", "Belah Samping", "Belah Tengah", "Klimis Sisir Belakang", "Cepak",
  "Botak", "Spike Anime", "Mohawk", "Keriting Pendek", "Afro",
  "Jambul Pompadour", "Undercut", "Poni Rata", "Poni Miring", "Bob Pendek",
  "Bob Keriting", "Lurus Sebahu", "Lurus Panjang", "Panjang Bergelombang", "Keriting Panjang",
  "Ekor Kuda Tinggi", "Ekor Kuda Rendah", "Ekor Samping", "Kuncir Dua", "Kepang Satu",
  "Kepang Dua", "Cepol Atas", "Cepol Dua", "Cepol Rendah", "Gimbal Dreadlock",
  "Shaggy Acak", "Mullet", "Jamur (Bowl)", "Gondrong Pria", "Samurai Top Knot",
  "Pixie Cut", "Hime Cut", "Hijab Segi Empat", "Hijab Panjang", "Hijab Syar'i",
] as const;

export const HAIR_COLORS: [string, string][] = [
  ["Hitam Pekat", "#17110f"], ["Cokelat Tua", "#35200f"], ["Cokelat Madu", "#8a5526"], ["Cokelat Kayu", "#6b3a1f"], ["Pirang Emas", "#d9a93f"],
  ["Pirang Platinum", "#efe3b8"], ["Merah Tembaga", "#b0481c"], ["Merah Marun", "#741a24"], ["Merah Api", "#e0302a"], ["Oranye Senja", "#f08030"],
  ["Uban Putih", "#eceae4"], ["Abu Perak", "#a9adb8"], ["Abu Arang", "#4c4f5a"], ["Biru Malam", "#1c2f6e"], ["Biru Langit", "#46a6e8"],
  ["Tosca", "#1aa79c"], ["Hijau Zamrud", "#1d8a4e"], ["Hijau Mint", "#8fd9b0"], ["Ungu Anggur", "#5b2a86"], ["Lavender", "#b59ae0"],
  ["Pink Sakura", "#f4a0c0"], ["Magenta", "#d0268a"], ["Rose Gold", "#d89a8a"], ["Kuning Lemon", "#f3d63a"], ["Krem Mocca", "#bfa083"],
];

export const HAIR_TOTAL = HAIR_STYLES.length * HAIR_COLORS.length; // 1000

/** variation number 1..1000 <-> style / colour */
export const hairFromNumber = (n: number) => {
  const i = Math.max(0, Math.min(HAIR_TOTAL - 1, n - 1));
  return { hairStyle: Math.floor(i / HAIR_COLORS.length), hairColor: i % HAIR_COLORS.length };
};
export const hairNumber = (style: number, color: number) => style * HAIR_COLORS.length + color + 1;
export const hairName = (style: number, color: number) => `${HAIR_STYLES[style]} — ${HAIR_COLORS[color][0]}`;

export const SKINS: [string, string][] = [
  ["Kuning Langsat", "#e8b890"], ["Sawo Matang", "#c4906a"], ["Cokelat", "#a06a44"],
  ["Gelap", "#70462e"], ["Cerah", "#f2cfb0"], ["Zaitun", "#cfa274"],
];

export const OUTFITS = ["kemeja", "kaos", "jas", "seragam", "dress", "gamis", "jubah", "overall", "rompi", "apron", "zirah", "astronot", "olahraga"] as const;
export type Outfit = (typeof OUTFITS)[number];

export const HATS = [
  "none", "polisi", "baret", "proyek", "koki", "perawat", "peci", "caping", "koboi", "pemadam",
  "pilot", "astronot", "bisbol", "pelaut", "toga", "mahkota", "balap", "blangkon", "sorban", "ninja", "penyihir", "jerami",
] as const;
export type Hat = (typeof HATS)[number];

export const TOOLS = [
  "none", "stetoskop", "buku", "kapur", "tongkat", "borgol", "palu", "kunci", "sapu", "spatula",
  "kamera", "mikrofon", "laptop", "gitar", "bola", "pancing", "cangkul", "koper", "selang", "gunting",
  "kuas", "suntik", "nampan", "teropong", "senter", "uang", "kantong", "peta", "pedang", "tablet",
] as const;
export type Tool = (typeof TOOLS)[number];

export type Gender = "pria" | "wanita" | "anak";

export interface Look {
  name: string;
  gender: Gender;
  skin: number;
  hairStyle: number;
  hairColor: number;
  outfit: Outfit;
  top: string;
  bottom: string;
  hat: Hat;
  tool: Tool;
  glasses: boolean;
  mustache: boolean;
}

export const DEFAULT_HERO: Look = {
  name: "Budi", gender: "pria", skin: 1, hairStyle: 6, hairColor: 0, outfit: "kemeja",
  top: "#2f6fd0", bottom: "#26304a", hat: "none", tool: "none", glasses: false, mustache: false,
};
export const DEFAULT_FRIEND: Look = {
  name: "Sari", gender: "wanita", skin: 0, hairStyle: 20, hairColor: 1, outfit: "dress",
  top: "#e0567a", bottom: "#7a2f55", hat: "none", tool: "none", glasses: false, mustache: false,
};
export const DEFAULT_VILLAIN: Look = {
  name: "Joni", gender: "pria", skin: 2, hairStyle: 30, hairColor: 12, outfit: "kaos",
  top: "#2b2b30", bottom: "#18181c", hat: "ninja", tool: "kantong", glasses: false, mustache: true,
};

export function seeded(seed: number) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  next();
  next();
  return next;
}

const CLOTH = ["#2f6fd0", "#d04a3a", "#2e9a62", "#e6a12c", "#8a4fc0", "#28a0b0", "#e8e4da", "#4a4f66", "#c95c8c", "#7a5230"];

/** Deterministic random extra (townspeople, pupils, customers) */
export function randomLook(seed: number, gender?: Gender): Look {
  const r = seeded(seed * 131 + 7);
  const g: Gender = gender ?? (r() > 0.5 ? "pria" : "wanita");
  const femaleStyles = [12, 13, 14, 16, 17, 18, 20, 22, 23, 25, 26, 27, 35, 36, 37, 38];
  const maleStyles = [0, 1, 2, 3, 4, 6, 8, 10, 11, 30, 32, 33];
  const styles = g === "wanita" ? femaleStyles : g === "pria" ? maleStyles : [...maleStyles, ...femaleStyles.slice(0, 8)];
  return {
    name: "Warga", gender: g, skin: Math.floor(r() * SKINS.length),
    hairStyle: styles[Math.floor(r() * styles.length)], hairColor: Math.floor(r() * 4),
    outfit: g === "wanita" ? (r() > 0.5 ? "dress" : "kemeja") : r() > 0.5 ? "kaos" : "kemeja",
    top: CLOTH[Math.floor(r() * CLOTH.length)], bottom: CLOTH[Math.floor(r() * CLOTH.length)],
    hat: "none", tool: "none", glasses: r() > 0.85, mustache: false,
  };
}
