// ============================================================
// GERAK 360 DERAJAT + PETA KOTA SALING MENYAMBUNG — SKILL LAMARAN
// Sumber utama di ~/workspace/custom-skills/adegan_lamaran/assets/,
// disalin ke repo render src/studio/engine/assets-kota360.ts untuk uji.
// Aturan user 2026-12-30: "cara berjalan harus bisa 360 derajat pakai
// motor juga bisa belok kemana mana sesuai jalannya bisa 360 derajat
// peta kota harus saling menyambung" + "ada komplek perumahan seperti
// di video motor".
//
// Isi modul:
// 1) Jalur360 — jalur waypoint Catmull-Rom (centripetal) dengan
//    panjang busur, heading bebas 0-360 mengikuti tangen, kelengkungan,
//    dan profil kecepatan (melambat di belokan, easing berhenti).
//    Langkah kaki sinkron jarak tempuh (tidak sliding).
// 2) PenggerakJalan360 — karakter berjalan belok kiri/kanan/diagonal/
//    putar balik 180, kepala-badan-kaki searah arah jalan.
// 3) PenggerakMotor360 — motor BIRU pose bermotor baik mengikuti jalan:
//    setang + roda depan berputar sesuai sudut belok (tangan tetap grip
//    pas lewat IK), badan+motor+penumpang lean miring sesuai arah dan
//    kecepatan belok, roda berputar sesuai jarak tempuh.
// 4) PETA_KOTA — satu peta kota saling menyambung: jalan utama, jalan
//    vertikal, perempatan, bundaran, persimpangan T, gang komplek,
//    trotoar, zebra cross, marka, lampu jalan. Bangunan pustaka
//    (sekolah SMA, hotel, gedung kantor kaca, apartemen, rumah mewah,
//    pabrik) + komplek perumahan (rumah krem genteng cokelat lembut,
//    pagar besi hijau, pilar krem, halaman ubin, pohon bulat, gerbang
//    + pos satpam, taman kecil) semua terhubung ke jaringan jalan yang
//    sama; rute dihitung Dijkstra dari graf simpul/jalan.
// Full film tanpa tulisan adegan, tanpa musik latar, terang.
// ============================================================
import * as THREE from "three";
import { bake, box, canvasTex, clamp, cyl, lerp, mat, mesh, sky, smooth, sph, texMat, tube } from "../original/util";
import {
  makeApartemen, makeGedungKantorKaca, makeHotelMewah, makeMobil,
  makePabrik, makeRumahMewah, makeSekolah, type AsetBangunan,
} from "./assets-bangunan";
import { makeProfesi, poseBerhentiProfesi, poseIdleProfesi, poseJalanProfesi } from "./assets-profesi";
import { makeMotorBiru, makeMotorBiruBerpenumpang } from "./assets-motor";
import { bubbleTree, makeRumah } from "./motor-rumah";
import type { StudioActor } from "./character";

// ============================================================
// 1) JALUR 360 — waypoint -> kurva halus, heading bebas 0-360
// ============================================================
export interface SampelJalur {
  pos: THREE.Vector3;
  /** tangen satuan (arah gerak) */
  tan: THREE.Vector3;
  /** heading aktor menghadap +Z lokal: rotation.y = heading */
  heading: number;
  /** kelengkungan bertanda d(theta)/ds, theta=atan2(tz,tx) */
  curv: number;
}

const sudutBungkus = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class Jalur360 {
  readonly panjang: number;
  private curve: THREE.CatmullRomCurve3;
  /** geser lateral dari garis tengah (positif = ke kiri arah gerak) */
  readonly offset: number;

  constructor(titik: [number, number][], offset = 0) {
    this.curve = new THREE.CatmullRomCurve3(
      titik.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal",
    );
    this.panjang = this.curve.getLength();
    this.offset = offset;
  }

  private titikDi(s: number): { pos: THREE.Vector3; tan: THREE.Vector3 } {
    const u = clamp(s / this.panjang, 0, 1);
    const tan = this.curve.getTangentAt(u); tan.y = 0; tan.normalize();
    const pos = this.curve.getPointAt(u);
    // kiri arah gerak di bidang XZ: (tz, -tx)
    pos.x += tan.z * this.offset;
    pos.z += -tan.x * this.offset;
    pos.y = 0;
    return { pos, tan };
  }

  /** Sampel pada jarak busur s (meter dari awal jalur). */
  sample(s: number): SampelJalur {
    const ss = clamp(s, 0, this.panjang);
    const { pos, tan } = this.titikDi(ss);
    // kelengkungan dari perubahan sudut tangen dalam jendela +-0,9 m
    const d = 0.9;
    const t0 = this.titikDi(Math.max(0, ss - d)).tan;
    const t1 = this.titikDi(Math.min(this.panjang, ss + d)).tan;
    const dTheta = sudutBungkus(Math.atan2(t1.z, t1.x) - Math.atan2(t0.z, t0.x));
    const curv = dTheta / Math.max(0.2, Math.min(this.panjang, ss + d) - Math.max(0, ss - d));
    return { pos, tan, heading: Math.atan2(tan.x, tan.z), curv };
  }
}

/**
 * Profil kecepatan di sepanjang jalur: cepat di lurus, melambat di
 * belokan (batas percepatan lateral), easing berangkat/berhenti.
 * Deterministik: s(t) fungsi murni waktu, aman untuk render shard.
 */
export class GerakDiJalur {
  readonly jalur: Jalur360;
  readonly durasi: number;
  private tabelS: number[] = [];
  private tabelT: number[] = [];
  private tabelV: number[] = [];

  constructor(jalur: Jalur360, opsi: {
    durasi: number; vMaks: number; aLateral: number; akselerasi?: number;
    vAwal?: number; vAkhir?: number;
  }) {
    this.jalur = jalur;
    this.durasi = opsi.durasi;
    const N = 320;
    const ds = jalur.panjang / N;
    const a = opsi.akselerasi ?? 2.4;
    const v: number[] = [];
    for (let i = 0; i <= N; i++) {
      const curv = Math.abs(jalur.sample(i * ds).curv);
      v.push(Math.min(opsi.vMaks, Math.sqrt(opsi.aLateral / Math.max(curv, 0.015))));
    }
    v[0] = opsi.vAwal ?? 0;
    v[N] = opsi.vAkhir ?? 0;
    for (let i = 1; i <= N; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * a * ds));
    for (let i = N - 1; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * a * ds));
    // skala kecepatan supaya total waktu = durasi shot
    let total = 0;
    for (let i = 1; i <= N; i++) total += ds / Math.max(0.05, (v[i] + v[i - 1]) / 2);
    const skala = total / opsi.durasi;
    let t = 0;
    for (let i = 0; i <= N; i++) {
      if (i > 0) t += ds / Math.max(0.05, ((v[i] + v[i - 1]) / 2) * skala);
      this.tabelS.push(i * ds);
      this.tabelT.push(t);
      this.tabelV.push(v[i] * skala);
    }
  }

  /** Jarak busur + kecepatan pada waktu u (detik sejak shot mulai). */
  diWaktu(u: number): { s: number; v: number } {
    const t = clamp(u, 0, this.durasi);
    let lo = 0, hi = this.tabelT.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (this.tabelT[mid] < t) lo = mid + 1; else hi = mid; }
    const i = Math.max(1, lo);
    const t0 = this.tabelT[i - 1], t1 = this.tabelT[i];
    const k = t1 > t0 ? (t - t0) / (t1 - t0) : 0;
    return {
      s: lerp(this.tabelS[i - 1], this.tabelS[i], k),
      v: lerp(this.tabelV[i - 1], this.tabelV[i], k),
    };
  }
}

// ============================================================
// 2) PENGGERAK JALAN 360 — belok mana pun, langkah sinkron jarak
// ============================================================
export class PenggerakJalan360 {
  constructor(readonly actor: StudioActor) {}

  /** Tempatkan aktor di jalur pada waktu u; fase langkah dari jarak
   *  tempuh sehingga kaki tidak sliding di kecepatan berapa pun. */
  update(gerak: GerakDiJalur, u: number) {
    const { s, v } = gerak.diWaktu(u);
    const smp = gerak.jalur.sample(s);
    // heading dihaluskan dengan lookahead: badan berputar mengikuti
    // arah jalan sebelum kaki sampai di titik belok (belok halus).
    const depan = gerak.jalur.sample(Math.min(gerak.jalur.panjang, s + 0.55)).pos;
    const belakang = gerak.jalur.sample(Math.max(0, s - 0.25)).pos;
    const heading = Math.atan2(depan.x - belakang.x, depan.z - belakang.z);
    this.actor.root.position.copy(smp.pos);
    this.actor.root.rotation.y = heading; // kepala/badan/kaki searah jalan
    if (v < 0.18) {
      poseBerhentiProfesi(this.actor);
      poseIdleProfesi(this.actor, u, 0.7, false);
    } else {
      poseJalanProfesi(this.actor, s / 0.52, clamp(v / 2.4, 0.3, 1.15));
    }
    return { pos: smp.pos, heading, v, s };
  }
}

// ============================================================
// 3) PENGGERAK MOTOR 360 — setang berputar, lean, grip tetap pas
// ============================================================
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function aim(joint: THREE.Group, dir: THREE.Vector3) {
  joint.quaternion.setFromUnitVectors(V3(0, -1, 0), dir.clone().normalize());
}
/** IK dua tulang (sama seperti assets-motor): tangan menempel PAS. */
function poseLimb(
  joint: THREE.Group, mid: THREE.Group, jointPos: THREE.Vector3,
  target: THREE.Vector3, len1: number, len2: number, pole: THREE.Vector3,
) {
  const to = target.clone().sub(jointPos);
  const dist = clamp(to.length(), 0.15, (len1 + len2) * 0.995);
  const dir = to.normalize();
  const a = (len1 * len1 - len2 * len2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, len1 * len1 - a * a));
  const side = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const midPos = jointPos.clone().add(dir.clone().multiplyScalar(a)).add(side.multiplyScalar(h));
  const endPos = jointPos.clone().add(dir.multiplyScalar(dist));
  aim(joint, midPos.clone().sub(jointPos));
  const q = new THREE.Quaternion();
  aim({ quaternion: q } as THREE.Group, endPos.clone().sub(midPos));
  mid.quaternion.copy(joint.quaternion.clone().invert().multiply(q));
}
/** Titik lokal motor -> lokal badan aktor (aktor menghadap +X). */
function keAktor(p: THREE.Vector3, actorPos: THREE.Vector3, scale: number, lean: number) {
  const d = p.clone().sub(actorPos);
  const local = V3(-d.z / scale, d.y / scale, d.x / scale);
  const c = Math.cos(-lean), s = Math.sin(-lean);
  return V3(local.x, local.y * c - local.z * s, local.y * s + local.z * c);
}

export class PenggerakMotor360 {
  /** grup luar: posisi + heading di peta */
  readonly kendaraan = new THREE.Group();
  private miring = new THREE.Group(); // lean roll mengelilingi sumbu maju
  private setang = new THREE.Group(); // putaran kemudi
  private kemudi = new THREE.Group(); // kemiringan sumbu kemudi (rake)
  private motor: ReturnType<typeof makeMotorBiruBerpenumpang>["motor"];
  private pengemudi: StudioActor;
  private gripAwal: [THREE.Vector3, THREE.Vector3];
  private posPengemudi: THREE.Vector3;

  constructor(profesiPengemudi = "Siswa SMA", profesiPenumpang = "Siswi SMA", varian = 0) {
    const { motor, pengemudi } = makeMotorBiruBerpenumpang(profesiPengemudi, profesiPenumpang, varian);
    this.motor = motor;
    this.pengemudi = pengemudi;
    this.gripAwal = [motor.grips[0].clone(), motor.grips[1].clone()];
    this.posPengemudi = motor.driverSeat.clone(); this.posPengemudi.x -= 0.045;

    // Pisahkan rakitan kemudi (roda depan, garpu/kolom, setang, grip,
    // spion, lampu, sein, spatbor depan) ke pivot sumbu kemudi supaya
    // bisa berputar sesuai sudut belok tanpa mengubah aset motor.
    this.kemudi.position.set(0.88, 0.36, 0); // titik kontak roda depan
    this.kemudi.rotation.z = Math.atan2(0.36, 0.84); // rake kolom kemudi
    this.kemudi.add(this.setang);
    motor.root.add(this.kemudi);
    motor.root.updateMatrixWorld(true);
    const pusat = new THREE.Box3();
    const bagianKemudi: THREE.Object3D[] = [];
    for (const anak of [...motor.root.children]) {
      if (anak === this.kemudi || anak === pengemudi.root) continue;
      if (anak === motor.wheels[1]) { bagianKemudi.push(anak); continue; }
      const m = anak as THREE.Mesh;
      if (!m.isMesh) continue; // penumpang/pengemudi grup aktor
      pusat.setFromObject(anak);
      const c = pusat.getCenter(new THREE.Vector3());
      const jenis = m.geometry.type;
      const kemudi =
        (jenis === "TubeGeometry" && c.x > 0.15) ||
        (jenis === "CylinderGeometry" && c.y > 1.0 && c.x > 0.15) ||
        (jenis === "SphereGeometry" && c.y > 1.0 && c.x > 0.15) ||
        (jenis === "TorusGeometry" && c.x > 0.5);
      if (kemudi) bagianKemudi.push(anak);
    }
    bagianKemudi.forEach((b) => this.setang.attach(b));

    this.miring.add(motor.root);
    this.kendaraan.add(this.miring);
  }

  /** Sudut setang dari kelengkungan jalur (model sepeda, wheelbase 1,7). */
  static sudutSetang(curv: number) {
    return clamp(-Math.atan(1.7 * curv), -0.4, 0.4);
  }
  /** Lean dari kecepatan + kelengkungan: miring ke dalam belokan. */
  static sudutLean(curv: number, v: number) {
    return clamp(Math.atan((v * v * curv) / 6.0), -0.62, 0.62);
  }

  update(gerak: GerakDiJalur, u: number, tGlobal: number) {
    const { s, v } = gerak.diWaktu(u);
    const smp = gerak.jalur.sample(s);
    this.kendaraan.position.copy(smp.pos);
    // motor lokal maju +X: rotation.y memetakan +X ke tangen jalur
    this.kendaraan.rotation.y = Math.atan2(-smp.tan.z, smp.tan.x);
    const lean = PenggerakMotor360.sudutLean(smp.curv, v);
    this.miring.rotation.x = lean; // badan+motor+penumpang ikut miring
    const setang = PenggerakMotor360.sudutSetang(smp.curv);
    this.setang.rotation.y = setang;
    this.motor.update(s, clamp(v / 7, 0, 1), tGlobal); // roda sesuai jarak

    // tangan pengemudi mengikuti grip yang berputar (IK, tetap pas)
    this.kemudi.updateMatrix();
    const mKemudi = this.kemudi.matrix.clone();
    const mBalik = mKemudi.clone().invert();
    const mPutar = new THREE.Matrix4().makeRotationY(setang);
    this.pengemudi.arms.forEach((bahu, i) => {
      const grip = this.gripAwal[i].clone()
        .applyMatrix4(mBalik).applyMatrix4(mPutar).applyMatrix4(mKemudi);
      const sx = i === 0 ? -0.37 : 0.37;
      poseLimb(bahu, this.pengemudi.elbows[i], V3(sx, 1.6, 0),
        keAktor(grip, this.posPengemudi, 0.74, 0.07), 0.34, 0.36,
        V3(sx * 2.4, -0.75, -0.3));
    });
    return { pos: smp.pos, tan: smp.tan, v, s, lean, setang };
  }
}

// ============================================================
// 4) PETA KOTA — graf simpul/jalan saling menyambung
// Koordinat: x ke timur, z ke selatan. Jalan utama z=0, jalan
// vertikal x=10 (perempatan 10,0), bundaran pusat (-16,0),
// jalan utara z=-18, jalan timur x=28 (persimpangan T di 28,0),
// gang komplek x=-30 ke selatan, jalan komplek z=16.
// ============================================================
export type SimpulKota = [id: string, x: number, z: number, jenis: string];
export const SIMPUL_KOTA: SimpulKota[] = [
  ["utama-barat", -36, 0, "jalan-utama"],
  ["gang-komplek", -30, 0, "persimpangan-t"],
  ["sekolah-jalan", -28, 0, "jalan-utama"],
  ["bundaran-barat", -21.4, 0, "bundaran"],
  ["bundaran-baratlaut", -19.8, -3.8, "bundaran"],
  ["bundaran-utara", -16, -5.4, "bundaran"],
  ["bundaran-timurlaut", -12.2, -3.8, "bundaran"],
  ["bundaran-timur", -10.6, 0, "bundaran"],
  ["bundaran-tenggara", -12.2, 3.8, "bundaran"],
  ["bundaran-selatan", -16, 5.4, "bundaran"],
  ["bundaran-baratdaya", -19.8, 3.8, "bundaran"],
  ["hotel-jalan", -3, 0, "jalan-utama"],
  ["rumah-mewah-jalan", 0, 0, "jalan-utama"],
  ["perempatan", 10, 0, "perempatan"],
  ["kantor-jalan", 20, 0, "jalan-utama"],
  ["t-timur", 28, 0, "persimpangan-t"],
  ["utama-timur", 36, 0, "jalan-utama"],
  ["utara-barat", 10, -18, "jalan-utara"],
  ["utara-tengah", 19, -18, "jalan-utara"],
  ["utara-timur", 28, -18, "jalan-utara"],
  ["timur-tengah", 28, -9, "jalan-timur"],
  ["vertikal-selatan", 10, 12, "jalan-vertikal"],
  ["vertikal-ujung", 10, 24, "jalan-vertikal"],
  ["gerbang-komplek", -30, 5.5, "gerbang-komplek"],
  ["t-komplek", -30, 16, "persimpangan-t"],
  ["komplek-barat", -41, 16, "jalan-komplek"],
  ["komplek-tengah", -25, 16, "jalan-komplek"],
  ["t-komplek-timur", -20, 16, "persimpangan-t"],
  ["taman-komplek", -20, 24, "jalan-komplek"],
  ["sekolah-gerbang", -28, -6.5, "akses-bangunan"],
  ["hotel-parkir", -3, -6, "akses-bangunan"],
  ["kantor-parkir", 24.8, -7.2, "akses-bangunan"],
  ["pabrik-gerbang", 33, -9, "akses-bangunan"],
  ["apartemen-depan", 14.5, 14, "akses-bangunan"],
  ["rumah-mewah-driveway", 0, 6.5, "akses-bangunan"],
  ["rumah-komplek-depan", -25, 14.4, "akses-bangunan"],
];
export const JALAN_KOTA: [string, string][] = [
  ["utama-barat", "gang-komplek"], ["gang-komplek", "sekolah-jalan"],
  ["sekolah-jalan", "bundaran-barat"],
  ["bundaran-barat", "bundaran-baratlaut"], ["bundaran-baratlaut", "bundaran-utara"],
  ["bundaran-utara", "bundaran-timurlaut"], ["bundaran-timurlaut", "bundaran-timur"],
  ["bundaran-timur", "bundaran-tenggara"], ["bundaran-tenggara", "bundaran-selatan"],
  ["bundaran-selatan", "bundaran-baratdaya"], ["bundaran-baratdaya", "bundaran-barat"],
  ["bundaran-timur", "hotel-jalan"], ["hotel-jalan", "rumah-mewah-jalan"],
  ["rumah-mewah-jalan", "perempatan"], ["perempatan", "kantor-jalan"],
  ["kantor-jalan", "t-timur"], ["t-timur", "utama-timur"],
  ["perempatan", "utara-barat"], ["utara-barat", "utara-tengah"],
  ["utara-tengah", "utara-timur"], ["utara-timur", "timur-tengah"],
  ["timur-tengah", "t-timur"],
  ["perempatan", "vertikal-selatan"], ["vertikal-selatan", "vertikal-ujung"],
  ["gang-komplek", "gerbang-komplek"], ["gerbang-komplek", "t-komplek"],
  ["t-komplek", "komplek-barat"], ["t-komplek", "komplek-tengah"],
  ["komplek-tengah", "t-komplek-timur"], ["t-komplek-timur", "taman-komplek"],
  ["sekolah-jalan", "sekolah-gerbang"], ["hotel-jalan", "hotel-parkir"],
  ["timur-tengah", "kantor-parkir"], ["timur-tengah", "pabrik-gerbang"],
  ["vertikal-selatan", "apartemen-depan"],
  ["rumah-mewah-jalan", "rumah-mewah-driveway"],
  ["komplek-tengah", "rumah-komplek-depan"],
];
const simpulById = new Map(SIMPUL_KOTA.map((s) => [s[0], s]));

/** Bukti peta menyambung: BFS dari satu simpul menjangkau semua. */
export function verifikasiPetaKota() {
  const tetangga = new Map<string, string[]>();
  SIMPUL_KOTA.forEach(([id]) => tetangga.set(id, []));
  JALAN_KOTA.forEach(([a, b]) => { tetangga.get(a)!.push(b); tetangga.get(b)!.push(a); });
  const terlihat = new Set<string>([SIMPUL_KOTA[0][0]]);
  const antre = [SIMPUL_KOTA[0][0]];
  while (antre.length) {
    const id = antre.shift()!;
    for (const t of tetangga.get(id)!) if (!terlihat.has(t)) { terlihat.add(t); antre.push(t); }
  }
  const aksesBangunan = SIMPUL_KOTA.filter((s) => s[3] === "akses-bangunan").map((s) => s[0]);
  return {
    jumlahSimpul: SIMPUL_KOTA.length,
    jumlahJalan: JALAN_KOTA.length,
    terjangkau: terlihat.size,
    semuaTerhubung: terlihat.size === SIMPUL_KOTA.length,
    aksesBangunanTerhubung: aksesBangunan.every((id) => terlihat.has(id)),
  };
}

/** Rute terpendek antar simpul (Dijkstra) — motor/pejalan mengikuti
 *  jaringan jalan yang sama, belok di simpul mana pun. */
export function ruteKota(dari: string, ke: string): string[] {
  const jarak = new Map<string, number>([[dari, 0]]);
  const sebelum = new Map<string, string>();
  const selesai = new Set<string>();
  const tetangga = new Map<string, string[]>();
  SIMPUL_KOTA.forEach(([id]) => tetangga.set(id, []));
  JALAN_KOTA.forEach(([a, b]) => { tetangga.get(a)!.push(b); tetangga.get(b)!.push(a); });
  for (;;) {
    let kini: string | null = null, terbaik = Infinity;
    jarak.forEach((j, id) => { if (!selesai.has(id) && j < terbaik) { terbaik = j; kini = id; } });
    if (kini === null || kini === ke) break;
    selesai.add(kini);
    const [cx, cz] = [simpulById.get(kini)![1], simpulById.get(kini)![2]];
    for (const t of tetangga.get(kini)!) {
      const s = simpulById.get(t)!;
      const j = terbaik + Math.hypot(s[1] - cx, s[2] - cz);
      if (j < (jarak.get(t) ?? Infinity)) { jarak.set(t, j); sebelum.set(t, kini); }
    }
  }
  const rute = [ke];
  while (rute[0] !== dari) rute.unshift(sebelum.get(rute[0])!);
  return rute;
}

/** Simpul rute -> titik jalur dengan belokan membulat (titik sebelum/
 *  sesudah sudut), supaya kendaraan berbelok mengikuti jalan. */
export function jalurDariRute(rute: string[], radiusBelok = 3.4, offset = 0): Jalur360 {
  const pts = rute.map((id) => { const s = simpulById.get(id)!; return [s[1], s[2]] as [number, number]; });
  const titik: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, pz] = pts[i - 1], [cx, cz] = pts[i], [nx, nz] = pts[i + 1];
    const dIn = Math.hypot(cx - px, cz - pz), dOut = Math.hypot(nx - cx, nz - cz);
    const r = Math.min(radiusBelok, dIn * 0.45, dOut * 0.45);
    if (r < 0.4) { titik.push(pts[i]); continue; }
    titik.push([cx - ((cx - px) / dIn) * r, cz - ((cz - pz) / dIn) * r]);
    titik.push([cx + ((nx - cx) / dOut) * r, cz + ((nz - cz) / dOut) * r]);
  }
  titik.push(pts[pts.length - 1]);
  return new Jalur360(titik, offset);
}

// ============================================================
// 5) BANGUN PETA KOTA 3D — jalan, trotoar, zebra, bangunan, komplek
// ============================================================
const ASPAL = "#565a63", TROTOAR = "#d8cfb8", MARKA = "#f4ecd2", RUMPUT = "#79b96a";

function bidang(w: number, d: number, warna: string, x: number, z: number, y: number, g: THREE.Group) {
  const m = mesh(new THREE.PlaneGeometry(w, d), mat(warna, 0.95), x, y, z, g, false);
  m.rotation.x = -Math.PI / 2;
  return m;
}
/** Ruas jalan lurus + trotoar dua sisi + marka putus-putus tengah. */
function ruasJalan(g: THREE.Group, x0: number, z0: number, x1: number, z1: number, lebar: number, marka = true) {
  const panjang = Math.hypot(x1 - x0, z1 - z0);
  const sudut = Math.atan2(z1 - z0, x1 - x0);
  const grup = new THREE.Group();
  grup.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
  grup.rotation.y = -sudut;
  g.add(grup);
  bidang(panjang, lebar, ASPAL, 0, 0, 0.012, grup);
  [-1, 1].forEach((s) => {
    const trotoar = box(panjang, 0.09, 1.15, mat(TROTOAR, 0.95), 0, 0.045, s * (lebar / 2 + 0.57), grup);
    trotoar.castShadow = false;
  });
  if (marka) for (let x = -panjang / 2 + 1.4; x < panjang / 2 - 1; x += 2.6)
    bidang(1.25, 0.16, MARKA, x, 0, 0.026, grup);
  return grup;
}
/** Zebra cross menyeberangi jalan (garis sejajar arah jalan). */
function zebraCross(g: THREE.Group, x: number, z: number, lebarJalan: number, vertikal: boolean) {
  for (let i = -2; i <= 2; i++) {
    if (vertikal) bidang(0.62, lebarJalan - 0.7, "#f7f3e4", x + i * 0.95, z, 0.028, g);
    else bidang(lebarJalan - 0.7, 0.62, "#f7f3e4", x, z + i * 0.95, 0.028, g);
  }
}
function lampuJalan(g: THREE.Group, x: number, z: number, arah: number) {
  const grup = new THREE.Group();
  grup.position.set(x, 0, z); grup.rotation.y = arah; g.add(grup);
  cyl(0.055, 0.075, 3.6, mat("#3f5a52", 0.5, undefined, 1, 0.4), 0, 1.8, 0, grup, 10);
  tube([[0, 3.55, 0], [0.55, 3.85, 0], [1.05, 3.9, 0]], 0.04, mat("#3f5a52", 0.5, undefined, 1, 0.4), grup, 8);
  sph(0.14, mat("#fff3cf", 0.3, "#ffdf96", 0.9), 1.1, 3.82, 0, grup, 12);
  return grup;
}

/** Rumah komplek seperti video motor: krem, genteng cokelat lembut,
 *  jendela bingkai putih, teras, pagar besi hijau + pilar krem,
 *  halaman ubin, pohon bulat. Variasi dinding/pintu/genteng/pagar. */
function rumahKomplek(g: THREE.Group, x: number, z: number, ry: number, varian: number) {
  const dinding = ["#f0e3c8", "#e8f0e2", "#f6e8d8", "#eef0e4", "#f2ead2", "#e6ecf2", "#f4e4dc", "#ecf2e0"][varian % 8];
  const pintu = ["#7a4a30", "#5a6e8a", "#6e8a5a", "#8a5a6e", "#4a7a7a", "#96684a", "#5e5a8a", "#7a6a4a"][varian % 8];
  const pagar = ["#1e7a5c", "#2a7a6a", "#1e6e7a", "#3a7a4a", "#256e5e", "#2e7a52", "#1e7a6e", "#35705a"][varian % 8];
  const gentengTint = ["#ffffff", "#f2ddcc", "#e8d8c8", "#f6e8da", "#e2d2c2", "#f0e2d0", "#eadbcb", "#f4e6d4"][varian % 8];
  const rumah = makeRumah({ wall: dinding, door: pintu, gateX: (varian % 3 - 1) * 1.4, seed: varian * 3 + 1 });
  rumah.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || Array.isArray(m.material)) return;
    const bahan = m.material as THREE.MeshStandardMaterial;
    if (bahan.color && bahan.color.getHex() === 0x1e7a5c) m.material = mat(pagar, 0.5, undefined, 1, 0.3);
    else if (bahan.map && m.position.y > 3) { // genteng: tint lembut beda tiap rumah
      const klon = bahan.clone(); klon.color = new THREE.Color(gentengTint); m.material = klon;
    }
  });
  rumah.position.set(x, 0, z);
  rumah.rotation.y = ry;
  rumah.scale.setScalar(0.6);
  g.add(rumah);
  return rumah;
}

export interface Kota360 {
  root: THREE.Group;
  update: (t: number) => void;
  palangKomplek: THREE.Group;
}

export function makeKota360(): Kota360 {
  const g = new THREE.Group();
  const updates: ((t: number) => void)[] = [];
  g.add(sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 70, 0, 7));

  // tanah dasar + pelataran blok kota
  bidang(150, 110, RUMPUT, 0, 2, -0.04, g);
  bidang(96, 30, "#cfe0b8", 0, -13, -0.015, g);   // blok utara
  bidang(96, 34, "#cfe0b8", 4, 15, -0.015, g);    // blok selatan

  // ---- jaringan jalan saling menyambung ----
  const jalanGrup = new THREE.Group(); g.add(jalanGrup);
  ruasJalan(jalanGrup, -38, 0, -23.2, 0, 6);            // utama barat -> bundaran
  ruasJalan(jalanGrup, -8.8, 0, 38, 0, 6);              // bundaran -> utama timur
  ruasJalan(jalanGrup, 10, -18, 10, 26, 6);             // vertikal (perempatan)
  ruasJalan(jalanGrup, 10, -18, 28, -18, 5);            // jalan utara
  ruasJalan(jalanGrup, 28, -18, 28, 0, 5);              // jalan timur (T di utama)
  ruasJalan(jalanGrup, -30, 0, -30, 16, 4.6);           // gang masuk komplek
  ruasJalan(jalanGrup, -42, 16, -18.6, 16, 4.6);        // jalan komplek
  ruasJalan(jalanGrup, -20, 16, -20, 25, 4.6);          // cul-de-sac taman
  // bundaran: cincin jalan + pulau taman air mancur
  const cincin = mesh(new THREE.RingGeometry(3.6, 7.2, 48), mat(ASPAL, 0.95), -16, 0.014, 0, jalanGrup, false);
  cincin.rotation.x = -Math.PI / 2;
  [-1, 1].forEach((s) => {
    const tepi = mesh(new THREE.RingGeometry(s < 0 ? 3.6 : 6.95, s < 0 ? 3.85 : 7.2, 48), mat(MARKA, 0.9), -16, 0.028, 0, jalanGrup, false);
    tepi.rotation.x = -Math.PI / 2;
  });
  cyl(3.6, 3.75, 0.22, mat("#8ac47e", 0.95), -16, 0.11, 0, jalanGrup, 40);
  cyl(1.5, 1.65, 0.42, mat("#e8e0cc", 0.8), -16, 0.32, 0, jalanGrup, 28);
  cyl(1.32, 1.32, 0.1, mat("#7ac4e8", 0.15, "#3a8ac8", 0.5), -16, 0.5, 0, jalanGrup, 28);
  cyl(0.16, 0.26, 1.15, mat("#e8e0cc", 0.8), -16, 0.95, 0, jalanGrup, 14);
  sph(0.3, mat("#bfe8f8", 0.2, "#8ad0f0", 0.8), -16, 1.75, 0, jalanGrup, 14).scale.y = 1.5;
  [[-18.6, -2.2], [-13.4, 2.2], [-18.4, 2.4], [-13.6, -2.4]].forEach(([x, z], i) => {
    const p = bubbleTree(0.85, i + 41); p.position.set(x, 0.2, z); jalanGrup.add(p);
  });
  // zebra cross: depan sekolah, 4 sisi perempatan, gerbang komplek
  zebraCross(jalanGrup, -24.5, 0, 6, true);
  zebraCross(jalanGrup, 10, -4.6, 6, false);
  zebraCross(jalanGrup, 10, 4.6, 6, false);
  zebraCross(jalanGrup, 5.4, 0, 6, true);
  zebraCross(jalanGrup, 14.6, 0, 6, true);
  zebraCross(jalanGrup, -30, 7.6, 4.6, false);
  // lampu jalan utama + komplek
  for (let x = -34; x <= 34; x += 11.5) {
    if (Math.abs(x + 16) < 8 || Math.abs(x - 10) < 5) continue;
    lampuJalan(jalanGrup, x, -3.9, Math.PI / 2);
    lampuJalan(jalanGrup, x + 5.7, 3.9, -Math.PI / 2);
  }
  [[-32.9, 9], [-27.1, 12.5], [-36, 12.9], [-24, 19.1], [-16.9, 17.2]].forEach(([x, z]) =>
    lampuJalan(jalanGrup, x, z, Math.PI / 2));
  // pohon trotoar
  [[-34, -4.4], [-8, -4.4], [4, -4.4], [16, -4.4], [32, -4.4], [-12, 4.4], [2, 4.4], [22, 4.4], [34, 4.4],
   [5.6, -12], [14.4, -12], [5.6, 9], [14.4, 20], [-33, 12.9], [-27, 19.1]].forEach(([x, z], i) => {
    const p = bubbleTree(1.05, i + 13); p.position.set(x, 0, z); jalanGrup.add(p);
  });
  bake(jalanGrup);

  // ---- bangunan pustaka terhubung jalan yang sama ----
  const taruh = (aset: AsetBangunan, x: number, z: number, ry: number, skala: number) => {
    aset.root.position.set(x, 0, z);
    aset.root.rotation.y = ry;
    aset.root.scale.setScalar(skala);
    g.add(aset.root);
    updates.push(aset.update);
    return aset;
  };
  const apron = (w: number, d: number, x: number, z: number) =>
    bidang(w, d, "#ddd2ba", x, z, 0.02, g);

  taruh(makeSekolah(), -28, -12.5, 0, 0.58);                 // sekolah SMA, gerbang ke utama
  apron(7, 4.5, -28, -5.2);
  taruh(makeHotelMewah({ gaya: 0 }), -3, -13.5, 0, 0.5);     // hotel, parkiran ke utama
  apron(15, 5.5, -3, -6.2);
  taruh(makeGedungKantorKaca({ gaya: 0 }), 20, -11, 0, 0.48); // kantor kaca, plaza+parkir
  apron(14, 5, 20, -5.6);
  taruh(makePabrik({ gaya: 0 }), 38.5, -9.6, -Math.PI / 2, 0.55); // pabrik menghadap jalan timur
  apron(5, 13, 32.6, -9);
  taruh(makeRumahMewah({ gaya: 0 }), 0, 12.5, Math.PI, 0.62);  // rumah mewah menghadap utama
  apron(6, 5.5, 0, 6.2);
  // apartemen menghadap jalan vertikal + menara di belakang lorong kamar
  const apartemen = taruh(makeApartemen({ gaya: 0 }), 19, 14, -Math.PI / 2, 0.72);
  apartemen.pintu[0].setOpen(0.55); apartemen.pintu[2].setOpen(0.8);
  const menaraTex = canvasTex(256, 256, (c, W, H) => {
    c.fillStyle = "#f0e6d2"; c.fillRect(0, 0, W, H);
    for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) {
      c.fillStyle = (r + k) % 3 ? "#a8d4ec" : "#cfe8f6";
      c.fillRect(14 + k * 30, 12 + r * 30, 19, 20);
      c.strokeStyle = "#fbf7ec"; c.lineWidth = 3;
      c.strokeRect(14 + k * 30, 12 + r * 30, 19, 20);
    }
  }, [2, 1]);
  const menara = box(16.5, 11, 2.6, texMat(menaraTex, 0.8), 0, 5.5, -5.6, apartemen.root);
  menara.castShadow = true;
  box(17.1, 0.4, 3.2, mat("#7a9ab8", 0.7), 0, 11.2, -5.6, apartemen.root);
  apron(4.5, 13, 14.8, 14);

  // motor biru parkir di halaman sekolah + mobil parkir hotel/kantor
  [[-33.5, -6.8, 0.4], [-32.2, -6.6, 0.25]].forEach(([x, z, ry]) => {
    const m = makeMotorBiru();
    m.root.position.set(x, 0, z); m.root.rotation.y = ry;
    m.kickstand.rotation.x = 0.12;
    g.add(m.root);
  });
  [[-8.5, -6.4, "#4a7ab8"], [2.5, -6.4, "#7ab89a"]].forEach(([x, z, w]) => {
    const mobil = makeMobil(w as string);
    mobil.position.set(x as number, 0, z as number); mobil.rotation.y = Math.PI / 2;
    g.add(mobil);
  });

  // ---- komplek perumahan seperti video motor ----
  const komplek = new THREE.Group(); g.add(komplek);
  // deretan rumah jalan komplek z=16: sisi utara menghadap selatan
  rumahKomplek(komplek, -24, 10.0, 0, 1);
  rumahKomplek(komplek, -17.8, 10.0, 0, 2);
  // sisi selatan menghadap utara (target berhenti motor x=-25)
  rumahKomplek(komplek, -38, 22.0, Math.PI, 3);
  rumahKomplek(komplek, -31.5, 22.0, Math.PI, 4);
  rumahKomplek(komplek, -25, 22.0, Math.PI, 5);
  // rumah di gang masuk komplek sisi barat menghadap jalan gang
  rumahKomplek(komplek, -35.9, 9.5, Math.PI / 2, 6);
  rumahKomplek(komplek, -14.9, 21.0, -Math.PI / 2, 7); // menghadap cul-de-sac taman
  // gerbang komplek: pilar krem + balok atas + lampu bola
  const gerbang = new THREE.Group(); gerbang.position.set(-30, 0, 5.5); komplek.add(gerbang);
  [-3.1, 3.1].forEach((x) => {
    box(0.55, 3.1, 0.55, mat("#f0e3c8", 0.85), x, 1.55, 0, gerbang);
    box(0.72, 0.18, 0.72, mat("#a96a52", 0.8), x, 3.18, 0, gerbang);
    sph(0.17, mat("#fff3cf", 0.3, "#ffdf96", 1.0), x, 3.45, 0, gerbang, 12);
  });
  box(7.4, 0.5, 0.6, mat("#f0e3c8", 0.85), 0, 3.35, 0, gerbang);
  box(7.4, 0.14, 0.72, mat("#1e7a5c", 0.6), 0, 3.05, 0, gerbang);
  // pos satpam di sisi gerbang
  const pos = new THREE.Group(); pos.position.set(-25.9, 0, 3.9); komplek.add(pos);
  box(1.9, 2.3, 1.9, mat("#f6ecd6", 0.85), 0, 1.15, 0, pos);
  box(1.5, 0.85, 0.08, mat("#a8d4ec", 0.15, "#3a6a8a", 0.35, 0.4), -0.2, 1.5, -0.97, pos);
  box(0.62, 1.7, 0.08, mat("#5a6e8a", 0.6), 0.55, 0.85, -0.97, pos);
  const atapPos = mesh(new THREE.ConeGeometry(1.75, 0.85, 4), mat("#a96a52", 0.85), 0, 2.72, 0, pos);
  atapPos.rotation.y = Math.PI / 4;
  // palang gerbang (terbuka saat motor masuk)
  const palang = new THREE.Group(); palang.position.set(-27.6, 0.95, 5.5); komplek.add(palang);
  box(0.28, 0.95, 0.28, mat("#e8e0cc", 0.8), 0, -0.48, 0, palang);
  const lenganPalang = new THREE.Group(); palang.add(lenganPalang);
  for (let i = 0; i < 5; i++)
    box(0.85, 0.11, 0.11, mat(i % 2 ? "#f7f3e4" : "#d86a52", 0.6), -0.45 - i * 0.85, 0, 0, lenganPalang);
  // taman kecil ujung cul-de-sac + bangku + pohon bulat
  cyl(3.4, 3.55, 0.16, mat("#8ac47e", 0.95), -20, 0.08, 27.5, komplek, 32);
  [[-21.8, 26.6], [-18.2, 26.8], [-20, 29.2]].forEach(([x, z], i) => {
    const p = bubbleTree(1.0, i + 55); p.position.set(x, 0.12, z); komplek.add(p);
  });
  box(1.7, 0.09, 0.5, mat("#a8713a", 0.8), -20, 0.48, 27.3, komplek);
  box(1.7, 0.45, 0.08, mat("#a8713a", 0.8), -20, 0.72, 27.55, komplek);
  // pohon bulat kiri-kanan jalan komplek
  [[-34.5, 13.2], [-27.5, 18.8], [-21.5, 13.2], [-38.5, 18.8], [-33, 6.8], [-27, 13.4]].forEach(([x, z], i) => {
    const p = bubbleTree(0.95, i + 71); p.position.set(x, 0, z); komplek.add(p);
  });

  return {
    root: g,
    palangKomplek: lenganPalang,
    update(t: number) { updates.forEach((u) => u(t)); },
  };
}

// ============================================================
// 6) KLIP UJI KOTA 360 — rute terprogram di satu peta menyambung
// ============================================================
export interface Kota360Test {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  duration: number;
  update: (t: number) => void;
}

interface ShotKota {
  mulai: number; durasi: number;
  update: (u: number, t: number) => { target: THREE.Vector3 };
}

export const DURASI_KOTA360 = 42.5;

export function createKota360Test(): Kota360Test {
  const peta = verifikasiPetaKota();
  if (!peta.semuaTerhubung || !peta.aksesBangunanTerhubung)
    throw new Error("Peta kota tidak menyambung: " + JSON.stringify(peta));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.fog = new THREE.Fog("#bfe0f4", 85, 190);
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.5));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 90 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#dcefff", 0.6);
  fill.position.set(-14, 10, 18);
  scene.add(fill);

  const kota = makeKota360();
  scene.add(kota.root);

  // aktor: pejalan siswi, motor biru berpenumpang, satpam gerbang, warga
  const { actor: siswi } = makeProfesi("Siswi SMA", 1, { tanpaTool: true });
  scene.add(siswi.root);
  const pejalan = new PenggerakJalan360(siswi);
  const motor = new PenggerakMotor360("Siswa SMA", "Siswi SMA", 1);
  scene.add(motor.kendaraan);
  const warga: { actor: StudioActor; fase: number; lambai: boolean }[] = [];
  const tambahWarga = (nama: string, x: number, z: number, ry: number, lambai = false, varian = 0) => {
    const { actor } = makeProfesi(nama, varian, { tanpaTool: true });
    actor.root.position.set(x, 0, z);
    actor.root.rotation.y = ry;
    scene.add(actor.root);
    warga.push({ actor, fase: warga.length * 1.37, lambai });
    return actor;
  };
  tambahWarga("Satpam", -27.8, 3.5, -0.5, true);        // pos satpam gerbang komplek
  tambahWarga("Guru", -25.5, -6.2, 0.4, true);          // depan sekolah
  tambahWarga("Pramugari", -6.5, -6.8, 0.3);            // parkiran hotel
  tambahWarga("Pengacara", 17, -6.4, -0.3);             // plaza kantor
  tambahWarga("Programmer", 14.6, 11.5, -Math.PI / 2, true); // depan apartemen
  tambahWarga("Pedagang", -22.4, 13.4, 2.6, true);      // jalan komplek

  const camera = new THREE.PerspectiveCamera(54, 720 / 1280, 0.1, 420);
  const shots: ShotKota[] = [];
  let jam = 0;
  const tambahShot = (durasi: number, update: ShotKota["update"]) => {
    shots.push({ mulai: jam, durasi, update });
    jam += durasi;
  };
  /** Kamera mengikuti subjek ala dracin: samping-belakang, push-in. */
  const kameraIkut = (
    pos: THREE.Vector3, heading: number, u: number, durasi: number,
    jarakAwal: number, jarakAkhir: number, tinggi: number, sudutSamping: number,
  ) => {
    const k = smooth(clamp(u / durasi));
    const jarak = lerp(jarakAwal, jarakAkhir, k);
    const sudut = heading + Math.PI + sudutSamping + Math.sin(u * 0.35) * 0.14;
    camera.position.set(
      pos.x + Math.sin(sudut) * jarak,
      tinggi,
      pos.z + Math.cos(sudut) * jarak,
    );
    camera.lookAt(pos.x, 1.35, pos.z);
  };

  // ---- Shot 1: aerial pembuka — peta kota menyambung (barat) ----
  tambahShot(2.5, (u) => {
    const k = smooth(clamp(u / 2.5));
    camera.position.set(lerp(-34, -22, k), 30, 27);
    camera.lookAt(lerp(-24, -14, k), 0, -4);
    siswi.root.position.set(-31, 0, -5);
    siswi.root.rotation.y = Math.PI / 2;
    poseIdleProfesi(siswi, u, 0.7, true);
    motor.kendaraan.position.set(-30.5, 0, -6.4);
    motor.kendaraan.rotation.y = 0.3;
    return { target: V3(-20, 0, 0) };
  });

  // ---- Shot 2: jalan 360 di halaman sekolah — diagonal, belok
  // kiri, belok kanan, putar balik 180 derajat ----
  const jalur360 = new Jalur360([
    [-32.5, -4.6], [-29.5, -5.6], [-26.8, -7.2], [-24.6, -5.2],
    [-23.2, -6.8], [-24.8, -8.4], [-27.5, -7.6], [-29.8, -6.2],
  ]);
  const gerak360 = new GerakDiJalur(jalur360, { durasi: 5.5, vMaks: 3.1, aLateral: 1.5, akselerasi: 1.8 });
  tambahShot(5.5, (u) => {
    const r = pejalan.update(gerak360, u);
    kameraIkut(r.pos, r.heading, u, 5.5, 10.5, 8.5, 4.6, 0.85);
    return { target: r.pos };
  });

  // ---- Shot 3: dari sekolah menyeberang zebra cross, trotoar timur ----
  const jalurZebra = new Jalur360([
    [-26.5, -5.4], [-24.5, -4.3], [-24.5, 4.3], [-19, 4.35], [-13.5, 4.35],
  ]);
  const gerakZebra = new GerakDiJalur(jalurZebra, { durasi: 4.5, vMaks: 3.6, aLateral: 1.6, akselerasi: 1.9, vAkhir: 2.6 });
  tambahShot(4.5, (u) => {
    const r = pejalan.update(gerakZebra, u);
    kameraIkut(r.pos, r.heading, u, 4.5, 10, 8.6, 4.8, -0.8);
    return { target: r.pos };
  });

  // ---- Shot 4: belok kanan di perempatan menuju apartemen ----
  const jalurApartemen = new Jalur360([
    [3.5, 4.35], [8.5, 4.35], [12.2, 4.6], [13.9, 7.5], [13.9, 12.5], [14.6, 14],
  ]);
  const gerakApartemen = new GerakDiJalur(jalurApartemen, { durasi: 5, vMaks: 3.4, aLateral: 1.6, akselerasi: 1.9, vAwal: 2.4 });
  tambahShot(5, (u) => {
    const r = pejalan.update(gerakApartemen, u);
    kameraIkut(r.pos, r.heading, u, 5, 10.5, 8.2, 5.0, 0.95);
    return { target: r.pos };
  });

  // ---- Shot 5: motor dari parkir sekolah, bundaran, lewat hotel ----
  const ruteMotor1 = ruteKota("sekolah-gerbang", "perempatan");
  const jalurMotor1 = jalurDariRute(ruteMotor1, 3.2, 1.25);
  const gerakMotor1 = new GerakDiJalur(jalurMotor1, { durasi: 6.5, vMaks: 11, aLateral: 7.0, akselerasi: 4.2, vAkhir: 4.5 });
  tambahShot(6.5, (u, t) => {
    const r = motor.update(gerakMotor1, u, t);
    kameraIkut(r.pos, Math.atan2(r.tan.x, r.tan.z), u, 6.5, 12.5, 10.5, 5.6, -0.75);
    return { target: r.pos };
  });

  // ---- Shot 6: belok kiri di perempatan, belok kanan jalan utara,
  // belok kanan jalan timur, berhenti parkir kantor ----
  const ruteMotor2 = [...ruteKota("perempatan", "utara-timur"), ...ruteKota("utara-timur", "kantor-parkir").slice(1)];
  const jalurMotor2 = jalurDariRute(ruteMotor2, 3.6, 1.25);
  const gerakMotor2 = new GerakDiJalur(jalurMotor2, { durasi: 6.5, vMaks: 11, aLateral: 7.0, akselerasi: 4.2, vAwal: 4.5 });
  tambahShot(6.5, (u, t) => {
    const r = motor.update(gerakMotor2, u, t);
    kameraIkut(r.pos, Math.atan2(r.tan.x, r.tan.z), u, 6.5, 12.5, 10, 6.2, 0.8);
    return { target: r.pos };
  });

  // ---- Shot 7: motor masuk gerbang komplek perumahan, belok di
  // jalan komplek, berhenti depan rumah ----
  const jalurKomplek = new Jalur360([
    [-21.5, 1.25], [-27, 1.25], [-28.9, 2.8], [-28.85, 5.5],
    [-28.85, 12.8], [-27.8, 14.85], [-26, 14.8], [-25.2, 14.75],
  ]);
  const gerakKomplek = new GerakDiJalur(jalurKomplek, { durasi: 7.5, vMaks: 7.5, aLateral: 4.6, akselerasi: 3.0 });
  tambahShot(7.5, (u, t) => {
    const r = motor.update(gerakKomplek, u, t);
    // palang gerbang terangkat saat motor mendekat
    kota.palangKomplek.rotation.z = -smooth(clamp((u - 1.6) / 0.9)) * 1.35;
    kameraIkut(r.pos, Math.atan2(r.tan.x, r.tan.z), u, 7.5, 11.5, 9.2, 5.2, -0.85);
    return { target: r.pos };
  });

  // ---- Shot 8: aerial penutup — sapuan peta kota menyambung ----
  tambahShot(4.5, (u, t) => {
    const k = smooth(clamp(u / 4.5));
    camera.position.set(lerp(-26, 20, k), 33, 31);
    camera.lookAt(lerp(-18, 22, k), 0, -5);
    void t;
    return { target: V3(lerp(-18, 22, k), 0, 0) };
  });

  const duration = jam; // 42,5 detik
  return {
    scene, camera, duration,
    update(t: number) {
      const tt = clamp(t, 0, duration - 0.001);
      const shot = shots.find((s) => tt >= s.mulai && tt < s.mulai + s.durasi) ?? shots[shots.length - 1];
      kota.update(tt);
      warga.forEach((w) => poseIdleProfesi(w.actor, tt, w.fase, w.lambai));
      const { target } = shot.update(tt - shot.mulai, tt);
      sun.position.set(target.x + 17, 26, target.z + 11);
      sun.target.position.copy(target);
      sun.target.updateMatrixWorld();
    },
  };
}
