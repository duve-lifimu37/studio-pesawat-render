// ============================================================
// STAGING PEMBUKA + KERAMAIAN BERJALAN PADAT — SKILL LAMARAN
// (nine 2026-12-30 referensi pembuka Tahun Baru + "orang semua
// berjalan padat"; versi ORISINAL kita, jangan salin tokoh/
// dialog referensi persis).
//
// PENATAAN AKTOR & PEMBUKA:
// - Hook premis ajaib 1 kalimat di detik 1-3: aturan dunia
//   langsung jelas ("Jam dua belas, semua dapat barang paling
//   diinginkan!") sambil adegan nyata berjalan, bukan judul.
// - Aktor ditata KONTRAS keinginan: yang mewah (mobil, rumah
//   besar) di kiri/kanan ramai bereaksi, tokoh utama di TENGAH
//   agak terpisah/diam — keinginan emosionalnya (orang
//   tersayang pulang) bukan barang, dan orang tak bisa diminta.
// - Reaksi kelompok: sorak/kaget berurutan kiri-ke-kanan lalu
//   semua menoleh ke tokoh utama yang diam — kontras itu hook
//   emosinya. Kamera: wide keramaian -> push-in tokoh utama.
// - Twist tengah: keinginan barang mudah didapat, keinginan
//   hati harus diusahakan. Payoff: bukan sulap, usaha+keluarga.
// - Loop penutup: kalimat pembuka diulang dengan makna baru.
//
// KERAMAIAN BERJALAN PADAT (preset):
// - Orang semua berjalan memenuhi frame: latar, tengah, depan
//   (foreground lewat dekat kamera), dua arah berlawanan.
// - Jalur/lane terpisah per arah+kedalaman supaya tidak tembus;
//   kecepatan, fase langkah, arah pandang beda-beda; jalan
//   manusia normal kepala-badan-kaki searah, lengan berayun
//   berlawanan, lutut menekuk, bobbing halus.
// - Tokoh utama MENONJOL di tengah arus: diam/berlawanan arah,
//   cahaya sedikit lebih hangat, kamera push-in ke dia.
// - Anti-kembar tetap: rambut/skin/motif keramaian bervariasi,
//   perempuan campur panjang+sanggul+bob+ponytail+kepang+hijab.
// ============================================================
import * as THREE from "three";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";

export const PANDUAN_STAGING_PEMBUKA = {
  hook: "premis ajaib 1 kalimat detik 1-3 + adegan nyata, bukan judul",
  kontras: "keinginan mewah kiri/kanan vs keinginan emosional tokoh utama di tengah terpisah diam",
  reaksiKelompok: "sorak berurutan lalu semua menoleh ke tokoh utama",
  keramaian: "orang semua berjalan padat dua arah memenuhi frame, tokoh utama menonjol di tengah arus",
  twist: "barang mudah, hati harus diusahakan; payoff usaha+keluarga bukan sulap",
  loop: "kalimat pembuka diulang bermakna baru di penutup + CTA",
} as const;

export interface OrangKeramaian { c: Character; motif: number; lane: number; arah: 1 | -1; speed: number; offset: number; fase: number }

/** Keramaian berjalan padat: `jumlah` orang, lane dua arah. */
export function buatKeramaianBerjalan(scene: THREE.Scene, jumlah = 18, idMulai = 201): OrangKeramaian[] {
  const pilihan = Array.from({ length: jumlah }, (_, i) => ({
    nama: `keramaian${i}`, id: idMulai + ((i * 13) % 100), motif: ((i * 7) % 65) + 1,
  }));
  // anti-kembar per kelompok 12 (batas varian unik), sisanya geser id
  const cast = pilihCastAntiKembar(pilihan.slice(0, Math.min(12, jumlah)));
  const orang: OrangKeramaian[] = pilihan.map((p, i) => {
    const spec = i < cast.length ? cast[i].spec
      : pilihCastAntiKembar([{ nama: p.nama, id: p.id, motif: p.motif }])[0].spec;
    const c = new Character(spec); scene.add(c.root);
    const lane = i % 4; // 4 kedalaman: belakang..depan
    return {
      c, motif: p.motif, lane,
      arah: (lane % 2 === 0 ? 1 : -1) as 1 | -1,
      speed: 0.55 + ((i * 37) % 10) * 0.07,
      offset: ((i * 53) % 17) - 8.5,
      fase: i * 1.37,
    };
  });
  return orang;
}

const LANE_Z = [-2.6, -1.1, 0.7, 2.6];
const LANE_SKALA = [0.92, 0.97, 1.0, 1.05];

/** Update keramaian: berjalan dua arah natural, wrap di tepi. */
export function updateKeramaian(orang: OrangKeramaian[], t: number, lebar = 9.5) {
  for (const o of orang) {
    const jarak = ((o.offset + o.arah * t * o.speed + lebar) % (lebar * 2) + lebar * 2) % (lebar * 2) - lebar;
    const step = Math.sin(t * 8 + o.fase);
    const pose: Partial<Pose> = {
      p: [jarak, Math.abs(Math.sin(t * 8 + o.fase)) * 0.04, LANE_Z[o.lane]],
      ry: o.arah > 0 ? Math.PI / 2 : -Math.PI / 2,
      hipY: 0.9,
      lf: [0.15, 0.07 + Math.max(0, step) * 0.13, step * 0.32],
      rf: [-0.15, 0.07 + Math.max(0, -step) * 0.13, -step * 0.32],
      l: [0.44, 0.02, -step * 0.28], r: [-0.44, 0.02, step * 0.28],
      head: [0, Math.sin(t * 0.9 + o.fase) * 0.14, 0],
      mouth: o.fase % 3 < 1 ? "grin" : "smile",
    };
    o.c.root.scale.setScalar(LANE_SKALA[o.lane]);
    o.c.pose(pose, t);
    applyMotifBaju(o.c, o.motif);
  }
}
