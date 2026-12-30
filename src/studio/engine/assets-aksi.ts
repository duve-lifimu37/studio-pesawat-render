// ============================================================
// SISTEM PINTU + AKSI KARAKTER — SKILL ADEGAN LAMARAN (sumber utama)
// File tinggal di ~/workspace/custom-skills/adegan_lamaran/assets/,
// disalin apa adanya ke repo render src/studio/engine/assets-aksi.ts.
//
// Permintaan user 2026-12-30: "pintu semua bisa di pegang untuk di
// buka dan di tutup, bisa ngintip dari jendela, membungkuk, pegang
// hp sesuai skill lamaran".
//
// Isi:
//  - IK dua tulang di ruang dunia: tangan/kaki menempel PAS di target
//    (gagang pintu, setang/setir, kusen jendela, lantai, pijakan),
//    siku/lutut menekuk wajar, dilarang melayang/tembus.
//  - Sistem pintu reusable `makePintu`: panel/kaca/mobil/pesawat/
//    kapal/geser/lipat/gerbang, engsel sungguhan, anchor gagang
//    luar+dalam yang mengikuti gerakan daun pintu, setOpen(0..1).
//  - HP di genggaman pas (jari melingkungi casing, ibu jari scroll,
//    layar menyala berisi chat), pose scroll/telepon/foto/selfie.
//  - Aksi ngintip jendela (tangan di kusen, kepala miring, tirai
//    bergeser) dan membungkuk (ambil barang/hormat/ikat tali sepatu).
// Karakter basis skill lamaran (StudioActor), variasi rambut katalog
// 100 + skin; wajah bersih tanpa jerawat/tonggos. Terang, tanpa
// merah/kuning jenuh, full film tanpa tulisan adegan.
// ============================================================
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, sph, tube } from "../original/util";
import { SKINS } from "../catalog/looks";
import type { StudioActor } from "./character";

export const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const DOWN = V3(0, -1, 0);

/** Skala dunia aktor (root bisa diskala/diparent ke kendaraan). */
export function skalaAktor(actor: StudioActor): number {
  const s = new THREE.Vector3();
  actor.root.getWorldScale(s);
  return s.y || 1;
}

function aimWorld(joint: THREE.Group, dirWorld: THREE.Vector3) {
  const qWorld = new THREE.Quaternion().setFromUnitVectors(DOWN, dirWorld.clone().normalize());
  const qParent = new THREE.Quaternion();
  joint.parent?.getWorldQuaternion(qParent);
  joint.quaternion.copy(qParent.invert().multiply(qWorld));
}

/** IK dua tulang ruang dunia: ujung (tangan/kaki) menempel pas di
 *  `target`, sendi tengah menekuk ke arah `pole`. */
function poseLimbWorld(
  joint: THREE.Group, mid: THREE.Group,
  len1: number, len2: number,
  target: THREE.Vector3, pole: THREE.Vector3,
) {
  joint.parent?.updateWorldMatrix(true, false);
  const jointPos = joint.getWorldPosition(new THREE.Vector3());
  const to = target.clone().sub(jointPos);
  const dist = clamp(to.length(), 0.12, (len1 + len2) * 0.995);
  const dir = to.normalize();
  const a = (len1 * len1 - len2 * len2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, len1 * len1 - a * a));
  const side = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir)));
  if (side.lengthSq() < 1e-6) side.set(0, 0, 1);
  side.normalize();
  const midPos = jointPos.clone().add(dir.clone().multiplyScalar(a)).add(side.multiplyScalar(h));
  const endPos = jointPos.clone().add(dir.multiplyScalar(dist));
  aimWorld(joint, midPos.clone().sub(jointPos));
  joint.updateWorldMatrix(false, false);
  aimWorld(mid, endPos.clone().sub(midPos));
}

/** Arah hadap aktor di dunia (muka +Z lokal). */
export function arahHadap(actor: StudioActor): THREE.Vector3 {
  const q = new THREE.Quaternion();
  actor.root.getWorldQuaternion(q);
  return V3(0, 0, 1).applyQuaternion(q).setY(0).normalize();
}
export function arahKanan(actor: StudioActor): THREE.Vector3 {
  const q = new THREE.Quaternion();
  actor.root.getWorldQuaternion(q);
  return V3(1, 0, 0).applyQuaternion(q).setY(0).normalize();
}

/** Tangan (0=kiri,1=kanan) menempel pas di target dunia. Siku menekuk
 *  turun ke bawah-samping-belakang seperti manusia normal. */
export function poseTangan(actor: StudioActor, sisi: 0 | 1, target: THREE.Vector3, pole?: THREE.Vector3) {
  const s = skalaAktor(actor);
  const kanan = arahKanan(actor), hadap = arahHadap(actor);
  const p = pole ?? kanan.multiplyScalar(sisi === 0 ? -1.6 : 1.6)
    .add(V3(0, -1.4, 0)).add(hadap.multiplyScalar(-0.55));
  poseLimbWorld(actor.arms[sisi], actor.elbows[sisi], 0.34 * s, 0.36 * s, target, p);
}

/** Kaki (0=kiri,1=kanan): target = titik tengah sepatu di dunia,
 *  lutut menekuk ke depan searah hadap. */
export function poseKaki(actor: StudioActor, sisi: 0 | 1, target: THREE.Vector3, pole?: THREE.Vector3) {
  const s = skalaAktor(actor);
  const kanan = arahKanan(actor), hadap = arahHadap(actor);
  const p = pole ?? hadap.multiplyScalar(2).add(kanan.multiplyScalar(sisi === 0 ? -0.35 : 0.35)).add(V3(0, 0.25, 0));
  poseLimbWorld(actor.legs[sisi], actor.knees[sisi], 0.46 * s, 0.5 * s, target, p);
}

/** Posisi dunia titik lokal aktor (koordinat badan belum diskala). */
export function titikAktor(actor: StudioActor, x: number, y: number, z: number): THREE.Vector3 {
  actor.root.updateWorldMatrix(true, false);
  return actor.root.localToWorld(V3(x, y, z));
}

export function resetPose(actor: StudioActor) {
  actor.body.position.set(0, 0, 0);
  actor.body.rotation.set(0, 0, 0);
  actor.head.rotation.set(0, 0, 0);
  actor.arms.forEach((a) => a.rotation.set(0, 0, 0));
  actor.elbows.forEach((a) => a.rotation.set(0, 0, 0));
  actor.legs.forEach((a) => a.rotation.set(0, 0, 0));
  actor.knees.forEach((a) => a.rotation.set(0, 0, 0));
}

/** Heading jalan 360°: rotY aktor supaya muka searah (dx,dz). */
export const headingAktor = (dx: number, dz: number) => Math.atan2(dx, dz);

// ============================================================
// SISTEM PINTU REUSABLE — semua pintu bisa dipegang gagangnya
// ============================================================
export type JenisPintu = "panel" | "kaca" | "mobil" | "pesawat" | "kapal" | "geser" | "lipat" | "gerbang";

export interface OpsiPintu {
  lebar?: number;
  tinggi?: number;
  warna?: string;
  aksen?: string;
  jenis?: JenisPintu;
  /** 1 = daun membuka berputar +Y (ke -Z), -1 sebaliknya */
  arahBuka?: 1 | -1;
  /** sudut buka maksimum radian (default ~100°) */
  sudutMaks?: number;
  /** tinggi gagang dari bawah daun */
  handleY?: number;
  kacaWarna?: string;
}

export interface Pintu {
  /** pivot engsel: pasang di tepi bukaan, daun menutup ke arah +X lokal */
  pivot: THREE.Group;
  panel: THREE.Group;
  lebar: number;
  tinggi: number;
  jenis: JenisPintu;
  /** k=0 tertutup rapat, k=1 terbuka penuh */
  setOpen: (k: number) => void;
  getOpen: () => number;
  /** anchor gagang sisi luar (+Z daun) dan dalam (-Z daun) */
  handleLuar: THREE.Object3D;
  handleDalam: THREE.Object3D;
  handleWorld: (sisi: "luar" | "dalam") => THREE.Vector3;
}

const kacaPintu = (warna = "#a8d8f0") =>
  new THREE.MeshStandardMaterial({
    color: warna, roughness: 0.12, metalness: 0.3,
    emissive: "#33546e", emissiveIntensity: 0.35,
    transparent: true, opacity: 0.72,
  });

/** Pintu reusable: engsel di tepi kiri (pivot), daun membentang +X,
 *  gagang pas di dekat tepi bebas kedua sisi dan IKUT bergerak
 *  bersama daun saat dibuka/ditutup — tangan karakter memegang
 *  anchor ini supaya tidak pernah melayang/tembus. */
export function makePintu(o: OpsiPintu = {}): Pintu {
  const lebar = o.lebar ?? 1.05;
  const tinggi = o.tinggi ?? 2.3;
  const warna = o.warna ?? "#7a5a3e";
  const aksen = o.aksen ?? "#d8b040";
  const jenis: JenisPintu = o.jenis ?? "panel";
  const arah = o.arahBuka ?? 1;
  const sudutMaks = o.sudutMaks ?? 1.75;
  const handleY = o.handleY ?? Math.min(1.05, tinggi * 0.52);
  const cat = mat(warna, 0.45, undefined, 1, jenis === "mobil" ? 0.35 : 0.05);
  const logam = mat("#c8ccd6", 0.3, undefined, 1, 0.75);
  const emas = mat(aksen, 0.32, undefined, 1, 0.65);

  const pivot = new THREE.Group();
  const panel = new THREE.Group();
  panel.position.x = lebar / 2;
  pivot.add(panel);
  const hx = lebar / 2 - 0.14; // gagang dekat tepi bebas

  const gagangTuas = (s: number) => {
    cyl(0.04, 0.04, 0.05, emas, hx, handleY, s * 0.055, panel, 10).rotation.x = Math.PI / 2;
    const tuas = box(0.22, 0.04, 0.04, emas, hx - 0.1, handleY, s * 0.1, panel);
    tuas.rotation.y = s * 0.12;
    sph(0.032, emas, hx - 0.2, handleY, s * 0.11, panel, 8);
  };
  const gagangBar = (s: number, panjang = 0.34) => {
    // handle tarik horizontal (mobil/bus/pesawat): dua kaki + batang
    [-panjang / 2, panjang / 2].forEach((dx) =>
      cyl(0.022, 0.022, 0.07, logam, hx + dx, handleY, s * 0.05, panel, 8).rotation.x = Math.PI / 2);
    const bar = cyl(0.03, 0.03, panjang, logam, hx, handleY, s * 0.095, panel, 10);
    bar.rotation.z = Math.PI / 2;
  };

  if (jenis === "gerbang") {
    // rangka + jeruji besi, tembus pandang, gagang cincin
    box(lebar, 0.09, 0.06, cat, 0, tinggi - 0.05, 0, panel);
    box(lebar, 0.09, 0.06, cat, 0, 0.14, 0, panel);
    box(0.09, tinggi, 0.06, cat, -lebar / 2 + 0.05, tinggi / 2, 0, panel);
    box(0.09, tinggi, 0.06, cat, lebar / 2 - 0.05, tinggi / 2, 0, panel);
    box(lebar, 0.07, 0.05, cat, 0, tinggi * 0.55, 0, panel);
    const n = Math.max(4, Math.round(lebar / 0.22));
    for (let i = 0; i < n; i++) {
      const x = -lebar / 2 + 0.18 + (i * (lebar - 0.36)) / (n - 1);
      cyl(0.026, 0.026, tinggi - 0.3, cat, x, tinggi / 2, 0, panel, 8);
      sph(0.045, emas, x, tinggi - 0.02, 0, panel, 8);
    }
    [1, -1].forEach((s) => {
      const ring = mesh(new THREE.TorusGeometry(0.11, 0.024, 8, 20), emas, hx, handleY, s * 0.09, panel);
      ring.rotation.x = 0.25 * s;
      sph(0.04, emas, hx, handleY + 0.13, s * 0.05, panel, 8);
    });
  } else if (jenis === "mobil") {
    // daun bawah padat + bingkai jendela kaca di atas, handle tarik
    const bawahH = tinggi * 0.52;
    box(lebar, bawahH, 0.09, cat, 0, bawahH / 2, 0, panel);
    box(lebar * 0.92, 0.07, 0.1, mat("#2e3238", 0.6), 0, bawahH * 0.32, 0, panel);
    const atasH = tinggi - bawahH;
    box(lebar, 0.09, 0.09, cat, 0, tinggi - 0.045, 0, panel);
    box(0.09, atasH, 0.09, cat, -lebar / 2 + 0.045, bawahH + atasH / 2, 0, panel);
    box(0.09, atasH, 0.09, cat, lebar / 2 - 0.045, bawahH + atasH / 2, 0, panel);
    box(lebar - 0.14, atasH - 0.14, 0.03, kacaPintu(o.kacaWarna), 0, bawahH + atasH / 2, 0, panel);
    gagangBar(1, 0.36);
    // pegangan tarik dalam + sandaran lengan
    gagangBar(-1, 0.3);
    box(lebar * 0.7, 0.09, 0.14, mat("#4a4238", 0.85), 0, bawahH - 0.12, -0.1, panel);
  } else if (jenis === "pesawat" || jenis === "kapal") {
    // daun melengkung halus + jendela bulat + tuas putar
    const daun = box(lebar, tinggi, 0.1, cat, 0, tinggi / 2, 0, panel);
    daun.scale.z = 1;
    box(lebar * 0.86, tinggi * 0.9, 0.04, mat("#eef2f6", 0.6), 0, tinggi / 2, -0.06, panel);
    const wy = tinggi * 0.72;
    [1, -1].forEach((s) => {
      const ring = mesh(new THREE.TorusGeometry(0.17, 0.035, 10, 26), logam, 0, wy, s * 0.055, panel);
      void ring;
      const kaca = cyl(0.16, 0.16, 0.03, kacaPintu("#bfe4f8"), 0, wy, s * 0.05, panel, 24);
      kaca.rotation.x = Math.PI / 2;
    });
    [1, -1].forEach((s) => {
      cyl(0.05, 0.05, 0.06, logam, hx, handleY, s * 0.07, panel, 12).rotation.x = Math.PI / 2;
      const tuas = box(0.3, 0.05, 0.045, emas, hx - 0.12, handleY, s * 0.12, panel);
      tuas.rotation.y = s * 0.1;
      sph(0.04, emas, hx - 0.26, handleY, s * 0.13, panel, 8);
    });
    // garis aksen bawah daun
    box(lebar * 0.9, 0.1, 0.11, emas, 0, 0.16, 0, panel);
  } else if (jenis === "kaca" || jenis === "geser" || jenis === "lipat") {
    // bingkai + kaca besar (toko/bus/kereta/angkot)
    box(lebar, 0.1, 0.08, cat, 0, tinggi - 0.05, 0, panel);
    box(lebar, 0.16, 0.08, cat, 0, 0.08, 0, panel);
    box(0.1, tinggi, 0.08, cat, -lebar / 2 + 0.05, tinggi / 2, 0, panel);
    box(0.1, tinggi, 0.08, cat, lebar / 2 - 0.05, tinggi / 2, 0, panel);
    box(lebar, 0.08, 0.08, cat, 0, tinggi * 0.42, 0, panel);
    box(lebar - 0.16, tinggi * 0.5, 0.03, kacaPintu(o.kacaWarna), 0, tinggi * 0.7, 0, panel);
    box(lebar - 0.16, tinggi * 0.3, 0.03, kacaPintu(o.kacaWarna), 0, tinggi * 0.24, 0, panel);
    if (jenis === "lipat") box(0.07, tinggi, 0.09, logam, 0, tinggi / 2, 0, panel);
    gagangBar(1, 0.3);
    gagangBar(-1, 0.3);
  } else {
    // panel rumah/apartemen/kamar: daun padat panel hias + tuas emas
    box(lebar, tinggi, 0.08, cat, 0, tinggi / 2, 0, panel);
    [1, -1].forEach((s) => {
      box(lebar * 0.66, tinggi * 0.32, 0.03, mat(warna, 0.4), 0, tinggi * 0.72, s * 0.05, panel);
      box(lebar * 0.66, tinggi * 0.32, 0.03, mat(warna, 0.4), 0, tinggi * 0.28, s * 0.05, panel);
      gagangTuas(s);
    });
  }
  // engsel logam terlihat di pivot
  if (jenis !== "geser") {
    [0.32, tinggi - 0.32].forEach((y) =>
      cyl(0.032, 0.032, 0.24, logam, 0, y, 0, pivot, 8));
  } else {
    // rel geser atas
    box(lebar * 2.1, 0.07, 0.1, logam, lebar * 0.5, tinggi + 0.06, 0, pivot);
  }

  const handleLuar = new THREE.Object3D();
  handleLuar.position.set(hx, handleY, 0.12);
  panel.add(handleLuar);
  const handleDalam = new THREE.Object3D();
  handleDalam.position.set(hx, handleY, -0.12);
  panel.add(handleDalam);

  let buka = 0;
  const setOpen = (k: number) => {
    buka = clamp(k);
    if (jenis === "geser") {
      panel.position.x = lebar / 2 + buka * lebar * 0.94;
      pivot.rotation.y = 0;
    } else if (jenis === "lipat") {
      // pintu lipat bus: daun berputar + menyusut ke samping engsel
      pivot.rotation.y = arah * buka * 1.35;
      panel.position.x = lebar / 2 - buka * lebar * 0.28;
      panel.scale.x = 1 - buka * 0.45;
    } else {
      pivot.rotation.y = arah * buka * sudutMaks;
    }
  };
  setOpen(0);
  return {
    pivot, panel, lebar, tinggi, jenis, setOpen,
    getOpen: () => buka,
    handleLuar, handleDalam,
    handleWorld: (sisi) => {
      pivot.updateWorldMatrix(true, true);
      return (sisi === "luar" ? handleLuar : handleDalam).getWorldPosition(new THREE.Vector3());
    },
  };
}

/** Tangan karakter memegang gagang pintu PAS mengikuti gerakan daun.
 *  Panggil tiap frame setelah setOpen. */
export function posePegangPintu(actor: StudioActor, pintu: Pintu, sisi: "luar" | "dalam", tangan: 0 | 1 = 1) {
  poseTangan(actor, tangan, pintu.handleWorld(sisi));
}

// ============================================================
// HP DI GENGGAMAN — sesuai skill lamaran, tidak melayang/tembus
// ============================================================
export interface HP {
  root: THREE.Group;
  /** mode layar: chat menyala / telepon / kamera / mati */
  setLayar: (mode: "chat" | "telepon" | "kamera" | "mati", scroll?: number) => void;
  /** ibu jari kanan di atas layar (bergerak saat scroll) */
  ibuJari: THREE.Group;
  /** anchor tepi kiri HP untuk tangan kedua */
  tepiKiri: THREE.Object3D;
}

function teksturChat(): THREE.Texture {
  // layar chat panjang: digeser offset.y untuk efek scroll ibu jari
  return canvasTex(160, 640, (c, W, H) => {
    c.fillStyle = "#e8f4ec"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#2e7a5e"; c.fillRect(0, 0, W, 44);
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(24, 22, 13, 0, 7); c.fill();
    c.fillRect(46, 14, 62, 8); c.fillRect(46, 27, 40, 6);
    const gelembung: [boolean, number][] = [
      [false, 52], [true, 40], [false, 66], [false, 34], [true, 58],
      [true, 36], [false, 48], [true, 70], [false, 38], [true, 44],
    ];
    let y = 58;
    gelembung.forEach(([kanan, h], i) => {
      const w = 78 + ((i * 37) % 34);
      const x = kanan ? W - w - 10 : 10;
      c.fillStyle = kanan ? "#b8e6c8" : "#ffffff";
      c.beginPath(); c.roundRect(x, y, w, h, 10); c.fill();
      c.fillStyle = "rgba(60,80,70,0.55)";
      for (let r = 0; r < Math.floor(h / 15); r++)
        c.fillRect(x + 9, y + 9 + r * 15, w - 18 - ((i + r) % 3) * 14, 5);
      y += h + 12;
    });
  });
}
function teksturTelepon(): THREE.Texture {
  return canvasTex(160, 320, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#3a6a96"); g.addColorStop(1, "#7ab0d8");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(W / 2, 96, 38, 0, 7); c.fill();
    c.fillStyle = "#c8dcea";
    c.beginPath(); c.arc(W / 2, 86, 16, 0, 7); c.fill();
    c.beginPath(); c.arc(W / 2, 128, 24, 0, 7); c.fill();
    c.fillStyle = "#ffffff";
    c.fillRect(W / 2 - 34, 152, 68, 9); c.fillRect(W / 2 - 22, 168, 44, 7);
    c.fillStyle = "#e05a4e";
    c.beginPath(); c.arc(W / 2, 268, 24, 0, 7); c.fill();
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(W / 2, 268, 10, 0, 7); c.fill();
  });
}
function teksturKamera(): THREE.Texture {
  return canvasTex(160, 320, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#8ac8f2"); g.addColorStop(0.62, "#cfeaf8"); g.addColorStop(0.63, "#7ab86a"); g.addColorStop(1, "#5a9a4e");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#fff2cc";
    c.beginPath(); c.arc(128, 52, 17, 0, 7); c.fill();
    c.fillStyle = "#ffffff";
    [[38, 58], [66, 48], [104, 84]].forEach(([x, y]) => {
      c.beginPath(); c.arc(x, y, 13, 0, 7); c.arc(x + 15, y + 3, 10, 0, 7); c.fill();
    });
    c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 3;
    c.strokeRect(48, 118, 64, 64);
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(W / 2, 282, 19, 0, 7); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 4;
    c.beginPath(); c.arc(W / 2, 282, 25, 0, 7); c.stroke();
  });
}

/** HP yang menempel di tangan kanan aktor: casing di genggaman,
 *  jari melingkungi tepi, ibu jari di atas layar. Layar menyala
 *  berisi chat/telepon/kamera. Pasang sekali, pose lewat poseHP. */
export function makeHP(actor: StudioActor, warnaCasing = "#2e4a6e"): HP {
  const kulit = mat(SKINS[actor.look.skin % SKINS.length][1], 0.62);
  const root = new THREE.Group();
  // telapak tangan kanan ada di elbows[1] (0,-0.36,0) r=0.085;
  // HP duduk di genggaman, layar menghadap aktor (+Z lokal siku)
  root.position.set(0, -0.4, 0.055);
  root.scale.setScalar(1.18);
  root.rotation.x = 0.5;
  actor.elbows[1].add(root);
  box(0.19, 0.37, 0.03, mat(warnaCasing, 0.35, undefined, 1, 0.3), 0, 0, 0, root);
  box(0.175, 0.355, 0.012, mat("#14181e", 0.3), 0, 0, 0.014, root);
  const texChat = teksturChat();
  texChat.repeat.set(1, 0.5);
  const layarMat = new THREE.MeshBasicMaterial({ map: texChat });
  const layar = mesh(new THREE.PlaneGeometry(0.16, 0.335), layarMat, 0, 0, 0.021, root, false);
  void layar;
  // kamera belakang + kilat
  cyl(0.026, 0.026, 0.014, mat("#1c222c", 0.3), -0.055, 0.14, -0.018, root, 14).rotation.x = Math.PI / 2;
  sph(0.014, mat("#fff2cc", 0.3, "#ffe9a8", 0.9), -0.055, 0.085, -0.018, root, 8);
  // jari-jari melingkungi tepi kanan casing (tidak tembus layar)
  [-0.1, -0.035, 0.03].forEach((y) => {
    const jari = mesh(new THREE.CapsuleGeometry(0.026, 0.07, 4, 10), kulit, 0.1, y, 0.012, root);
    jari.rotation.set(0.5, 0, 1.25);
  });
  // jari kelingking menopang bawah HP
  const bawah = mesh(new THREE.CapsuleGeometry(0.025, 0.08, 4, 10), kulit, 0.02, -0.2, 0.01, root);
  bawah.rotation.z = Math.PI / 2 - 0.25;
  // ibu jari di atas layar, bergerak naik-turun saat scroll
  const ibuJari = new THREE.Group();
  ibuJari.position.set(0.045, -0.06, 0.032);
  root.add(ibuJari);
  const ibu = mesh(new THREE.CapsuleGeometry(0.028, 0.075, 4, 10), kulit, 0, 0.03, 0, ibuJari);
  ibu.rotation.z = -0.5;
  const tepiKiri = new THREE.Object3D();
  tepiKiri.position.set(-0.1, -0.08, 0.01);
  root.add(tepiKiri);
  // jari tangan kiri ikut melingkungi tepi saat dua tangan (selalu ada,
  // terlihat wajar dari depan; tangan kiri IK ke tepiKiri)
  [-0.13, -0.07].forEach((y) => {
    const jari = mesh(new THREE.CapsuleGeometry(0.025, 0.06, 4, 10), kulit, -0.1, y, 0.012, root);
    jari.rotation.set(0.5, 0, -1.25);
  });

  const texTel = teksturTelepon();
  const texKam = teksturKamera();
  let modeKini = "";
  const setLayar = (mode: "chat" | "telepon" | "kamera" | "mati", scroll = 0) => {
    if (mode !== modeKini) {
      modeKini = mode;
      layarMat.map = mode === "chat" ? texChat : mode === "telepon" ? texTel : mode === "kamera" ? texKam : null;
      layarMat.color.set(mode === "mati" ? "#14181e" : "#ffffff");
      layarMat.needsUpdate = true;
    }
    if (mode === "chat") texChat.offset.y = 0.5 - clamp(scroll) * 0.5;
  };
  setLayar("chat", 0);
  return { root, setLayar, ibuJari, tepiKiri };
}

export type ModeHP = "scroll" | "duaTangan" | "telepon" | "foto" | "selfie";

/** Pose pegang HP: scroll satu tangan (ibu jari bergerak + layar
 *  ikut bergeser), dua tangan, telepon tempel telinga, foto dua
 *  tangan terangkat, selfie lengan terentang. HP selalu di
 *  genggaman, tidak melayang/tembus jari. */
export function poseHP(actor: StudioActor, hp: HP, mode: ModeHP, t: number) {
  const s = skalaAktor(actor);
  actor.body.rotation.x = 0.04;
  if (mode === "scroll" || mode === "duaTangan") {
    hp.setLayar("chat", (Math.sin(t * 0.9) * 0.5 + 0.5) * 0.85);
    hp.root.rotation.set(0.5, 0, 0);
    // tangan kanan memegang HP di depan dada, siku menekuk santai
    poseTangan(actor, 1, titikAktor(actor, 0.2, 1.22, 0.58));
    const geser = Math.sin(t * 2.6);
    hp.ibuJari.position.y = -0.06 + geser * 0.055;
    hp.ibuJari.rotation.x = -Math.max(0, geser) * 0.35;
    actor.head.rotation.x = 0.42; // menunduk melihat layar
    actor.head.rotation.y = Math.sin(t * 0.7) * 0.06;
    if (mode === "duaTangan") {
      hp.root.updateWorldMatrix(true, false);
      poseTangan(actor, 0, hp.tepiKiri.getWorldPosition(new THREE.Vector3()));
    } else {
      poseTangan(actor, 0, titikAktor(actor, -0.42, 0.82, 0.1));
    }
  } else if (mode === "telepon") {
    hp.setLayar("telepon");
    hp.root.rotation.set(0.15, 0, -0.12);
    hp.ibuJari.position.y = -0.1;
    // HP menempel di telinga kanan: tangan IK ke sisi kepala
    const kepala = actor.head.getWorldPosition(new THREE.Vector3());
    const kanan = arahKanan(actor), hadap = arahHadap(actor);
    const telinga = kepala.add(kanan.multiplyScalar(0.42 * s)).add(hadap.multiplyScalar(0.05 * s));
    telinga.y -= 0.08 * s;
    poseTangan(actor, 1, telinga,
      arahKanan(actor).multiplyScalar(2).add(V3(0, -0.6, 0)));
    poseTangan(actor, 0, titikAktor(actor, -0.42, 0.84, 0.12));
    actor.head.rotation.z = -0.14; // kepala miring ke HP
    actor.head.rotation.x = 0.05;
    actor.head.rotation.y = Math.sin(t * 1.4) * 0.1;
    actor.face(Math.sin(t * 2.2) > 0 ? "talk" : "normal");
  } else if (mode === "foto") {
    hp.setLayar("kamera");
    hp.root.rotation.set(0.12, 0, 0);
    hp.ibuJari.position.y = -0.12;
    // dua tangan terangkat memegang HP mendatar di depan wajah
    poseTangan(actor, 1, titikAktor(actor, 0.2, 1.72, 0.52));
    hp.root.updateWorldMatrix(true, false);
    poseTangan(actor, 0, hp.tepiKiri.getWorldPosition(new THREE.Vector3()));
    actor.head.rotation.x = -0.04;
    actor.head.rotation.y = Math.sin(t * 0.8) * 0.14;
    actor.face("happy");
  } else {
    // selfie: lengan kanan terentang ke depan-atas, layar ke wajah
    hp.setLayar("kamera");
    hp.root.rotation.set(0.35, 0, 0.15);
    hp.ibuJari.position.y = -0.12;
    poseTangan(actor, 1, titikAktor(actor, 0.5, 2.25, 1.15));
    poseTangan(actor, 0, titikAktor(actor, -0.5, 1.35, 0.25));
    actor.arms[0].rotation.z = 0.9;
    actor.head.rotation.z = 0.16;
    actor.head.rotation.x = -0.12;
    actor.face("happy");
  }
}

// ============================================================
// NGINTIP JENDELA + MEMBUNGKUK
// ============================================================
export interface JendelaNgintip {
  root: THREE.Group;
  /** k=0 tirai tertutup, k=1 tirai terbuka bergeser ke samping */
  setTirai: (k: number) => void;
  /** anchor kusen kiri/kanan/bawah untuk tangan menempel pas */
  kusenKiri: THREE.Object3D;
  kusenKanan: THREE.Object3D;
  ambang: THREE.Object3D;
  /** titik tengah jendela (sasaran pandangan kepala) */
  tengah: THREE.Object3D;
}

/** Dinding + jendela berkusen dengan tirai geser dan cahaya hangat
 *  dari dalam, untuk adegan ngintip. Jendela menghadap +Z. */
export function makeJendelaNgintip(warnaDinding = "#f2e4c8", warnaTirai = "#7ab0c8"): JendelaNgintip {
  const root = new THREE.Group();
  const dinding = mat(warnaDinding, 0.92);
  // dinding dengan lubang jendela 1.5 x 1.5 di tengah (y 1.05..2.55)
  box(1.6, 3.6, 0.24, dinding, -1.55, 1.8, 0, root);
  box(1.6, 3.6, 0.24, dinding, 1.55, 1.8, 0, root);
  box(1.5, 1.05, 0.24, dinding, 0, 0.525, 0, root);
  box(1.5, 1.05, 0.24, dinding, 0, 3.075, 0, root);
  // cahaya hangat ruangan di balik jendela + siluet perabot samar
  const cahaya = mesh(new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({ color: "#ffe9c0" }), 0, 1.8, -0.55, root, false);
  void cahaya;
  box(0.7, 0.5, 0.1, mat("#c8a878", 0.9), -0.3, 1.35, -0.48, root);
  sph(0.16, mat("#e8b45a", 0.5, "#d89838", 0.9), 0.42, 2.15, -0.48, root, 12);
  // kusen putih + palang tengah + ambang lebar untuk tangan
  const kusen = mat("#f8f4ea", 0.55);
  box(1.66, 0.12, 0.3, kusen, 0, 2.61, 0, root);
  box(1.78, 0.1, 0.44, kusen, 0, 1.0, 0.06, root); // ambang menonjol
  box(0.12, 1.62, 0.3, kusen, -0.81, 1.8, 0, root);
  box(0.12, 1.62, 0.3, kusen, 0.81, 1.8, 0, root);
  box(0.07, 1.5, 0.1, kusen, 0, 1.8, -0.02, root);
  box(1.5, 0.07, 0.1, kusen, 0, 1.8, -0.02, root);
  const kaca = box(1.5, 1.5, 0.02, kacaPintu("#cfeaf8"), 0, 1.8, -0.08, root);
  (kaca.material as THREE.MeshStandardMaterial).opacity = 0.28;
  // rel tirai + dua tirai berlipit yang bergeser
  const rel = cyl(0.03, 0.03, 2.1, mat("#8a909c", 0.35, undefined, 1, 0.7), 0, 2.78, 0.16, root, 10);
  rel.rotation.z = Math.PI / 2;
  const buatTirai = (sisi: number) => {
    const g = new THREE.Group();
    const m = mat(warnaTirai, 0.92);
    for (let i = 0; i < 6; i++) {
      const lipit = cyl(0.055, 0.07, 1.85, m, sisi * (0.06 + i * 0.105), 0, Math.sin(i * 2.4) * 0.035, g, 8);
      lipit.scale.z = 0.55;
    }
    box(0.72, 0.16, 0.08, mat(warnaTirai, 0.85), sisi * 0.32, 0.98, 0, g);
    g.position.set(sisi * 0.06, 1.82, 0.17);
    root.add(g);
    return g;
  };
  const tiraiKiri = buatTirai(-1);
  const tiraiKanan = buatTirai(1);
  const setTirai = (k: number) => {
    const kk = clamp(k);
    tiraiKiri.position.x = lerp(-0.06, -0.78, kk);
    tiraiKanan.position.x = lerp(0.06, 0.78, kk);
    tiraiKiri.scale.x = 1 - kk * 0.45;
    tiraiKanan.scale.x = 1 - kk * 0.45;
  };
  setTirai(0);
  const anchor = (x: number, y: number, z: number) => {
    const a = new THREE.Object3D();
    a.position.set(x, y, z);
    root.add(a);
    return a;
  };
  return {
    root, setTirai,
    kusenKiri: anchor(-0.81, 1.62, 0.18),
    kusenKanan: anchor(0.81, 1.62, 0.18),
    ambang: anchor(0, 1.08, 0.3),
    tengah: anchor(0, 1.85, 0),
  };
}

/** Pose ngintip: badan condong ke jendela, dua tangan menempel pas
 *  di kusen/ambang, kepala miring mengintip lewat celah tirai.
 *  `k` 0..1 kedalaman ngintip; aktor diposisikan pemanggil di depan
 *  jendela menghadap jendela. */
export function poseNgintip(actor: StudioActor, j: JendelaNgintip, k: number, t: number) {
  const kk = clamp(k);
  j.setTirai(0.25 + kk * 0.65);
  actor.body.rotation.x = 0.1 + kk * 0.22;
  actor.body.position.y = Math.sin(t * 2) * 0.012;
  j.root.updateWorldMatrix(true, true);
  const kiri = j.kusenKiri.getWorldPosition(new THREE.Vector3());
  const kanan = j.kusenKanan.getWorldPosition(new THREE.Vector3());
  // tangan kiri di kusen kiri, tangan kanan menggeser tirai kanan
  poseTangan(actor, 0, kiri);
  const tiraiTitik = kanan.clone();
  tiraiTitik.x -= 0.25 - kk * 0.35;
  tiraiTitik.y += 0.35;
  tiraiTitik.z += 0.05;
  poseTangan(actor, 1, tiraiTitik);
  // kepala miring + menoleh mengintip, sesekali bergeser
  actor.head.rotation.z = 0.34 * kk;
  actor.head.rotation.y = Math.sin(t * 0.9) * 0.22 * kk;
  actor.head.rotation.x = 0.08 + Math.sin(t * 1.7) * 0.05;
  actor.face(kk > 0.55 ? "wow" : "normal");
  // kaki tetap menapak, satu kaki sedikit di depan (jinjit penasaran)
  const s = skalaAktor(actor);
  poseKaki(actor, 0, titikAktor(actor, -0.16, 0.06, -0.05));
  poseKaki(actor, 1, titikAktor(actor, 0.17, 0.06 + kk * 0.02, 0.22));
  void s;
}

export type ModeBungkuk = "ambil" | "hormat" | "tali";

/** Membungkuk wajar: punggung menekuk, pinggul mundur, lutut
 *  sedikit menekuk, kaki tetap menapak lantai (IK), kepala
 *  mengikuti. `k` 0 tegak .. 1 bungkuk penuh. Untuk "ambil",
 *  `target` = posisi dunia barang di lantai yang diraih tangan
 *  kanan; tangan lain bertumpu di lutut. */
export function poseMembungkuk(
  actor: StudioActor, k: number, mode: ModeBungkuk,
  target?: THREE.Vector3, t = 0,
) {
  const kk = clamp(k);
  const s = skalaAktor(actor);
  const bungkuk = mode === "hormat" ? 0.62 : 0.92;
  actor.body.rotation.x = kk * bungkuk;
  actor.body.position.z = -kk * 0.34;
  actor.body.position.y = -kk * 0.1 + Math.sin(t * 2.1) * 0.008;
  // kaki menapak tetap di lantai, lutut menekuk mengimbangi
  poseKaki(actor, 0, titikAktor(actor, -0.17, 0.06, 0.02));
  poseKaki(actor, 1, titikAktor(actor, 0.17, 0.06, mode === "tali" ? 0.3 : 0.02));
  if (mode === "ambil" && target) {
    poseTangan(actor, 1, target.clone().add(V3(0, 0.05 * s, 0)),
      arahKanan(actor).multiplyScalar(1.8).add(V3(0, -0.4, 0)));
    // tangan kiri bertumpu di lutut kiri
    poseTangan(actor, 0, titikAktor(actor, -0.2, 0.52, 0.3));
    actor.head.rotation.x = -0.35 * kk; // pandangan ke barang
  } else if (mode === "tali") {
    // dua tangan ke sepatu kanan yang maju ke depan
    const sepatu = titikAktor(actor, 0.17, 0.14, 0.38);
    poseTangan(actor, 1, sepatu.clone().add(V3(0.05 * s, 0.03, 0)));
    poseTangan(actor, 0, sepatu.clone().add(V3(-0.07 * s, 0.05, 0.04)));
    actor.head.rotation.x = -0.3 * kk;
  } else {
    // hormat: dua tangan rapat di depan dada/perut, kepala menunduk
    poseTangan(actor, 1, titikAktor(actor, 0.07, 1.12, 0.4));
    poseTangan(actor, 0, titikAktor(actor, -0.07, 1.12, 0.4));
    actor.head.rotation.x = 0.22 * kk;
  }
  actor.head.rotation.z = Math.sin(t * 1.3) * 0.03;
}

/** Barang kecil di lantai untuk diambil saat membungkuk (kunci/buku). */
export function makeBarangLantai(jenis: "kunci" | "buku" | "dompet" = "kunci") {
  const g = new THREE.Group();
  if (jenis === "kunci") {
    const ring = mesh(new THREE.TorusGeometry(0.07, 0.018, 8, 20),
      mat("#c8ccd6", 0.3, undefined, 1, 0.8), 0, 0.03, 0, g);
    ring.rotation.x = Math.PI / 2;
    box(0.16, 0.025, 0.05, mat("#d8b040", 0.35, undefined, 1, 0.7), 0.13, 0.03, 0.02, g);
    box(0.04, 0.025, 0.07, mat("#d8b040", 0.35, undefined, 1, 0.7), 0.19, 0.03, 0.05, g);
    sph(0.045, mat("#c86a8a", 0.6), -0.09, 0.04, 0.03, g, 10);
  } else if (jenis === "buku") {
    box(0.34, 0.06, 0.46, mat("#3a6a96", 0.7), 0, 0.04, 0, g);
    box(0.31, 0.045, 0.43, mat("#f8f4ea", 0.9), 0.012, 0.045, 0, g);
    box(0.2, 0.02, 0.3, mat("#e8b45a", 0.7), 0, 0.08, 0, g);
  } else {
    box(0.3, 0.07, 0.2, mat("#7a4a30", 0.75), 0, 0.04, 0, g);
    box(0.3, 0.03, 0.2, mat("#96603e", 0.75), 0, 0.085, 0, g);
  }
  return g;
}
