// ============================================================
// SISTEM JARAK AMAN / COLLISION CHECK — SKILL LAMARAN
// (mengikat, nine 2026-12-30: "perbaiki bugs tembus antar
// karakter dilarang tembus antar karakter objek latar semua
// dilarang tembus")
//
// Penyebab tembus di film lama:
// 1. Barisan penutup jarak pusat 0,7 m padahal kepala lamaran
//    lebar ~1,05 m (radius kepala+telinga 0,53) -> kepala
//    saling masuk.
// 2. Keramaian satu lane kecepatan/offset acak -> orang dalam
//    lane yang sama saling menyusul menembus; lane keramaian
//    (z -1,1/0,7) melewati posisi pemeran utama.
// 3. Tangan pelukan/elusan targetnya di dalam kepala/badan
//    lawan (target tangan tidak dicek terhadap permukaan).
// 4. Properti pelukan (jaket/tas) ditaruh menempel dada dan
//    tangan digenggam di dalam kotak properti.
// 5. Karakter ditaruh di dalam footprint perabot (meja/sofa/
//    kasur sempit) tanpa cek kotak.
//
// Aturan mengikat semua film:
// - Jarak pusat antar karakter >= 1,28 m (kepala 0,53+0,53
//   + celah aman 0,22). Duduk samping/pelukan rapat boleh
//   1,12 m HANYA bila dinyatakan sebagai kontak berisiko
//   dengan alasan, dan tangan tetap di permukaan bahu/
//   punggung/kepala, bukan masuk badan.
// - Keramaian: satu lane kecepatan SAMA untuk semua orang di
//   lane itu + slot berjarak tetap >= 1,32 m, jadi tidak ada
//   yang menyusul menembus. Lane keramaian terpisah >= 1,0 m
//   (sumbu z) dari zona pemeran utama.
// - Karakter vs objek/latar/perabot: badan (radius 0,38)
//   tidak boleh masuk kotak objek. Kontak yang memang
//   disengaja (duduk di kasur/kursi/jok, berdiri di tangga)
//   dinyatakan eksplisit per pasangan, bukan diam-diam.
// - Tangan kontak (peluk, elus, genggam, pegang barang):
//   titik tangan harus di PERMUKAAN sasaran — jarak ke pusat
//   sasaran >= radius sasaran - 0,02 (tidak masuk) dan
//   <= radius sasaran + 0,18 (menempel pas, tidak melayang).
// - Properti yang dipeluk/dipegang diberi celah kecil dari
//   dada (belakang properti >= 0,05 m di depan permukaan
//   badan) dan tangan menggenggam sisi/tepi properti,
//   bukan di dalam kotaknya.
// - Validasi WAJIB sebelum render: daftarkan posisi semua
//   pemeran + kotak objek berisiko per adegan, jalankan
//   validasiJarakAmanAdegan() — bila ada tembus, fungsi
//   THROW dan render ditolak sampai diperbaiki. Sesudah
//   render, cek frame zoom di titik kontak (pelukan,
//   keramaian, gerbang, warung, terminal, kasur).
// - JALUR MELUNCUR (mengikat, nine 2026-12-31 "pas mau
//   meluncur masih tembus, untuk eps selanjutnya dilarang
//   tembus"): karakter/perahu/karung yang meluncur TIDAK
//   boleh menembus seluncuran, menara, tangga, tepi kolam,
//   air. Lebar wahana meluncur harus muat di antara dinding
//   samping seluncuran dengan celah, dasar wahana menempel
//   permukaan ramp (tidak masuk, tidak melayang jauh), dan
//   posisi harus BERKESINAMBUNGAN dari platform -> awal
//   ramp -> akhir ramp -> air (dilarang lompat/teleport di
//   tengah shot yang menembus pagar/platform/tepi kolam).
//   Wajib validasiJalurMeluncur() sebelum render + cek
//   frame titik kontak meluncur satu-satu sesudah render.
// ============================================================

export const JARAK_AMAN = {
  /** Radius kepala + telinga karakter lamaran (kepala R 0,47 x 1,02 + telinga). */
  radiusKepala: 0.53,
  /** Radius badan/torso + lengan rileks. */
  radiusBadan: 0.38,
  /** Radius permukaan dada (torso lathe 0,31 x skala z 0,82). */
  radiusDada: 0.26,
  /** Jarak pusat minimum antar karakter berdiri/duduk biasa. */
  antarKarakter: 1.28,
  /** Jarak pusat minimum duduk samping rapat/pelukan (wajib dinyatakan). */
  antarKarakterRapat: 1.12,
  /** Jarak slot minimum orang dalam satu lane keramaian. */
  keramaianSatuLane: 1.32,
  /** Jarak sumbu-z minimum lane keramaian dari zona pemeran utama. */
  laneDariPemeran: 1.0,
  /** Celah minimum belakang properti pelukan dari permukaan dada. */
  celahPropertiDada: 0.05,
  /** Toleransi tangan masuk permukaan sasaran (tidak boleh lebih). */
  tanganMasukMaks: 0.02,
  /** Jarak maksimum tangan dari permukaan sasaran agar terlihat menempel. */
  tanganMelayangMaks: 0.18,
} as const;

export interface PosisiAktor {
  nama: string;
  x: number;
  z: number;
  /** Skala karakter (keramaian lane jauh/dekat); bawaan 1. */
  skala?: number;
}

export interface KotakObjek {
  nama: string;
  x: number;
  z: number;
  /** Lebar sumbu x dan kedalaman sumbu z kotak objek/latar/perabot. */
  lebar: number;
  dalam: number;
}

export interface PengecualianKontak {
  /** Nama aktor pertama / aktor kedua, atau "aktor:objek". */
  a: string;
  b: string;
  /** Jarak pusat minimum khusus pasangan ini (mis. pelukan rapat). */
  min?: number;
  alasan: string;
}

const jarak2D = (ax: number, az: number, bx: number, bz: number) =>
  Math.hypot(ax - bx, az - bz);

/**
 * Validasi satu adegan: antar karakter + karakter vs kotak
 * objek/latar/perabot. THROW (render ditolak) bila ada tembus.
 * Pasangan kontak yang disengaja dinyatakan di `pengecualian`
 * dengan alasan; tanpa pernyataan, semua pasangan dicek penuh.
 */
export function validasiJarakAmanAdegan(
  adegan: string,
  aktor: PosisiAktor[],
  kotak: KotakObjek[] = [],
  pengecualian: PengecualianKontak[] = [],
): string[] {
  const masalah: string[] = [];
  const cariPengecualian = (a: string, b: string) =>
    pengecualian.find(
      (p) => (p.a === a && p.b === b) || (p.a === b && p.b === a),
    );

  // Antar karakter: kepala tidak boleh saling masuk.
  for (let i = 0; i < aktor.length; i++) {
    for (let j = i + 1; j < aktor.length; j++) {
      const A = aktor[i], B = aktor[j];
      const skala = Math.max(A.skala ?? 1, B.skala ?? 1);
      const peng = cariPengecualian(A.nama, B.nama);
      const min = (peng?.min ?? JARAK_AMAN.antarKarakter) * skala;
      const d = jarak2D(A.x, A.z, B.x, B.z);
      if (d < min) {
        masalah.push(
          `${adegan}: karakter ${A.nama} <-> ${B.nama} jarak pusat ${d.toFixed(2)} m < minimum ${min.toFixed(2)} m (kepala/badan tembus)`,
        );
      }
    }
  }

  // Karakter vs objek/latar/perabot: badan tidak masuk kotak.
  for (const a of aktor) {
    for (const k of kotak) {
      if (cariPengecualian(a.nama, k.nama)) continue; // kontak disengaja (duduk di kasur dll)
      const dekatX = Math.max(k.x - k.lebar / 2, Math.min(a.x, k.x + k.lebar / 2));
      const dekatZ = Math.max(k.z - k.dalam / 2, Math.min(a.z, k.z + k.dalam / 2));
      const d = jarak2D(a.x, a.z, dekatX, dekatZ);
      const min = JARAK_AMAN.radiusBadan * (a.skala ?? 1);
      if (d < min) {
        masalah.push(
          `${adegan}: karakter ${a.nama} masuk objek/latar ${k.nama} (jarak badan ke kotak ${d.toFixed(2)} m < ${min.toFixed(2)} m)`,
        );
      }
    }
  }

  // Objek vs objek: kotak latar/perabot tidak saling menembus.
  for (let i = 0; i < kotak.length; i++) {
    for (let j = i + 1; j < kotak.length; j++) {
      const A = kotak[i], B = kotak[j];
      if (cariPengecualian(A.nama, B.nama)) continue;
      const tumpangX = Math.abs(A.x - B.x) < (A.lebar + B.lebar) / 2;
      const tumpangZ = Math.abs(A.z - B.z) < (A.dalam + B.dalam) / 2;
      if (tumpangX && tumpangZ) {
        masalah.push(`${adegan}: objek ${A.nama} menembus objek ${B.nama}`);
      }
    }
  }

  if (masalah.length) {
    throw new Error(
      `JARAK AMAN GAGAL — render ditolak, perbaiki tembus dulu:\n- ${masalah.join("\n- ")}`,
    );
  }
  return [`${adegan}: lulus jarak aman (${aktor.length} karakter, ${kotak.length} objek)`];
}

/**
 * Cek titik tangan kontak terhadap permukaan sasaran bulat
 * (kepala/bahu/punggung lawan pelukan, benda kesayangan).
 * Tangan harus menempel di permukaan: tidak masuk badan,
 * tidak melayang jauh. THROW bila tembus/melayang.
 */
export function validasiTanganKontak(
  nama: string,
  tangan: [number, number, number],
  pusatSasaran: [number, number, number],
  radiusSasaran: number,
): void {
  const d = Math.hypot(
    tangan[0] - pusatSasaran[0],
    tangan[1] - pusatSasaran[1],
    tangan[2] - pusatSasaran[2],
  );
  if (d < radiusSasaran - JARAK_AMAN.tanganMasukMaks) {
    throw new Error(
      `JARAK AMAN GAGAL — ${nama}: tangan masuk sasaran (jarak ${d.toFixed(2)} m < radius ${radiusSasaran.toFixed(2)} m)`,
    );
  }
  if (d > radiusSasaran + JARAK_AMAN.tanganMelayangMaks) {
    throw new Error(
      `JARAK AMAN GAGAL — ${nama}: tangan melayang dari sasaran (jarak ${d.toFixed(2)} m > radius+${JARAK_AMAN.tanganMelayangMaks} m)`,
    );
  }
}

/**
 * Cek properti yang dipeluk/dipegang di depan dada: belakang
 * properti diberi celah kecil dari permukaan badan supaya
 * tidak menembus dada, dan tangan menggenggam sisi properti.
 */
export function validasiPropertiPelukan(
  nama: string,
  jarakPusatPropertiDariBadan: number,
  setengahDalamProperti: number,
): void {
  const celah = jarakPusatPropertiDariBadan - setengahDalamProperti - JARAK_AMAN.radiusDada;
  if (celah < JARAK_AMAN.celahPropertiDada) {
    throw new Error(
      `JARAK AMAN GAGAL — ${nama}: properti menembus/terlalu menempel dada (celah ${celah.toFixed(2)} m < ${JARAK_AMAN.celahPropertiDada} m)`,
    );
  }
}

/** Daftar pasangan kontak berisiko wajib dicek frame-nya per film. */
export const CHECKLIST_TITIK_KONTAK = [
  "pelukan antar karakter (tangan di bahu/punggung, kepala tidak saling masuk)",
  "duduk samping di kasur/sofa/kursi (paha/bahu tidak tembus, perabot cukup lebar)",
  "kasur/bantal/selimut (badan di atas kasur, kaki tidak masuk rangka)",
  "keramaian berjalan dua arah (satu lane slot tetap, lane terpisah dari pemeran)",
  "gerbang/pintu saat karakter masuk (daun pintu/pilar tidak menembus badan)",
  "properti dipeluk/dipegang (jaket, tas, HP, foto: tangan di sisi/tepi, celah dada kecil)",
  "warung/gerobak/meja/sofa/papan (karakter di luar footprint perabot)",
  "terminal/kendaraan (karakter tidak masuk bodi kendaraan)",
  "barisan kelompok penutup (jarak pusat >= 1,28 m atau stagger kedalaman)",
  "latar bangunan/pagar/pohon/lampu (di belakang zona aktor, tidak memotong badan)",
  "tangan mengangkat/menopang kepala+punggung lawan terbaring (telapak di permukaan, kepala terangkat nyata, tidak masuk/melayang)",
  "pegangan tangan + tangan di lengan saat menahan (terpegang pas, jarak pusat tetap aman)",
  "duduk kursi/jok: pantat penuh di jok, kaki menapak pijakan/lantai tidak masuk alas/rangka, sandaran tidak menembus punggung",
  "kendaraan vs pejalan: berhenti/lewat dengan celah nyata, tidak menembus badan pejalan/trotoar",
  "properti di dekat wajah (bunga/tas/kotak cincin): tidak masuk wajah/badan, terpegang tangan atau ditaruh di permukaan",
  "HUD/overlay jam: di atas frame tidak menembus/menutup wajah pembicara",
] as const;

/** Validasi jalur meluncur anti-tembus (nine 2026-12-31).
 * sampel: posisi wahana/karakter per waktu sepanjang
 * platform -> ramp -> air. Throw bila: lompat posisi
 * (teleport menembus), wahana lebih lebar dari seluncuran,
 * atau dasar wahana masuk/melampaui permukaan ramp. */
export function validasiJalurMeluncur(
  nama: string,
  sampel: { t: number; x: number; y: number; z: number; dasarY: number; rampY: number | null }[],
  setengahLebarWahana: number,
  setengahLebarSeluncuran: number,
): string[] {
  if (setengahLebarWahana > setengahLebarSeluncuran - 0.05)
    throw new Error(
      `JALUR MELUNCUR GAGAL — ${nama}: setengah lebar wahana ${setengahLebarWahana.toFixed(2)} m ` +
      `tidak muat di seluncuran setengah lebar ${setengahLebarSeluncuran.toFixed(2)} m (tembus dinding samping)`);
  for (let i = 1; i < sampel.length; i++) {
    const a = sampel[i - 1], b = sampel[i];
    const dt = Math.max(0.001, b.t - a.t);
    const d = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
    if (d / dt > 9)
      throw new Error(
        `JALUR MELUNCUR GAGAL — ${nama}: posisi lompat ${d.toFixed(2)} m dalam ${dt.toFixed(2)} dtk ` +
        `di t=${b.t.toFixed(2)} (teleport menembus platform/pagar/tepi kolam)`);
  }
  for (const s of sampel) {
    if (s.rampY === null) continue;
    const celah = s.dasarY - s.rampY;
    if (celah < -0.02 || celah > 0.1)
      throw new Error(
        `JALUR MELUNCUR GAGAL — ${nama}: dasar wahana ${celah < 0 ? "masuk" : "melayang"} ` +
        `${Math.abs(celah).toFixed(2)} m dari permukaan ramp di t=${s.t.toFixed(2)}`);
  }
  return [`${nama}: lulus jalur meluncur anti-tembus (${sampel.length} sampel)`];
}

/** Penghalang kamera: silinder tegak (pohon, jemuran, pilar,
 * rumah, pos, stasiun) dengan radius + tinggi. */
export interface PenghalangKamera {
  nama: string;
  x: number;
  z: number;
  radius: number;
  tinggi: number;
}

export interface SampelKamera {
  t: number;
  shot: string;
  kamera: [number, number, number];
  target: [number, number, number];
}

/**
 * Validasi jalur kamera BEBAS HALANGAN (mengikat, nine
 * 2026-12-31 21:07:57 CST: "perbaiki bug kamera dilarang ada
 * barang apapun menghalangi jika sedang ambil gambar film
 * seperti tadi banyak pohon menghalangi kereta berjalan di
 * rekam"). Untuk tiap sampel shot, segmen kamera -> target
 * (kereta/pembicara/objek) TIDAK boleh melewati silinder
 * penghalang (pohon, jemuran, rumah, pilar gerbang, pos,
 * stasiun, properti latar tinggi) di bawah tinggi penghalang,
 * dengan celah aman 0,35 m di luar radius. Penghalang yang
 * memang target shot itu sendiri dinyatakan di `abaikan`
 * (mis. ember tiket pada shot objek berisi). THROW = render
 * ditolak, pindahkan penghalang keluar jalur kamera/jalur
 * kendaraan atau geser kamera, lalu render ulang.
 */
export function validasiJalurKameraBebasHalangan(
  nama: string,
  sampel: SampelKamera[],
  penghalang: PenghalangKamera[],
  abaikan: string[] = [],
): string[] {
  const masalah: string[] = [];
  for (const s of sampel) {
    const [cx, cy, cz] = s.kamera;
    const [tx, ty, tz] = s.target;
    const dx = tx - cx, dy = ty - cy, dz = tz - cz;
    const len2 = dx * dx + dy * dy + dz * dz || 1;
    for (const p of penghalang) {
      if (abaikan.includes(p.nama)) continue;
      // titik terdekat pada segmen kamera->target ke sumbu penghalang (XZ)
      const u = Math.max(0, Math.min(1, ((p.x - cx) * dx + (p.z - cz) * dz) / (dx * dx + dz * dz || 1)));
      if (u <= 0.02 || u >= 0.98) continue; // di belakang kamera / di target sendiri
      const px = cx + dx * u, py = cy + dy * u, pz = cz + dz * u;
      const jarak = Math.hypot(p.x - px, p.z - pz);
      if (jarak < p.radius + 0.35 && py < p.tinggi) {
        masalah.push(
          `${nama} t=${s.t.toFixed(1)} shot ${s.shot}: ${p.nama} menghalangi kamera ` +
          `(jarak segmen ${jarak.toFixed(2)} m < radius+celah ${(p.radius + 0.35).toFixed(2)} m, ` +
          `tinggi segmen ${py.toFixed(2)} m < tinggi penghalang ${p.tinggi.toFixed(2)} m)`,
        );
      }
    }
  }
  if (masalah.length) {
    throw new Error(
      `JALUR KAMERA TERHALANG — render ditolak, pindahkan pohon/barang keluar jalur kamera dulu:\n- ${masalah.slice(0, 12).join("\n- ")}`,
    );
  }
  return [`${nama}: lulus jalur kamera bebas halangan (${sampel.length} sampel, ${penghalang.length} penghalang)`];
}

/** Koridor jalur kendaraan bebas penghalang tinggi: pohon/
 * jemuran/properti latar harus jauh dari rel/jalan kendaraan
 * (jarak ke titik rel terdekat >= jarakMin), supaya tidak
 * menutup kendaraan berjalan dari sudut kamera mana pun. */
export function validasiKoridorJalurBebasPenghalang(
  nama: string,
  titikJalur: { x: number; z: number }[],
  penghalang: PenghalangKamera[],
  jarakMin = 2.4,
): string[] {
  const masalah: string[] = [];
  for (const p of penghalang) {
    let terdekat = Infinity;
    for (const q of titikJalur) terdekat = Math.min(terdekat, Math.hypot(p.x - q.x, p.z - q.z));
    if (terdekat < jarakMin + p.radius) {
      masalah.push(
        `${nama}: ${p.nama} terlalu dekat jalur kendaraan (${terdekat.toFixed(2)} m < ${(jarakMin + p.radius).toFixed(2)} m)`,
      );
    }
  }
  if (masalah.length) {
    throw new Error(
      `KORIDOR JALUR TERHALANG — render ditolak, pindahkan penghalang keluar jalur kendaraan:\n- ${masalah.join("\n- ")}`,
    );
  }
  return [`${nama}: lulus koridor jalur bebas penghalang (${penghalang.length} penghalang)`];
}

/**
 * DUDUK PANTAT TEMPEL KURSI (mengikat, nine 2027-01-01:
 * "posisi duduk perbaiki salah itu pantat harus tempel di kursi").
 * Dasar torso/pantat karakter = rootY + hipY - offsetBawah
 * (cowok 0,05; cewek 0,14 dari profil torso lamaran) WAJIB
 * menempel permukaan kursi/jok/bangku/kasur: tidak melayang,
 * tidak masuk menembus. Kaki menapak lantai (footY <= 0,12).
 * THROW = render ditolak sampai posisi duduk diperbaiki.
 */
export interface DudukKontak {
  nama: string; permukaanKursiY: number; rootY: number; hipY: number;
  female: boolean; footY: number;
}
export function validasiDudukPantatTempel(duduk: DudukKontak[]): string[] {
  const masalah: string[] = [];
  for (const d of duduk) {
    const dasarPantat = d.rootY + d.hipY - (d.female ? 0.14 : 0.05);
    const selisih = dasarPantat - d.permukaanKursiY;
    if (selisih > 0.03) masalah.push(`${d.nama}: pantat MELAYANG ${selisih.toFixed(2)} m di atas kursi`);
    if (selisih < -0.03) masalah.push(`${d.nama}: pantat TEMBUS kursi ${(-selisih).toFixed(2)} m`);
    if (d.footY > 0.12) masalah.push(`${d.nama}: kaki melayang (footY ${d.footY.toFixed(2)} m), harus menapak`);
  }
  if (masalah.length) {
    throw new Error(`DUDUK SALAH — render ditolak, pantat harus tempel kursi:\\n- ${masalah.join("\\n- ")}`);
  }
  return [`duduk pantat tempel kursi: lulus (${duduk.length} posisi duduk)`];
}
/** hipY yang membuat pantat menempel permukaan kursi (rootY=0). */
export const hipYDudukTempel = (permukaanKursiY: number, female: boolean) =>
  permukaanKursiY + (female ? 0.15 : 0.06);

/** OBJEK DIPEGANG + DIBERIKAN DENGAN BAIK (nine 2027-01-01):
 * permen/objek apa pun wajib dipegang pas di tangan pemberi,
 * titik temu dua tangan kontak, lalu di tangan penerima.
 * Dilarang melayang. THROW bila objek jauh dari tangan. */
export function validasiObjekDipegang(
  nama: string, objek: [number, number, number],
  tangan: [number, number, number], radiusObjek: number,
): void {
  const d = Math.hypot(objek[0]-tangan[0], objek[1]-tangan[1], objek[2]-tangan[2]);
  if (d > radiusObjek + 0.09)
    throw new Error(`OBJEK MELAYANG — ${nama}: jarak objek ke tangan ${d.toFixed(2)} m, harus terpegang pas`);
}
/** SEMUA POSE KONTAK PAS (nine 2027-01-01): duduk/jongkok/
 * melompat/berdiri semua posisi harus pas tidak tembus objek.
 * Duduk: pantat tempel permukaan, kaki menapak DI DEPAN tepi
 * kursi/kasur/bangku (betis tidak tembus), jangkauan kaki
 * masuk akal. Jongkok: kaki menapak, pantat di atas tumit
 * tidak masuk lantai. Melompat: kaki lepas lantai bersamaan,
 * mendarat menapak. Berdiri: kaki menapak. THROW = ditolak. */
export interface PoseKontak {
  nama: string; pose: "duduk"|"jongkok"|"melompat"|"berdiri";
  permukaanY?: number; hipY: number; female: boolean;
  footY: number; footZ?: number; tepiDepanZ?: number;
}
export function validasiPoseKontakPas(daftar: PoseKontak[]): string[] {
  const masalah: string[] = [];
  for (const d of daftar) {
    if (d.pose === "duduk") {
      const dasar = d.hipY - (d.female ? 0.14 : 0.05);
      if (Math.abs(dasar - (d.permukaanY ?? 0)) > 0.03)
        masalah.push(`${d.nama}: pantat tidak tempel permukaan duduk`);
      if (d.footY > 0.12) masalah.push(`${d.nama}: kaki melayang saat duduk`);
      if ((d.footZ ?? 0) < (d.tepiDepanZ ?? 0) + 0.14)
        masalah.push(`${d.nama}: betis/kaki tembus tepi kursi (footZ ${d.footZ} < tepi+0,14)`);
      if (Math.hypot(d.hipY - d.footY, d.footZ ?? 0) > 0.92)
        masalah.push(`${d.nama}: jangkauan kaki duduk tidak masuk akal, kaki akan melayang`);
    } else if (d.pose === "jongkok") {
      if (d.footY > 0.12) masalah.push(`${d.nama}: kaki jongkok harus menapak`);
      if (d.hipY < 0.3 || d.hipY > 0.62) masalah.push(`${d.nama}: hipY jongkok tidak pas`);
    } else if (d.pose === "melompat") {
      if (d.footY <= 0.12) masalah.push(`${d.nama}: melompat kaki harus lepas lantai`);
    } else if (d.footY > 0.12) masalah.push(`${d.nama}: kaki berdiri harus menapak`);
  }
  if (masalah.length) throw new Error(`POSE TIDAK PAS — render ditolak:\n- ${masalah.join("\n- ")}`);
  return [`pose kontak pas: lulus (${daftar.length} pose)`];
}

/** SOROT KAMERA ANTI-TEMBUS (mengikat, nine 2027-01-01:
 * "perbaiki tembus masih banyak, setiap karakter dilarang
 * tembus, objek dilarang tembus, perhatikan sorot kamera juga"
 * + "jangan tembus karena sorot kamera"). Tembus bukan hanya
 * badan di dunia 3D: sorot kamera yang salah membuat kepala
 * pendukung raksasa menutup pembicara, wajah terpotong/
 * memenuhi frame, kamera masuk pagar/meja/karakter, dan shot
 * kosong karena target bergerak tidak diikuti. Aturan:
 * - Close-up/medium dialog visibleHeight >= 2,9 (wajah utuh,
 *   tidak raksasa tembus frame); wide hanya establishing.
 * - Kamera tidak boleh < 1,2 m dari karakter/objek terlihat.
 * - Karakter bukan subjek DILARANG berada di koridor segmen
 *   kamera->subjek (jarak tegak lurus < 1,05 m dan lebih dekat
 *   ke kamera dari subjek): itu kepala foreground tembus.
 *   Pendukung digeser keluar koridor atau di luar frame shot
 *   itu, bukan dibiarkan menutup pembicara.
 * - Subjek shot wajib terlihat dan target mengikuti subjek
 *   yang bergerak (rombongan/jalan antar/datang sendiri),
 *   dilarang shot kosong menatap pagar/jalan.
 * THROW = render ditolak. Wajib sampel tiap shot sebelum
 * eksekusi + cek frame sesudah render. */
export interface SampelSorotKamera {
  t: number; shot: string; vh: number;
  kamera: [number, number, number];
  target: [number, number, number];
  subjek: string[];
  aktorTerlihat: { nama: string; x: number; z: number }[];
}
export function validasiSorotKameraAntiTembus(nama: string, sampel: SampelSorotKamera[]): string[] {
  const masalah: string[] = [];
  for (const s of sampel) {
    if (s.vh < 2.9) masalah.push(`${nama} t=${s.t.toFixed(1)} shot ${s.shot}: visibleHeight ${s.vh.toFixed(2)} < 2,9 (wajah raksasa/terpotong tembus frame)`);
    const [cx, , cz] = s.kamera; const [tx, , tz] = s.target;
    const dx = tx - cx, dz = tz - cz; const len = Math.hypot(dx, dz) || 1;
    for (const sub of s.subjek)
      if (!s.aktorTerlihat.some((a) => a.nama === sub))
        masalah.push(`${nama} t=${s.t.toFixed(1)} shot ${s.shot}: subjek ${sub} tidak terlihat (shot kosong/salah sorot)`);
    for (const a of s.aktorTerlihat) {
      const dCam = Math.hypot(a.x - cx, a.z - cz);
      if (dCam < 1.2) masalah.push(`${nama} t=${s.t.toFixed(1)} shot ${s.shot}: kamera masuk/terlalu dekat karakter ${a.nama} (${dCam.toFixed(2)} m)`);
      if (s.subjek.includes(a.nama) || s.vh >= 4.8) continue;
      const u = ((a.x - cx) * dx + (a.z - cz) * dz) / (len * len);
      if (u <= 0.03 || u >= 0.92) continue;
      const tegak = Math.abs((a.x - cx) * dz - (a.z - cz) * dx) / len;
      if (tegak < 1.05)
        masalah.push(`${nama} t=${s.t.toFixed(1)} shot ${s.shot}: karakter ${a.nama} tembus koridor sorot kamera menutup subjek (jarak tegak ${tegak.toFixed(2)} m)`);
    }
  }
  if (masalah.length) throw new Error(`SOROT KAMERA TEMBUS — render ditolak, perbaiki sorot/posisi dulu:\n- ${masalah.slice(0, 14).join("\n- ")}`);
  return [`${nama}: lulus sorot kamera anti-tembus (${sampel.length} sampel shot)`];
}
