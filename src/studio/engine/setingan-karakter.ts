// ============================================================
// SETINGAN KARAKTER — SKILL ADEGAN LAMARAN (nine 2026-12-30:
// "buat di setingan karakter"). Semua aturan penampilan masuk
// setingan per karakter yang bisa diganti, bukan hanya tulisan:
// skin, keriput, gaya+warna rambut data AI, senyum bibir tanpa gigi,
// mimik baseline, motif, aksesoris, umur/gender/profesi.
// Default anti-kembar AKTIF: cast satu film wajib unik semua.
// ============================================================
import type { Spec } from "../app/src/film/character";
import { karakter200, pilihCastAntiKembar, GAYA_RAMBUT_DUNIA, type KelompokKarakter } from "./karakter200";

export interface SetinganKarakter {
  id: number; nama: string; kelompok: KelompokKarakter;
  umur: "anak" | "muda" | "dewasa" | "tua" | "nenek-kakek";
  gender: "laki-laki" | "perempuan";
  profesi?: string;
  peranFilm?: "baik" | "jahat" | "bertobat"; // fleksibel per film, jangan dikunci selalu baik
  skin: string;
  keriput: 0 | 1 | 2 | 3; // muda 0 mulus, tua 1-2 agak, nenek/kakek 3 jelas
  gayaRambut: Spec["hairStyle"]; warnaRambut: string; varianRambut: number;
  senyumBibir: number;   // smileVariant: lebar+tebal bibir, lesung, tanpa gigi
  mimik: number;        // mimicVariant: mata/iris/blush
  alis: number;         // browVariant: tebal/tipis, lurus/melengkung, jarak, warna ikut rambut/uban
  hidung: number;       // noseVariant: mancung/pesek, lebar cuping, panjang, ujung bulat/runcing
  motif: number;        // 1..65 motif fashion dunia
  aksesoris: string[];  // kacamata/kumis/peci/hijab/pins sesuai tokoh
  antiKembar: true;     // selalu aktif, tidak bisa dimatikan
}

export const SETINGAN_KARAKTER_DEFAULT = {
  antiKembar: true,
  patokan: "look asli lamaran ganteng/cantik bersih tanpa jerawat/tonggos",
  gayaRambutDunia: GAYA_RAMBUT_DUNIA,
  keriput: { muda: 0, tua: "1-2 agak keriput halus", nenekKakek: "3 keriput jelas hangat berwibawa" },
  skin: "bermacam natural, gelap sedikit saja, tangga nada berjarak rata",
  sesuaikan: "gender/umur/profesi/adegan, jangan sembarangan",
  alis: "24 bentuk beda tiap pemeran + akting kaget/marah/sedih/curiga satu alis/senang",
  hidung: "24 bentuk beda tiap pemeran + akting cuping kembang/kerut/cium bau",
  rambutPerempuan: "campur dalam satu film: ada panjang terurai, ada sanggul/bun, bob/ponytail/kepang/hijab sesuai tokoh",
} as const;

export function setinganKarakter(id: number, ganti: Partial<SetinganKarakter> = {}): SetinganKarakter {
  const k = karakter200(id), s = k.spec;
  const tua = k.kelompok.endsWith("tua");
  const aksesoris = [
    ...(s.glasses ? ["kacamata"] : []), ...(s.mustache ? ["kumis"] : []),
    ...(s.peci ? ["peci"] : []), ...(s.pins ? ["pins emas"] : []),
    ...(String(s.hairStyle).startsWith("hijab") ? ["hijab"] : []),
  ];
  return {
    id: k.id, nama: k.nama, kelompok: k.kelompok,
    umur: !tua ? "muda" : (s.keriput ?? 0) >= 3 ? "nenek-kakek" : "tua",
    gender: k.kelompok.startsWith("perempuan") ? "perempuan" : "laki-laki",
    skin: s.skin, keriput: (s.keriput ?? 0) as 0 | 1 | 2 | 3,
    gayaRambut: s.hairStyle, warnaRambut: s.hair, varianRambut: s.hairVariant ?? 0,
    senyumBibir: s.smileVariant ?? 0, mimik: s.mimicVariant ?? 0,
    alis: s.browVariant ?? 0, hidung: s.noseVariant ?? 0,
    motif: k.motif, aksesoris, antiKembar: true, ...ganti,
  };
}

/** Setingan -> Spec siap Character. */
export function specDariSetingan(st: SetinganKarakter, outfit?: string): Spec {
  const basis = karakter200(st.id).spec;
  return { ...basis, skin: st.skin, keriput: st.keriput, hairStyle: st.gayaRambut,
    hair: st.warnaRambut, hairVariant: st.varianRambut, smileVariant: st.senyumBibir,
    mimicVariant: st.mimik, browVariant: st.alis, noseVariant: st.hidung,
    ...(outfit ? { outfit } : {}), freckles: false };
}

export { pilihCastAntiKembar };

// Pemeran utama tetap kita (nine 2026-12-30): Roy (cowok) + Laras
// (cewek) pemeran utama, didampingi Raka, Sinta, Bimo bergantian di
// 5 film berikutnya. Penampilan + suara khas konsisten tiap tokoh,
// anti-kembar antar pemeran. Peran/profesi BERGANTI tiap film sesuai
// cerita (satpam, guru, dokter, petani, streamer, pemancing, kurir,
// polisi, pedagang, dll dari 50 profesi) — peran fleksibel penuh tergantung film:
// bisa baik, bisa sosok jahat/villain, bisa bertobat (peranFilm).
export const PEMERAN_UTAMA_TETAP = [
  { nama: "Roy", peran: "pemeran utama cowok", id: 3, suara: "cowok muda energik 1" },
  { nama: "Laras", peran: "pemeran utama cewek", id: 33, suara: "cewek muda ceria 1" },
  { nama: "Raka", peran: "pendamping bergantian", id: 7, suara: "cowok muda polos 2" },
  { nama: "Sinta", peran: "pendamping bergantian", id: 41, suara: "cewek muda lembut 2" },
  { nama: "Bimo", peran: "pendamping bergantian", id: 83, suara: "cowok muda lucu 3" },
] as const;

export const DATA_FRAME_5_FILM_BERIKUTNYA = [
  { film: 1, judul: "Seserahan Tertukar di Pasar Ikan", roy: "pedagang ikan", laras: "pembeli seserahan", pendamping: ["Raka kurir", "Sinta penjual bunga"] },
  { film: 2, judul: "Cincin Jatuh ke Parit", roy: "pemancing", laras: "guru", pendamping: ["Bimo satpam komplek", "Sinta perawat"] },
  { film: 3, judul: "Antri Gas Demi Calon Mertua", roy: "kurir gas", laras: "streamer", pendamping: ["Raka petani", "Bimo polisi"] },
  { film: 4, judul: "Lamaran di Kereta 8 Gerbong", roy: "masinis", laras: "dokter", pendamping: ["Sinta pramugari kereta", "Raka pedagang asongan"] },
  { film: 5, judul: "Streamer Melamar Saat Live", roy: "streamer", laras: "guru", pendamping: ["Bimo teknisi", "Sinta dokter hewan"] },
] as const;
