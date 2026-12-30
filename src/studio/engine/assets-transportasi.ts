// ============================================================
// PUSTAKA TRANSPORTASI + INTERIOR — SKILL ADEGAN LAMARAN
// File tinggal di ~/workspace/custom-skills/adegan_lamaran/assets/,
// disalin apa adanya ke repo render src/studio/engine/assets-transportasi.ts.
//
// Permintaan user 2026-12-30: "ada bermacam macam alat trasportasi
// seperti pesawat kapal mobil semua bisa di naiki karakter dengan
// baik pintu semua bisa di pegang untuk di buka dan di tutup" +
// "ada interior untuk alat transportasi yang bagus".
//
// Semua kendaraan dibangun dari KODE 3D, menghadap +X, sisi kamera
// +Z. SEMUA bisa dinaiki karakter basis lamaran dengan baik:
// naik lewat pintu/tangga, duduk pas di kursi/jok (`dudukkan`),
// tangan pegang setang/setir/pegangan pas (IK assets-aksi), kaki
// di lantai/pijakan, turun tanpa tembus/melayang, ukuran pas.
// Pintu semua dari sistem reusable `makePintu` (gagang dipegang
// mengikuti daun). Interior tiap transportasi bagus dan bisa jadi
// adegan di dalam: `setCutaway(true)` membuka sisi kamera supaya
// kabin terlihat (pesawat/kapal/bus/kereta), mobil/truk interior
// terlihat lewat pintu terbuka + cutaway atap/sisi.
// Kendaraan darat bisa jalan+belok 360° mengikuti jalan
// (`ikutiJalur`), roda berputar sesuai jarak, setir ikut belok.
// Terang enak ditonton, tanpa merah/kuning jenuh, full film tanpa
// tulisan adegan, tanpa musik latar. Motor BIRU saja (assets-motor).
// ============================================================
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, sph, tube } from "../original/util";
import type { StudioActor } from "./character";
import {
  V3, makePintu, poseKaki, poseTangan, resetPose, titikAktor,
  type Pintu,
} from "./assets-aksi";
import { makeMotorBiru } from "./assets-motor";

export interface Kursi {
  /** titik pantat di permukaan jok (lokal kendaraan) */
  duduk: THREE.Vector3;
  /** tinggi lantai/pijakan kaki (lokal kendaraan) */
  lantaiY: number;
  /** arah hadap aktor relatif kendaraan (PI/2 = menghadap +X depan) */
  hadap: number;
  skala: number;
  peran: "sopir" | "penumpang" | "pilot" | "masinis" | "pengayuh" | "nakhoda";
  /** grup bagian rangkaian (gerbong) untuk gerak rel melengkung */
  bagian?: THREE.Group;
  /** titik duduk lokal terhadap bagian */
  dudukBagian?: THREE.Vector3;
}

export interface Kendaraan {
  root: THREE.Group;
  nama: string;
  pintu: Pintu[];
  kursi: Kursi[];
  roda: THREE.Group[];
  /** anchor grip setir/setang [kiri, kanan] bila ada */
  setirGrip?: [THREE.Object3D, THREE.Object3D];
  setirGrup?: THREE.Group;
  /** titik pegangan tangan penumpang (lokal kendaraan) */
  pegangan: THREE.Vector3[];
  panjang: number;
  /** buka sisi kamera untuk adegan interior */
  setCutaway: (k: boolean) => void;
  /** jarak tempuh kumulatif, kecepatan 0..1, waktu, belok -1..1 */
  update: (jarak: number, kecepatan: number, t: number, belok?: number) => void;
}

const kacaMat = (warna = "#a8d8f0", opacity = 0.62) =>
  new THREE.MeshStandardMaterial({
    color: warna, roughness: 0.12, metalness: 0.3,
    emissive: "#33546e", emissiveIntensity: 0.4,
    transparent: true, opacity,
  });
const catMat = (warna: string) => mat(warna, 0.32, undefined, 1, 0.3);
const logam = () => mat("#c8ccd6", 0.3, undefined, 1, 0.75);
const gelap = () => mat("#262a32", 0.6);

/** Roda kendaraan darat: grup di poros, berputar rotation.z. */
function rodaKendaraan(r: number, w = 0.3, velgWarna = "#c8ccd6") {
  const g = new THREE.Group();
  const ban = cyl(r, r, w, mat("#22262e", 0.9), 0, 0, 0, g, 24);
  ban.rotation.x = Math.PI / 2;
  const velg = cyl(r * 0.52, r * 0.52, w + 0.03, mat(velgWarna, 0.3, undefined, 1, 0.7), 0, 0, 0, g, 16);
  velg.rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) {
    const jari = box(r * 0.92, r * 0.16, w + 0.045, mat(velgWarna, 0.35, undefined, 1, 0.6), 0, 0, 0, g);
    jari.rotation.z = (i * Math.PI) / 5;
  }
  sph(r * 0.2, gelap(), 0, 0, 0, g, 10).scale.z = (w / r) * 0.9;
  return g;
}

/** Kursi kendaraan menghadap +X, origin di lantai bawah kursi.
 *  Permukaan duduk y=0.62, sandaran di belakang (-X). */
export function makeKursiKendaraan(warna = "#3a6a96", aksen = "#7ab0d8", lebar = 0.78) {
  const g = new THREE.Group();
  const kain = mat(warna, 0.92), kain2 = mat(aksen, 0.92);
  box(0.72, 0.18, lebar, kain, 0, 0.53, 0, g); // bantalan duduk, atas 0.62
  box(0.66, 0.1, lebar * 0.86, kain2, 0.02, 0.6, 0, g);
  const sandar = box(0.18, 0.78, lebar, kain, -0.38, 0.98, 0, g);
  sandar.rotation.z = 0.1;
  const sandar2 = box(0.1, 0.66, lebar * 0.82, kain2, -0.3, 0.96, 0, g);
  sandar2.rotation.z = 0.1;
  box(0.16, 0.26, lebar * 0.55, kain, -0.45, 1.48, 0, g); // sandaran kepala
  [-1, 1].forEach((s) => {
    box(0.55, 0.08, 0.11, gelap(), -0.02, 0.86, s * (lebar / 2 + 0.02), g); // sandaran lengan
    box(0.08, 0.24, 0.08, gelap(), -0.24, 0.72, s * (lebar / 2 + 0.02), g);
  });
  box(0.5, 0.44, lebar * 0.8, gelap(), -0.02, 0.22, 0, g); // kaki kursi
  // sabuk pengaman terlipat di sandaran
  tube([[-0.28, 1.3, -lebar * 0.32], [-0.18, 0.92, 0], [-0.05, 0.66, lebar * 0.3]],
    0.028, mat("#3a3f48", 0.8), g, 10);
  return g;
}

/** Bangku panjang menghadap +X (bus/angkot/becak/kereta). */
export function makeBangku(warna = "#4a7a8a", panjangBangku = 1.7) {
  const g = new THREE.Group();
  const kain = mat(warna, 0.92);
  box(0.7, 0.18, panjangBangku, kain, 0, 0.53, 0, g);
  const sandar = box(0.16, 0.85, panjangBangku, kain, -0.38, 1.0, 0, g);
  sandar.rotation.z = 0.08;
  box(0.55, 0.44, panjangBangku * 0.92, gelap(), -0.02, 0.22, 0, g);
  for (let i = 0; i < Math.floor(panjangBangku / 0.55); i++)
    box(0.74, 0.05, 0.05, mat("#000000", 0.9), 0, 0.63, -panjangBangku / 2 + 0.55 + i * 0.55, g)
      .material = mat(warna, 0.95);
  return g;
}

/** Jendela bulat (pesawat/kapal): ring logam + kaca menyala lembut. */
function jendelaBulat(parent: THREE.Object3D, x: number, y: number, z: number, r = 0.21, arahZ = 1) {
  const ring = mesh(new THREE.TorusGeometry(r, 0.04, 10, 26), logam(), x, y, z, parent);
  void ring;
  const kaca = cyl(r - 0.02, r - 0.02, 0.035, kacaMat("#bfe4f8", 0.85), x, y, z, parent, 24);
  kaca.rotation.x = Math.PI / 2;
  const kilau = sph(r * 0.32, mat("#ffffff", 0.2, "#ffffff", 0.7), x - r * 0.35, y + r * 0.4, z + arahZ * 0.03, parent, 8);
  kilau.scale.z = 0.3;
}

/** Tangga naik penumpang (pesawat/kapal/bus): anak tangga + pegangan. */
export function makeTanggaNaik(tinggi: number, lebarTangga = 1.1, warna = "#d8dee6") {
  const g = new THREE.Group();
  const n = Math.max(3, Math.round(tinggi / 0.32));
  const panjangT = n * 0.42;
  for (let i = 0; i < n; i++) {
    const y = ((i + 1) / n) * tinggi;
    box(0.46, 0.09, lebarTangga, mat(warna, 0.6), -panjangT / 2 + i * 0.42 + 0.21, y - 0.045, 0, g);
  }
  [-1, 1].forEach((s) => {
    tube([[-panjangT / 2, 0.95, s * lebarTangga / 2], [panjangT / 2, tinggi + 0.95, s * lebarTangga / 2]],
      0.035, logam(), g, 4);
    for (let i = 0; i <= 3; i++) {
      const u = i / 3;
      cyl(0.028, 0.028, 0.95, logam(),
        -panjangT / 2 + u * panjangT, u * tinggi + 0.47, s * lebarTangga / 2, g, 8);
    }
    // roda kecil tangga
    const r = rodaKendaraan(0.22, 0.14);
    r.position.set(-panjangT / 2 + 0.3, 0.22, s * (lebarTangga / 2 + 0.05));
    g.add(r);
  });
  box(panjangT, 0.12, lebarTangga * 0.8, mat("#8a909c", 0.7), 0, 0.28, 0, g).rotation.z =
    Math.atan2(tinggi, panjangT) * 0.55;
  return { grup: g, panjang: panjangT, anak: n };
}

/** Pagar dek kapal/balkon: tiang + dua palang horizontal. */
function pagar(parent: THREE.Object3D, dari: THREE.Vector3, ke: THREE.Vector3, tinggiP = 0.95) {
  const arah = ke.clone().sub(dari);
  const len = arah.length();
  const n = Math.max(2, Math.round(len / 0.7));
  for (let i = 0; i <= n; i++) {
    const p = dari.clone().add(arah.clone().multiplyScalar(i / n));
    cyl(0.03, 0.03, tinggiP, logam(), p.x, p.y + tinggiP / 2, p.z, parent, 8);
  }
  [tinggiP, tinggiP * 0.55].forEach((h) =>
    tube([[dari.x, dari.y + h, dari.z], [ke.x, ke.y + h, ke.z]], 0.035, logam(), parent, 2));
}

/** Sabuk pengaman melintang di badan aktor yang duduk. */
export function pasangSabuk(actor: StudioActor) {
  if (actor.body.userData.sabuk) {
    (actor.body.userData.sabuk as THREE.Group).visible = true;
    return;
  }
  const g = new THREE.Group();
  tube([[-0.3, 1.68, 0.2], [-0.05, 1.32, 0.3], [0.24, 1.02, 0.24]],
    0.045, mat("#2e3238", 0.85), g, 12);
  box(0.13, 0.16, 0.05, logam(), 0.26, 1.0, 0.24, g);
  box(0.07, 0.08, 0.055, mat("#c85a5a", 0.5), 0.26, 1.0, 0.25, g);
  actor.body.add(g);
  actor.body.userData.sabuk = g;
}
export function lepasSabuk(actor: StudioActor) {
  if (actor.body.userData.sabuk) (actor.body.userData.sabuk as THREE.Group).visible = false;
}

export interface OpsiDuduk {
  tangan?: "setir" | "pangku" | "pegangan" | "sandar" | "bebas";
  peganganIdx?: number;
  sabuk?: boolean;
  /** arah pandang kepala relatif (yaw, pitch) */
  pandang?: [number, number];
}

/** Dudukkan aktor PAS di kursi kendaraan: pantat penuh di jok,
 *  punggung sandar, kaki menapak lantai/pijakan, tangan pegang
 *  setir/pegangan/pangku pas. Aktor harus satu parent dengan
 *  kendaraan (atau scene) supaya transform dunia benar. */
export function dudukkan(actor: StudioActor, kendaraan: Kendaraan, kursiIdx: number, opsi: OpsiDuduk = {}) {
  const kursi = kendaraan.kursi[kursiIdx];
  const s = kursi.skala;
  kendaraan.root.updateWorldMatrix(true, false);
  actor.root.scale.setScalar(s);
  resetPose(actor);
  actor.body.rotation.x = -0.06; // sandar santai
  // posisi root: pantat (y lokal badan 0.95) tepat di permukaan jok
  const basis = kursi.bagian ?? kendaraan.root;
  const dudukLokal = kursi.dudukBagian ?? kursi.duduk;
  const rootLokal = dudukLokal.clone();
  rootLokal.y -= 0.95 * s;
  basis.updateWorldMatrix(true, false);
  const posDunia = basis.localToWorld(rootLokal.clone());
  const qKend = new THREE.Quaternion();
  basis.getWorldQuaternion(qKend);
  const qAktor = qKend.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), kursi.hadap));
  if (actor.root.parent) {
    actor.root.position.copy(actor.root.parent.worldToLocal(posDunia.clone()));
    const qParent = new THREE.Quaternion();
    actor.root.parent.getWorldQuaternion(qParent);
    actor.root.quaternion.copy(qParent.invert().multiply(qAktor));
  } else {
    actor.root.position.copy(posDunia);
    actor.root.quaternion.copy(qAktor);
  }
  actor.root.updateWorldMatrix(true, true);
  // kaki menapak lantai di depan kursi, lutut menekuk wajar
  const maju = V3(Math.sin(kursi.hadap), 0, Math.cos(kursi.hadap));
  const kanan = V3(Math.cos(kursi.hadap), 0, -Math.sin(kursi.hadap));
  [0, 1].forEach((i) => {
    const sisi = i === 0 ? -1 : 1;
    const kakiLokal = dudukLokal.clone()
      .add(maju.clone().multiplyScalar(0.46))
      .add(kanan.clone().multiplyScalar(sisi * 0.18));
    kakiLokal.y = kursi.lantaiY + 0.07 * s;
    poseKaki(actor, i as 0 | 1, basis.localToWorld(kakiLokal));
  });
  const tangan = opsi.tangan ?? (kursi.peran === "sopir" || kursi.peran === "pilot" || kursi.peran === "masinis" || kursi.peran === "nakhoda"
    ? "setir" : "pangku");
  if (tangan === "setir" && kendaraan.setirGrip) {
    kendaraan.root.updateWorldMatrix(true, true);
    poseTangan(actor, 0, kendaraan.setirGrip[0].getWorldPosition(new THREE.Vector3()));
    poseTangan(actor, 1, kendaraan.setirGrip[1].getWorldPosition(new THREE.Vector3()));
  } else if (tangan === "pegangan" && kendaraan.pegangan.length) {
    const p = kendaraan.pegangan[opsi.peganganIdx ?? 0];
    poseTangan(actor, 1, basis.localToWorld(p.clone()));
    poseTangan(actor, 0, titikAktor(actor, -0.2, 1.04, 0.36));
  } else if (tangan === "sandar") {
    poseTangan(actor, 0, titikAktor(actor, -0.46, 1.02, 0.08));
    poseTangan(actor, 1, titikAktor(actor, 0.46, 1.02, 0.08));
  } else if (tangan === "pangku") {
    poseTangan(actor, 0, titikAktor(actor, -0.18, 1.06, 0.38));
    poseTangan(actor, 1, titikAktor(actor, 0.18, 1.06, 0.38));
  }
  if (opsi.sabuk) pasangSabuk(actor);
  const [yaw, pitch] = opsi.pandang ?? [0, 0];
  actor.head.rotation.y = yaw;
  actor.head.rotation.x = pitch;
  actor.face("happy");
}

// ============================================================
// PESAWAT — badan, kokpit, kabin kursi berderet, jendela bulat,
// pintu berengsel + tangga, sayap, ekor, roda, bagasi atas,
// meja lipat, lampu kabin, lorong
// ============================================================
export function makePesawat(warna = "#f2f6fa", aksen = "#2e6fd8"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group(); // sisi kamera (+Z), dibuka saat cutaway
  root.add(kulit);
  const cat = catMat(warna), catAksen = catMat(aksen);
  const R = 1.85, CY = 2.35; // jari-jari + tinggi pusat badan
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const roda: THREE.Group[] = [];

  // badan silinder per segmen X; segmen pintu punya celah di +Z
  const segmen = (x0: number, x1: number, theta0: number, thetaLen: number, parent: THREE.Object3D) => {
    const geo = new THREE.CylinderGeometry(R, R, x1 - x0, 28, 1, true, theta0, thetaLen);
    geo.rotateZ(Math.PI / 2); // sumbu Y -> X; y=R sinθ, z=R cosθ
    const m = mesh(geo, cat, (x0 + x1) / 2, CY, 0, parent);
    (m.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
    return m;
  };
  // separuh belakang (-Z) permanen, separuh depan (+Z) di grup kulit
  const belakang = (x0: number, x1: number) => segmen(x0, x1, Math.PI / 2, Math.PI, root);
  const depan = (x0: number, x1: number) => segmen(x0, x1, -Math.PI / 2, Math.PI, kulit);
  belakang(-4.6, 3.9); depan(-4.6, 2.75); depan(3.85, 3.9);
  // segmen pintu x 2.75..3.85: kulit depan menyisakan celah pintu θ -0.62..0.62
  segmen(2.75, 3.85, -Math.PI / 2, Math.PI / 2 - 0.62, kulit);
  segmen(2.75, 3.85, 0.62, Math.PI / 2 - 0.62, kulit);
  // garis aksen sepanjang badan + perut
  [-1, 1].forEach((s) => {
    const garis = box(8.2, 0.34, 0.05, catAksen, -0.35, CY - 0.62, s * (R - 0.12), s > 0 ? kulit : root);
    garis.rotation.x = s * 0.35;
  });
  // hidung + kokpit kaca
  const hidung = sph(R, cat, 3.9, CY, 0, kulit, 28);
  hidung.scale.set(1.25, 1, 1);
  const hidungBelakang = sph(R, cat, 3.9, CY, 0, root, 28);
  hidungBelakang.scale.set(1.25, 1, 1);
  hidungBelakang.visible = false; // diganti kulit saat cutaway mati
  [-0.55, -0.2, 0.2, 0.55].forEach((dz) => {
    const kacaKokpit = box(0.5, 0.55, 0.34, kacaMat("#9fd0ea", 0.9), 5.55, CY + 0.62, dz * 1.7, kulit);
    kacaKokpit.rotation.z = -0.5;
    kacaKokpit.rotation.y = -dz * 0.7;
  });
  // ekor meruncing + sirip tegak + sayap ekor
  const ekor = cyl(0.35, R * 0.92, 2.4, cat, -5.7, CY + 0.35, 0, root, 24);
  ekor.rotation.z = Math.PI / 2 - 0.16;
  const sirip = box(1.7, 2.1, 0.16, catAksen, -6.3, CY + 1.75, 0, root);
  sirip.rotation.z = 0.42;
  sph(0.34, mat("#ffffff", 0.5), -6.55, CY + 2.15, 0.1, root, 14).scale.z = 0.3;
  [-1, 1].forEach((s) => {
    const stab = box(1.15, 0.12, 1.7, cat, -6.15, CY + 0.72, s * 1.05, root);
    stab.rotation.y = s * -0.35;
  });
  // sayap utama + mesin
  const kipas: THREE.Group[] = [];
  [-1, 1].forEach((s) => {
    const parent = s > 0 ? kulit : root;
    const sayap = box(2.5, 0.16, 4.4, cat, -0.5, CY - 0.95, s * 3.1, parent);
    sayap.rotation.y = s * 0.32;
    sayap.rotation.x = s * -0.07;
    const ujung = box(0.7, 0.55, 0.12, catAksen, -1.85, CY - 0.62, s * 5.15, parent);
    ujung.rotation.y = s * 0.32;
    const mesin = cyl(0.52, 0.46, 1.5, cat, 0.55, CY - 1.45, s * 2.7, parent, 22);
    mesin.rotation.z = Math.PI / 2;
    const bibir = mesh(new THREE.TorusGeometry(0.47, 0.07, 10, 24), logam(), 1.32, CY - 1.45, s * 2.7, parent);
    bibir.rotation.y = Math.PI / 2;
    const fan = new THREE.Group();
    fan.position.set(1.3, CY - 1.45, s * 2.7);
    parent.add(fan);
    for (let i = 0; i < 7; i++) {
      const bilah = box(0.03, 0.78, 0.13, gelap(), 0, 0, 0, fan);
      bilah.rotation.x = (i * Math.PI) / 7;
    }
    kipas.push(fan);
  });
  // jendela bulat kabin kedua sisi
  for (let i = 0; i < 9; i++) {
    const x = 2.2 - i * 0.82;
    if (x < -4.2) break;
    jendelaBulat(kulit, x, CY + 0.42, R - 0.06, 0.21, 1);
    jendelaBulat(root, x, CY + 0.42, -(R - 0.06), 0.21, -1);
  }
  // pintu pesawat berengsel di celah + tangga naik penumpang
  const pintuPesawat = makePintu({
    lebar: 1.02, tinggi: 2.15, jenis: "pesawat",
    warna: "#cfe2f2", aksen, arahBuka: 1, sudutMaks: 1.9, handleY: 1.1,
  });
  pintuPesawat.pivot.position.set(3.82, 1.5, R - 0.16);
  pintuPesawat.pivot.rotation.y = Math.PI; // daun menutup ke -X, membuka keluar
  kulit.add(pintuPesawat.pivot);
  pintu.push(pintuPesawat);
  const tangga = makeTanggaNaik(1.5, 1.15);
  tangga.grup.position.set(3.3, 0, R + 0.78);
  tangga.grup.rotation.y = Math.PI / 2; // naik menuju pintu (+Z -> -Z)
  root.add(tangga.grup);
  // roda pendarat
  const rodaPesawat = (x: number, z: number, r: number) => {
    cyl(0.07, 0.07, CY - R + 0.55, logam(), x, (CY - R + 0.55) / 2 + r * 0.4, z, root, 10);
    const w = rodaKendaraan(r, 0.26);
    w.position.set(x, r, z);
    root.add(w);
    roda.push(w);
  };
  rodaPesawat(4.3, 0, 0.34);
  rodaPesawat(-0.7, 1.15, 0.46);
  rodaPesawat(-0.7, -1.15, 0.46);
  const beacon = sph(0.09, mat("#e88a5a", 0.3, "#d86a3a", 1.6), -0.4, CY + R + 0.04, 0, root, 10);

  // ---------- INTERIOR KABIN ----------
  const kabin = new THREE.Group();
  root.add(kabin);
  const lantaiY = 1.52;
  box(8.6, 0.1, 3.3, mat("#5a6a7e", 0.95), -0.4, lantaiY - 0.05, 0, kabin); // lantai
  box(8.6, 0.04, 0.72, mat("#2e5a8a", 0.95), -0.4, lantaiY + 0.01, 0, kabin); // karpet lorong
  // dinding dalam belakang + jendela bulat menyala dari dalam
  const dindingDalam = segmen(-4.6, 3.9, Math.PI / 2, Math.PI, kabin);
  dindingDalam.material = mat("#eef2f6", 0.9);
  (dindingDalam.material as THREE.MeshStandardMaterial).side = THREE.BackSide;
  for (let i = 0; i < 9; i++) {
    const x = 2.2 - i * 0.82;
    if (x < -4.2) break;
    jendelaBulat(kabin, x, CY + 0.42, -(R - 0.22), 0.2, -1);
  }
  // bagasi atas + lampu kabin memanjang
  [-1, 1].forEach((s) => {
    const bagasi = box(7.6, 0.55, 0.85, mat("#e4ecf4", 0.7), -0.7, CY + 1.38, s * 1.22, s > 0 ? kulit : kabin);
    bagasi.rotation.x = s * 0.18;
    for (let i = 0; i < 6; i++)
      box(0.04, 0.44, 0.06, mat("#b8c4d2", 0.7), -4 + i * 1.3, CY + 1.34, s * 0.82, s > 0 ? kulit : kabin);
    const lampu = box(7.6, 0.07, 0.22, mat("#fff6dc", 0.3, "#ffedb8", 1.5), -0.7, CY + 1.62, s * 0.55, kabin);
    void lampu;
  });
  // kursi penumpang 2+2 tiga baris + meja lipat di sandaran
  const warnaKursi = ["#3a6a96", "#4a7ab0", "#35708a"];
  for (let baris = 0; baris < 3; baris++) {
    const x = 1.7 - baris * 1.55;
    [-1.22, -0.5, 0.5, 1.22].forEach((z, i) => {
      const k = makeKursiKendaraan(warnaKursi[baris], "#a8ccea", 0.68);
      k.position.set(x, lantaiY, z);
      kabin.add(k);
      // meja lipat terbuka di belakang sandaran (untuk baris di belakangnya)
      const meja = box(0.05, 0.42, 0.52, mat("#e8eef4", 0.6), x - 0.56, lantaiY + 0.95, z, kabin);
      meja.rotation.z = 0.5;
      void i;
      kursi.push({
        duduk: V3(x, lantaiY + 0.64, z), lantaiY,
        hadap: Math.PI / 2, skala: 0.66, peran: "penumpang",
      });
    });
  }
  // tirai pembatas kokpit + troli pramugari di lorong belakang
  box(0.06, 1.9, 1.1, mat("#7ab0d8", 0.95), 2.85, lantaiY + 1.15, -1.05, kabin);
  const troli = new THREE.Group();
  troli.position.set(-3.6, lantaiY, 0);
  kabin.add(troli);
  box(0.85, 1.05, 0.55, logam(), 0, 0.62, 0, troli);
  box(0.7, 0.16, 0.45, mat("#e8b45a", 0.7), 0, 1.22, 0, troli);
  [-0.3, 0.3].forEach((dx) => [-0.2, 0.2].forEach((dz) => {
    const w = rodaKendaraan(0.09, 0.06);
    w.position.set(dx, 0.09, dz);
    troli.add(w);
  }));
  // ---------- KOKPIT ----------
  const kokpit = new THREE.Group();
  root.add(kokpit);
  const panel = box(0.35, 1.15, 2.5, mat("#2e3642", 0.6), 4.95, lantaiY + 0.95, 0, kokpit);
  panel.rotation.z = -0.22;
  [-0.75, -0.25, 0.25, 0.75].forEach((z, i) => {
    const layar = box(0.05, 0.42, 0.42,
      mat(i % 2 ? "#3a9ad8" : "#57c88a", 0.25, i % 2 ? "#2a7ab8" : "#3aa86a", 1.2),
      4.74, lantaiY + 1.22, z, kokpit);
    layar.rotation.z = -0.22;
  });
  box(1.1, 0.5, 0.6, mat("#3a4250", 0.65), 4.35, lantaiY + 0.45, 0, kokpit); // konsol tengah
  const yokeGrip: THREE.Object3D[] = [];
  [-0.62, 0.62].forEach((z) => {
    const k = makeKursiKendaraan("#33404e", "#5a6a7e", 0.72);
    k.position.set(4.05, lantaiY, z);
    kokpit.add(k);
    kursi.unshift({
      duduk: V3(4.05, lantaiY + 0.64, z), lantaiY,
      hadap: Math.PI / 2, skala: 0.66, peran: "pilot",
    });
    // yoke kemudi di depan pilot
    tube([[4.72, lantaiY + 0.72, z], [4.5, lantaiY + 0.92, z]], 0.04, gelap(), kokpit, 4);
    const yoke = new THREE.Group();
    yoke.position.set(4.48, lantaiY + 0.95, z);
    kokpit.add(yoke);
    const barYoke = cyl(0.035, 0.035, 0.62, gelap(), 0, 0, 0, yoke, 10);
    barYoke.rotation.x = Math.PI / 2;
    [-0.3, 0.3].forEach((dz) => {
      const grip = new THREE.Object3D();
      grip.position.set(0, 0.02, dz);
      yoke.add(grip);
      if (z > 0) yokeGrip.push(grip);
    });
  });
  // kursi[0]=pilot kanan(kamera), [1]=kopilot, lalu penumpang
  return {
    root, nama: "Pesawat", pintu, kursi, roda,
    setirGrip: [yokeGrip[0], yokeGrip[1]],
    pegangan: [V3(3.3, 2.6, R + 0.6), V3(-3.6, lantaiY + 1.15, 0.35)],
    panjang: 12.5,
    setCutaway: (k) => {
      kulit.visible = !k;
      hidungBelakang.visible = false; // kokpit terbuka terlihat saat cutaway
      tangga.grup.visible = !k;
    },
    update: (jarak, kecepatan, t) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.46));
      kipas.forEach((f) => (f.rotation.x = jarak * 2.2 + t * kecepatan * 14));
      (beacon.material as THREE.MeshStandardMaterial).emissiveIntensity =
        Math.sin(t * 5) > 0.4 ? 2.2 : 0.25;
      root.position.y = Math.sin(t * 1.8) * 0.02 * kecepatan;
    },
  };
}

// ============================================================
// KAPAL — lambung, dek, kabin tempat tidur, jendela bulat, pagar
// dek, cerobong, tangga naik, restoran, anjungan nakhoda
// ============================================================
export function makeKapal(warna = "#2e6a96", aksen = "#e8b45a"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group();
  root.add(kulit);
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const cat = catMat(warna), putih = catMat("#f2f6fa"), catAksen = catMat(aksen);
  const dekY = 1.75;

  // lambung: bentuk perahu dari extrude profil samping
  const profil = new THREE.Shape([
    [-5.2, dekY], [4.6, dekY], [6.1, 0.95], [5.2, 0.15], [-4.4, 0.15], [-5.2, 0.8],
  ].map(([x, y]) => new THREE.Vector2(x, y)));
  const lambungGeo = new THREE.ExtrudeGeometry(profil,
    { depth: 3.1, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.22, bevelSegments: 2 });
  lambungGeo.translate(0, 0, -1.55);
  mesh(lambungGeo, cat, 0, 0, 0, root);
  box(10.6, 0.22, 3.5, mat("#c85a5a", 0.6), -0.1, 0.32, 0, root); // garis air lembut
  box(10.9, 0.14, 3.55, mat("#c8a878", 0.85), -0.1, dekY + 0.02, 0, root); // dek kayu
  // jendela bulat lambung
  for (let i = 0; i < 7; i++) {
    const x = 3.6 - i * 1.25;
    jendelaBulat(root, x, 1.15, 1.78, 0.19, 1);
    jendelaBulat(root, x, 1.15, -1.78, 0.19, -1);
  }
  // blok kabin tengah + dinding kamera terpisah (cutaway interior)
  const kabinX0 = -3.4, kabinX1 = 1.6, kabinTinggi = 2.55, kabinLebar = 3.0;
  box(kabinX1 - kabinX0, kabinTinggi, 0.18, putih, (kabinX0 + kabinX1) / 2, dekY + kabinTinggi / 2, -kabinLebar / 2, root);
  box(0.18, kabinTinggi, kabinLebar, putih, kabinX0, dekY + kabinTinggi / 2, 0, root);
  box(0.18, kabinTinggi, kabinLebar, putih, kabinX1, dekY + kabinTinggi / 2, 0, root);
  box(kabinX1 - kabinX0 + 0.5, 0.18, kabinLebar + 0.5, catAksen, (kabinX0 + kabinX1) / 2, dekY + kabinTinggi + 0.09, 0, root);
  // dinding +Z dengan celah pintu kabin di x=1.0
  box(3.5, kabinTinggi, 0.18, putih, -1.65, dekY + kabinTinggi / 2, kabinLebar / 2, kulit);
  box(0.55, kabinTinggi, 0.18, putih, 1.32, dekY + kabinTinggi / 2, kabinLebar / 2, kulit);
  box(1.05, 0.35, 0.18, putih, 0.55, dekY + kabinTinggi - 0.17, kabinLebar / 2, kulit);
  for (let i = 0; i < 4; i++) {
    jendelaBulat(kulit, -2.8 + i * 1.15, dekY + 1.65, kabinLebar / 2 + 0.1, 0.24, 1);
    jendelaBulat(root, -2.8 + i * 1.15, dekY + 1.65, -(kabinLebar / 2 + 0.1), 0.24, -1);
  }
  // pintu kabin berengsel (dipegang gagangnya)
  const pintuKabin = makePintu({
    lebar: 1.0, tinggi: 2.2, jenis: "kapal",
    warna: "#3a7ab0", aksen, arahBuka: -1, sudutMaks: 1.85, handleY: 1.08,
  });
  pintuKabin.pivot.position.set(0.05, dekY + 0.07, kabinLebar / 2);
  root.add(pintuKabin.pivot);
  pintu.push(pintuKabin);
  // cerobong + tiang + bendera kecil
  const cerobong = cyl(0.42, 0.5, 1.7, catAksen, -2.4, dekY + kabinTinggi + 0.95, 0, root, 20);
  void cerobong;
  cyl(0.44, 0.44, 0.35, gelap(), -2.4, dekY + kabinTinggi + 1.72, 0, root, 20);
  cyl(0.05, 0.07, 3.4, mat("#8a6a4a", 0.7), 3.9, dekY + 1.7, 0, root, 10);
  const bendera = box(0.85, 0.5, 0.03, mat("#e88bb0", 0.85), 3.45, dekY + 3.15, 0, root);
  bendera.rotation.y = 0.3;
  // pagar dek keliling + pelampung cincin
  pagar(root, V3(-5.1, dekY + 0.1, 1.68), V3(-4.75, dekY + 0.1, 1.68)); // celah tangga naik
  pagar(root, V3(-3.65, dekY + 0.1, 1.68), V3(-0.08, dekY + 0.1, 1.68));
  pagar(root, V3(1.18, dekY + 0.1, 1.68), V3(4.9, dekY + 0.1, 1.68)); // celah pintu kabin
  pagar(root, V3(-5.1, dekY + 0.1, -1.68), V3(4.9, dekY + 0.1, -1.68));
  pagar(root, V3(4.9, dekY + 0.1, 1.68), V3(5.7, dekY + 0.1, 0));
  pagar(root, V3(4.9, dekY + 0.1, -1.68), V3(5.7, dekY + 0.1, 0));
  pagar(root, V3(-5.1, dekY + 0.1, 1.68), V3(-5.1, dekY + 0.1, -1.68));
  [-2.5, 2.8].forEach((x) => {
    const ring = mesh(new THREE.TorusGeometry(0.34, 0.11, 10, 24), mat("#ffffff", 0.6), x, dekY + 1.0, 1.72, root);
    void ring;
    [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) =>
      box(0.2, 0.24, 0.24, mat("#e88a5a", 0.65), x + Math.cos(a) * 0.34, dekY + 1.0 + Math.sin(a) * 0.34, 1.72, root));
  });
  // tangga naik dari dermaga ke dek (sisi kamera, belakang)
  const tangga = makeTanggaNaik(dekY, 1.15, "#e8eef4");
  tangga.grup.position.set(-4.2, 0, 2.85);
  tangga.grup.rotation.y = Math.PI / 2;
  root.add(tangga.grup);
  // kursi dek santai menghadap laut (+Z)
  [-3.9, -2.9].forEach((x) => {
    const k = makeKursiKendaraan("#e8f0f4", "#7ab0d8", 0.8);
    k.position.set(x, dekY + 0.09, 1.05);
    k.rotation.y = -Math.PI / 2; // hadap +Z
    root.add(k);
    kursi.push({ duduk: V3(x, dekY + 0.73, 1.05), lantaiY: dekY + 0.09, hadap: 0, skala: 0.66, peran: "penumpang" });
  });

  // ---------- INTERIOR KABIN: tempat tidur + meja + restoran ----------
  const interior = new THREE.Group();
  root.add(interior);
  box(4.9, 0.08, 2.9, mat("#a87a52", 0.9), -0.9, dekY + 0.13, 0, interior);
  // tempat tidur rapi dengan selimut + bantal
  const bed = new THREE.Group();
  bed.position.set(-2.55, dekY + 0.17, -0.75);
  interior.add(bed);
  box(2.1, 0.32, 1.15, mat("#7a5a3e", 0.8), 0, 0.16, 0, bed);
  box(2.0, 0.22, 1.05, mat("#ffffff", 0.95), 0, 0.43, 0, bed);
  box(1.35, 0.14, 1.08, mat("#7ab0d8", 0.95), 0.3, 0.52, 0, bed);
  box(0.5, 0.16, 0.7, mat("#ffffff", 0.95), -0.72, 0.56, 0, bed);
  box(0.12, 0.95, 1.15, mat("#7a5a3e", 0.8), -1.05, 0.48, 0, bed);
  kursi.push({ duduk: V3(-2.1, dekY + 0.82, -0.75), lantaiY: dekY + 0.17, hadap: 0, skala: 0.64, peran: "penumpang" });
  // meja kecil + lampu + jendela bulat dari dalam
  box(0.8, 0.07, 0.6, mat("#96603e", 0.7), -2.6, dekY + 0.95, 0.75, interior);
  box(0.08, 0.78, 0.08, mat("#7a4a30", 0.7), -2.6, dekY + 0.55, 0.75, interior);
  cyl(0.05, 0.09, 0.3, logam(), -2.85, dekY + 1.14, 0.75, interior, 10);
  mesh(new THREE.ConeGeometry(0.19, 0.24, 16), mat("#ffe9b8", 0.6, "#ffdf9a", 0.9), -2.85, dekY + 1.38, 0.75, interior);
  jendelaBulat(interior, -2.6, dekY + 1.65, -(kabinLebar / 2 - 0.12), 0.26, -1);
  // restoran kapal: meja bundar + kursi + taplak
  [[-0.7, -0.8], [0.75, -0.85]].forEach(([x, z]) => {
    cyl(0.55, 0.55, 0.07, mat("#ffffff", 0.85), x, dekY + 0.98, z, interior, 22);
    cyl(0.07, 0.09, 0.82, mat("#7a4a30", 0.7), x, dekY + 0.55, z, interior, 10);
    sph(0.13, mat("#e88bb0", 0.7), x, dekY + 1.1, z, interior, 10);
    [-0.85, 0.85].forEach((dz) => {
      const k = makeKursiKendaraan("#96603e", "#c8a878", 0.66);
      k.position.set(x, dekY + 0.17, z + dz);
      k.rotation.y = dz > 0 ? Math.PI / 2 : -Math.PI / 2;
      interior.add(k);
      kursi.push({
        duduk: V3(x, dekY + 0.81, z + dz), lantaiY: dekY + 0.17,
        hadap: dz > 0 ? Math.PI : 0, skala: 0.64, peran: "penumpang",
      });
    });
  });
  // tangga interior ke dek atas (di belakang kabin)
  const tanggaDalam = makeTanggaNaik(kabinTinggi, 0.95, "#c8a878");
  tanggaDalam.grup.position.set(-4.35, dekY + 0.09, 0);
  tanggaDalam.grup.rotation.y = Math.PI / 2;
  root.add(tanggaDalam.grup);
  // anjungan nakhoda di dek depan: roda kemudi kapal
  const anjungan = new THREE.Group();
  anjungan.position.set(3.1, dekY + 0.09, 0.55);
  root.add(anjungan);
  box(0.5, 1.05, 1.1, mat("#7a5a3e", 0.75), 0.25, 0.52, 0, anjungan);
  const rodaKemudi = new THREE.Group();
  rodaKemudi.position.set(-0.05, 1.25, 0);
  rodaKemudi.rotation.z = 0.35;
  anjungan.add(rodaKemudi);
  const ringKemudi = mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 28), mat("#96603e", 0.65), 0, 0, 0, rodaKemudi);
  ringKemudi.rotation.y = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const jari = cyl(0.03, 0.03, 1.05, mat("#96603e", 0.65), 0, 0, 0, rodaKemudi, 8);
    jari.rotation.x = (i * Math.PI) / 4;
  }
  const gripKemudi: THREE.Object3D[] = [-0.4, 0.4].map((dz) => {
    const a = new THREE.Object3D();
    a.position.set(0, 0.12, dz);
    rodaKemudi.add(a);
    return a;
  });
  const kursiNakhoda = makeKursiKendaraan("#33404e", "#5a6a7e", 0.72);
  kursiNakhoda.position.set(2.35, dekY + 0.09, 0.55);
  root.add(kursiNakhoda);
  kursi.unshift({ duduk: V3(2.35, dekY + 0.73, 0.55), lantaiY: dekY + 0.09, hadap: Math.PI / 2, skala: 0.66, peran: "nakhoda" });

  return {
    root, nama: "Kapal", pintu, kursi, roda: [],
    setirGrip: [gripKemudi[0], gripKemudi[1]], setirGrup: rodaKemudi,
    pegangan: [V3(3.9, dekY + 1.05, 1.68), V3(-4.2, dekY + 0.6, 2.6)],
    panjang: 11.5,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t) => {
      void jarak;
      root.position.y = Math.sin(t * 1.1) * 0.05 * (0.4 + kecepatan);
      root.rotation.x = Math.sin(t * 0.9) * 0.012 * (0.4 + kecepatan);
      rodaKemudi.rotation.x = Math.sin(t * 0.5) * 0.3 * kecepatan;
      bendera.rotation.y = 0.3 + Math.sin(t * 3.2) * 0.18;
    },
  };
}

// ============================================================
// MOBIL sedan/MPV/pickup/van — pintu berengsel semua sisi,
// interior jok/dashboard/setang/layar/spion/sabuk/AC
// ============================================================
export type JenisMobil = "sedan" | "mpv" | "pickup" | "van";
export const WARNA_MOBIL = ["#4a7ab8", "#e8e4da", "#7ab0a0", "#c88a6a", "#8a6ab8", "#5a9a6a", "#d8b45a", "#96a8b8"];

export function makeMobil(jenis: JenisMobil = "sedan", warna = "#4a7ab8"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group(); // pintu+pilar sisi kamera (cutaway)
  root.add(kulit);
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const roda: THREE.Group[] = [];
  const rodaDepan: THREE.Group[] = [];
  const cat = catMat(warna);
  const tinggiAtap = jenis === "sedan" ? 2.22 : jenis === "mpv" ? 2.3 : jenis === "van" ? 2.55 : 2.15;
  const panjangBodi = jenis === "van" ? 5.1 : jenis === "mpv" ? 4.95 : 4.75;
  const lebarBodi = 1.95;
  const lantaiY = 0.42;

  // bodi bawah + kap + bagasi/bak
  const profilBodi: [number, number][] = jenis === "van"
    ? [[-2.55, 0.35], [2.35, 0.35], [2.55, 0.75], [2.45, 1.25], [1.9, 1.35], [-2.55, 1.35]]
    : [[-panjangBodi / 2, 0.35], [panjangBodi / 2 - 0.15, 0.35], [panjangBodi / 2 + 0.08, 0.72],
       [panjangBodi / 2 - 0.25, 1.12], [1.15, 1.24], [-1.5, 1.24], [-panjangBodi / 2, 1.05]];
  const bentuk = new THREE.Shape(profilBodi.map(([x, y]) => new THREE.Vector2(x, y)));
  const bodiGeo = new THREE.ExtrudeGeometry(bentuk,
    { depth: lebarBodi - 0.24, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 2 });
  bodiGeo.translate(0, 0, -(lebarBodi - 0.24) / 2);
  mesh(bodiGeo, cat, 0, 0, 0, root);
  box(panjangBodi * 0.92, 0.1, lebarBodi * 0.9, gelap(), 0, 0.34, 0, root); // lantai bawah
  // lampu, gril, bemper
  [-0.62, 0.62].forEach((z) => {
    sph(0.14, mat("#fff3cf", 0.2, "#ffe9a8", 1.3), panjangBodi / 2 + 0.02, 0.88, z, root, 12).scale.x = 0.55;
    box(0.06, 0.15, 0.42, mat("#c85a5a", 0.4, "#a83a3a", 0.6), -panjangBodi / 2 - 0.03, 0.92, z, root);
  });
  box(0.07, 0.3, 1.15, gelap(), panjangBodi / 2 + 0.05, 0.62, 0, root);
  box(0.16, 0.24, lebarBodi * 0.96, mat("#3a3f48", 0.6), panjangBodi / 2 + 0.02, 0.4, 0, root);
  box(0.16, 0.24, lebarBodi * 0.96, mat("#3a3f48", 0.6), -panjangBodi / 2 - 0.02, 0.4, 0, root);

  // kabin: pilar + atap + kaca depan/belakang
  const kabinX0 = jenis === "pickup" ? -0.55 : jenis === "van" ? -2.45 : -1.55;
  const kabinX1 = jenis === "van" ? 2.0 : 1.25;
  const atap = box(kabinX1 - kabinX0 + 0.35, 0.13, lebarBodi * 0.94, cat,
    (kabinX0 + kabinX1) / 2, tinggiAtap, 0, kulit);
  void atap;
  box(kabinX1 - kabinX0, 0.05, lebarBodi * 0.8, mat("#f0e8d8", 0.95),
    (kabinX0 + kabinX1) / 2, tinggiAtap - 0.09, 0, kulit); // plafon dalam
  const kacaDepan = box(0.05, tinggiAtap - 1.18, lebarBodi * 0.84, kacaMat("#a8d8f0", 0.5),
    kabinX1 + 0.22, (tinggiAtap + 1.24) / 2, 0, root);
  kacaDepan.rotation.z = jenis === "van" ? -0.28 : -0.55;
  if (jenis !== "pickup") {
    const kacaBelakang = box(0.05, tinggiAtap - 1.25, lebarBodi * 0.8, kacaMat("#a8d8f0", 0.5),
      kabinX0 - 0.18, (tinggiAtap + 1.24) / 2, 0, root);
    kacaBelakang.rotation.z = jenis === "van" ? 0.06 : 0.5;
  } else {
    box(0.08, tinggiAtap - 1.2, lebarBodi * 0.9, cat, kabinX0 - 0.05, (tinggiAtap + 1.2) / 2, 0, root);
    box(0.05, 0.55, 1.2, kacaMat("#a8d8f0", 0.55), kabinX0 - 0.1, tinggiAtap - 0.45, 0, root);
    // bak pickup terbuka + muatan kotak
    box(1.75, 0.55, 0.09, cat, -1.55, 1.32, lebarBodi / 2 - 0.05, root);
    box(1.75, 0.55, 0.09, cat, -1.55, 1.32, -(lebarBodi / 2 - 0.05), root);
    box(0.09, 0.55, lebarBodi, cat, -2.42, 1.32, 0, root);
    box(0.7, 0.55, 0.7, mat("#c8a06a", 0.9), -1.85, 1.32, -0.4, root);
    box(0.55, 0.42, 0.55, mat("#7ab0a0", 0.85), -1.7, 1.26, 0.45, root);
  }
  // pilar sudut kabin
  [[kabinX1, 1], [kabinX1, -1], [kabinX0, 1], [kabinX0, -1]].forEach(([x, s]) => {
    const pilar = box(0.11, tinggiAtap - 1.18, 0.11, cat, x, (tinggiAtap + 1.2) / 2, s * (lebarBodi / 2 - 0.08), s > 0 ? kulit : root);
    pilar.rotation.z = x > 0 ? -0.32 : 0.28;
  });

  // pintu mobil berengsel: depan+belakang kedua sisi (van: geser)
  const buatPintuMobil = (xEngsel: number, lebarP: number, sisi: 1 | -1, geser = false) => {
    const p = makePintu({
      lebar: lebarP, tinggi: tinggiAtap - 0.42, jenis: geser ? "geser" : "mobil",
      warna, aksen: "#c8ccd6", arahBuka: sisi > 0 ? 1 : -1,
      sudutMaks: 1.15, handleY: 0.95,
    });
    p.pivot.position.set(xEngsel, 0.42, sisi * (lebarBodi / 2 - 0.02));
    p.pivot.rotation.y = Math.PI; // daun menutup ke -X (engsel di depan)
    (sisi > 0 ? kulit : root).add(p.pivot);
    pintu.push(p);
    return p;
  };
  if (jenis === "van") {
    buatPintuMobil(1.95, 1.05, 1); buatPintuMobil(1.95, 1.05, -1);
    buatPintuMobil(0.75, 1.35, 1, true); // pintu geser samping kamera
    box(1.5, tinggiAtap - 1.35, 0.06, kacaMat("#a8d8f0", 0.5), -1.6, (tinggiAtap + 1.3) / 2, lebarBodi / 2 - 0.03, kulit);
    box(1.5, tinggiAtap - 1.35, 0.06, kacaMat("#a8d8f0", 0.5), -1.6, (tinggiAtap + 1.3) / 2, -(lebarBodi / 2 - 0.03), root);
  } else if (jenis === "pickup") {
    buatPintuMobil(1.2, 1.55, 1); buatPintuMobil(1.2, 1.55, -1);
  } else {
    buatPintuMobil(1.2, 1.3, 1); buatPintuMobil(1.2, 1.3, -1);
    buatPintuMobil(-0.18, 1.25, 1); buatPintuMobil(-0.18, 1.25, -1);
  }
  // spion samping menempel di pintu depan
  [1, -1].forEach((s) => {
    tube([[1.28, 1.62, s * (lebarBodi / 2)], [1.34, 1.7, s * (lebarBodi / 2 + 0.22)]], 0.03, gelap(), s > 0 ? kulit : root, 3);
    box(0.07, 0.24, 0.34, cat, 1.34, 1.7, s * (lebarBodi / 2 + 0.3), s > 0 ? kulit : root);
    box(0.03, 0.19, 0.28, logam(), 1.3, 1.7, s * (lebarBodi / 2 + 0.3), s > 0 ? kulit : root);
  });

  // ---------- INTERIOR MOBIL ----------
  const interior = new THREE.Group();
  root.add(interior);
  box(kabinX1 - kabinX0 + 0.6, 0.07, lebarBodi * 0.88, mat("#4a4238", 0.95),
    (kabinX0 + kabinX1) / 2, lantaiY, 0, interior);
  // dashboard + layar + AC + spion tengah
  const dash = box(0.55, 0.42, lebarBodi * 0.88, mat("#3a3f48", 0.7), 1.42, 1.18, 0, interior);
  dash.rotation.z = -0.12;
  box(0.06, 0.34, 0.55, mat("#2a7ab8", 0.25, "#3a9ad8", 1.1), 1.22, 1.32, 0, interior).rotation.z = -0.12;
  [-0.62, -0.2, 0.2, 0.62].forEach((z) =>
    box(0.05, 0.11, 0.3, gelap(), 1.18, 1.16, z, interior)); // kisi AC
  box(0.9, 0.32, 0.42, mat("#33383f", 0.75), 0.72, 0.78, 0, interior); // konsol
  tube([[0.95, 0.9, 0], [0.88, 1.12, 0]], 0.03, gelap(), interior, 3); // tuas gigi
  sph(0.055, gelap(), 0.88, 1.14, 0, interior, 10);
  box(0.05, 0.2, 0.62, gelap(), 1.52, tinggiAtap - 0.32, 0, interior); // spion tengah
  box(0.03, 0.16, 0.56, logam(), 1.49, tinggiAtap - 0.32, 0, interior);
  // setang/setir sopir (kanan, sisi kamera) + grip anchor
  const setirGrup = new THREE.Group();
  setirGrup.position.set(1.02, 1.22, 0.48);
  setirGrup.rotation.z = -0.42;
  interior.add(setirGrup);
  tube([[0, 0, 0], [0.42, 0.1, 0]], 0.045, gelap(), setirGrup, 3);
  const lingkar = mesh(new THREE.TorusGeometry(0.34, 0.045, 10, 30), gelap(), 0, 0, 0, setirGrup);
  lingkar.rotation.y = Math.PI / 2;
  box(0.07, 0.16, 0.5, gelap(), 0, 0, 0, setirGrup);
  sph(0.09, mat("#4a505c", 0.6), -0.03, 0, 0, setirGrup, 12);
  const gripSetir: THREE.Object3D[] = [-0.33, 0.33].map((dz) => {
    const a = new THREE.Object3D();
    a.position.set(0, 0.1, dz);
    setirGrup.add(a);
    return a;
  });
  // jok depan dua + bangku belakang (sesuai jenis)
  const jokDepanX = 0.28;
  [0.48, -0.48].forEach((z, i) => {
    const k = makeKursiKendaraan("#5a4a3e", "#8a7258", 0.8);
    k.position.set(jokDepanX, lantaiY + 0.04, z);
    interior.add(k);
    kursi.push({
      duduk: V3(jokDepanX, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04,
      hadap: Math.PI / 2, skala: 0.68, peran: i === 0 ? "sopir" : "penumpang",
    });
  });
  if (jenis !== "pickup") {
    const barisBelakang = jenis === "van" ? [-0.85, -1.95] : [-1.0];
    barisBelakang.forEach((x) => {
      const bangku = makeBangku("#5a4a3e", 1.6);
      bangku.position.set(x, lantaiY + 0.04, 0);
      interior.add(bangku);
      [0.45, -0.45].forEach((z) => kursi.push({
        duduk: V3(x, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04,
        hadap: Math.PI / 2, skala: 0.66, peran: "penumpang",
      }));
    });
  }
  // roda: depan bisa belok (grup kemudi), semua berputar
  const pasangRoda = (x: number, z: number, depan: boolean) => {
    const kemudi = new THREE.Group();
    kemudi.position.set(x, 0.42, z);
    root.add(kemudi);
    const w = rodaKendaraan(0.42, 0.32);
    kemudi.add(w);
    roda.push(w);
    if (depan) rodaDepan.push(kemudi);
    // lengkung roda
    const lengkung = mesh(new THREE.TorusGeometry(0.52, 0.09, 8, 20, Math.PI), cat, x, 0.46, z * 1.02, root);
    lengkung.rotation.y = 0;
    void lengkung;
  };
  pasangRoda(1.62, lebarBodi / 2 - 0.12, true);
  pasangRoda(1.62, -(lebarBodi / 2 - 0.12), true);
  pasangRoda(-1.62, lebarBodi / 2 - 0.12, false);
  pasangRoda(-1.62, -(lebarBodi / 2 - 0.12), false);

  return {
    root, nama: `Mobil ${jenis}`, pintu, kursi, roda,
    setirGrip: [gripSetir[0], gripSetir[1]], setirGrup,
    pegangan: [V3(1.2, 1.55, lebarBodi / 2 + 0.15)],
    panjang: panjangBodi + 0.4,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.42));
      rodaDepan.forEach((g) => (g.rotation.y = -belok * 0.42));
      setirGrup.rotation.x = -belok * 1.5;
      root.position.y = Math.sin(t * 17) * 0.008 * kecepatan;
      root.rotation.x = belok * 0.03 * kecepatan;
    },
  };
}

// ============================================================
// BUS — kursi penumpang berderet, pegangan gantung, pintu lipat
// ============================================================
export function makeBus(warna = "#3a9a8a", aksen = "#e8f0f4"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group();
  root.add(kulit);
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const roda: THREE.Group[] = [];
  const rodaDepan: THREE.Group[] = [];
  const cat = catMat(warna), catAksen = catMat(aksen);
  const P = 9.4, L = 2.55, T = 3.35, lantaiY = 0.62; // bus muat 20 penumpang + sopir

  box(P, 1.15, L, cat, 0, 1.05, 0, root); // bodi bawah
  box(P, 0.34, L + 0.04, catAksen, 0, 0.62, 0, root); // garis bawah
  box(P + 0.1, 0.16, L + 0.06, catAksen, 0, T, 0, kulit); // atap
  box(P, 0.4, L, cat, 0, T - 0.28, 0, kulit); // panel atas jendela (sisi kamera ikut cutaway)
  box(0.18, T - 0.5, L, cat, P / 2, (T + 0.5) / 2, 0, root); // muka
  box(0.18, T - 0.5, L, cat, -P / 2, (T + 0.5) / 2, 0, root); // belakang
  // kaca depan besar + lampu + gril
  box(0.06, 1.25, L * 0.86, kacaMat("#a8d8f0", 0.55), P / 2 + 0.08, 2.45, 0, root);
  [-0.85, 0.85].forEach((z) => {
    sph(0.17, mat("#fff3cf", 0.2, "#ffe9a8", 1.3), P / 2 + 0.1, 1.05, z, root, 12).scale.x = 0.5;
    box(0.06, 0.34, 0.3, mat("#c85a5a", 0.4, "#a83a3a", 0.6), -P / 2 - 0.08, 1.25, z, root);
  });
  box(0.07, 0.4, 1.4, gelap(), P / 2 + 0.1, 0.78, 0, root);
  // jendela samping berderet (sisi kamera di kulit, celah pintu depan)
  for (let i = 0; i < 6; i++) {
    const x = 2.2 - i * 1.18;
    box(1.0, 1.05, 0.06, kacaMat("#a8d8f0", 0.55), x, 2.42, L / 2 + 0.01, kulit);
    box(1.0, 1.05, 0.06, kacaMat("#a8d8f0", 0.55), x, 2.42, -(L / 2 + 0.01), root);
    box(0.14, 1.15, 0.09, cat, x + 0.57, 2.42, L / 2, kulit);
    box(0.14, 1.15, 0.09, cat, x + 0.57, 2.42, -L / 2, root);
  }
  box(1.15, 1.05, 0.06, kacaMat("#a8d8f0", 0.55), -3.35, 2.42, L / 2 + 0.01, kulit);
  box(1.15, 1.05, 0.06, kacaMat("#a8d8f0", 0.55), -3.35, 2.42, -(L / 2 + 0.01), root);
  // pintu lipat depan sisi kamera + tangga naik
  const pintuBus = makePintu({
    lebar: 1.15, tinggi: 2.45, jenis: "lipat",
    warna: aksen, aksen: warna, arahBuka: 1, handleY: 1.15,
  });
  pintuBus.pivot.position.set(4.62, 0.5, L / 2);
  pintuBus.pivot.rotation.y = Math.PI;
  root.add(pintuBus.pivot);
  pintu.push(pintuBus);
  [0.18, 0.4].forEach((y, i) =>
    box(0.95, 0.09, 0.42, gelap(), 4.0, y, L / 2 + 0.12 - i * 0.1, root));
  tube([[4.5, 0.55, L / 2 + 0.28], [4.5, 1.9, L / 2 + 0.28]], 0.035, logam(), root, 3);

  // ---------- INTERIOR BUS ----------
  const interior = new THREE.Group();
  root.add(interior);
  box(P - 0.3, 0.08, L - 0.25, mat("#5a6a72", 0.95), 0, lantaiY, 0, interior);
  box(P - 0.3, 0.04, 0.66, mat("#35708a", 0.95), 0, lantaiY + 0.05, 0, interior); // lorong
  // rel pegangan gantung + tali gantungan
  const pegangan: THREE.Vector3[] = [];
  tube([[2.9, 2.95, 0], [-3.4, 2.95, 0]], 0.035, logam(), interior, 2);
  for (let i = 0; i < 7; i++) {
    const x = 2.5 - i * 0.95;
    tube([[x, 2.95, 0], [x, 2.62, 0]], 0.02, gelap(), interior, 2);
    const gantung = mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 18), mat("#e8b45a", 0.6), x, 2.5, 0, interior);
    void gantung;
    pegangan.push(V3(x, 2.42, 0));
  }
  // kursi penumpang 2+2 LIMA baris = 20 penumpang duduk
  for (let baris = 0; baris < 5; baris++) {
    const x = 2.1 - baris * 1.28;
    [-0.88, -0.32, 0.32, 0.88].forEach((z) => {
      const k = makeKursiKendaraan("#35708a", "#8ac8d8", 0.52);
      k.position.set(x, lantaiY + 0.04, z);
      interior.add(k);
      kursi.push({
        duduk: V3(x, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04,
        hadap: Math.PI / 2, skala: 0.64, peran: "penumpang",
      });
    });
  }
  const bangkuBelakang = makeBangku("#35708a", 2.1);
  bangkuBelakang.position.set(-4.15, lantaiY + 0.04, 0);
  interior.add(bangkuBelakang); // bangku cadangan, kapasitas terdaftar 20
  // sopir + setir + dashboard + kotak tarif
  const kursiSopir = makeKursiKendaraan("#33404e", "#5a6a7e", 0.72);
  kursiSopir.position.set(3.85, lantaiY + 0.04, 0.72);
  interior.add(kursiSopir);
  kursi.unshift({ duduk: V3(3.85, lantaiY + 0.68, 0.72), lantaiY: lantaiY + 0.04, hadap: Math.PI / 2, skala: 0.66, peran: "sopir" });
  box(0.55, 0.5, 2.2, mat("#3a3f48", 0.7), 4.45, 1.45, 0, interior);
  box(0.4, 0.85, 0.45, mat("#e8b45a", 0.65), 4.15, 1.05, -0.15, interior); // kotak tarif
  const setirGrup = new THREE.Group();
  setirGrup.position.set(4.22, 1.62, 0.72);
  setirGrup.rotation.z = -0.5;
  interior.add(setirGrup);
  const lingkar = mesh(new THREE.TorusGeometry(0.36, 0.045, 10, 30), gelap(), 0, 0, 0, setirGrup);
  lingkar.rotation.y = Math.PI / 2;
  box(0.07, 0.15, 0.55, gelap(), 0, 0, 0, setirGrup);
  const gripSetir: THREE.Object3D[] = [-0.34, 0.34].map((dz) => {
    const a = new THREE.Object3D();
    a.position.set(0, 0.1, dz);
    setirGrup.add(a);
    return a;
  });
  const pasangRoda = (x: number, z: number, depan: boolean) => {
    const kemudi = new THREE.Group();
    kemudi.position.set(x, 0.52, z);
    root.add(kemudi);
    const w = rodaKendaraan(0.52, 0.38);
    kemudi.add(w);
    roda.push(w);
    if (depan) rodaDepan.push(kemudi);
  };
  pasangRoda(3.4, L / 2 - 0.15, true); pasangRoda(3.4, -(L / 2 - 0.15), true);
  pasangRoda(-3.4, L / 2 - 0.15, false); pasangRoda(-3.4, -(L / 2 - 0.15), false);

  return {
    root, nama: "Bus", pintu, kursi, roda,
    setirGrip: [gripSetir[0], gripSetir[1]], setirGrup, pegangan,
    panjang: P + 0.4,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.52));
      rodaDepan.forEach((g) => (g.rotation.y = -belok * 0.38));
      setirGrup.rotation.x = -belok * 1.4;
      root.position.y = Math.sin(t * 13) * 0.01 * kecepatan;
      root.rotation.x = belok * 0.025 * kecepatan;
    },
  };
}

// ============================================================
// KERETA — lokomotif + gerbong, pintu geser, kursi berhadapan,
// jendela besar, rak bagasi, lorong, rel
// ============================================================
export function makeRel(panjangRel = 26) {
  const g = new THREE.Group();
  [-0.75, 0.75].forEach((z) =>
    box(panjangRel, 0.14, 0.12, logam(), 0, 0.22, z, g));
  const n = Math.floor(panjangRel / 0.85);
  for (let i = 0; i < n; i++)
    box(0.34, 0.1, 2.3, mat("#6a5138", 0.95), -panjangRel / 2 + 0.5 + i * 0.85, 0.08, 0, g);
  box(panjangRel, 0.06, 3.1, mat("#8a8578", 0.98), 0, 0.01, 0, g);
  return g;
}

export function makeKereta(warna = "#3a7ab0", aksen = "#e8eef4", jumlahGerbong = 8): Kendaraan { // total 8 gerbong x 30 = 240 penumpang + masinis
  const root = new THREE.Group();
  const kulit = new THREE.Group();
  root.add(kulit);
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const roda: THREE.Group[] = [];
  const cat = catMat(warna), catAksen = catMat(aksen);
  const lantaiY = 1.05, L = 2.7, T = 3.55;

  const bogie = (x: number, parent: THREE.Object3D = root) => {
    box(1.9, 0.32, 2.0, gelap(), x, 0.55, 0, parent);
    [-0.62, 0.62].forEach((dx) => [-0.75, 0.75].forEach((z) => {
      const w = rodaKendaraan(0.4, 0.18, "#5a606c");
      w.position.set(x + dx, 0.4, z);
      parent.add(w);
      roda.push(w);
    }));
  };
  const bagianRangkaian: { grup: THREE.Group; jarak: number }[] = [];
  const kulitGerbong: THREE.Group[] = [];
  for (let gi = 0; gi < jumlahGerbong; gi++) {
    const ox = -gi * 13.1;
    const gerbong = new THREE.Group();
    gerbong.position.x = ox;
    root.add(gerbong);
    const kulitG = new THREE.Group();
    gerbong.add(kulitG);
    kulitGerbong.push(kulitG);
    bagianRangkaian.push({ grup: gerbong, jarak: -ox });
    const posisiKursiGerbong: [number, number, number][] = [];
    // ---- gerbong penumpang x -4.4..4.4 ----
    box(12.4, 0.95, L, cat, 0, 1.5, 0, gerbong); // bodi bawah
    box(12.4, 0.3, L + 0.04, catAksen, 0, 1.12, 0, gerbong);
    box(12.4, 0.38, L + 0.15, catAksen, 0, T - 0.32, 0, kulitG); // atap gerbong
    box(12.4, 0.55, L, cat, 0, T - 0.55, 0, kulitG); // panel atas sisi kamera
    box(0.16, T - 1.0, L, cat, 4.4, (T + 1.0) / 2, 0, gerbong);
    box(0.16, T - 1.0, L, cat, -4.4, (T + 1.0) / 2, 0, gerbong);
    // jendela besar berderet + pilar
    for (let i = 0; i < 9; i++) {
      const x = 4.7 - i * 1.16;
      box(0.95, 1.1, 0.06, kacaMat("#bfe4f8", 0.6), x, 2.5, L / 2 + 0.01, kulitG);
      box(0.95, 1.1, 0.06, kacaMat("#bfe4f8", 0.6), x, 2.5, -(L / 2 + 0.01), gerbong);
      box(0.16, 1.2, 0.09, cat, x + 0.56, 2.5, L / 2, kulitG);
      box(0.16, 1.2, 0.09, cat, x + 0.56, 2.5, -L / 2, gerbong);
    }
    // pintu geser kedua ujung sisi kamera + seberang
    [5.55, -5.55].forEach((x) => {
      [1, -1].forEach((s) => {
        const p = makePintu({
          lebar: 1.05, tinggi: 2.3, jenis: "geser",
          warna: aksen, aksen: warna, handleY: 1.15,
        });
        p.pivot.position.set(x - 0.52, lantaiY, s * (L / 2 + 0.04));
        if (s < 0) p.pivot.rotation.y = Math.PI;
        gerbong.add(p.pivot);
        pintu.push(p);
      });
      // tangga naik peron
      [0.35, 0.68].forEach((y) => box(1.0, 0.09, 0.4, gelap(), x, y, L / 2 + 0.22, gerbong));
    });
    bogie(4.7, gerbong); bogie(-4.7, gerbong);
    // sambungan ke lokomotif
    box(0.9, 0.24, 0.5, gelap(), 6.55, 0.95, 0, gerbong);

    // ---------- INTERIOR GERBONG ----------
    const interiorG = new THREE.Group();
    gerbong.add(interiorG);
    box(12.2, 0.08, L - 0.25, mat("#6a7a86", 0.95), 0, lantaiY, 0, interiorG);
    box(12.2, 0.04, 0.7, mat("#2e5a8a", 0.95), 0, lantaiY + 0.05, 0, interiorG);
    // rak bagasi atas + koper warna-warni + lampu
    [-1, 1].forEach((s) => {
      box(10.8, 0.07, 0.72, logam(), 0, 3.08, s * 0.92, interiorG);
      const warnaKoper = ["#c86a8a", "#5a9a6a", "#e8b45a", "#7ab0d8"];
      for (let i = 0; i < 6; i++)
        box(0.62, 0.42, 0.5, mat(warnaKoper[(i + (s > 0 ? 1 : 0)) % 4], 0.8),
          -4.4 + i * 1.75, 3.33, s * 0.92, interiorG);
      box(10.8, 0.06, 0.2, mat("#fff6dc", 0.3, "#ffedb8", 1.4), 0, 3.32, s * 0.4, interiorG);
    });
    // kursi berhadapan: pasangan hadap depan + hadap belakang + meja
    const pasangan = (xTengah: number) => {
      [-1.02, -0.52, 0.52, 1.02].forEach((z) => {
        posisiKursiGerbong.push([xTengah - 0.75, lantaiY + 0.55, z]);
        kursi.push({ duduk: V3(ox + xTengah - 0.75, lantaiY + 0.68, z), bagian: gerbong, dudukBagian: V3(xTengah - 0.75, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04, hadap: Math.PI / 2, skala: 0.58, peran: "penumpang" });
        posisiKursiGerbong.push([xTengah + 0.75, lantaiY + 0.55, z]);
        kursi.push({ duduk: V3(ox + xTengah + 0.75, lantaiY + 0.68, z), bagian: gerbong, dudukBagian: V3(xTengah + 0.75, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04, hadap: -Math.PI / 2, skala: 0.58, peran: "penumpang" });
      });
      [-0.77, 0.77].forEach((z) => {
        box(0.85, 0.06, 0.95, mat("#e8eef4", 0.6), xTengah, lantaiY + 0.82, z, interiorG);
        box(0.08, 0.78, 0.08, gelap(), xTengah, lantaiY + 0.42, z, interiorG);
      });
    };
    pasangan(3.6); pasangan(0); pasangan(-3.6); // 3 kelompok x 8 = 24
    // bangku ujung 6 kursi = total 30 penumpang per gerbong
    for (let i = 0; i < 6; i++) {
      const z = -1.1 + i * 0.44;
      posisiKursiGerbong.push([-5.55, lantaiY + 0.55, z]);
      kursi.push({ duduk: V3(ox - 5.55, lantaiY + 0.68, z), bagian: gerbong, dudukBagian: V3(-5.55, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04, hadap: Math.PI / 2, skala: 0.55, peran: "penumpang" });
    }
    kursiInstanced(gerbong, posisiKursiGerbong, "#2e6a96", 0.46);
  }
  // ---- lokomotif di depan ----
  const loko = new THREE.Group();
  loko.position.set(9.0, 0, 0);
  bagianRangkaian.unshift({ grup: loko, jarak: -9.0 });
  root.add(loko);
  box(4.6, 1.5, L * 0.94, cat, 0, 1.75, 0, loko);
  box(4.6, 0.34, L * 0.98, catAksen, 0, 1.15, 0, loko);
  box(1.7, 1.55, L * 0.9, cat, -0.9, 3.15, 0, loko); // kabin masinis
  box(0.07, 0.85, L * 0.78, kacaMat("#a8d8f0", 0.6), -0.02, 3.42, 0, loko);
  [1, -1].forEach((s) => {
    box(1.3, 0.8, 0.06, kacaMat("#a8d8f0", 0.6), -0.9, 3.42, s * (L * 0.45 + 0.02), loko);
    sph(0.16, mat("#fff3cf", 0.2, "#ffe9a8", 1.5), 2.32, 2.15, s * 0.8, loko, 12).scale.x = 0.5;
  });
  box(1.9, 0.14, L * 0.98, catAksen, -0.9, 4.0, 0, loko);
  cyl(0.16, 0.2, 0.55, gelap(), 1.7, 2.75, 0, loko, 14); // cerobong klakson
  const pintuLoko = makePintu({
    lebar: 0.85, tinggi: 1.9, jenis: "mobil",
    warna, aksen: "#c8ccd6", arahBuka: 1, sudutMaks: 1.1, handleY: 0.9,
  });
  pintuLoko.pivot.position.set(-0.25, 1.55, L * 0.46);
  pintuLoko.pivot.rotation.y = Math.PI;
  loko.add(pintuLoko.pivot);
  pintu.push(pintuLoko);
  // interior kabin masinis: kursi + tuas kendali + panel
  const kursiMasinis = makeKursiKendaraan("#33404e", "#5a6a7e", 0.72);
  kursiMasinis.position.set(8.1, 2.42, 0.55);
  root.add(kursiMasinis);
  kursi.unshift({ duduk: V3(8.1, 3.1, 0.55), bagian: loko, dudukBagian: V3(-0.9, 3.1, 0.55), lantaiY: 2.46, hadap: Math.PI / 2, skala: 0.64, peran: "masinis" });
  box(0.4, 0.9, 1.9, mat("#2e3642", 0.65), 9.0, 2.95, 0, root);
  tube([[8.75, 3.2, 0.55], [8.6, 3.55, 0.55]], 0.035, gelap(), root, 3);
  sph(0.07, mat("#c85a5a", 0.5), 8.6, 3.58, 0.55, root, 10);
  bogie(1.3, loko); bogie(-1.3, loko);

  root.userData.bagianRangkaian = bagianRangkaian;
  root.userData.kapasitasPenumpang = jumlahGerbong * 30;
  return {
    root, nama: "Kereta", pintu, kursi, roda,
    pegangan: [V3(5.55, 2.5, L / 2 + 0.3), V3(-5.55, 2.5, L / 2 + 0.3)],
    panjang: 17.5 + (jumlahGerbong - 1) * 13.1,
    setCutaway: (k) => { kulit.visible = !k; kulitGerbong.forEach((g) => (g.visible = !k)); },
    update: (jarak, kecepatan, t) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.4));
      root.position.y = Math.abs(Math.sin(jarak * 2.4)) * 0.02 * kecepatan;
      void t;
    },
  };
}

// ============================================================
// TRUK — kabin sopir interior + bak box, pintu berengsel
// ============================================================
export function makeTruk(warna = "#5a9a6a", aksen = "#f2f6fa"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group();
  root.add(kulit);
  const kursi: Kursi[] = [];
  const pintu: Pintu[] = [];
  const roda: THREE.Group[] = [];
  const rodaDepan: THREE.Group[] = [];
  const cat = catMat(warna);
  const lantaiY = 0.95;

  // kabin depan
  box(1.9, 1.15, 2.3, cat, 2.15, 1.35, 0, root);
  box(1.75, 1.25, 2.24, cat, 2.05, 2.55, 0, kulit);
  box(0.07, 1.0, 2.0, kacaMat("#a8d8f0", 0.55), 2.98, 2.62, 0, root).rotation.z = -0.14;
  [1, -1].forEach((s) => {
    sph(0.16, mat("#fff3cf", 0.2, "#ffe9a8", 1.3), 3.12, 1.35, s * 0.82, root, 12).scale.x = 0.5;
    tube([[2.9, 2.9, s * 1.12], [3.0, 3.0, s * 1.38]], 0.03, gelap(), s > 0 ? kulit : root, 3);
    box(0.07, 0.42, 0.26, gelap(), 3.0, 2.95, s * 1.44, s > 0 ? kulit : root);
  });
  box(0.08, 0.5, 1.5, gelap(), 3.12, 0.95, 0, root);
  const pintuTruk = (s: 1 | -1) => {
    const p = makePintu({
      lebar: 1.25, tinggi: 2.15, jenis: "mobil",
      warna, aksen: "#c8ccd6", arahBuka: s > 0 ? 1 : -1, sudutMaks: 1.1, handleY: 1.0,
    });
    p.pivot.position.set(2.85, 0.95, s * 1.14);
    p.pivot.rotation.y = Math.PI;
    (s > 0 ? kulit : root).add(p.pivot);
    pintu.push(p);
  };
  pintuTruk(1); pintuTruk(-1);
  [0.32, 0.62].forEach((y) => box(0.8, 0.08, 0.4, gelap(), 2.2, y, 1.28, root)); // tangga kabin
  // bak box muatan + pintu belakang berengsel ganda
  box(4.6, 2.5, 2.45, catMat(aksen), -1.35, 2.25, 0, root);
  box(4.7, 0.16, 2.55, cat, -1.35, 3.55, 0, root);
  for (let i = 0; i < 5; i++)
    box(0.09, 2.3, 0.06, mat("#c8d2da", 0.7), -3.3 + i * 0.95, 2.25, 1.24, root);
  [1, -1].forEach((s) => {
    const p = makePintu({
      lebar: 1.18, tinggi: 2.4, jenis: "panel",
      warna: aksen, aksen: warna, arahBuka: s > 0 ? 1 : -1, sudutMaks: 1.9, handleY: 1.15,
    });
    p.pivot.position.set(-3.68, 1.05, s * 1.2);
    p.pivot.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2;
    root.add(p.pivot);
    pintu.push(p);
  });
  box(4.6, 0.3, 2.3, gelap(), -0.4, 0.82, 0, root); // sasis
  // interior kabin sopir
  const interior = new THREE.Group();
  root.add(interior);
  box(1.7, 0.08, 2.1, mat("#4a4238", 0.95), 2.05, lantaiY, 0, interior);
  box(0.5, 0.45, 2.05, mat("#3a3f48", 0.7), 2.72, 1.95, 0, interior);
  box(0.06, 0.3, 0.5, mat("#2a7ab8", 0.25, "#3a9ad8", 1.0), 2.5, 2.08, 0, interior);
  [-0.6, 0.6].forEach((z) => box(0.05, 0.11, 0.32, gelap(), 2.48, 1.92, z, interior)); // AC
  const setirGrup = new THREE.Group();
  setirGrup.position.set(2.38, 2.0, 0.55);
  setirGrup.rotation.z = -0.55;
  interior.add(setirGrup);
  const lingkar = mesh(new THREE.TorusGeometry(0.37, 0.048, 10, 30), gelap(), 0, 0, 0, setirGrup);
  lingkar.rotation.y = Math.PI / 2;
  box(0.07, 0.16, 0.58, gelap(), 0, 0, 0, setirGrup);
  const gripSetir: THREE.Object3D[] = [-0.35, 0.35].map((dz) => {
    const a = new THREE.Object3D();
    a.position.set(0, 0.1, dz);
    setirGrup.add(a);
    return a;
  });
  [0.55, -0.55].forEach((z, i) => {
    const k = makeKursiKendaraan("#4a4238", "#7a6a55", 0.82);
    k.position.set(1.72, lantaiY + 0.04, z);
    interior.add(k);
    kursi.push({
      duduk: V3(1.72, lantaiY + 0.68, z), lantaiY: lantaiY + 0.04,
      hadap: Math.PI / 2, skala: 0.68, peran: i === 0 ? "sopir" : "penumpang",
    });
  });
  const pasangRoda = (x: number, z: number, depan: boolean) => {
    const kemudi = new THREE.Group();
    kemudi.position.set(x, 0.55, z);
    root.add(kemudi);
    const w = rodaKendaraan(0.55, 0.42);
    kemudi.add(w);
    roda.push(w);
    if (depan) rodaDepan.push(kemudi);
  };
  pasangRoda(2.35, 1.08, true); pasangRoda(2.35, -1.08, true);
  pasangRoda(-2.5, 1.08, false); pasangRoda(-2.5, -1.08, false);
  pasangRoda(-3.55, 1.08, false); pasangRoda(-3.55, -1.08, false);

  return {
    root, nama: "Truk", pintu, kursi, roda,
    setirGrip: [gripSetir[0], gripSetir[1]], setirGrup,
    pegangan: [V3(2.85, 2.2, 1.35)],
    panjang: 7.4,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.55));
      rodaDepan.forEach((g) => (g.rotation.y = -belok * 0.36));
      setirGrup.rotation.x = -belok * 1.4;
      root.position.y = Math.sin(t * 11) * 0.012 * kecepatan;
      root.rotation.x = belok * 0.02 * kecepatan;
    },
  };
}

// ============================================================
// SEPEDA + BECAK + ANGKOT + MOTOR BIRU
// ============================================================
export interface Sepeda extends Kendaraan {
  pedal: [THREE.Object3D, THREE.Object3D];
  setKayuh: (sudut: number) => void;
}

export function makeSepeda(warna = "#3a9a8a"): Sepeda {
  const root = new THREE.Group();
  const cat = catMat(warna);
  const roda: THREE.Group[] = [];
  const buatRodaSepeda = (x: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0.52, 0);
    root.add(g);
    mesh(new THREE.TorusGeometry(0.5, 0.045, 10, 36), gelap(), 0, 0, 0, g);
    for (let i = 0; i < 6; i++) {
      const jari = box(0.96, 0.02, 0.02, logam(), 0, 0, 0, g);
      jari.rotation.z = (i * Math.PI) / 6;
    }
    roda.push(g);
    return g;
  };
  buatRodaSepeda(0.95); buatRodaSepeda(-0.95);
  // rangka segitiga + garpu + setang
  tube([[-0.95, 0.52, 0], [-0.28, 1.28, 0], [0.62, 1.22, 0], [0.95, 0.52, 0]], 0.04, cat, root, 16);
  tube([[-0.28, 1.28, 0], [-0.05, 0.55, 0], [0.62, 1.22, 0]], 0.04, cat, root, 12);
  tube([[-0.95, 0.52, 0], [-0.05, 0.55, 0]], 0.035, cat, root, 4);
  tube([[0.62, 1.22, 0], [0.52, 1.52, 0]], 0.035, logam(), root, 4);
  tube([[0.45, 1.56, -0.42], [0.52, 1.54, 0], [0.45, 1.56, 0.42]], 0.032, logam(), root, 10);
  const grip: THREE.Object3D[] = [-0.42, 0.42].map((dz) => {
    const g = cyl(0.045, 0.045, 0.2, gelap(), 0.45, 1.56, dz, root, 10);
    g.rotation.x = Math.PI / 2;
    const a = new THREE.Object3D();
    a.position.set(0.45, 1.58, dz);
    root.add(a);
    return a;
  });
  sph(0.06, mat("#e8b45a", 0.35, "#d89838", 0.7), 0.52, 1.6, 0.14, root, 10); // bel
  // sadel + keranjang depan
  const sadel = sph(0.24, mat("#5a4028", 0.8), -0.32, 1.36, 0, root, 14);
  sadel.scale.set(1.25, 0.42, 0.95);
  box(0.5, 0.36, 0.62, mat("#c8a06a", 0.9), 0.98, 1.08, 0, root);
  sph(0.14, mat("#e88bb0", 0.8), 0.98, 1.32, 0.12, root, 10);
  sph(0.12, mat("#7ab86a", 0.85), 0.92, 1.3, -0.14, root, 10);
  // pedal berputar
  const crank = new THREE.Group();
  crank.position.set(-0.05, 0.55, 0);
  root.add(crank);
  const pedal: THREE.Object3D[] = [0.16, -0.16].map((dz, i) => {
    const lengan = box(0.05, 0.44, 0.04, logam(), 0, i === 0 ? 0.2 : -0.2, dz, crank);
    void lengan;
    const p = box(0.3, 0.05, 0.16, gelap(), 0, i === 0 ? 0.42 : -0.42, dz * 1.35, crank);
    const a = new THREE.Object3D();
    a.position.copy(p.position).y += 0.06;
    crank.add(a);
    return a;
  });
  let sudutKayuh = 0;
  const setKayuh = (sudut: number) => {
    sudutKayuh = sudut;
    crank.rotation.z = sudut;
  };
  return {
    root, nama: "Sepeda", pintu: [], roda,
    kursi: [{ duduk: V3(-0.32, 1.44, 0), lantaiY: 0.55, hadap: Math.PI / 2, skala: 0.66, peran: "pengayuh" }],
    setirGrip: [grip[0], grip[1]], pegangan: [], panjang: 2.6,
    setCutaway: () => {},
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.52));
      setKayuh(-jarak / 0.42);
      root.rotation.x = belok * 0.14 * kecepatan + Math.sin(t * 2.2) * 0.012 * kecepatan;
      void sudutKayuh;
    },
    pedal: [pedal[0], pedal[1]], setKayuh,
  };
}

/** Pose mengayuh sepeda/becak: duduk di sadel, tangan grip setang
 *  pas, kaki mengikuti pedal berputar tanpa tembus/melayang. */
export function poseKayuh(actor: StudioActor, sepeda: Sepeda, t: number) {
  dudukkan(actor, sepeda, 0, { tangan: "setir" });
  actor.body.rotation.x = 0.16; // condong santai ke setang
  actor.head.rotation.x = -0.12;
  sepeda.root.updateWorldMatrix(true, true);
  poseKaki(actor, 0, sepeda.pedal[1].getWorldPosition(new THREE.Vector3()));
  poseKaki(actor, 1, sepeda.pedal[0].getWorldPosition(new THREE.Vector3()));
  void t;
}

export function makeBecak(warna = "#3a9a8a", aksen = "#e8b45a"): Kendaraan {
  const root = new THREE.Group();
  const kursi: Kursi[] = [];
  const roda: THREE.Group[] = [];
  const cat = catMat(warna);
  // bangku penumpang depan + sandaran + pijakan + kanopi
  const bangku = makeBangku("#96603e", 1.55);
  bangku.position.set(0.95, 0.62, 0);
  bangku.rotation.y = Math.PI; // penumpang menghadap +X depan... bangku asal hadap +X
  bangku.rotation.y = 0;
  root.add(bangku);
  box(0.85, 0.1, 1.6, gelap(), 1.55, 0.42, 0, root); // pijakan kaki penumpang
  box(0.1, 0.75, 1.6, cat, 1.95, 0.85, 0, root); // panel depan
  sph(0.11, mat("#fff3cf", 0.2, "#ffe9a8", 1.2), 2.02, 1.0, 0, root, 12).scale.x = 0.6;
  const kanopiMat = mat(aksen, 0.85);
  box(0.85, 0.07, 1.8, kanopiMat, 0.95, 2.52, 0, root);
  const kanopiDepan = box(0.62, 0.07, 1.8, kanopiMat, 1.62, 2.34, 0, root);
  kanopiDepan.rotation.z = -0.55;
  const kanopiBelakang = box(0.62, 0.07, 1.8, kanopiMat, 0.28, 2.34, 0, root);
  kanopiBelakang.rotation.z = 0.55;
  [-0.8, 0.8].forEach((z) => {
    tube([[0.35, 1.2, z], [0.35, 2.35, z]], 0.03, logam(), root, 3);
    tube([[1.6, 1.2, z], [1.6, 2.2, z]], 0.03, logam(), root, 3);
  });
  kursi.push(
    { duduk: V3(0.95, 1.3, 0.42), lantaiY: 0.47, hadap: Math.PI / 2, skala: 0.64, peran: "penumpang" },
    { duduk: V3(0.95, 1.3, -0.42), lantaiY: 0.47, hadap: Math.PI / 2, skala: 0.64, peran: "penumpang" },
  );
  // bagian sepeda belakang: sadel + setang + pedal pengayuh
  tube([[0.2, 0.75, 0], [-0.85, 0.55, 0], [-0.55, 1.35, 0], [0.2, 0.75, 0]], 0.04, cat, root, 14);
  tube([[0.2, 0.75, 0], [0.05, 1.5, 0]], 0.035, logam(), root, 3);
  tube([[-0.02, 1.56, -0.4], [0.05, 1.54, 0], [-0.02, 1.56, 0.4]], 0.032, logam(), root, 10);
  const grip: THREE.Object3D[] = [-0.4, 0.4].map((dz) => {
    const g = cyl(0.045, 0.045, 0.2, gelap(), -0.02, 1.56, dz, root, 10);
    g.rotation.x = Math.PI / 2;
    const a = new THREE.Object3D();
    a.position.set(-0.02, 1.58, dz);
    root.add(a);
    return a;
  });
  const sadel = sph(0.24, mat("#5a4028", 0.8), -0.58, 1.42, 0, root, 14);
  sadel.scale.set(1.25, 0.42, 0.95);
  kursi.push({ duduk: V3(-0.58, 1.5, 0), lantaiY: 0.55, hadap: Math.PI / 2, skala: 0.66, peran: "pengayuh" });
  const buatRoda = (x: number, z: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0.52, z);
    root.add(g);
    mesh(new THREE.TorusGeometry(0.5, 0.045, 10, 32), gelap(), 0, 0, 0, g);
    for (let i = 0; i < 6; i++) {
      const jari = box(0.96, 0.02, 0.02, logam(), 0, 0, 0, g);
      jari.rotation.z = (i * Math.PI) / 6;
    }
    roda.push(g);
  };
  buatRoda(1.45, 0.95); buatRoda(1.45, -0.95); buatRoda(-0.95, 0);
  return {
    root, nama: "Becak", pintu: [], kursi, roda,
    setirGrip: [grip[0], grip[1]], pegangan: [V3(1.7, 1.35, 0.8), V3(1.7, 1.35, -0.8)],
    panjang: 3.4, setCutaway: () => {},
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.52));
      root.rotation.x = belok * 0.05 * kecepatan;
      root.position.y = Math.sin(t * 9) * 0.008 * kecepatan;
    },
  };
}

export function makeAngkot(warna = "#e8b45a", aksen = "#3a7ab0"): Kendaraan {
  const mobil = makeMobil("van", warna);
  mobil.nama = "Angkot";
  // garis aksen angkot + bangku hadap-hadapan di belakang
  box(4.9, 0.4, 2.02, catMat(aksen), -0.2, 1.02, 0, mobil.root);
  const bangkuSamping = makeBangku("#7a5a3e", 2.6);
  bangkuSamping.position.set(-1.5, 0.46, -0.62);
  bangkuSamping.rotation.y = -Math.PI / 2;
  mobil.root.add(bangkuSamping);
  mobil.kursi.push(
    { duduk: V3(-1.9, 1.14, -0.62), lantaiY: 0.46, hadap: 0, skala: 0.62, peran: "penumpang" },
    { duduk: V3(-1.1, 1.14, -0.62), lantaiY: 0.46, hadap: 0, skala: 0.62, peran: "penumpang" },
  );
  return mobil;
}

/** Motor BIRU saja dari pustaka motor (pose bermotor baik di
 *  assets-motor: makeMotorBiruBerpenumpang). */
export function makeKendaraanMotorBiru(): Kendaraan {
  const motor = makeMotorBiru();
  return {
    root: motor.root, nama: "Motor Biru", pintu: [], roda: motor.wheels,
    kursi: [
      { duduk: V3(-0.04, 1.0, 0), lantaiY: 0.43, hadap: Math.PI / 2, skala: 0.74, peran: "sopir" },
      { duduk: V3(-0.7, 1.08, 0), lantaiY: 0.55, hadap: Math.PI / 2, skala: 0.72, peran: "penumpang" },
    ],
    pegangan: motor.grabRails.map((g) => g.clone()),
    panjang: 2.4, setCutaway: () => {},
    update: (jarak, kecepatan, t) => motor.update(jarak, kecepatan, t),
  };
}

// ============================================================
// JALAN 360° — kendaraan jalan+belok mengikuti jalur melengkung
// ============================================================
export function makeJalanKurva(titik: THREE.Vector3[], lebarJalan = 3.4) {
  const kurva = new THREE.CatmullRomCurve3(titik, false, "catmullrom", 0.35);
  const g = new THREE.Group();
  const n = 90;
  const posisi: number[] = [];
  const indeks: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = kurva.getPointAt(u);
    const tan = kurva.getTangentAt(u);
    const sisi = V3(-tan.z, 0, tan.x).normalize().multiplyScalar(lebarJalan / 2);
    posisi.push(p.x - sisi.x, 0.02, p.z - sisi.z, p.x + sisi.x, 0.02, p.z + sisi.z);
    if (i < n) {
      const a = i * 2;
      indeks.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(posisi, 3));
  geo.setIndex(indeks);
  geo.computeVertexNormals();
  const jalan = mesh(geo, mat("#565a63", 0.95), 0, 0, 0, g, false);
  jalan.receiveShadow = true;
  // garis putus-putus tengah mengikuti kurva
  for (let i = 0; i < 26; i++) {
    const u = (i + 0.5) / 26;
    const p = kurva.getPointAt(u);
    const tan = kurva.getTangentAt(u);
    const garis = box(0.85, 0.02, 0.15, mat("#f4ecd2", 0.85), p.x, 0.045, p.z, g);
    garis.rotation.y = Math.atan2(-tan.z, tan.x);
  }
  return { grup: g, kurva, panjang: kurva.getLength() };
}

/** Gerakkan kendaraan (menghadap +X) mengikuti kurva jalan:
 *  posisi + heading 360° berbelok halus. Mengembalikan jarak
 *  tempuh dan besar belokan untuk roda/setir/lean. */
export function ikutiJalur(
  kendaraan: Kendaraan, kurva: THREE.CatmullRomCurve3, u: number,
): { jarak: number; belok: number } {
  const uu = clamp(u);
  const p = kurva.getPointAt(uu);
  const tan = kurva.getTangentAt(uu);
  const tanDepan = kurva.getTangentAt(clamp(uu + 0.02));
  kendaraan.root.position.set(p.x, kendaraan.root.position.y, p.z);
  kendaraan.root.rotation.y = Math.atan2(-tan.z, tan.x);
  const belok = clamp((Math.atan2(-tanDepan.z, tanDepan.x) - Math.atan2(-tan.z, tan.x)) * 6, -1, 1);
  return { jarak: uu * kurva.getLength(), belok };
}

// ============================================================
// KENDARAAN BESAR + UDARA + LUAR ANGKASA (user 2026-12-30)
// Kapal besar 500 (5 tingkat x 25 baris x 2+2), pesawat besar 300
// (50 baris 3+3), pesawat daerah 90 (15 baris 3+3), pesawat capung
// 2 orang, heli kecil 2 orang, heli perang 8 tentara, pesawat
// tempur 1 pilot, roket 5 astronaut. Semua gerak/belok 360 derajat
// sesuai ide cerita lewat gerak360(). Kursi terdaftar penuh +
// assert kapasitas; kursi visual instanced supaya ringan.
// ============================================================
function kursiInstanced(parent: THREE.Object3D, posisi: [number, number, number][], warna: string, lebar = 0.52) {
  const jok = new THREE.InstancedMesh(new THREE.BoxGeometry(0.55, 0.14, lebar), mat(warna, 0.85), posisi.length);
  const sandar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.62, lebar), mat(warna, 0.85), posisi.length);
  const m4 = new THREE.Matrix4();
  posisi.forEach(([x, y, z], i) => {
    m4.makeTranslation(x, y, z); jok.setMatrixAt(i, m4);
    m4.makeTranslation(x - 0.3, y + 0.32, z); sandar.setMatrixAt(i, m4);
  });
  jok.castShadow = sandar.castShadow = true;
  parent.add(jok, sandar);
}
function pintuKendaraan(root: THREE.Group, x: number, y: number, z: number, jenis: "mobil" | "geser" | "lipat" = "mobil") {
  const p = makePintu({ lebar: 0.95, tinggi: 1.9, jenis, warna: "#e8eef4", aksen: "#3a7ab0", arahBuka: 1, handleY: 1.0 });
  p.pivot.position.set(x, y, z);
  p.pivot.rotation.y = Math.PI;
  root.add(p.pivot);
  return p;
}

export function makeKapalBesar500(warna = "#2e6a96", aksen = "#e8eef4"): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = [];
  const cat = catMat(warna), catA = catMat(aksen);
  const P = 34, L = 7.5;
  // lambung besar + haluan runcing + buritan
  box(P, 2.2, L, cat, 0, 1.1, 0, root);
  const haluan = mesh(new THREE.CylinderGeometry(0.2, L / 2, 2.2, 4), cat, P / 2 + 2.2, 1.1, 0, root);
  haluan.rotation.y = Math.PI / 4; haluan.scale.set(1.4, 1, 1);
  box(P, 0.5, L + 0.2, catA, 0, 2.35, 0, root);
  const posisiKursi: [number, number, number][] = [];
  // 5 tingkat, tiap tingkat 25 baris x (2+2) = 100, total 500
  for (let dek = 0; dek < 5; dek++) {
    const y = 2.6 + dek * 2.3;
    const g = new THREE.Group(); root.add(g);
    box(P - 4, 0.18, L - 0.6, mat("#d8e2ea", 0.9), -1, y, 0, g); // lantai dek
    box(P - 4, 0.05, 1.1, mat("#35708a", 0.95), -1, y + 0.12, 0, g); // lorong
    box(P - 4, 2.1, 0.18, catA, -1, y + 1.15, -(L / 2 - 0.3), g); // dinding seberang
    const dindingKamera = box(P - 4, 0.7, 0.18, catA, -1, y + 0.45, L / 2 - 0.3, kulit);
    void dindingKamera;
    box(P - 4, 0.35, 0.18, catA, -1, y + 2.0, L / 2 - 0.3, kulit);
    for (let i = 0; i < 14; i++) { // jendela bulat tiap tingkat
      const x = 12.5 - i * 2.05;
      const j = cyl(0.34, 0.34, 0.08, kacaMat("#bfe4f8", 0.65), x, y + 1.45, -(L / 2 - 0.18), g, 18);
      j.rotation.x = Math.PI / 2;
      const j2 = cyl(0.34, 0.34, 0.08, kacaMat("#bfe4f8", 0.65), x, y + 1.45, L / 2 - 0.18, kulit, 18);
      j2.rotation.x = Math.PI / 2;
    }
    for (let baris = 0; baris < 25; baris++) {
      const x = 11.5 - baris * 1.05;
      [-1.75, -1.1, 1.1, 1.75].forEach((z) => {
        posisiKursi.push([x, y + 0.55, z]);
        kursi.push({ duduk: V3(x, y + 0.68, z), lantaiY: y + 0.15, hadap: Math.PI / 2, skala: 0.6, peran: "penumpang" });
      });
    }
    // tangga antar tingkat di buritan
    for (let i = 0; i < 6; i++) box(0.55, 0.12, 1.1, gelap(), -15.2 + i * 0.42, y + 0.3 + i * 0.36, 2.4, g);
    tube([[-15.4, y + 1.1, 1.9], [-13.2, y + 2.9, 1.9]], 0.04, logam(), g, 3);
  }
  kursiInstanced(root, posisiKursi, "#35708a", 0.58);
  // anjungan nakhoda di atas + cerobong + tiang
  const yAtas = 2.6 + 5 * 2.3;
  box(7, 2.2, 5.6, catA, 9, yAtas + 1.0, 0, root);
  box(0.1, 1.0, 4.8, kacaMat("#a8d8f0", 0.6), 12.55, yAtas + 1.5, 0, root);
  kursi.unshift({ duduk: V3(11.2, yAtas + 1.15, 0), lantaiY: yAtas + 0.2, hadap: Math.PI / 2, skala: 0.66, peran: "nakhoda" });
  cyl(0.7, 0.85, 3.4, cat, -6, yAtas + 1.6, 0, root, 18);
  cyl(0.09, 0.12, 6, logam(), 14.5, yAtas + 2.5, 0, root, 10);
  pintu.push(pintuKendaraan(root, 13.8, 2.6, L / 2 - 0.2, "geser"));
  if (kursi.filter((k) => k.peran === "penumpang").length !== 500) throw new Error("Kapal besar harus 500 penumpang");
  root.userData.kapasitasPenumpang = 500;
  return {
    root, nama: "Kapal Besar 500", pintu, kursi, roda: [], pegangan: [V3(13.8, 4.2, L / 2)],
    panjang: P + 6, setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      root.position.y = Math.sin(t * 0.9) * 0.08 * Math.max(0.3, kecepatan);
      root.rotation.x = belok * 0.045 * kecepatan + Math.sin(t * 0.7) * 0.008;
      void jarak;
    },
  };
}

function makePesawatKabin(baris: number, nama: string, warna: string, aksen: string): Kendaraan {
  const root = new THREE.Group();
  const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = []; const roda: THREE.Group[] = [];
  const P = baris * 0.98 + 9, R = 2.25, lantaiY = 1.55;
  const badan = cyl(R, R, P, catMat(warna), 0, 2.6, 0, root, 28);
  badan.rotation.z = Math.PI / 2;
  const hidung = sph(R, catMat(warna), P / 2, 2.6, 0, root, 24); hidung.scale.set(1.5, 1, 1);
  const ekorBadan = cyl(0.5, R * 0.92, 4.5, catMat(warna), -P / 2 - 2, 3.0, 0, root, 24);
  ekorBadan.rotation.z = Math.PI / 2 - 0.12;
  box(P * 0.92, 0.5, 0.1, catMat(aksen), 0, 2.0, R - 0.05, kulit);
  box(P * 0.92, 0.5, 0.1, catMat(aksen), 0, 2.0, -(R - 0.05), root);
  // sayap + mesin + ekor
  [-1, 1].forEach((s) => {
    const sayap = box(3.4, 0.16, 7.5, catMat(aksen), -0.5, 1.7, s * 5.2, root);
    sayap.rotation.y = s * 0.32;
    const mesin = cyl(0.85, 0.95, 2.6, catMat(aksen), 0.6, 0.95, s * 4.6, root, 20);
    mesin.rotation.z = Math.PI / 2;
    const lubang = cyl(0.72, 0.72, 0.1, gelap(), 1.95, 0.95, s * 4.6, root, 20);
    lubang.rotation.z = Math.PI / 2;
    const ekorH = box(1.8, 0.14, 3.2, catMat(aksen), -P / 2 - 3.4, 3.9, s * 1.9, root);
    ekorH.rotation.y = s * 0.3;
  });
  const sirip = box(2.4, 3.0, 0.18, catMat(aksen), -P / 2 - 3.2, 5.2, 0, root);
  sirip.rotation.z = -0.35;
  // interior kabin 3+3
  box(P - 3, 0.14, 3.6, mat("#8a9aa8", 0.95), -0.5, lantaiY, 0, root);
  box(P - 3, 0.05, 0.8, mat("#2e5a8a", 0.95), -0.5, lantaiY + 0.1, 0, root);
  const posisi: [number, number, number][] = [];
  for (let b = 0; b < baris; b++) {
    const x = P / 2 - 5.2 - b * 0.98;
    [-1.45, -0.92, -0.55, 0.55, 0.92, 1.45].forEach((z) => {
      posisi.push([x, lantaiY + 0.5, z]);
      kursi.push({ duduk: V3(x, lantaiY + 0.62, z), lantaiY: lantaiY + 0.1, hadap: Math.PI / 2, skala: 0.58, peran: "penumpang" });
    });
    // jendela bulat + meja lipat
    [-1, 1].forEach((s) => {
      const j = cyl(0.2, 0.2, 0.07, kacaMat("#bfe4f8", 0.65), x, 3.15, s * (R - 0.12), s > 0 ? kulit : root, 14);
      j.rotation.x = Math.PI / 2;
    });
  }
  kursiInstanced(root, posisi, "#2e6a96", 0.46);
  const mejaPos: [number, number, number][] = posisi.map(([x, y, z]) => [x + 0.42, y + 0.32, z]);
  const meja = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.04, 0.42), mat("#e8eef4", 0.6), mejaPos.length);
  const m4 = new THREE.Matrix4();
  mejaPos.forEach(([x, y, z], i) => { m4.makeTranslation(x, y, z); meja.setMatrixAt(i, m4); });
  root.add(meja);
  // kokpit pilot + kopilot
  box(0.1, 0.8, 2.6, kacaMat("#7ab8d8", 0.6), P / 2 + 1.9, 3.5, 0, root);
  [-0.62, 0.62].forEach((z, i) => {
    const k = makeKursiKendaraan("#33404e", "#5a6a7e", 0.66);
    k.position.set(P / 2 - 0.6, lantaiY + 0.15, z); root.add(k);
    kursi.unshift({ duduk: V3(P / 2 - 0.6, lantaiY + 0.78, z), lantaiY: lantaiY + 0.15, hadap: Math.PI / 2, skala: 0.62, peran: "pilot" });
    void i;
  });
  box(0.5, 0.9, 2.2, mat("#2e3642", 0.65), P / 2 + 0.5, lantaiY + 0.85, 0, root);
  pintu.push(pintuKendaraan(root, P / 2 - 3.4, lantaiY, R - 0.25, "mobil"));
  // roda pendarat
  [[P / 2 - 2, 0], [-1, 1.6], [-1, -1.6]].forEach(([x, z]) => {
    tube([[x, 1.1, z], [x, 0.45, z]], 0.09, logam(), root, 2);
    const w = rodaKendaraan(0.45, 0.3); w.position.set(x, 0.45, z); root.add(w); roda.push(w);
  });
  const kapasitas = baris * 6;
  if (kursi.filter((k) => k.peran === "penumpang").length !== kapasitas) throw new Error(`${nama} kapasitas salah`);
  root.userData.kapasitasPenumpang = kapasitas;
  return {
    root, nama, pintu, kursi, roda, pegangan: [], panjang: P + 8,
    setCutaway: (k) => { kulit.visible = !k; badan.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.45));
      root.rotation.x = belok * 0.38 * kecepatan; // miring saat belok 360
      root.position.y = Math.sin(t * 1.3) * 0.05 * kecepatan;
    },
  };
}
export const makePesawatBesar300 = () => makePesawatKabin(50, "Pesawat Besar 300", "#f2f6fa", "#2e6fd8");
export const makePesawatDaerah90 = () => makePesawatKabin(15, "Pesawat Daerah 90", "#f2f6fa", "#3a9a8a");

export function makePesawatCapung(warna = "#e8b45a"): Kendaraan {
  const root = new THREE.Group(); const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = []; const roda: THREE.Group[] = [];
  const badan = sph(0.85, catMat(warna), 0, 1.35, 0, root, 22); badan.scale.set(2.6, 1, 1);
  const kanopi = sph(0.72, kacaMat("#a8d8f0", 0.5), 0.35, 1.75, 0, kulit, 22); kanopi.scale.set(1.5, 0.85, 0.95);
  const sayap = box(1.15, 0.1, 6.4, catMat("#e8eef4"), 0.25, 2.35, 0, root);
  void sayap;
  tube([[0.25, 2.3, 2.6], [0.25, 1.2, 0.7]], 0.04, logam(), root, 2);
  tube([[0.25, 2.3, -2.6], [0.25, 1.2, -0.7]], 0.04, logam(), root, 2);
  box(0.85, 0.09, 2.2, catMat("#e8eef4"), -2.25, 1.65, 0, root);
  box(0.8, 0.95, 0.1, catMat(warna), -2.3, 1.95, 0, root);
  const baling = new THREE.Group(); baling.position.set(2.35, 1.35, 0); root.add(baling);
  [0, Math.PI / 2].forEach((a) => { const b = box(0.06, 2.3, 0.22, gelap(), 0, 0, 0, baling); b.rotation.x = a; });
  sph(0.2, logam(), 2.42, 1.35, 0, root, 14);
  [-0.42, 0.42].forEach((z, i) => {
    const k = makeKursiKendaraan("#7a5a3a", "#c8a87a", 0.62);
    k.position.set(0.15, 0.85, z); root.add(k);
    kursi.push({ duduk: V3(0.15, 1.48, z), lantaiY: 0.7, hadap: Math.PI / 2, skala: 0.6, peran: i === 0 ? "pilot" : "penumpang" });
  });
  box(0.35, 0.65, 1.5, mat("#2e3642", 0.65), 1.05, 1.35, 0, root);
  pintu.push(pintuKendaraan(root, 0.15, 0.75, 0.82, "mobil"));
  [[1.2, 0.75], [1.2, -0.75], [-1.6, 0]].forEach(([x, z]) => {
    tube([[x, 0.85, z], [x, 0.32, z]], 0.05, logam(), root, 2);
    const w = rodaKendaraan(0.32, 0.2); w.position.set(x, 0.32, z); root.add(w); roda.push(w);
  });
  root.userData.kapasitasPenumpang = 1;
  return {
    root, nama: "Pesawat Capung 2 Orang", pintu, kursi, roda, pegangan: [], panjang: 5.2,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      baling.rotation.x = t * (6 + kecepatan * 46);
      roda.forEach((w) => (w.rotation.z = -jarak / 0.32));
      root.rotation.x = belok * 0.42 * kecepatan;
    },
  };
}

function makeHeli(kapasitasTentara: number, nama: string, warna: string): Kendaraan {
  const perang = kapasitasTentara > 1;
  const root = new THREE.Group(); const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = [];
  const P = perang ? 6.4 : 4.2, L = perang ? 2.3 : 1.7;
  const badan = sph(1, catMat(warna), 0, 1.7, 0, root, 24); badan.scale.set(P / 2, 1.15, L / 2);
  const kaca = sph(0.92, kacaMat("#a8d8f0", 0.5), P * 0.28, 1.95, 0, kulit, 22); kaca.scale.set(1.1, 0.95, L / 2.3);
  const ekor = cyl(0.16, 0.42, 4.4, catMat(warna), -P / 2 - 2.0, 1.95, 0, root, 14);
  ekor.rotation.z = Math.PI / 2 - 0.06;
  box(0.75, 1.25, 0.1, catMat(warna), -P / 2 - 4.1, 2.35, 0, root);
  box(0.7, 0.09, 1.9, catMat(warna), -P / 2 - 3.7, 2.0, 0, root);
  const rotor = new THREE.Group(); rotor.position.set(0, 3.15, 0); root.add(rotor);
  [0, Math.PI / 2].forEach((a) => { const b = box(perang ? 9.5 : 7, 0.06, 0.34, gelap(), 0, 0, 0, rotor); b.rotation.y = a; });
  cyl(0.14, 0.18, 0.5, logam(), 0, 2.95, 0, root, 12);
  const rotorEkor = new THREE.Group(); rotorEkor.position.set(-P / 2 - 4.1, 2.35, 0.14); root.add(rotorEkor);
  [0, Math.PI / 2].forEach((a) => { const b = box(0.05, 1.25, 0.16, gelap(), 0, 0, 0, rotorEkor); b.rotation.z = a; });
  // skid pendarat
  [-0.85, 0.85].forEach((z) => {
    tube([[P / 2 - 0.4, 0.22, z], [-P / 2 + 0.3, 0.22, z]], 0.06, logam(), root, 2);
    tube([[1.1, 0.95, z * 0.7], [1.3, 0.22, z]], 0.05, logam(), root, 2);
    tube([[-1.1, 0.95, z * 0.7], [-1.3, 0.22, z]], 0.05, logam(), root, 2);
  });
  box(P - 1.2, 0.12, L - 0.4, mat("#5a6a72", 0.95), 0, 0.92, 0, root);
  if (!perang) {
    [-0.42, 0.42].forEach((z, i) => {
      const k = makeKursiKendaraan("#33404e", "#5a6a7e", 0.62);
      k.position.set(0.75, 0.98, z); root.add(k);
      kursi.push({ duduk: V3(0.75, 1.62, z), lantaiY: 0.98, hadap: Math.PI / 2, skala: 0.6, peran: i === 0 ? "pilot" : "penumpang" });
    });
    box(0.35, 0.7, 1.4, mat("#2e3642", 0.65), 1.6, 1.55, 0, root);
    pintu.push(pintuKendaraan(root, 0.75, 0.95, L / 2 - 0.05, "mobil"));
  } else {
    // pilot + kopilot depan, 8 tentara bangku samping hadap tengah
    [-0.55, 0.55].forEach((z) => {
      const k = makeKursiKendaraan("#33404e", "#5a6a7e", 0.62);
      k.position.set(2.15, 0.98, z); root.add(k);
      kursi.push({ duduk: V3(2.15, 1.62, z), lantaiY: 0.98, hadap: Math.PI / 2, skala: 0.6, peran: "pilot" });
    });
    box(0.35, 0.75, 1.9, mat("#2e3642", 0.65), 3.0, 1.55, 0, root);
    [-0.82, 0.82].forEach((z) => {
      box(3.6, 0.14, 0.55, mat("#4a5a44", 0.9), -0.7, 1.28, z, root);
      box(3.6, 0.8, 0.12, mat("#4a5a44", 0.9), -0.7, 1.75, z + Math.sign(z) * 0.3, root);
      for (let i = 0; i < 4; i++) {
        const x = 0.55 - i * 0.85;
        kursi.push({ duduk: V3(x, 1.42, z), lantaiY: 0.98, hadap: z > 0 ? Math.PI : 0, skala: 0.58, peran: "penumpang" });
      }
    });
    pintu.push(pintuKendaraan(root, -0.7, 0.95, L / 2 - 0.02, "geser"));
    pintu.push(pintuKendaraan(root, -0.7, 0.95, -(L / 2 - 0.02), "geser"));
  }
  root.userData.kapasitasPenumpang = perang ? 8 : 1;
  return {
    root, nama, pintu, kursi, roda: [], pegangan: [V3(-0.7, 2.2, L / 2)], panjang: P + 5,
    setCutaway: (k) => { kulit.visible = !k; badan.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      rotor.rotation.y = t * (4 + kecepatan * 30);
      rotorEkor.rotation.z = t * (8 + kecepatan * 55);
      root.rotation.x = belok * 0.3 * kecepatan;
      root.rotation.z = -kecepatan * 0.1; // hidung turun saat maju
      void jarak;
    },
  };
}
export const makeHeliKecil2 = () => makeHeli(1, "Heli Kecil 2 Orang", "#3a9a8a");
export const makeHeliPerang8 = () => makeHeli(8, "Heli Perang 8 Tentara", "#5a6e4e");

export function makePesawatTempur(warna = "#8a97a8"): Kendaraan {
  const root = new THREE.Group(); const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = []; const roda: THREE.Group[] = [];
  const cat = catMat(warna), catGelap = catMat("#5a6678");
  // badan ramping + hidung runcing panjang
  const badan = cyl(0.72, 0.95, 6.4, cat, -0.4, 1.55, 0, root, 24); badan.rotation.z = Math.PI / 2;
  const hidung = mesh(new THREE.ConeGeometry(0.72, 3.4, 24), cat, 4.5, 1.5, 0, root);
  hidung.rotation.z = -Math.PI / 2;
  tube([[6.2, 1.5, 0], [7.0, 1.5, 0]], 0.025, logam(), root, 2); // pitot
  // kanopi gelembung kaca (bisa dibuka: kulit)
  const kanopi = sph(0.62, kacaMat("#7ab8d8", 0.45), 1.85, 2.25, 0, kulit, 24);
  kanopi.scale.set(2.1, 0.95, 0.95);
  box(2.3, 0.18, 1.15, catGelap, 1.85, 1.95, 0, root);
  // sayap delta menyapu + sirip ekor kembar miring + ekor horizontal
  [-1, 1].forEach((s) => {
    const sayap = box(3.6, 0.13, 3.6, cat, -1.7, 1.25, s * 2.5, root);
    sayap.rotation.y = s * 0.62;
    const sirip = box(1.9, 1.9, 0.14, catGelap, -3.3, 2.6, s * 0.85, root);
    sirip.rotation.z = -0.32; sirip.rotation.x = s * 0.22;
    const ekorH = box(1.6, 0.11, 2.1, cat, -3.6, 1.35, s * 1.65, root);
    ekorH.rotation.y = s * 0.45;
    // intake udara samping kotak
    box(2.2, 0.85, 0.55, catGelap, 0.1, 1.25, s * 1.05, root);
    box(0.08, 0.68, 0.42, gelap(), 1.22, 1.25, s * 1.05, root);
    // tangki/rudal bawah sayap generik
    const rudal = cyl(0.14, 0.14, 1.9, catMat("#d8dee6"), -1.5, 0.95, s * 3.1, root, 12);
    rudal.rotation.z = Math.PI / 2;
  });
  // nosel mesin + api afterburner
  const nosel = cyl(0.52, 0.68, 0.9, logam(), -3.95, 1.55, 0, root, 20); nosel.rotation.z = Math.PI / 2;
  const api = mesh(new THREE.ConeGeometry(0.48, 2.6, 20),
    new THREE.MeshStandardMaterial({ color: "#7ac8f8", emissive: "#3a9ae8", emissiveIntensity: 2.2, transparent: true, opacity: 0.85 }),
    -5.6, 1.55, 0, root);
  api.rotation.z = Math.PI / 2;
  // kokpit: kursi lontar, panel, tuas
  const k = makeKursiKendaraan("#33404e", "#5a6a7e", 0.66);
  k.position.set(1.7, 1.35, 0); root.add(k);
  kursi.push({ duduk: V3(1.7, 2.0, 0), lantaiY: 1.3, hadap: Math.PI / 2, skala: 0.62, peran: "pilot" });
  box(0.4, 0.85, 1.1, mat("#222a34", 0.6), 2.75, 2.0, 0, root);
  box(0.06, 0.4, 0.7, mat("#7ae8c8", 0.3, "#3ac898", 1.2), 2.56, 2.3, 0, root);
  tube([[2.25, 1.75, 0], [2.35, 2.1, 0]], 0.04, gelap(), root, 2);
  sph(0.07, gelap(), 2.35, 2.12, 0, root, 10);
  pintu.push(pintuKendaraan(root, 1.7, 1.1, 0.78, "mobil"));
  [[2.6, 0], [-1.6, 1.15], [-1.6, -1.15]].forEach(([x, z]) => {
    tube([[x, 0.95, z], [x, 0.38, z]], 0.06, logam(), root, 2);
    const w = rodaKendaraan(0.38, 0.24); w.position.set(x, 0.38, z); root.add(w); roda.push(w);
  });
  root.userData.kapasitasPenumpang = 0;
  return {
    root, nama: "Pesawat Tempur 1 Pilot", pintu, kursi, roda, pegangan: [], panjang: 12,
    setCutaway: (kk) => { kulit.visible = !kk; },
    update: (jarak, kecepatan, t, belok = 0) => {
      roda.forEach((w) => (w.rotation.z = -jarak / 0.38));
      root.rotation.x = belok * 0.85 * kecepatan; // manuver miring tajam
      api.scale.set(1, 0.4 + kecepatan * 1.1 + Math.sin(t * 31) * 0.08, 1);
      api.visible = kecepatan > 0.05;
    },
  };
}

export function makeRoket5(): Kendaraan {
  const root = new THREE.Group(); const kulit = new THREE.Group(); root.add(kulit);
  const kursi: Kursi[] = []; const pintu: Pintu[] = [];
  const putih = catMat("#f2f6fa"), aksen = catMat("#2e6fd8");
  // tahap bawah + tahap atas (bisa lepas: userData.tahapBawah)
  const tahapBawah = new THREE.Group(); root.add(tahapBawah);
  cyl(1.35, 1.45, 7.5, putih, 0, 3.75, 0, tahapBawah, 28);
  cyl(1.46, 1.46, 0.8, aksen, 0, 1.2, 0, tahapBawah, 28);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const sirip = box(0.14, 2.2, 1.15, aksen, Math.cos(a) * 1.55, 1.15, Math.sin(a) * 1.55, tahapBawah);
    sirip.rotation.y = -a;
  }
  const nosel = cyl(0.55, 1.0, 1.1, logam(), 0, -0.45, 0, tahapBawah, 20);
  void nosel;
  const api = mesh(new THREE.ConeGeometry(0.95, 4.6, 22),
    new THREE.MeshStandardMaterial({ color: "#ffd9a0", emissive: "#ff9a3a", emissiveIntensity: 2.4, transparent: true, opacity: 0.9 }),
    0, -3.1, 0, tahapBawah);
  api.rotation.x = Math.PI;
  const asap: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) {
    const s = sph(0.8 + i * 0.16, new THREE.MeshStandardMaterial({ color: "#eef4fa", transparent: true, opacity: 0.5, roughness: 1 }),
      Math.sin(i * 2.4) * 1.3, -1.2 - i * 0.75, Math.cos(i * 2.4) * 1.3, tahapBawah, 14);
    asap.push(s);
  }
  // kapsul kru 5 astronaut
  const kapsul = new THREE.Group(); kapsul.position.y = 7.5; root.add(kapsul);
  cyl(1.35, 1.35, 3.4, putih, 0, 1.7, 0, kapsul, 28);
  const kerucut = mesh(new THREE.ConeGeometry(1.35, 2.3, 28), aksen, 0, 4.55, 0, kapsul);
  void kerucut;
  sph(0.32, aksen, 0, 5.85, 0, kapsul, 16);
  for (let i = 0; i < 5; i++) { // jendela bulat lihat bumi/bintang
    const a = (i / 5) * Math.PI * 2;
    const j = cyl(0.3, 0.3, 0.09, kacaMat("#a8d8f0", 0.6), Math.cos(a) * 1.34, 2.55, Math.sin(a) * 1.34, kulit, 16);
    j.rotation.z = Math.PI / 2; j.rotation.y = -a;
    j.position.y += 7.5;
  }
  // interior: 5 kursi kapsul melingkar + panel kontrol
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const x = Math.cos(a) * 0.78, z = Math.sin(a) * 0.78;
    const k = makeKursiKendaraan("#33404e", "#7ab0d8", 0.58);
    k.position.set(x, 0.55, z); k.rotation.y = -a + Math.PI / 2; kapsul.add(k);
    kursi.push({ duduk: V3(x, 8.72, z), bagian: kapsul, dudukBagian: V3(x, 1.22, z), lantaiY: 0.55, hadap: Math.atan2(-x, -z), skala: 0.58, peran: "pilot" });
  }
  cyl(0.42, 0.5, 1.15, mat("#2e3642", 0.6), 0, 1.15, 0, kapsul, 18);
  sph(0.3, mat("#7ae8c8", 0.3, "#3ac898", 1.1), 0, 1.95, 0, kapsul, 16);
  pintu.push(pintuKendaraan(root, 0, 8.1, 1.36, "mobil")); // hatch dipegang
  root.userData.kapasitasPenumpang = 5;
  root.userData.tahapBawah = tahapBawah;
  root.userData.kapsul = kapsul;
  return {
    root, nama: "Roket 5 Astronaut", pintu, kursi, roda: [], pegangan: [V3(0, 9.6, 1.4)], panjang: 14,
    setCutaway: (k) => { kulit.visible = !k; },
    update: (jarak, kecepatan, t, belok = 0) => {
      api.scale.set(1, 0.25 + kecepatan * 1.15 + Math.sin(t * 27) * 0.1, 1);
      api.visible = kecepatan > 0.03;
      asap.forEach((s, i) => { s.visible = kecepatan > 0.03; const sc = 1 + ((t * 0.7 + i * 0.13) % 1) * 0.9; s.scale.setScalar(sc); });
      root.rotation.z = belok * 0.25 * kecepatan;
      void jarak;
    },
  };
}

/** Gerak/belok 360 derajat SEMUA kendaraan sesuai ide cerita:
 *  mengikuti kurva jalan/rel/laut/udara, heading bebas 0-360,
 *  roda/setir/baling/rotor/lean lewat update kendaraan, rangkaian
 *  kereta tiap gerbong mengikuti rel melengkung bersama. */
export function gerak360(
  kendaraan: Kendaraan, kurva: THREE.CatmullRomCurve3, u: number, t: number, kecepatan = 0.8,
): { jarak: number; belok: number } {
  const bagian = kendaraan.root.userData.bagianRangkaian as { grup: THREE.Group; jarak: number }[] | undefined;
  const panjangKurva = kurva.getLength();
  if (bagian && bagian.length > 1) {
    let belokTotal = 0;
    bagian.forEach(({ grup, jarak }) => {
      const uu = clamp(u - jarak / panjangKurva, 0.001, 0.999);
      const p = kurva.getPointAt(uu);
      const tan = kurva.getTangentAt(uu);
      grup.position.set(p.x, grup.position.y, p.z);
      grup.rotation.y = Math.atan2(-tan.z, tan.x);
    });
    const tan = kurva.getTangentAt(clamp(u));
    const tanDepan = kurva.getTangentAt(clamp(u + 0.02));
    belokTotal = clamp((Math.atan2(-tanDepan.z, tanDepan.x) - Math.atan2(-tan.z, tan.x)) * 6, -1, 1);
    kendaraan.update(u * panjangKurva, kecepatan, t, belokTotal);
    return { jarak: u * panjangKurva, belok: belokTotal };
  }
  const hasil = ikutiJalur(kendaraan, kurva, u);
  kendaraan.update(hasil.jarak, kecepatan, t, hasil.belok);
  return hasil;
}

// ============================================================
// KATALOG TRANSPORTASI — terhitung dari kode, dijaga assert
// ============================================================
export interface EntriKatalogTransportasi {
  nama: string;
  buat: () => Kendaraan;
  interior: string[];
  pintu: string;
  bisaDinaiki: string;
}

export const KATALOG_TRANSPORTASI: EntriKatalogTransportasi[] = [
  { nama: "Pesawat", buat: () => makePesawat(), interior: ["kabin kursi 2+2 berderet", "jendela bulat", "lorong karpet", "lampu kabin", "bagasi atas", "meja lipat", "kokpit pilot+kopilot", "troli pramugari"], pintu: "pintu pesawat berengsel + tangga naik", bisaDinaiki: "naik tangga, buka pintu pegang tuas, duduk kabin/kokpit" },
  { nama: "Kapal", buat: () => makeKapal(), interior: ["kabin tempat tidur", "jendela bulat", "dek + pagar", "restoran meja bundar", "tangga dek atas", "anjungan nakhoda"], pintu: "pintu kabin berengsel + tangga dermaga", bisaDinaiki: "naik tangga dek, pegang pagar, duduk dek/kabin/restoran" },
  { nama: "Mobil Sedan", buat: () => makeMobil("sedan", WARNA_MOBIL[0]), interior: ["jok depan+belakang", "dashboard", "setang", "layar", "spion tengah+samping", "sabuk pengaman", "kisi AC"], pintu: "4 pintu berengsel handle tarik", bisaDinaiki: "buka pintu pegang handle, duduk, tutup dari dalam, jalan belok 360°" },
  { nama: "Mobil MPV", buat: () => makeMobil("mpv", WARNA_MOBIL[2]), interior: ["jok 3 baris", "dashboard", "setang", "layar", "spion", "sabuk", "AC"], pintu: "4 pintu berengsel", bisaDinaiki: "keluarga duduk semua baris, jalan belok 360°" },
  { nama: "Mobil Pickup", buat: () => makeMobil("pickup", WARNA_MOBIL[5]), interior: ["jok kabin", "dashboard", "setang", "layar", "spion", "AC", "bak muatan"], pintu: "2 pintu kabin berengsel", bisaDinaiki: "sopir+penumpang kabin, muatan di bak" },
  { nama: "Mobil Van", buat: () => makeMobil("van", WARNA_MOBIL[1]), interior: ["jok 3 baris", "dashboard", "setang", "layar", "spion", "AC"], pintu: "pintu depan berengsel + pintu geser samping", bisaDinaiki: "naik lewat pintu geser, duduk baris belakang" },
  { nama: "Bus 20 Penumpang", buat: () => makeBus(), interior: ["20 kursi penumpang 5 baris 2+2", "pegangan gantung", "lorong", "kotak tarif", "dashboard sopir"], pintu: "pintu lipat depan + tangga naik", bisaDinaiki: "20 penumpang duduk + sopir, gerak belok 360" },
  { nama: "Kereta 8 Gerbong x30", buat: () => makeKereta(), interior: ["8 gerbong x 30 penumpang = 240", "kursi berhadapan + meja", "jendela besar", "rak bagasi + koper", "lorong", "kabin masinis"], pintu: "pintu geser kedua ujung tiap gerbong", bisaDinaiki: "240 penumpang + masinis, gerbong mengikuti rel melengkung 360" },
  { nama: "Truk", buat: () => makeTruk(), interior: ["kabin sopir jok+setang+dashboard+layar+AC", "bak box muatan"], pintu: "pintu kabin berengsel + pintu bak belakang ganda", bisaDinaiki: "naik tangga kabin, duduk sopir/penumpang" },
  { nama: "Sepeda", buat: () => makeSepeda(), interior: ["sadel", "setang + bel", "keranjang depan", "pedal berputar"], pintu: "-", bisaDinaiki: "duduk sadel, grip setang, kaki ikut pedal mengayuh" },
  { nama: "Becak", buat: () => makeBecak(), interior: ["bangku penumpang + kanopi", "pijakan kaki", "sadel pengayuh"], pintu: "-", bisaDinaiki: "penumpang duduk depan, pengayuh di belakang" },
  { nama: "Angkot", buat: () => makeAngkot(), interior: ["bangku samping hadap-hadapan", "jok sopir", "dashboard", "setang"], pintu: "pintu geser samping + pintu depan", bisaDinaiki: "naik pintu geser, duduk bangku samping" },
  { nama: "Kapal Besar 500", buat: () => makeKapalBesar500(), interior: ["5 tingkat x 25 baris 2+2 = 500 kursi", "lorong tiap tingkat", "jendela bulat", "tangga antar tingkat", "anjungan nakhoda"], pintu: "pintu geser dek", bisaDinaiki: "500 penumpang duduk, berlayar belok 360" },
  { nama: "Pesawat Besar 300", buat: () => makePesawatBesar300(), interior: ["50 baris 3+3 = 300 kursi", "lorong", "jendela bulat", "meja lipat", "kokpit pilot+kopilot"], pintu: "pintu kabin dipegang", bisaDinaiki: "300 penumpang, terbang belok 360 miring" },
  { nama: "Pesawat Daerah 90", buat: () => makePesawatDaerah90(), interior: ["15 baris 3+3 = 90 kursi", "lorong", "jendela bulat", "meja lipat", "kokpit"], pintu: "pintu kabin dipegang", bisaDinaiki: "90 penumpang, terbang belok 360" },
  { nama: "Pesawat Capung 2 Orang", buat: () => makePesawatCapung(), interior: ["pilot+penumpang", "kanopi kaca", "panel"], pintu: "pintu samping dipegang", bisaDinaiki: "2 orang, baling-baling berputar, belok 360" },
  { nama: "Heli Kecil 2 Orang", buat: () => makeHeliKecil2(), interior: ["pilot+penumpang", "kokpit kaca", "panel"], pintu: "pintu samping dipegang", bisaDinaiki: "2 orang, rotor berputar, lepas landas vertikal belok 360" },
  { nama: "Heli Perang 8 Tentara", buat: () => makeHeliPerang8(), interior: ["bangku 8 tentara hadap tengah", "kokpit pilot+kopilot"], pintu: "pintu geser samping dipegang", bisaDinaiki: "8 tentara duduk pas, vertikal belok 360" },
  { nama: "Pesawat Tempur 1 Pilot", buat: () => makePesawatTempur(), interior: ["kursi lontar", "panel+tuas", "kanopi gelembung"], pintu: "kanopi/pintu kokpit dipegang", bisaDinaiki: "1 pilot helm masker, manuver belok 360 miring, afterburner" },
  { nama: "Roket 5 Astronaut", buat: () => makeRoket5(), interior: ["5 kursi kapsul", "panel kontrol", "jendela bulat"], pintu: "hatch dipegang", bisaDinaiki: "5 astronaut, meluncur api asap, lepas tahap, melayang" },
  { nama: "Motor Biru", buat: () => makeKendaraanMotorBiru(), interior: ["jok bertingkat", "setang grip", "floorboard + footpeg", "grab rail penumpang"], pintu: "-", bisaDinaiki: "cara bermotor baik assets-motor, biru saja" },
];

if (KATALOG_TRANSPORTASI.length !== 21)
  throw new Error(`Katalog transportasi harus 21, dapat ${KATALOG_TRANSPORTASI.length}`);
if (new Set(KATALOG_TRANSPORTASI.map((k) => k.nama)).size !== 21)
  throw new Error("Nama katalog transportasi tidak unik");

/** Pintu bangunan yang bisa dipegang: rumah/apartemen/kamar/gerbang
 *  memakai sistem yang sama (makePintu di assets-aksi). */
export const KATALOG_PINTU = [
  "pintu rumah panel tuas emas", "pintu apartemen", "pintu kamar",
  "pintu mobil handle tarik", "pintu bus lipat", "pintu pesawat tuas",
  "pintu kapal jendela bulat", "pintu kereta geser", "pintu van/angkot geser",
  "gerbang jeruji cincin", "pintu kaca toko", "pintu bak truk ganda",
] as const;

export { lerp };

// Warna kendaraan sesuai kebutuhan cerita (user 2026-12-30):
// semua make* menerima parameter warna/aksen. Motor/mobil/heli/
// pesawat/kapal/bus palet sipil beragam; militer disesuaikan.
export const WARNA_KENDARAAN = {
  sipil: ["#2563c9", "#e8eef4", "#3a9a8a", "#e8b45a", "#c86a8a", "#7a9a5e", "#8a6ab8", "#d88a6a", "#4a7ab8", "#f2d86a"],
  militerDarat: { utama: "#5a6e4e", loreng: ["#4e5e42", "#7a6a4e", "#2e3428", "#8a9a6a"], catatan: "hijau zaitun loreng kamuflase hijau-cokelat-hitam" },
  angkatanLaut: { utama: "#8a97a8", aksen: "#5e6e7e", catatan: "abu-abu kapal perang" },
  angkatanUdara: { utama: "#a8b8c8", aksen: "#7ab8d8", catatan: "abu-abu muda / biru langit" },
  polisi: { utama: "#2e4a7e", aksen: "#ffffff", catatan: "biru-putih" },
  ambulans: { utama: "#ffffff", aksen: "#3a9a6a", catatan: "putih-hijau + tanda salib hijau" },
  pemadam: { utama: "#c86a5e", aksen: "#f2e8d8", catatan: "merah lembut tidak menyakitkan mata" },
  taksi: { utama: "#e8c85a", aksen: "#3a3f48" },
  sekolah: { utama: "#e8b45a", aksen: "#5a6a7e" },
} as const;
