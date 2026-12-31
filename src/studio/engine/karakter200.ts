// ============================================================
// 200 KARAKTER CLONE LAMARAN — SKILL ADEGAN LAMARAN (sumber utama)
// User 2026-12-30: "dari 10 karakter itu jadi kan 200 karakter baru
// dengan skin berbeda dan kamu bisa ganti ganti skin dan rambut
// sesuai kebutuhan film" + "clone skill itu karakternya di
// variasikan saja jangan ganti model animasinya".
// 10 basis makeCast asli, mayoritas ganteng/cantik muda
// (hero30 girl30 friend20 cousin20 sis20, tua masing-masing 16)
// = tepat 200 karakter. Model animasi,
// proporsi, mimik, gerakan TIDAK diganti. Variasi hanya skin dalam
// palet asli pemeran lamaran, rambut model asli sesuai gender/umur,
// outfit/motif. Wajah bersih tanpa jerawat/tonggos.
// ATURAN ANTI-KEMBAR (nine, 2026-12-30, setelah Demo Nasi Kotak):
// "rambut banyak yang kembar harus kasi aturan setiap film dilarang
// rambut kembar skin senyum-bibir juga banyak sama mimik muka
// bervariasi". Setiap film DILARANG: rambut kembar (gaya+varian+warna),
// skin kembar (terlalu mirip), senyum-bibir kembar (tanpa gigi), mimik muka
// kembar, motif kembar antar pemeran. Wajib lewat
// pilihCastAntiKembar()/validasiCastAntiKembar() di bawah — gagal keras
// (throw) bila ada yang kembar. Varian tetap dalam look asli lamaran.
// Pakai: new Character(specKarakter200(nomor 1..200))
// Ganti sesuai film: specKarakter200(7, { skin: "#c98052",
// hairStyle: "curly", hair: "#2d1812", outfit: "navy" })
// ============================================================
import type { Spec } from "../app/src/film/character";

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
  { nama: "hero", kelompok: "laki-laki muda", rambut: ["swoop","parting","quiff","pompadour","curtain","fringe","undercut","fade","crew","spike"], outfit: OUTFIT_COWOK,
    spec: { skin: "#d98a57", hair: "#17131a", hairStyle: "swoop", outfit: "green", freckles: false } },
  { nama: "girl", kelompok: "perempuan muda", rambut: ["long","waves","ponytail","bob","pixie","braids","bun","bunTinggi","curtain","fringe"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#eaa878", hair: "#1b1114", hairStyle: "long", outfit: "kebayaG", female: true, pins: true, scale: 0.98 } },
  { nama: "papa", kelompok: "laki-laki tua", rambut: ["gray","grayTipis","short","parting","slickBack","crew"], outfit: OUTFIT_COWOK,
    spec: { skin: "#bd7046", hair: "#5d5558", hairStyle: "gray", outfit: "maroon", glasses: true, mustache: true, scale: 1.04 } },
  { nama: "friend", kelompok: "laki-laki muda", rambut: ["curly","curlyPendek","afro","spike","mohawk","mullet","manBun","topKnot","buzz","undercut"], outfit: OUTFIT_COWOK,
    spec: { skin: "#bd7147", hair: "#2d1812", hairStyle: "curly", outfit: "plaid" } },
  { nama: "mom", kelompok: "perempuan tua", rambut: ["bun","sanggul","bunTinggi","hijab","hijabSegi","hijabPashmina","bob"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#c27a4e", hair: "#1c1215", hairStyle: "bun", outfit: "kebayaM", female: true, scale: 0.97 } },
  { nama: "mc", kelompok: "laki-laki tua", rambut: ["curly","short","gray","parting","slickBack","crew"], outfit: OUTFIT_COWOK,
    spec: { skin: "#b86e44", hair: "#1b1214", hairStyle: "curly", outfit: "brown", mustache: true, peci: true } },
  { nama: "aunt", kelompok: "perempuan tua", rambut: ["hijab","hijabSegi","hijabPashmina","sanggul","bun","bunTinggi","bob"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#d28c5c", hair: "#222222", hairStyle: "hijab", outfit: "mustard", female: true, scale: 0.95 } },
  { nama: "cousin", kelompok: "laki-laki muda", rambut: ["curlyPendek","swoop","parting","quiff","curtain","fade","buzz","fringe","spike","crew"], outfit: OUTFIT_COWOK,
    spec: { skin: "#c98052", hair: "#19131a", hairStyle: "curly", outfit: "navy", scale: 0.94 } },
  { nama: "sis", kelompok: "perempuan muda", rambut: ["bunTinggi","ponytail","long","waves","bob","braids","pixie","bun","fringe","curtain"], outfit: OUTFIT_CEWEK,
    spec: { skin: "#d4905f", hair: "#24151a", hairStyle: "bun", outfit: "kebayaC", female: true, scale: 0.95 } },
  { nama: "uncle", kelompok: "laki-laki tua", rambut: ["short","grayTipis","gray","parting","slickBack","buzz"], outfit: OUTFIT_COWOK,
    spec: { skin: "#b06a42", hair: "#1b1214", hairStyle: "short", outfit: "brown", peci: true } },
];

function campurSkin(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

// Mayoritas ganteng/cantik bersih seperti pemeran muda asli
// (hero/girl paling banyak), yang tua tetap berwibawa rapi:
// hero30 girl30 friend20 cousin20 sis20 = 120 muda,
// papa16 mom16 mc16 aunt16 uncle16 = 80 tua. Total tepat 200.
const JUMLAH_PER_BASIS = [30, 30, 16, 20, 16, 16, 16, 20, 20, 16];
const AWAL_PER_BASIS = JUMLAH_PER_BASIS.map((_, i) =>
  JUMLAH_PER_BASIS.slice(0, i).reduce((a, b) => a + b, 0));

function geserKulit(hex: string, id: number): string {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  c[0] = Math.max(0, Math.min(255, c[0] + ((id * 7) % 11) - 5));
  c[1] = Math.max(0, Math.min(255, c[1] + ((id * 5) % 9) - 4));
  c[2] = Math.max(0, Math.min(255, c[2] + ((id * 3) % 7) - 3));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}

export const KARAKTER200: Karakter200[] = BASIS.flatMap((basis, bi) =>
  Array.from({ length: JUMLAH_PER_BASIS[bi] }, (_, v) => {
    const id = AWAL_PER_BASIS[bi] + v + 1;
    // Warna kulit bermacam-macam: gradasi natural terang, kuning
    // langsat, sawo matang, cokelat muda seperti pemeran asli;
    // yang gelap SEDIKIT saja (varian 19-20 per basis = 20 dari 200).
    const TERANG = ["#f0c098", "#eaa878", "#e8b088", "#d98a57", "#d4905f"];
    const skin = v === 0
      ? basis.spec.skin
      : v >= JUMLAH_PER_BASIS[bi] - 2
        ? campurSkin("#a86a42", "#8a5638", (v - (JUMLAH_PER_BASIS[bi] - 2)) / 2 + bi / 40)
        : campurSkin(
            TERANG[(bi + v) % TERANG.length],
            PALET_SKIN_ASLI[(bi + v * 3 + 1) % PALET_SKIN_ASLI.length],
            ((v * 7 + bi * 3) % 17) / 20,
          );
    // geser halus per nomor supaya 200 warna kulit semua berbeda
    const skinUnik = geserKulit(campurSkin(skin, id % 2 ? "#f0c098" : "#b06a42", (id % 37) / 260), id);
    const hairStyle = basis.rambut[v % basis.rambut.length];
    const spec: Spec = {
      ...basis.spec,
      skin: skinUnik,
      hair: hairStyle === "gray" || hairStyle === "grayTipis" ? (v % 2 ? "#6b6266" : "#5d5558") : PALET_RAMBUT_ASLI.filter((c) => c !== "#5d5558")[(bi + v * 2) % 9],
      hairStyle,
      outfit: basis.outfit[(bi + v) % basis.outfit.length],
      hairVariant: v + bi * 3,                    // bentuk rambut beda tiap varian
      smileVariant: (v * 5 + bi * 7) % 24,        // bibir/lesung beda, tanpa gigi
      mimicVariant: (v * 11 + bi * 5) % 24,       // mata/iris/blush beda
      browVariant: (v * 7 + bi * 11) % 24,        // bentuk alis beda (tebal/lengkung/jarak/warna)
      noseVariant: (v * 13 + bi * 7) % 24,        // bentuk hidung beda (mancung/pesek/cuping/ujung)
      // orang tua agak keriput, nenek/kakek (varian akhir basis tua) keriput jelas; muda mulus
      keriput: basis.kelompok.endsWith("tua") ? (v >= JUMLAH_PER_BASIS[bi] - 5 ? 3 : v >= 8 ? 2 : 1) : 0,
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
  if (grup.length !== JUMLAH_PER_BASIS[BASIS.indexOf(basis)] || kunci.size !== grup.length)
    throw new Error(`Varian ${basis.nama} harus unik semua`);
}

// Slot cadangan (izin tetap nine 2026-12-30: "kalau kurang tambah
// saja slot skin dan karakter,dan rambut sesuai kebutuhan"):
// 100 karakter cadangan 201-300, basis/look sama, varian digeser,
// supaya cast besar tidak kehabisan slot anti-kembar.
export const KARAKTER_CADANGAN: Karakter200[] = KARAKTER200.slice(0, 100).map((k, i) => {
  const basis = BASIS.find((b) => b.nama === k.basis)!;
  const gaya = basis.rambut[(basis.rambut.indexOf(k.spec.hairStyle) + 3) % basis.rambut.length];
  return { ...k, id: 201 + i, nama: `${k.basis} cadangan ${i + 1}`,
    motif: ((k.motif + 32) % 65) + 1,
    spec: { ...k.spec, hairStyle: gaya, hairVariant: ((k.spec.hairVariant ?? 0) + 9) % 24,
      smileVariant: ((k.spec.smileVariant ?? 0) + 11) % 24,
      mimicVariant: ((k.spec.mimicVariant ?? 0) + 13) % 24,
      browVariant: ((k.spec.browVariant ?? 0) + 9) % 24,
      noseVariant: ((k.spec.noseVariant ?? 0) + 15) % 24,
      skin: geserKulit(campurSkin(k.spec.skin, "#f0c098", 0.18), 201 + i) } };
});
export const TOTAL_SLOT_KARAKTER = 300; // 200 utama + 100 cadangan

export function karakter200(id: number): Karakter200 {
  const n = Math.max(1, Math.min(TOTAL_SLOT_KARAKTER, Math.round(id)));
  return n <= 200 ? KARAKTER200[n - 1] : KARAKTER_CADANGAN[n - 201];
}

/** Spec siap Character; skin/rambut/outfit bisa diganti sesuai kebutuhan film. */
export function specKarakter200(
  id: number,
  ganti: Partial<Pick<Spec, "skin" | "hair" | "hairStyle" | "outfit" | "scale" | "hairVariant" | "smileVariant" | "mimicVariant" | "browVariant" | "noseVariant">> = {},
): Spec {
  return { ...karakter200(id).spec, ...ganti, freckles: false };
}

export const GAYA_RAMBUT_DUNIA = ["buzz","crew","undercut","fade","pompadour","quiff","slickBack","parting","curtain","fringe","spike","mohawk","mullet","manBun","topKnot","curly","curlyPendek","afro","swoop","short","long","waves","bob","pixie","ponytail","bun","bunTinggi","braids","sanggul","hijab","hijabSegi","hijabPashmina","gray","grayTipis"] as const;
export function karakterKelompok(kelompok: KelompokKarakter): Karakter200[] {
  return KARAKTER200.filter((k) => k.kelompok === kelompok);
}

// ============================================================
// ANTI-KEMBAR: pemilihan cast satu film (aturan mengikat nine)
// ============================================================
export interface CastAntiKembar { nama: string; spec: Spec; motif?: number }

function rgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}
export function jarakSkin(a: string, b: string): number {
  const [x, y] = [rgb(a), rgb(b)];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
export const JARAK_SKIN_MIN = 12; // tangga skin berjarak rata, di bawah ini terlihat kembar

/** Gagal keras (throw) bila ada pemeran kembar rambut/skin/senyum-bibir/mimik/motif. */
export function validasiCastAntiKembar(cast: CastAntiKembar[]): true {
  const masalah: string[] = [];
  for (let i = 0; i < cast.length; i++) for (let j = i + 1; j < cast.length; j++) {
    const a = cast[i], b = cast[j], sa = a.spec, sb = b.spec;
    if (sa.hairStyle === sb.hairStyle)
      masalah.push(`rambut kembar: ${a.nama} & ${b.nama} (gaya ${sa.hairStyle} sama)`);
    if (jarakSkin(sa.skin, sb.skin) < JARAK_SKIN_MIN)
      masalah.push(`skin kembar/mirip: ${a.nama} ${sa.skin} & ${b.nama} ${sb.skin}`);
    if ((sa.smileVariant ?? 0) % 24 === (sb.smileVariant ?? 0) % 24)
      masalah.push(`senyum-bibir kembar (tanpa gigi): ${a.nama} & ${b.nama}`);
    if ((sa.mimicVariant ?? 0) % 24 === (sb.mimicVariant ?? 0) % 24)
      masalah.push(`mimik muka kembar: ${a.nama} & ${b.nama}`);
    if ((sa.browVariant ?? 0) % 24 === (sb.browVariant ?? 0) % 24)
      masalah.push(`alis kembar: ${a.nama} & ${b.nama}`);
    if ((sa.noseVariant ?? 0) % 24 === (sb.noseVariant ?? 0) % 24)
      masalah.push(`hidung kembar: ${a.nama} & ${b.nama}`);
    if (a.motif != null && a.motif === b.motif)
      masalah.push(`motif baju kembar: ${a.nama} & ${b.nama} (motif ${a.motif})`);
  }
  if (masalah.length) throw new Error("CAST KEMBAR DILARANG (aturan nine):\n" + masalah.join("\n"));
  return true;
}

const SKIN_CAST = ["#f2c69e", "#eaa878", "#e2a468", "#d98a57", "#c98052", "#bd7147", "#b06a42", "#9c6242", "#eec39a", "#d4905f", "#c27a4e", "#a86a42", "#f0b98a", "#cf8a58", "#b87a4e", "#8f5a3c"];
export function pilihCastAntiKembar(
  pilihan: { nama: string; id: number; motif?: number; outfit?: string; scale?: number }[],
): CastAntiKembar[] {
  const cast: CastAntiKembar[] = pilihan.map((p) => ({
    nama: p.nama,
    motif: p.motif ?? karakter200(p.id).motif,
    spec: specKarakter200(p.id, { ...(p.outfit ? { outfit: p.outfit } : {}), ...(p.scale ? { scale: p.scale } : {}) }),
  }));
  for (let j = 0; j < cast.length; j++) {
    const s = cast[j].spec, sebelum = cast.slice(0, j);
    // senyum-bibir (tanpa gigi) & mimik: ambil nomor varian yang belum dipakai pemeran lain
    const pakaiSmile = new Set(sebelum.map((a) => (a.spec.smileVariant ?? 0) % 24));
    while (pakaiSmile.has((s.smileVariant ?? 0) % 24)) s.smileVariant = ((s.smileVariant ?? 0) + 1) % 24;
    const pakaiMimic = new Set(sebelum.map((a) => (a.spec.mimicVariant ?? 0) % 24));
    while (pakaiMimic.has((s.mimicVariant ?? 0) % 24)) s.mimicVariant = ((s.mimicVariant ?? 0) + 1) % 24;
    const pakaiAlis = new Set(sebelum.map((a) => (a.spec.browVariant ?? 0) % 24));
    while (pakaiAlis.has((s.browVariant ?? 0) % 24)) s.browVariant = ((s.browVariant ?? 0) + 1) % 24;
    const pakaiHidung = new Set(sebelum.map((a) => (a.spec.noseVariant ?? 0) % 24));
    while (pakaiHidung.has((s.noseVariant ?? 0) % 24)) s.noseVariant = ((s.noseVariant ?? 0) + 1) % 24;
    // rambut: gaya harus beda dari semua pemeran lain; bila bentrok,
    // ambil gaya lain dari daftar basisnya (tetap sesuai gender/umur,
    // jangan sembarangan), lalu varian/warna ikut dibedakan
    const basis = BASIS.find((b) => b.nama === karakter200(pilihan[j].id).basis)!;
    let gi = basis.rambut.indexOf(s.hairStyle);
    while (sebelum.some((a) => a.spec.hairStyle === s.hairStyle)) {
      gi = (gi + 1) % basis.rambut.length;
      s.hairStyle = basis.rambut[gi];
      s.hairVariant = ((s.hairVariant ?? 0) + 3) % 24;
      if (s.hairStyle === "gray" || s.hairStyle === "grayTipis") s.hair = "#5d5558";
      else if (s.hair === "#5d5558" || s.hair === "#6b6266") s.hair = "#1b1214";
    }
    // skin: tangga 14 nada natural terang->cokelat (gelap hanya ujung),
    // tiap pemeran ambil nada belum dipakai yang terdekat skin aslinya
    const tangga = Array.from({ length: 14 }, (_, i) => campurSkin("#eec39a", "#8f5a3c", i / 13));
    const nadaDipakai = new Set(sebelum.map((a) => a.spec.skin));
    // semua pemeran ambil nada tangga terdekat yang belum dipakai,
    // supaya jarak antar skin rata dan tidak ada yang mirip
    s.skin = tangga.filter((c) => !nadaDipakai.has(c))
      .sort((x, y) => jarakSkin(x, s.skin) - jarakSkin(y, s.skin))[0] ?? s.skin;
    // motif: geser sampai belum dipakai
    while (cast[j].motif != null && sebelum.some((a) => a.motif === cast[j].motif))
      cast[j].motif = (cast[j].motif! % 65) + 1;
  }
  // rambut perempuan campur: pastikan ada panjang + ada sanggul
  const cewekIdx = cast.map((c, i) => c.spec.female ? i : -1).filter((i) => i >= 0);
  if (cewekIdx.length >= 2) {
    const gayaDipakai = () => new Set(cast.map((c) => c.spec.hairStyle));
    const pasang = (idx: number, daftar: readonly string[]) => {
      const basis = BASIS.find((b) => b.nama === karakter200(pilihan[idx].id).basis)!;
      const gaya = daftar.find((g) => basis.rambut.includes(g as Spec["hairStyle"]) && !gayaDipakai().has(g as Spec["hairStyle"]))
        ?? daftar.find((g) => !gayaDipakai().has(g as Spec["hairStyle"]));
      if (gaya) cast[idx].spec.hairStyle = gaya as Spec["hairStyle"];
    };
    // jangan menimpa satu-satunya rambut panjang/sanggul yang sudah ada
    const adaPanjang = () => cewekIdx.filter((i) => (RAMBUT_PANJANG as readonly string[]).includes(cast[i].spec.hairStyle));
    const adaSanggul = () => cewekIdx.filter((i) => (RAMBUT_SANGGUL as readonly string[]).includes(cast[i].spec.hairStyle));
    if (!adaPanjang().length)
      pasang(cewekIdx.find((i) => !(adaSanggul().length === 1 && adaSanggul()[0] === i)) ?? cewekIdx[0], RAMBUT_PANJANG);
    if (!adaSanggul().length)
      pasang([...cewekIdx].reverse().find((i) => !(adaPanjang().length === 1 && adaPanjang()[0] === i)) ?? cewekIdx[cewekIdx.length - 1], RAMBUT_SANGGUL);
  }
  validasiCastAntiKembar(cast);
  validasiRambutPerempuanCampur(cast);
  return cast;
}

// Rambut perempuan CAMPUR dalam satu film (nine 2026-12-30: "rambut
// perempuan ada yang panjang ada yang di sanggul juga"): bila cast
// berisi >=2 perempuan, wajib ada rambut panjang terurai DAN
// sanggul/bun, sisanya bob/ponytail/kepang/hijab sesuai tokoh.
export const RAMBUT_PANJANG = ["long", "waves"] as const;
export const RAMBUT_SANGGUL = ["sanggul", "bun", "bunTinggi"] as const;
export function validasiRambutPerempuanCampur(cast: CastAntiKembar[]): true {
  const cewek = cast.filter((c) => c.spec.female);
  if (cewek.length >= 2) {
    if (!cewek.some((c) => (RAMBUT_PANJANG as readonly string[]).includes(c.spec.hairStyle)))
      throw new Error("RAMBUT PEREMPUAN: wajib ada yang panjang terurai dalam satu film");
    if (!cewek.some((c) => (RAMBUT_SANGGUL as readonly string[]).includes(c.spec.hairStyle)))
      throw new Error("RAMBUT PEREMPUAN: wajib ada yang disanggul/bun dalam satu film");
  }
  return true;
}
