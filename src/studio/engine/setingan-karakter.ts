// ============================================================
// SETINGAN KARAKTER — SKILL ADEGAN LAMARAN (nine 2026-12-30:
// "buat di setingan karakter"). Semua aturan penampilan masuk
// setingan per karakter yang bisa diganti, bukan hanya tulisan:
// skin, keriput, gaya+warna rambut data AI, gigi/senyum ketawa,
// mimik baseline, motif, aksesoris, umur/gender/profesi.
// Default anti-kembar AKTIF: cast satu film wajib unik semua.
// ============================================================
import type { Spec } from "./lamaran-character";
import { karakter200, pilihCastAntiKembar, GAYA_RAMBUT_DUNIA, type KelompokKarakter } from "./karakter200";

export interface SetinganKarakter {
  id: number; nama: string; kelompok: KelompokKarakter;
  umur: "anak" | "muda" | "dewasa" | "tua" | "nenek-kakek";
  gender: "laki-laki" | "perempuan";
  profesi?: string;
  skin: string;
  keriput: 0 | 1 | 2 | 3; // muda 0 mulus, tua 1-2 agak, nenek/kakek 3 jelas
  gayaRambut: Spec["hairStyle"]; warnaRambut: string; varianRambut: number;
  gigiSenyum: number;   // smileVariant: lebar senyum, gigi 2-4, lesung
  mimik: number;        // mimicVariant: alis/mata/iris/blush/hidung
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
    gigiSenyum: s.smileVariant ?? 0, mimik: s.mimicVariant ?? 0,
    motif: k.motif, aksesoris, antiKembar: true, ...ganti,
  };
}

/** Setingan -> Spec siap Character. */
export function specDariSetingan(st: SetinganKarakter, outfit?: string): Spec {
  const basis = karakter200(st.id).spec;
  return { ...basis, skin: st.skin, keriput: st.keriput, hairStyle: st.gayaRambut,
    hair: st.warnaRambut, hairVariant: st.varianRambut, smileVariant: st.gigiSenyum,
    mimicVariant: st.mimik, ...(outfit ? { outfit } : {}), freckles: false };
}

export { pilihCastAntiKembar };
