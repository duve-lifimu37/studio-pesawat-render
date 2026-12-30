// ============================================================
// PUSTAKA MOTIF BAJU — SKILL ADEGAN LAMARAN (sumber utama)
// File tinggal di ~/workspace/custom-skills/adegan_lamaran/assets/
// Untuk render GitHub disalin apa adanya ke
// studio-pesawat-github-render/src/studio/engine/motif-baju.ts
//
// Perintah user (2026-12-30): "buat motif variasi untuk baju semua
// karakter berbeda beda sesuai desain style fashion dunia asli" +
// "masukan ke skill lamaran".
//
// 65 motif tekstur prosedural canvas (tanpa aset berhak cipta, tanpa
// logo brand): batik/tenun/songket Indonesia, floral, kotak-kotak,
// garis, geometris, etnik dunia, kain mewah, streetwear, hijab.
// Tiap motif: nomor + nama + warna dasar/aksen bawaan (bisa diganti
// lewat opsi), skala pas badan chibi, target pemakai.
// ATURAN: semua karakter dalam satu adegan motif bajunya BERBEDA satu
// sama lain — pakai motifBerbeda(jumlah, seed) untuk membaginya.
// Seragam profesi tetap dikenali: motif dipakai sebagai variasi
// kemeja/dress/hijab/atasan, bukan menimpa identitas seragam.
// ============================================================
import * as THREE from "three";
import type { Character } from "./lamaran-character";

export type TargetMotif = "semua" | "cowok" | "cewek" | "hijab" | "formal" | "santai";
type Jenis =
  | "megaMendung" | "parang" | "kawung" | "tenun" | "songket" | "floralTropis"
  | "polkadot" | "mariniere" | "flanel" | "gingham" | "houndstooth" | "argyle"
  | "chevron" | "zigzag" | "geometris" | "monstera" | "sakura" | "paisley"
  | "tiedye" | "ombre" | "denim" | "corduroy" | "rajut" | "renda" | "brokat"
  | "tartan" | "kamuflase" | "bintang" | "hati" | "awan" | "seigaiha"
  | "tribal" | "kente" | "pinstripe" | "tweed" | "velvet" | "satin" | "linen"
  | "kulit" | "streetwear" | "varsity" | "hawaii" | "dressFloral" | "hijabBunga"
  | "hijabGeo" | "batikMega2" | "batikDaun" | "songketEmas" | "ikatDayak"
  | "ulos" | "gringsing" | "sashiko" | "ikatJepang" | "aztec" | "nordik"
  | "provence" | "maroko" | "indiaBlock" | "afrikaAnkara" | "kotakMadras"
  | "garisPolo" | "bungaLiberty" | "daunPalem" | "buahCeri" | "kupuKupu";

export interface DefMotif {
  id: number;
  nama: string;
  jenis: Jenis;
  dasar: string;
  aksen: string;
  aksen2: string;
  target: TargetMotif;
  /** pengulangan tekstur di badan chibi (skala motif) */
  ulang: [number, number];
  kasar: number; // roughness bahan
}

const M = (
  nama: string, jenis: Jenis, dasar: string, aksen: string, aksen2: string,
  target: TargetMotif, ulang: [number, number] = [3, 2], kasar = 0.55,
): Omit<DefMotif, "id"> => ({ nama, jenis, dasar, aksen, aksen2, target, ulang, kasar });

const ROWS: Omit<DefMotif, "id">[] = [
  // --- Indonesia ---
  M("Batik Mega Mendung Biru", "megaMendung", "#1d4e89", "#7fb2dd", "#dceefb", "semua"),
  M("Batik Parang Cokelat", "parang", "#5c3317", "#d9a55c", "#f3dca0", "semua"),
  M("Batik Kawung Marun", "kawung", "#7a1c41", "#e8b4c4", "#f2c87a", "semua"),
  M("Tenun Ikat Sumba", "tenun", "#8a3324", "#e8c87a", "#3a5a40", "semua", [2, 2], 0.8),
  M("Songket Palembang Emas", "songket", "#6d1f3c", "#e9b73a", "#f7e3a1", "formal", [3, 2], 0.35),
  M("Batik Daun Hijau", "batikDaun", "#14665a", "#a8d8b9", "#f0d48a", "semua"),
  M("Batik Mega Mendung Ungu", "batikMega2", "#4a2d7a", "#b79ce0", "#e6dcf7", "cewek"),
  M("Songket Minang Merah", "songketEmas", "#8c2434", "#f0c04a", "#ffe9a8", "formal", [3, 2], 0.35),
  M("Ikat Dayak", "ikatDayak", "#3d2b1f", "#c8553d", "#e8c87a", "semua", [2, 2], 0.8),
  M("Ulos Batak", "ulos", "#7a1f2b", "#e8dcc8", "#2b2b30", "semua", [2, 2], 0.8),
  M("Gringsing Bali", "gringsing", "#5a3a5e", "#d8a8c8", "#f0e0c8", "cewek", [3, 2], 0.7),
  M("Brokat Kebaya Emas", "brokat", "#9a6a2f", "#f2d492", "#fff3d6", "cewek", [4, 3], 0.3),
  // --- Bunga & alam ---
  M("Floral Tropis", "floralTropis", "#fdf3e3", "#e0567a", "#2e9a6a", "cewek"),
  M("Daun Monstera", "monstera", "#eef6ec", "#1e7a4f", "#7fc48f", "semua"),
  M("Bunga Sakura Jepang", "sakura", "#fdeef2", "#f2a7bb", "#d96a8a", "cewek"),
  M("Dress Floral Pastel", "dressFloral", "#f7e8f0", "#c97bb8", "#8fb8dd", "cewek", [4, 3]),
  M("Bunga Liberty Inggris", "bungaLiberty", "#eef2fb", "#5a7ac8", "#e08aa8", "cewek", [5, 4]),
  M("Daun Palem Pantai", "daunPalem", "#e8f4f0", "#1e8a6a", "#f0b95a", "santai"),
  M("Kemeja Hawaii", "hawaii", "#1e7a8a", "#f7e3a1", "#e0567a", "cowok", [2, 2]),
  M("Buah Ceri", "buahCeri", "#fff5f5", "#c92a3a", "#2e7a4f", "cewek", [4, 3]),
  M("Kupu-Kupu", "kupuKupu", "#f2eefb", "#7a5ac8", "#f0a84a", "cewek"),
  M("Awan Langit", "awan", "#a8d4f0", "#ffffff", "#6aa8d8", "santai"),
  // --- Klasik fashion dunia ---
  M("Polkadot Retro", "polkadot", "#c92a3a", "#ffffff", "#8c1a28", "cewek"),
  M("Garis Marinière Prancis", "mariniere", "#ffffff", "#1d3a6b", "#c92a3a", "semua", [2, 3]),
  M("Kotak Flanel", "flanel", "#7a2434", "#2b2b30", "#e8dcc8", "cowok", [2, 2], 0.85),
  M("Kotak Gingham", "gingham", "#ffffff", "#e0567a", "#f2a7bb", "cewek", [4, 3]),
  M("Houndstooth", "houndstooth", "#f0ede6", "#2b2b30", "#8a8578", "formal", [5, 4]),
  M("Argyle Rajut", "argyle", "#2e4a6b", "#c8a85a", "#e8e1d4", "semua", [3, 2], 0.85),
  M("Chevron", "chevron", "#f7f2e8", "#1e8a7a", "#f0b95a", "semua"),
  M("Zigzag Missoni Style", "zigzag", "#fdf6ec", "#e07a3a", "#7a3a6b", "cewek", [3, 3]),
  M("Abstrak Geometris", "geometris", "#f2f0ea", "#2b6cb0", "#e0567a", "semua"),
  M("Paisley", "paisley", "#3a2d5e", "#c8a85a", "#8fb8dd", "semua"),
  M("Tartan Skotlandia", "tartan", "#1e4a3a", "#c92a3a", "#e8c87a", "semua", [2, 2], 0.8),
  M("Kotak Madras India", "kotakMadras", "#f7e8d8", "#e07a3a", "#2e7a8a", "santai", [3, 2]),
  M("Pinstripe Jas", "pinstripe", "#26304a", "#c8d4e8", "#8a9ab8", "formal", [4, 2], 0.45),
  M("Tweed Inggris", "tweed", "#6b5a48", "#a89070", "#4a3d30", "formal", [4, 3], 0.9),
  M("Garis Polo", "garisPolo", "#ffffff", "#2e9a6a", "#1d3a6b", "cowok", [2, 3]),
  // --- Kain & tekstur ---
  M("Denim Biru", "denim", "#3a5a8a", "#5a7ab0", "#e8a84a", "santai", [3, 2], 0.85),
  M("Corduroy Cokelat", "corduroy", "#8a5a3a", "#a87850", "#6b4226", "semua", [5, 2], 0.9),
  M("Rajut Cable", "rajut", "#e8dcc8", "#c8b498", "#a89070", "semua", [3, 2], 0.95),
  M("Renda Putih", "renda", "#fdfaf4", "#e8dcc8", "#d8c8a8", "cewek", [4, 3], 0.6),
  M("Velvet Polos Mewah", "velvet", "#5e1f3c", "#7a2d50", "#3d1228", "formal", [1, 1], 0.95),
  M("Satin Mengkilap", "satin", "#c8a8d8", "#e6dcf7", "#a884c8", "cewek", [1, 1], 0.18),
  M("Linen Alami", "linen", "#e6dcc4", "#d0c0a0", "#b8a888", "santai", [4, 3], 0.9),
  M("Kulit Jaket", "kulit", "#3d2b1f", "#5a4230", "#2b1d14", "cowok", [2, 2], 0.4),
  M("Tie-Dye Pelangi Lembut", "tiedye", "#fdf6ec", "#7fb2dd", "#f2a7bb", "santai", [1, 1]),
  M("Ombre Senja Lembut", "ombre", "#7fb2dd", "#f2c8d8", "#ffffff", "cewek", [1, 1]),
  // --- Etnik dunia ---
  M("Tribal Etnik", "tribal", "#f2e6d2", "#8a3324", "#2b2b30", "semua", [3, 3]),
  M("Kente Afrika", "kente", "#c8553d", "#e9b73a", "#1e7a4f", "semua", [2, 2], 0.7),
  M("Ankara Afrika", "afrikaAnkara", "#f0b95a", "#1e6b8a", "#c92a3a", "cewek"),
  M("Aztec Meksiko", "aztec", "#fdf3e3", "#b84a2d", "#2e6b7a", "santai", [3, 3]),
  M("Nordik Skandinavia", "nordik", "#c92a3a", "#ffffff", "#7a1a28", "semua", [3, 3], 0.9),
  M("Sashiko Jepang", "sashiko", "#26304a", "#ffffff", "#7fb2dd", "semua", [4, 3]),
  M("Seigaiha Gelombang Jepang", "seigaiha", "#1d4e89", "#a8d4f0", "#ffffff", "semua", [4, 3]),
  M("Ikat Jepang Kasuri", "ikatJepang", "#2b3a5e", "#e8eef7", "#7fb2dd", "semua", [3, 2], 0.8),
  M("Provence Prancis", "provence", "#f7f2e8", "#7a9ac8", "#e8c87a", "cewek", [4, 3]),
  M("Ubin Maroko", "maroko", "#eef6f4", "#1e8a7a", "#c8a85a", "semua", [4, 3]),
  M("Block Print India", "indiaBlock", "#fdf0e0", "#c8553d", "#2e6b5e", "cewek"),
  // --- Streetwear & anak muda ---
  M("Hoodie Streetwear Grafis", "streetwear", "#2b2b30", "#f0b95a", "#ffffff", "santai", [2, 2], 0.85),
  M("Varsity Kampus", "varsity", "#7a1f2b", "#f2e6d2", "#c8a85a", "santai", [1, 1], 0.8),
  M("Kamuflase Lembut", "kamuflase", "#8a9a7a", "#5a6b4a", "#c8c8a8", "cowok", [2, 2], 0.85),
  M("Bintang", "bintang", "#26304a", "#f2d492", "#ffffff", "santai"),
  M("Hati Kecil", "hati", "#fdeef2", "#e0567a", "#c92a3a", "cewek", [4, 3]),
  // --- Hijab ---
  M("Hijab Motif Bunga", "hijabBunga", "#f7eef4", "#c97bb8", "#8fb8a8", "hijab", [4, 3], 0.65),
  M("Hijab Geometris", "hijabGeo", "#eef2f7", "#5a7ac8", "#c8a85a", "hijab", [4, 3], 0.65),
];

export const MOTIF_BAJU: DefMotif[] = ROWS.map((r, i) => ({ ...r, id: i + 1 }));

// Penjaga katalog: minimal 50, nama unik, nomor urut.
if (MOTIF_BAJU.length < 50) throw new Error(`Motif baju harus >=50, ada ${MOTIF_BAJU.length}`);
if (new Set(MOTIF_BAJU.map((m) => m.nama)).size !== MOTIF_BAJU.length)
  throw new Error("Nama motif baju harus unik semua");

export const motifById = (id: number) =>
  MOTIF_BAJU[Math.max(1, Math.min(MOTIF_BAJU.length, Math.round(id))) - 1];

/** Bagi motif BERBEDA untuk n aktor dalam satu adegan (tidak ada yang sama). */
export function motifBerbeda(jumlah: number, seed = 0, target?: TargetMotif): number[] {
  const pool = MOTIF_BAJU.filter((m) => !target || m.target === target || m.target === "semua");
  const hasil: number[] = [];
  let s = (seed * 2654435761) >>> 0 || 12345;
  const acak = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const sisa = [...pool];
  while (hasil.length < Math.min(jumlah, sisa.length)) {
    const i = Math.floor(acak() * sisa.length);
    hasil.push(sisa.splice(i, 1)[0].id);
  }
  return hasil;
}

// ---------- gambar motif prosedural (canvas 256, tileable sebisa mungkin) ----------
type G = CanvasRenderingContext2D;
let benih = 11;
const rnd = () => ((benih = (benih * 16807) % 2147483647) / 2147483647);
const lingkaran = (g: G, x: number, y: number, r: number, c: string) => {
  g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
};
const bunga = (g: G, x: number, y: number, r: number, petal: string, inti: string) => {
  g.fillStyle = petal;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.beginPath();
    g.ellipse(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.4, a, 0, Math.PI * 2);
    g.fill();
  }
  lingkaran(g, x, y, r * 0.42, inti);
};
const daun = (g: G, x: number, y: number, r: number, a: number, c: string) => {
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c;
  g.beginPath(); g.ellipse(r * 0.6, 0, r * 0.65, r * 0.3, 0, 0, Math.PI * 2); g.fill();
  g.restore();
};
const kotak = (g: G, x: number, y: number, w: number, h: number, c: string) => {
  g.fillStyle = c; g.fillRect(x, y, w, h);
};

function gambar(g: G, d: DefMotif, dasar: string, aksen: string, aksen2: string) {
  const S = 256;
  benih = 1000 + d.id * 97;
  kotak(g, 0, 0, S, S, dasar);
  const grid = (n: number, fn: (x: number, y: number, i: number, j: number) => void) => {
    const s = S / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) fn((i + 0.5) * s, (j + 0.5) * s, i, j);
  };
  switch (d.jenis) {
    case "megaMendung": case "batikMega2":
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
        const x = i * 96 + (j % 2) * 44 - 20, y = j * 64 + 30;
        for (let k = 4; k >= 1; k--) {
          g.strokeStyle = k % 2 ? aksen : aksen2; g.lineWidth = 7;
          g.beginPath(); g.arc(x, y, k * 11, Math.PI * 0.95, Math.PI * 2.05); g.stroke();
        }
      } break;
    case "parang":
      g.save(); g.rotate(-0.6);
      for (let j = -2; j < 8; j++) for (let i = -1; i < 6; i++) {
        const x = i * 64 + (j % 2) * 30, y = j * 48;
        g.strokeStyle = aksen; g.lineWidth = 9;
        g.beginPath(); g.moveTo(x, y + 26); g.quadraticCurveTo(x + 34, y - 18, x + 58, y + 18); g.stroke();
        lingkaran(g, x + 30, y + 30, 5, aksen2);
      } g.restore(); break;
    case "kawung":
      grid(3, (x, y) => {
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
          g.fillStyle = aksen; g.beginPath();
          g.ellipse(x + Math.cos(a) * 24, y + Math.sin(a) * 24, 26, 15, a, 0, Math.PI * 2); g.fill();
        }
        lingkaran(g, x, y, 8, aksen2);
      }); break;
    case "tenun": case "ikatDayak": case "ulos": case "gringsing": case "ikatJepang": {
      for (let j = 0; j < 8; j++) kotak(g, 0, j * 32, S, 14, j % 2 ? aksen : aksen2);
      g.globalAlpha = 0.55;
      for (let i = 0; i < 16; i++) kotak(g, i * 16, 0, 5, S, dasar);
      g.globalAlpha = 1;
      grid(4, (x, y, i, j) => { if ((i + j) % 2 === 0) { g.fillStyle = aksen2; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); } });
      break; }
    case "songket": case "songketEmas": case "brokat":
      grid(4, (x, y) => {
        g.strokeStyle = aksen; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x + 18, y); g.lineTo(x, y + 24); g.lineTo(x - 18, y); g.closePath(); g.stroke();
        bunga(g, x, y, 11, aksen2, aksen);
      });
      grid(8, (x, y) => lingkaran(g, x, y, 2.5, aksen)); break;
    case "batikDaun":
      grid(4, (x, y, i, j) => { daun(g, x - 14, y, 30, (i + j) * 0.8, aksen); daun(g, x + 8, y + 12, 22, (i + j) * 0.8 + 2.4, aksen2); lingkaran(g, x + 18, y - 16, 4, aksen2); });
      break;
    case "floralTropis": case "dressFloral": case "bungaLiberty": case "hijabBunga": case "provence": case "indiaBlock":
      grid(d.jenis === "bungaLiberty" ? 5 : 3, (x, y, i, j) => {
        bunga(g, x + (rnd() - 0.5) * 18, y + (rnd() - 0.5) * 18, d.jenis === "bungaLiberty" ? 13 : 24, aksen, aksen2);
        daun(g, x - 24, y + 18, 20, (i + j) * 1.1, aksen2);
      }); break;
    case "monstera": case "daunPalem":
      grid(3, (x, y, i, j) => {
        for (let k = 0; k < 5; k++) daun(g, x, y, 44, (k / 5) * Math.PI * 2 + i + j, k % 2 ? aksen : aksen2);
      }); break;
    case "sakura":
      grid(4, (x, y) => { bunga(g, x + (rnd() - 0.5) * 22, y + (rnd() - 0.5) * 22, 17, aksen, aksen2); });
      grid(8, (x, y) => lingkaran(g, x, y, 3, aksen)); break;
    case "hawaii":
      grid(3, (x, y, i, j) => { bunga(g, x, y, 27, aksen2, aksen); daun(g, x - 30, y + 24, 30, (i + j) * 0.9, "#2e9a6a"); });
      break;
    case "buahCeri":
      grid(4, (x, y) => {
        g.strokeStyle = aksen2; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x - 11, y + 6); g.moveTo(x, y - 20); g.lineTo(x + 13, y + 2); g.stroke();
        lingkaran(g, x - 13, y + 13, 11, aksen); lingkaran(g, x + 15, y + 9, 11, aksen);
        daun(g, x, y - 24, 16, -0.5, aksen2);
      }); break;
    case "kupuKupu":
      grid(3, (x, y, i, j) => {
        g.fillStyle = (i + j) % 2 ? aksen : aksen2;
        for (const sx of [-1, 1]) {
          g.beginPath(); g.ellipse(x + sx * 17, y - 9, 19, 12, sx * 0.6, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.ellipse(x + sx * 14, y + 12, 14, 9, -sx * 0.5, 0, Math.PI * 2); g.fill();
        }
        kotak(g, x - 3, y - 18, 6, 38, "#3a3244");
      }); break;
    case "awan":
      grid(3, (x, y) => { for (const [dx, dy, r] of [[-22, 6, 18], [0, -4, 24], [24, 7, 17]] as const) lingkaran(g, x + dx, y + dy, r, aksen); kotak(g, x - 38, y + 2, 76, 18, aksen); });
      break;
    case "polkadot":
      grid(4, (x, y, i, j) => lingkaran(g, x + (j % 2) * 16 - 8, y, 15, aksen)); break;
    case "mariniere": case "garisPolo":
      for (let j = 0; j < 8; j++) kotak(g, 0, j * 32 + 8, S, d.jenis === "mariniere" ? 13 : 17, j % 3 === 2 ? aksen2 : aksen);
      break;
    case "flanel": case "tartan": case "kotakMadras": {
      const lebar = d.jenis === "kotakMadras" ? 42 : 64;
      g.globalAlpha = 0.75;
      for (let i = 0; i < S / lebar; i++) { kotak(g, i * lebar, 0, lebar / 2, S, aksen); kotak(g, 0, i * lebar, S, lebar / 2, aksen2); }
      g.globalAlpha = 0.9;
      for (let i = 0; i <= S / lebar; i++) { kotak(g, i * lebar - 2, 0, 4, S, aksen2); kotak(g, 0, i * lebar - 2, S, 4, aksen); }
      g.globalAlpha = 1; break; }
    case "gingham":
      g.globalAlpha = 0.45;
      for (let i = 0; i < 8; i++) { kotak(g, i * 32, 0, 16, S, aksen); kotak(g, 0, i * 32, S, 16, aksen); }
      g.globalAlpha = 1; break;
    case "houndstooth":
      grid(6, (x, y, i, j) => {
        g.fillStyle = aksen; g.save(); g.translate(x, y); g.rotate(((i + j) % 2) * Math.PI / 2);
        g.beginPath(); g.moveTo(-14, -14); g.lineTo(14, -14); g.lineTo(0, 4); g.lineTo(14, 14); g.lineTo(-4, 14); g.lineTo(-14, 2); g.closePath(); g.fill(); g.restore();
      }); break;
    case "argyle":
      grid(3, (x, y, i, j) => {
        g.fillStyle = (i + j) % 2 ? aksen : aksen2; g.beginPath();
        g.moveTo(x, y - 42); g.lineTo(x + 30, y); g.lineTo(x, y + 42); g.lineTo(x - 30, y); g.closePath(); g.fill();
        g.strokeStyle = "#ffffff"; g.lineWidth = 2; g.setLineDash([6, 5]);
        g.beginPath(); g.moveTo(x - 30, y - 42); g.lineTo(x + 30, y + 42); g.moveTo(x + 30, y - 42); g.lineTo(x - 30, y + 42); g.stroke(); g.setLineDash([]);
      }); break;
    case "chevron": case "zigzag": {
      const warna = [aksen, aksen2, aksen, aksen2];
      for (let j = 0; j < 6; j++) {
        g.strokeStyle = warna[j % 4]; g.lineWidth = d.jenis === "chevron" ? 15 : 9;
        g.beginPath();
        for (let i = 0; i <= 4; i++) { const x = i * 64, y = j * 44 + (i % 2 ? 8 : 34); i ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.stroke();
      } break; }
    case "geometris": case "hijabGeo": case "maroko":
      grid(4, (x, y, i, j) => {
        g.fillStyle = (i + j) % 2 ? aksen : aksen2;
        if ((i * 2 + j) % 3 === 0) { g.beginPath(); g.arc(x, y, 20, 0, Math.PI); g.fill(); }
        else if ((i + j) % 3 === 1) g.fillRect(x - 19, y - 19, 38, 38);
        else { g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x + 22, y + 18); g.lineTo(x - 22, y + 18); g.closePath(); g.fill(); }
      }); break;
    case "paisley":
      grid(3, (x, y, i, j) => {
        g.save(); g.translate(x, y); g.rotate((i + j) * 0.9);
        g.fillStyle = aksen; g.beginPath();
        g.moveTo(0, -30); g.bezierCurveTo(26, -8, 22, 26, 0, 30); g.bezierCurveTo(-22, 26, -24, -6, 0, -30); g.fill();
        lingkaran(g, 0, 6, 10, dasar); lingkaran(g, 0, 6, 5, aksen2); g.restore();
      }); break;
    case "tiedye": {
      const grad = g.createRadialGradient(80, 80, 8, 80, 80, 150);
      grad.addColorStop(0, aksen2); grad.addColorStop(0.45, aksen); grad.addColorStop(1, dasar);
      kotak(g, 0, 0, S, S, grad as unknown as string);
      const g2 = g.createRadialGradient(196, 190, 6, 196, 190, 130);
      g2.addColorStop(0, "#a8d8b9"); g2.addColorStop(0.5, aksen2); g2.addColorStop(1, "rgba(255,255,255,0)");
      kotak(g, 0, 0, S, S, g2 as unknown as string); break; }
    case "ombre": {
      const grad = g.createLinearGradient(0, 0, 0, S);
      grad.addColorStop(0, dasar); grad.addColorStop(0.55, aksen); grad.addColorStop(1, aksen2);
      kotak(g, 0, 0, S, S, grad as unknown as string); break; }
    case "denim":
      for (let i = 0; i < S; i += 4) kotak(g, i, 0, 2, S, i % 8 ? aksen : dasar);
      g.globalAlpha = 0.35; for (let j = 0; j < S; j += 4) kotak(g, 0, j, S, 1, aksen2); g.globalAlpha = 1;
      g.strokeStyle = aksen2; g.lineWidth = 3; g.setLineDash([9, 6]);
      g.beginPath(); g.moveTo(0, 40); g.lineTo(S, 40); g.moveTo(0, 216); g.lineTo(S, 216); g.stroke(); g.setLineDash([]); break;
    case "corduroy":
      for (let i = 0; i < S; i += 10) { kotak(g, i, 0, 5, S, aksen); kotak(g, i + 5, 0, 2, S, aksen2); } break;
    case "rajut":
      for (let i = 0; i < 4; i++) {
        const x = i * 64 + 32;
        g.strokeStyle = aksen; g.lineWidth = 13;
        for (const fase of [0, Math.PI]) {
          g.beginPath();
          for (let y = 0; y <= S; y += 8) { const xx = x + Math.sin(y / 26 + fase) * 15; y ? g.lineTo(xx, y) : g.moveTo(xx, y); }
          g.stroke();
        }
      } break;
    case "renda":
      grid(4, (x, y) => {
        g.strokeStyle = aksen2; g.lineWidth = 3;
        for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(x, y, k * 10, 0, Math.PI * 2); g.stroke(); }
        bunga(g, x, y, 10, aksen, aksen2);
      }); break;
    case "velvet": case "satin": case "varsity": {
      const grad = g.createLinearGradient(0, 0, S, S);
      grad.addColorStop(0, aksen2); grad.addColorStop(0.4, dasar); grad.addColorStop(0.65, aksen); grad.addColorStop(1, dasar);
      kotak(g, 0, 0, S, S, grad as unknown as string);
      if (d.jenis === "varsity") { kotak(g, 0, 196, S, 22, aksen); kotak(g, 0, 226, S, 10, aksen2); }
      break; }
    case "linen": case "tweed":
      for (let i = 0; i < 2600; i++) kotak(g, rnd() * S, rnd() * S, 7, 2, rnd() > 0.5 ? aksen : aksen2);
      break;
    case "kulit":
      for (let i = 0; i < 900; i++) { g.globalAlpha = 0.25 + rnd() * 0.4; lingkaran(g, rnd() * S, rnd() * S, 3 + rnd() * 9, rnd() > 0.5 ? aksen : aksen2); }
      g.globalAlpha = 1; break;
    case "streetwear":
      grid(3, (x, y, i, j) => {
        g.strokeStyle = (i + j) % 2 ? aksen : aksen2; g.lineWidth = 7;
        g.beginPath(); g.arc(x, y, 24, 0.4, Math.PI * 1.7); g.stroke();
        kotak(g, x - 22, y + 16, 44, 8, aksen2);
      }); break;
    case "kamuflase":
      for (let i = 0; i < 46; i++) {
        g.fillStyle = [aksen, aksen2, "#6b7a5a"][i % 3];
        g.beginPath();
        g.ellipse(rnd() * S, rnd() * S, 18 + rnd() * 34, 12 + rnd() * 22, rnd() * 3, 0, Math.PI * 2); g.fill();
      } break;
    case "bintang":
      grid(4, (x, y, i, j) => {
        g.fillStyle = (i + j) % 2 ? aksen : aksen2; g.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 9 : 21;
          const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          k ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.closePath(); g.fill();
      }); break;
    case "hati":
      grid(4, (x, y, i, j) => {
        g.fillStyle = (i + j) % 2 ? aksen : aksen2; g.save(); g.translate(x, y); g.scale(1.5, 1.5);
        g.beginPath(); g.moveTo(0, 9);
        g.bezierCurveTo(-15, -3, -8, -15, 0, -6); g.bezierCurveTo(8, -15, 15, -3, 0, 9); g.fill(); g.restore();
      }); break;
    case "seigaiha":
      for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) {
        const x = i * 64 + (j % 2) * 32 - 16, y = j * 40 + 20;
        for (let k = 3; k >= 1; k--) {
          g.strokeStyle = k % 2 ? aksen : aksen2; g.lineWidth = 6;
          g.beginPath(); g.arc(x, y, k * 12, Math.PI, Math.PI * 2); g.stroke();
        }
      } break;
    case "tribal": case "aztec": case "nordik": case "kente": case "afrikaAnkara": {
      const baris = [aksen, aksen2, dasar, aksen2];
      for (let j = 0; j < 4; j++) {
        kotak(g, 0, j * 64, S, 64, j % 2 ? aksen2 : dasar);
        g.fillStyle = baris[j];
        for (let i = 0; i < 4; i++) {
          const x = i * 64 + 32, y = j * 64 + 32;
          g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x + 24, y + 18); g.lineTo(x - 24, y + 18); g.closePath(); g.fill();
          lingkaran(g, x, y + 2, 7, j % 2 ? dasar : aksen2);
        }
      }
      if (d.jenis === "afrikaAnkara") grid(4, (x, y) => bunga(g, x, y, 15, aksen2, aksen));
      break; }
    case "pinstripe":
      for (let i = 0; i < S; i += 22) kotak(g, i, 0, 3, S, aksen); break;
    case "sashiko":
      g.strokeStyle = aksen; g.lineWidth = 3; g.setLineDash([8, 6]);
      grid(3, (x, y) => { for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(x, y, k * 13, 0, Math.PI * 2); g.stroke(); } });
      g.setLineDash([]); break;
  }
}

const cache = new Map<string, THREE.CanvasTexture>();
export function motifTexture(
  id: number, opts: { dasar?: string; aksen?: string; aksen2?: string } = {},
): THREE.CanvasTexture {
  const d = motifById(id);
  const dasar = opts.dasar ?? d.dasar, aksen = opts.aksen ?? d.aksen, aksen2 = opts.aksen2 ?? d.aksen2;
  const kunci = `${d.id}|${dasar}|${aksen}|${aksen2}`;
  let t = cache.get(kunci);
  if (!t) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    gambar(c.getContext("2d")!, d, dasar, aksen, aksen2);
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...d.ulang);
    cache.set(kunci, t);
  }
  return t;
}

const cacheBahan = new Map<string, THREE.MeshStandardMaterial>();
export function motifMaterial(
  id: number, opts: { dasar?: string; aksen?: string; aksen2?: string } = {},
): THREE.MeshStandardMaterial {
  const d = motifById(id);
  const kunci = `${d.id}|${opts.dasar ?? ""}|${opts.aksen ?? ""}|${opts.aksen2 ?? ""}`;
  let m = cacheBahan.get(kunci);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      map: motifTexture(id, opts), roughness: d.kasar, metalness: 0,
      // motif baju/rok padat, tidak tembus pandang dari sudut mana pun
      transparent: false, opacity: 1, depthWrite: true, side: THREE.DoubleSide,
    });
    cacheBahan.set(kunci, m);
  }
  return m;
}

/**
 * Pasang motif ke karakter lamaran (atasan + lengan + rok bila ada +
 * hijab bila target hijab). Panggil SETELAH pose() pertama; pose
 * berikutnya dengan outfit sama tidak menimpa motif. Catat di
 * root.userData.motifBaju supaya bisa dicek tidak ada yang sama.
 */
export function applyMotifBaju(
  karakter: Character, id: number,
  opts: { dasar?: string; aksen?: string; aksen2?: string; rok?: boolean } = {},
): DefMotif {
  const d = motifById(id);
  const bahan = motifMaterial(id, opts);
  const k = karakter as unknown as {
    torsoMesh: THREE.Mesh;
    arms: { upper: THREE.Mesh; fore: THREE.Mesh }[];
    skirt?: THREE.Mesh;
    headGroup: THREE.Group;
  };
  k.torsoMesh.material = bahan;
  for (const a of k.arms) { a.upper.material = bahan; a.fore.material = bahan; }
  if (k.skirt && opts.rok !== false) k.skirt.material = bahan;
  if (d.target === "hijab") {
    k.headGroup.traverse((o) => {
      const mesh = o as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mesh.isMesh && mat?.color && mat.color.getHexString() === "f2e3c4") mesh.material = bahan;
    });
  }
  karakter.root.userData.motifBaju = d.id;
  karakter.root.userData.namaMotifBaju = d.nama;
  return d;
}
