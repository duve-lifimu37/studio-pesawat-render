// Film "Roy Anak SMA — Janji Setelah Lulus" (88 detik, 11 beat x 8 detik).
// Project baru terpisah; adaptasi ORISINAL konsep adegan lamaran (teras rumah,
// meja seserahan, set acara keluarga, kotak cincin/buket/mic, karakter
// keluarga) ke harness render, digabung latar sekolah SMA dari kode 3D
// makeSekolahSMA (sekolah-sma.ts). Dialog ditulis baru. Cerita polos lucu:
// Roy menyatakan janji serius SETELAH LULUS, bukan pernikahan anak.
// Aturan user: full film tanpa tulisan adegan, subtitle karaoke kata aktif
// kuning, terang tanpa merah/kuning jenuh, pindah tempat ala dracin, barang
// dipegang pas, jalan normal, tanpa musik latar (efek bunyi di merge).
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, glow, lerp, mat, mesh, sky, smooth, sph, textPlane, tube } from "../original/util";
import { DEFAULT_FRIEND, DEFAULT_HERO, type Look } from "../catalog/looks";
import { makeStudioActor, type StudioActor } from "./character";
import { addHair100 } from "./hair100";
import { cheer, clap, mourn, place, point, rest, talk, walk } from "./film";
import { bubbleTree, makeRumah, makeScooter } from "./motor-rumah";
import { Character as LamaranCharacter } from "./lamaran-character";
import { makeSekolahSMA } from "./sekolah-sma";
import { CAMERA_SETTINGS, presetVisibleHeight, type CamPresetName } from "./camera-settings";
import * as P from "./props";

export interface RoyLine { start: number; dur: number; speaker: string; text: string }
export const ROY_LINES: RoyLine[] = [
  { start: 1.6, dur: 2.7, speaker: "roy", text: "Astaga… cincin janjiku jatuh menggelinding!" },
  { start: 9.6, dur: 4.0, speaker: "ibu", text: "Roy, tenang. Ibu bantu, kita siapkan baik-baik." },
  { start: 17.6, dur: 3.9, speaker: "guru", text: "Di sekolah fokus belajar. Janji serius, sampaikan sopan." },
  { start: 25.6, dur: 2.8, speaker: "dimas", text: "Roy, kotaknya tertukar sama kotak bekal!" },
  { start: 33.6, dur: 2.8, speaker: "sinta", text: "Hujan gerimis… buketnya kubantu pegang, Roy." },
  { start: 41.6, dur: 3.9, speaker: "ibu", text: "Mikrofon mati? Pakai suara lantang, Nak, Ibu temani." },
  { start: 49.6, dur: 3.2, speaker: "roy", text: "Seserahan kususun, kata-kataku kulatih pelan-pelan." },
  { start: 57.6, dur: 3.5, speaker: "roy", text: "Aku takut ditolak… aku hampir menyerah." },
  { start: 65.6, dur: 3.5, speaker: "guru", text: "Ingat tiga langkah: tenang, jujur, berani." },
  { start: 73.4, dur: 3.6, speaker: "roy", text: "Sinta, setelah lulus nanti, maukah kamu serius denganku?" },
  { start: 77.3, dur: 3.6, speaker: "sinta", text: "Mau, Roy! Kita belajar dulu, janji setelah lulus." },
  { start: 81.6, dur: 2.6, speaker: "dimas", text: "Terima kasih semuanya! Jangan lupa subscribe, ya!" },
];
export const ROY_BEATS = ROY_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-roy" }));

type V3 = [number, number, number];

// ---------- properti dipegang pas di tangan ----------
function ringBoxProp() {
  const g = new THREE.Group();
  box(0.34, 0.16, 0.3, mat("#7a4a6a", 0.45), 0, 0, 0, g);
  box(0.36, 0.04, 0.32, mat("#e8c040", 0.3, undefined, 1, 0.7), 0, 0.09, 0, g);
  box(0.28, 0.05, 0.24, mat("#f6e8f0", 0.8), 0, 0.1, 0, g); // bantalan
  const ring = mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 24), mat("#e8c040", 0.22, undefined, 1, 0.85), 0, 0.2, 0, g);
  sph(0.04, mat("#bfe4ff", 0.15, "#7ac0e8", 0.9), 0, 0.29, 0, g, 10);
  const lid = new THREE.Group(); lid.position.set(0, 0.1, -0.15); g.add(lid);
  box(0.34, 0.07, 0.3, mat("#8a5a7a", 0.45), 0, 0.035, 0.15, lid);
  lid.rotation.x = -1.9; // terbuka
  return { g, lid, ring };
}
function bouquetProp() {
  const g = new THREE.Group();
  const wrap = mesh(new THREE.ConeGeometry(0.24, 0.5, 14, 1, true), mat("#f2d8e4", 0.8), 0, 0.05, 0, g);
  wrap.rotation.x = Math.PI; wrap.material = (wrap.material as THREE.MeshStandardMaterial).clone();
  (wrap.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
  cyl(0.035, 0.045, 0.3, mat("#3f8a45", 0.8), 0, -0.18, 0, g, 8);
  const cols = ["#f2a7c3", "#ffffff", "#e88bb0", "#f6c453", "#c9a7e8"];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2, r = i === 8 ? 0 : 0.15;
    sph(0.085, mat(cols[i % cols.length], 0.65), Math.cos(a) * r, 0.34 + (i % 3) * 0.05, Math.sin(a) * r, g, 10);
    sph(0.035, mat("#f6c453", 0.6), Math.cos(a) * r, 0.4 + (i % 3) * 0.05, Math.sin(a) * r + 0.05, g, 8);
  }
  return g;
}
function trayProp() { // nampan seserahan dipegang dua tangan
  const g = new THREE.Group();
  cyl(0.42, 0.36, 0.05, mat("#c89838", 0.35, undefined, 1, 0.6), 0, 0, 0, g, 24);
  box(0.4, 0.22, 0.3, mat("#5b9bd5", 0.55), -0.12, 0.14, 0, g);
  box(0.42, 0.05, 0.32, mat("#f2a7c3", 0.6), -0.12, 0.27, 0, g);
  const cake = cyl(0.16, 0.18, 0.16, mat("#f6d9c6", 0.6), 0.24, 0.11, 0.05, g, 18);
  void cake;
  sph(0.05, mat("#e88bb0", 0.6), 0.24, 0.22, 0.05, g, 8);
  for (let i = 0; i < 5; i++) sph(0.045, mat("#f2a7c3", 0.65), -0.3 + i * 0.15, 0.05, 0.3, g, 8);
  return g;
}
function micProp() {
  const g = new THREE.Group();
  cyl(0.028, 0.035, 0.34, mat("#2b2b30", 0.4), 0, 0.05, 0, g, 10);
  sph(0.085, mat("#c9ced6", 0.35, undefined, 1, 0.6), 0, 0.3, 0, g, 12);
  return g;
}
function umbrellaProp() {
  const g = new THREE.Group();
  cyl(0.02, 0.02, 1.15, mat("#5a4632", 0.6), 0, 0.45, 0, g, 8);
  const dome = mesh(new THREE.SphereGeometry(1.05, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
    mat("#5b9bd5", 0.55), 0, 0.98, 0, g);
  dome.material = (dome.material as THREE.MeshStandardMaterial).clone();
  (dome.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
  sph(0.05, mat("#f4ecd2", 0.5), 0, 1.48, 0, g, 8);
  return g;
}
function phoneProp() {
  const g = new THREE.Group();
  box(0.2, 0.38, 0.035, mat("#17161c", 0.3), 0, 0.08, 0, g);
  box(0.17, 0.33, 0.04, mat("#bfe4ff", 0.2, "#5aa8d8", 0.7), 0, 0.08, 0.004, g);
  for (let i = 0; i < 3; i++) box(0.11, 0.045, 0.045, mat(i % 2 ? "#ffffff" : "#a8e0b8", 0.6), i % 2 ? 0.02 : -0.02, 0.18 - i * 0.1, 0.006, g);
  return g;
}
function lunchBoxProp() {
  const g = new THREE.Group();
  box(0.42, 0.2, 0.32, mat("#57b25e", 0.55), 0, 0, 0, g);
  box(0.44, 0.06, 0.34, mat("#f4ecd2", 0.6), 0, 0.13, 0, g);
  sph(0.09, mat("#f6c453", 0.6), -0.1, 0.2, 0, g, 10); // jeruk di atas bekal
  return g;
}
function backpack(a: StudioActor, color: string) {
  const g = new THREE.Group(); g.position.set(0, 1.32, -0.34); a.body.add(g);
  box(0.52, 0.68, 0.26, mat(color, 0.75), 0, 0, 0, g);
  box(0.4, 0.3, 0.08, mat("#f4ecd2", 0.7), 0, -0.12, -0.16, g);
  box(0.54, 0.1, 0.28, mat("#2e3238", 0.6), 0, 0.36, 0, g);
  [-1, 1].forEach((s) => tube([[s * 0.2, 0.3, 0.1], [s * 0.34, 0.05, 0.3], [s * 0.3, -0.3, 0.12]], 0.035, mat(color, 0.8), g, 8));
}
function schoolTie(a: StudioActor) {
  box(0.09, 0.42, 0.03, mat("#3a4a6a", 0.6), 0, 1.42, 0.26, a.body).rotation.x = 0.06;
  sph(0.035, mat("#5b9bd5", 0.4), -0.17, 1.52, 0.25, a.body, 8); // badge
}

// ---------- set pendukung (krem-biru konsisten) ----------
function interior(wall: string, floor: string) {
  const g = new THREE.Group();
  const fl = mesh(new THREE.PlaneGeometry(26, 20), mat(floor, 0.95), 0, 0, 2, g, false);
  fl.rotation.x = -Math.PI / 2;
  box(18, 7.5, 0.3, mat(wall, 0.9), 0, 3.75, -3.6, g);
  box(18, 0.5, 0.34, mat("#5b9bd5", 0.7), 0, 0.25, -3.58, g);
  return g;
}
function windowOn(g: THREE.Group, x: number, y: number, w = 1.9, h = 2.0, night = false) {
  box(w + 0.18, h + 0.18, 0.12, mat("#fbf7ec", 0.7), x, y, -3.42, g);
  box(w, h, 0.14, mat(night ? "#7ab8e8" : "#a8d4ec", 0.15, "#3a6a8a", night ? 0.55 : 0.4), x, y, -3.4, g);
  box(0.07, h, 0.16, mat("#fbf7ec", 0.7), x, y, -3.39, g);
  box(w, 0.07, 0.16, mat("#fbf7ec", 0.7), x, y, -3.39, g);
  if (night) { sph(0.17, mat("#fff6d8", 0.4, "#ffe9a0", 1.2), x + w * 0.28, y + h * 0.3, -3.3, g, 12).scale.z = 0.3; }
}
function seserahanTable(g: THREE.Group, x: number, z: number) {
  P.table(g, x, z, 2.6, 1.0, 0.95, mat("#fbf7ec", 0.8));
  const cols = ["#5b9bd5", "#f2a7c3", "#57b25e", "#c9a7e8"];
  cols.forEach((c, i) => {
    const bx = x - 0.95 + i * 0.63;
    box(0.5, 0.34, 0.42, mat(c, 0.55), bx, 1.17, z, g);
    box(0.52, 0.06, 0.44, mat("#f4ecd2", 0.6), bx, 1.37, z, g);
    sph(0.07, mat("#f2a7c3", 0.65), bx, 1.46, z, g, 8);
  });
  const bq = bouquetProp(); bq.position.set(x + 1.15, 1.15, z); bq.scale.setScalar(0.9); g.add(bq);
}
function garland(g: THREE.Group, y: number, z: number, w = 7) {
  const cols = ["#f2a7c3", "#ffffff", "#5b9bd5", "#f6c453", "#57b25e"];
  for (let i = 0; i <= 22; i++) {
    const x = -w / 2 + (i / 22) * w;
    sph(0.09, mat(cols[i % cols.length], 0.65), x, y - Math.sin((i / 22) * Math.PI) * 0.55, z, g, 8);
  }
}

export function createLamaranRoy() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 60, 0, 5));
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.5));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(7, 13, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 60 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#dcefff", 0.65); fill.position.set(-6, 5, 10); scene.add(fill);
  // awan lembut
  for (let i = 0; i < 6; i++) {
    const cl = new THREE.Group(); cl.position.set(-22 + i * 9, 12 + (i % 3), -34 - (i % 2) * 6); scene.add(cl);
    for (let k = 0; k < 5; k++) sph(1 + (k % 3) * 0.45, mat("#ffffff", 1), k * 1.15 - 2.2, (k % 2) * 0.35, 0, cl, 12).castShadow = false;
  }

  // ---------- set per beat ----------
  const sekolah = makeSekolahSMA(); scene.add(sekolah.root);
  const sets: THREE.Group[] = [];

  const rumahRoy = interior("#f3ead2", "#d8c8a8"); // 2 rumah Roy
  windowOn(rumahRoy, -3.4, 3.4); windowOn(rumahRoy, 3.6, 3.4, 1.5, 1.7);
  P.sofa(rumahRoy, -2.6, -2.2, "#5b9bd5", 0, 3.0);
  seserahanTable(rumahRoy, 2.2, -1.6);
  P.plant(rumahRoy, 4.6, -2.4, 1.2); garland(rumahRoy, 5.6, -3.3, 8);
  const doorPivot = new THREE.Group(); doorPivot.position.set(-5.6, 0, -3.35); rumahRoy.add(doorPivot);
  box(1.15, 2.7, 0.1, mat("#fbf7ec", 0.7), 0.57, 1.35, -0.04, doorPivot);
  box(1.0, 2.55, 0.12, mat("#7a4a30", 0.6), 0.57, 1.28, 0.02, doorPivot);
  sph(0.06, mat("#d8b040", 0.3, undefined, 1, 0.8), 1.0, 1.25, 0.12, doorPivot, 10);
  rumahRoy.userData.door = doorPivot;
  scene.add(rumahRoy); sets[1] = rumahRoy;

  const kelas = (boardText: string | null) => {
    const g = interior("#eef2e2", "#d8cbb2");
    windowOn(g, -4.6, 3.6, 1.6, 2.2); windowOn(g, 4.6, 3.6, 1.6, 2.2);
    if (boardText) {
      box(5.6, 2.5, 0.1, mat("#5c3a20", 0.7), 0, 3.3, -3.4, g);
      const t = canvasTex(1024, 460, (c, W, H) => {
        c.fillStyle = "#1f4a36"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#eef4ea"; c.textAlign = "center";
        c.font = "bold 92px Arial, sans-serif";
        c.fillText("1. TENANG", W / 2, 130);
        c.fillText("2. JUJUR", W / 2, 260);
        c.fillText("3. BERANI", W / 2, 390);
      });
      mesh(new THREE.PlaneGeometry(5.35, 2.28), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), 0, 3.3, -3.33, g, false);
    } else {
      P.blackboard(g, 0, 3.3, -3.4, "Belajar Sopan Santun");
    }
    P.table(g, 0, -1.9, 2.2, 0.9, 0.95);
    [-2.9, -1.45, 1.45, 2.9].forEach((x, i) => {
      P.table(g, x, 1.7 + (i % 2) * 1.5, 1.25, 0.7, 0.82, mat("#a8713a", 0.7));
      P.chair(g, x, 2.35 + (i % 2) * 1.5, Math.PI, "#5b9bd5");
      box(0.34, 0.05, 0.26, mat(["#f2a7c3", "#5b9bd5", "#57b25e", "#f6c453"][i], 0.6), x - 0.25, 0.9, 1.7 + (i % 2) * 1.5, g);
    });
    P.plant(g, 5.2, -2.6, 1.1);
    scene.add(g);
    return g;
  };
  sets[2] = kelas(null);
  sets[8] = kelas("steps");

  const kantin = interior("#f6ecd8", "#e2d6bd"); // 4 kantin sekolah
  windowOn(kantin, 4.4, 3.6, 1.7, 2.0);
  const canopy = box(8.6, 0.1, 2.0, mat("#3a7ab8", 0.6), -0.6, 4.6, -2.7, kantin); canopy.rotation.x = 0.3;
  P.counter(kantin, -0.6, -2.3, 6.4, "#a8713a");
  for (let i = 0; i < 7; i++) {
    cyl(0.2, 0.16, 0.3, mat(["#f2a7c3", "#57b25e", "#f6c453", "#5b9bd5"][i % 4], 0.55), -3.2 + i * 0.85, 1.32, -2.3, kantin, 12);
    sph(0.11, mat("#ffffff", 0.6), -3.2 + i * 0.85, 1.52, -2.3, kantin, 8);
  }
  [-2.7, 2.7].forEach((x) => { P.table(kantin, x, 1.6, 1.7, 0.95, 0.85); P.chair(kantin, x - 0.6, 2.5, Math.PI, "#e88bb0"); P.chair(kantin, x + 0.6, 2.5, Math.PI, "#5b9bd5"); });
  P.plant(kantin, 5.4, -1.8, 1.2);
  scene.add(kantin); sets[3] = kantin;

  const teras = new THREE.Group(); // 5 teras rumah Sinta + gerimis
  const rumahSinta = makeRumah({ wall: "#eef0e4", gateX: 2.6, seed: 3 });
  rumahSinta.position.set(0, 0, -5.4); teras.add(rumahSinta);
  const wet = mesh(new THREE.PlaneGeometry(40, 24), mat("#9db8a8", 0.55), 0, -0.02, 3, teras, false);
  wet.rotation.x = -Math.PI / 2;
  const rain: THREE.Mesh[] = [];
  for (let i = 0; i < 130; i++) {
    const d = cyl(0.008, 0.008, 0.42, mat("#cfe8ff", 0.3, "#9fd0ff", 0.5), (Math.sin(i * 37.7) * 7), 0, (Math.cos(i * 23.3) * 3.5), teras, 4);
    d.rotation.z = 0.16; d.castShadow = false; rain.push(d);
  }
  scene.add(teras); sets[4] = teras;

  const balai = interior("#f0e8f2", "#d8cbb2"); // 6 balai keluarga
  [-4.2, -1.4, 1.4, 4.2].forEach((x, i) => box(2.4, 6.4, 0.16, mat(i % 2 ? "#c9d8f2" : "#f2d8e4", 0.9), x, 3.4, -3.35, balai));
  garland(balai, 6.3, -3.15, 9);
  seserahanTable(balai, 3.1, -1.9);
  [-3.4, -2.2, 2.2, 3.4].forEach((x) => P.chair(balai, x, 1.9, Math.PI, "#5b9bd5"));
  cyl(0.035, 0.05, 1.5, mat("#2e3238", 0.5), -2.5, 0.75, -0.6, balai, 8); // stand mic
  sph(0.09, mat("#c9ced6", 0.35, undefined, 1, 0.6), -2.5, 1.58, -0.6, balai, 10);
  scene.add(balai); sets[5] = balai;

  const perpus = interior("#e8eef4", "#cbb894"); // 7 perpustakaan
  P.shelf(perpus, -3.6, -3.0, 3.4, 4, 0, ["#5b9bd5", "#e88bb0", "#57b25e", "#f6c453", "#8e6cc8"]);
  P.shelf(perpus, 3.6, -3.0, 3.4, 4, 0, ["#57b25e", "#5b9bd5", "#f6c453", "#e88bb0", "#3a7ab8"]);
  windowOn(perpus, 0, 4.4, 1.7, 1.8);
  seserahanTable(perpus, 0, -0.9);
  P.table(perpus, -3.2, 1.8, 1.8, 0.95, 0.85); P.chair(perpus, -3.2, 2.7, Math.PI, "#57b25e");
  garland(perpus, 5.9, -3.25, 7);
  scene.add(perpus); sets[6] = perpus;

  const kamar = interior("#dfe9f4", "#b8c4d4"); // 8 kamar Roy, malam biru lembut terang
  windowOn(kamar, 3.2, 3.6, 1.9, 2.2, true);
  P.bed(kamar, -3.1, -1.2, "#5b9bd5", 0.25);
  P.table(kamar, 2.9, -2.2, 1.9, 0.85, 0.9);
  cyl(0.05, 0.09, 0.55, mat("#2e3238", 0.5), 2.3, 1.2, -2.3, kamar, 8);
  mesh(new THREE.ConeGeometry(0.3, 0.34, 16, 1, true), mat("#f6d9a0", 0.6, "#ffca60", 0.9), 2.3, 1.6, -2.3, kamar);
  const lampGlow = glow("#ffd890", 1.6, 0.5); lampGlow.position.set(2.3, 1.55, -2.1); kamar.add(lampGlow);
  const curtain = box(0.85, 2.3, 0.07, mat("#f2a7c3", 0.85), 2.55, 3.6, -3.28, kamar);
  kamar.userData.curtain = curtain;
  box(1.5, 1.9, 0.06, mat("#f2d8e4", 0.85), -0.6, 3.9, -3.4, kamar); // poster polos
  sph(0.34, mat("#f6c453", 0.7), -0.6, 4.25, -3.34, kamar, 14).scale.z = 0.25;
  scene.add(kamar); sets[7] = kamar;

  const ceremony = interior("#f4ecf0", "#e2d6bd"); // 10 set acara keluarga
  [-3.6, 3.6].forEach((x) => box(3.2, 6.6, 0.16, mat("#f2d8e4", 0.9), x, 3.5, -3.35, ceremony));
  box(4.2, 6.6, 0.14, mat("#fdf6ec", 0.9), 0, 3.5, -3.38, ceremony);
  const arch = mesh(new THREE.TorusGeometry(2.15, 0.11, 10, 40, Math.PI), mat("#c89838", 0.35, undefined, 1, 0.6), 0, 2.5, -2.9, ceremony);
  void arch;
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI;
    sph(0.13, mat(["#f2a7c3", "#ffffff", "#e88bb0"][i % 3], 0.65), Math.cos(a) * 2.15, 2.5 + Math.sin(a) * 2.15, -2.82, ceremony, 8);
  }
  const carpet = mesh(new THREE.PlaneGeometry(2.4, 7.5), mat("#3a8a8a", 0.95), 0, 0.02, 0.6, ceremony, false);
  carpet.rotation.x = -Math.PI / 2;
  seserahanTable(ceremony, -3.3, -1.7); seserahanTable(ceremony, 3.3, -1.7);
  [-3.6, -2.5, 2.5, 3.6].forEach((x) => P.chair(ceremony, x, 2.1, Math.PI, "#c9a7e8"));
  garland(ceremony, 6.5, -3.1, 9);
  scene.add(ceremony); sets[9] = ceremony;

  const lapanganExtra = new THREE.Group(); // 11 lapangan: banner terima kasih di depan sekolah
  const banner = new THREE.Group(); banner.position.set(0, 0.35, -3.6); lapanganExtra.add(banner);
  [-2.5, 2.5].forEach((x) => cyl(0.04, 0.04, 3.1, mat("#8a5a2a", 0.7), x, 1.55, 0, banner, 8));
  const bPlane = textPlane("TERIMA KASIH", 4.3, 0.85, "#1c4a7a", "#fdf6ec", "bold 96px Arial, sans-serif");
  bPlane.position.set(0, 2.55, 0.03); banner.add(bPlane);
  garland(banner, 3.25, 0.06, 5);
  scene.add(lapanganExtra);

  // cincin mainan yang menggelinding (hook) + confetti pastel
  const rollRing = new THREE.Group(); scene.add(rollRing);
  mesh(new THREE.TorusGeometry(0.12, 0.032, 10, 28), mat("#e8c040", 0.22, undefined, 1, 0.85), 0, 0, 0, rollRing);
  sph(0.055, mat("#bfe4ff", 0.15, "#7ac0e8", 1.0), 0, 0.14, 0, rollRing, 10);
  const confetti: THREE.Mesh[] = [];
  for (let i = 0; i < 70; i++) {
    const m = box(0.09, 0.14, 0.015, mat(["#f2a7c3", "#5b9bd5", "#57b25e", "#f6c453", "#c9a7e8"][i % 5], 0.6), 0, -10, 0, scene);
    m.castShadow = false; confetti.push(m);
  }

  // ---------- pemeran ----------
  const uniform = (name: string, gender: "pria" | "wanita", skin: number): Look => ({
    ...DEFAULT_HERO, name, gender, skin, hairStyle: 5, hairColor: 0,
    outfit: "seragam", top: "#f7f7f2", bottom: "#6a7280", hat: "none", tool: "none",
    glasses: false, mustache: false,
  });
  const cast = new THREE.Group(); scene.add(cast);
  const make = (look: Look, hair: number, hairColor: string, accent?: string) => {
    const a = makeStudioActor(look); addHair100(a, hair, hairColor, accent); cast.add(a.root); return a;
  };
  const roy = make(uniform("Roy", "pria", 1), 37, "#17110f");            // Curtain Belah Tengah
  const sinta = make(uniform("Sinta", "wanita", 0), 49, "#35200f");      // Ekor Kuda Tinggi
  const dimas = make(uniform("Dimas", "pria", 2), 21, "#17110f");        // Keriting Pendek Rapi
  const teman = make(uniform("Teman", "wanita", 4), 59, "#35200f");      // Kuncir Dua Ceria
  const guru = make({ ...DEFAULT_HERO, name: "Pak Guru", gender: "pria", skin: 2, hairStyle: 5, hairColor: 11, outfit: "kemeja", top: "#1e8a6a", bottom: "#3a4452", hat: "none", tool: "none", glasses: true, mustache: true }, 4, "#4c4f5a");
  const ibu = make({ ...DEFAULT_FRIEND, name: "Ibu", gender: "wanita", skin: 1, hairStyle: 5, hairColor: 0, outfit: "dress", top: "#2e9a8a", bottom: "#1e6a5e", hat: "none", tool: "none", glasses: false, mustache: false }, 55, "#17110f"); // Cepol Rendah
  const papa = make({ ...DEFAULT_HERO, name: "Papa Sinta", gender: "pria", skin: 2, hairStyle: 5, hairColor: 11, outfit: "kemeja", top: "#3a6ab8", bottom: "#2e3444", hat: "peci", tool: "none", glasses: true, mustache: true }, 2, "#a9adb8");
  const tante = make({ ...DEFAULT_FRIEND, name: "Tante", gender: "wanita", skin: 0, hairStyle: 5, hairColor: 0, outfit: "dress", top: "#c97ab8", bottom: "#8a4a7a", hat: "none", tool: "none", glasses: false, mustache: false }, 73, "#f2a7c3"); // Hijab Segi Empat
  const warga = make({ ...DEFAULT_HERO, name: "Warga", gender: "pria", skin: 3, hairStyle: 5, hairColor: 0, outfit: "kaos", top: "#e88a4a", bottom: "#3c5a86", hat: "none", tool: "none", glasses: false, mustache: false }, 8, "#17110f");
  const all = [roy, sinta, dimas, teman, guru, ibu, papa, tante, warga];
  [roy, sinta, dimas, teman].forEach(schoolTie);
  backpack(roy, "#2e4a7a"); backpack(sinta, "#e88bb0"); backpack(dimas, "#2e7a4a"); backpack(teman, "#7a5aa8");

  // properti tangan (menempel di genggaman, tidak melayang)
  const hand = (a: StudioActor, prop: THREE.Object3D, x = 0, y = -0.4, z = 0.06) => {
    prop.position.set(x, y, z); a.elbows[1].add(prop); return prop;
  };
  const royBox = ringBoxProp(); hand(roy, royBox.g);
  const royBouquet = bouquetProp(); hand(roy, royBouquet, 0, -0.34, 0.1);
  const royTray = trayProp(); royTray.rotation.x = 1.35; hand(roy, royTray, -0.1, -0.42, 0.22);
  const dimasLunch = lunchBoxProp(); hand(dimas, dimasLunch);
  const dimasMic = micProp(); hand(dimas, dimasMic, 0, -0.36, 0.05);
  const sintaUmb = umbrellaProp(); hand(sinta, sintaUmb, 0, -0.42, 0.05);
  const ibuTray = trayProp(); ibuTray.rotation.x = 1.35; hand(ibu, ibuTray, -0.1, -0.42, 0.22);
  const royPhone = phoneProp(); royPhone.scale.setScalar(1.35); hand(roy, royPhone, 0, -0.38, 0.12);
  const held = [royBox.g, royBouquet, royTray, dimasLunch, dimasMic, sintaUmb, ibuTray, royPhone];

  // ---------- pose bantu ----------
  const holdBoth = (a: StudioActor, t: number) => {
    a.arms[0].rotation.set(-0.95 + Math.sin(t * 2.2) * 0.04, 0, -0.38);
    a.arms[1].rotation.set(-0.95 + Math.cos(t * 2.2) * 0.04, 0, 0.38);
    a.elbows.forEach((e) => (e.rotation.x = -0.45));
  };
  const holdRight = (a: StudioActor, t: number) => {
    a.arms[1].rotation.set(-1.05 + Math.sin(t * 2.4) * 0.05, 0, 0.22);
    a.elbows[1].rotation.x = -0.35;
  };
  const kneel = (a: StudioActor, t: number) => {
    a.body.position.y = -0.58 + Math.sin(t * 2.0) * 0.015;
    a.body.rotation.x = 0.1;
    a.legs[0].rotation.x = -1.45; a.knees[0].rotation.x = 1.5;   // kaki depan menapak
    a.legs[1].rotation.x = 0.25; a.knees[1].rotation.x = 2.15;   // lutut belakang di lantai
    holdBoth(a, t);
    a.head.rotation.x = -0.18; // menatap ke atas ke Sinta
  };
  const walkIn = (a: StudioActor, x0: number, x1: number, z: number, u: number, t: number, s = 0.94) => {
    // jalan normal manusia: kepala-badan-kaki searah arah jalan
    const k = smooth(clamp(u / 2.4));
    const x = lerp(x0, x1, k);
    const dir = x1 >= x0 ? Math.PI / 2 : -Math.PI / 2;
    place(a, x, z, k < 0.92 ? dir : lerp(dir, 0, (k - 0.92) / 0.08), 0, s);
    if (k < 0.98) walk(a, t, 7.5, 0.5 * (1 - k * 0.4));
  };


  // ---------- adegan motor penutup: motor BIRU, karakter basis skill lamaran ----------
  // Cara bermotor yang baik (aturan skill lamaran): pengemudi duduk mundur pas
  // di tengah jok tidak menempel setang, badan tegak santai lean kecil, siku
  // menekuk dua tangan grip setang pas (target IK grip), kaki menekuk di
  // floorboard; penumpang duduk penuh jok belakang pegang grab rail, kaki di
  // peg; helm biru pas, rambut tidak tembus helm; dilarang tembus/melayang.
  const scooter = makeScooter("#2563c9"); // motor BIRU saja
  scooter.root.visible = false;
  scene.add(scooter.root);
  const riderRoy = new LamaranCharacter({ skin: "#c98052", hair: "#17110f", hairStyle: "none", outfit: "casual" });
  const riderSinta = new LamaranCharacter({ skin: "#eaa878", hair: "#35200f", hairStyle: "none", outfit: "casual", female: true });
  const hairOn = (c: LamaranCharacter, id: number, color: string) => {
    const before = c.headGroup.children.length;
    addHair100({ head: c.headGroup } as never, id, color);
    const g = c.headGroup.children[before];
    g.scale.setScalar(0.47 / 0.4); g.position.y = -0.015;
  };
  hairOn(riderRoy, 1, "#17110f");    // buzz di bawah helm
  hairOn(riderSinta, 43, "#35200f"); // bob pendek di bawah helm
  const DS = 0.78, PS = 0.74, HIP = 0.62;
  riderRoy.root.scale.setScalar(DS); riderSinta.root.scale.setScalar(PS);
  scooter.root.add(riderRoy.root, riderSinta.root);
  const toLocal = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number) => {
    const d = pt.clone().sub(rootPos);
    return new THREE.Vector3(-d.z / scale, d.y / scale, d.x / scale);
  };
  const handT = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number, lean: number) => {
    const l = toLocal(pt, rootPos, scale); l.y -= HIP;
    const c = Math.cos(-lean), sn = Math.sin(-lean);
    return [l.x, l.y * c - l.z * sn, l.y * sn + l.z * c] as [number, number, number];
  };
  const footT = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number) => {
    const l = toLocal(pt, rootPos, scale);
    return [l.x, l.y, l.z] as [number, number, number];
  };
  const poseRiders = (t: number, dist: number) => {
    const lean = 0.07;
    const dPos = scooter.driverSeat, pPos = scooter.passengerSeat;
    const grips = scooter.grips.map((g) => new THREE.Vector3(g.x - 0.01, g.y + 0.07, g.z));
    riderRoy.pose({
      p: [dPos.x, dPos.y + Math.sin(t * 2.2) * 0.006, dPos.z], ry: Math.PI / 2, hipY: HIP, lean,
      l: handT(grips[1], dPos, DS, lean), r: handT(grips[0], dPos, DS, lean),
      lf: footT(scooter.floorboards[1], dPos, DS), rf: footT(scooter.floorboards[0], dPos, DS),
      head: [0.02, Math.sin(t * 0.9) * 0.04, 0], mouth: "grin", helmet: "blue",
    }, t);
    const rails = scooter.grabRails.map((g) => new THREE.Vector3(g.x, g.y + 0.06, g.z));
    riderSinta.pose({
      p: [pPos.x, pPos.y + Math.sin(t * 2.5 + 1.3) * 0.006, pPos.z], ry: Math.PI / 2, hipY: HIP, lean: 0.03,
      l: handT(rails[1], pPos, PS, 0.03), r: handT(rails[0], pPos, PS, 0.03),
      lf: footT(scooter.pegs[1], pPos, PS), rf: footT(scooter.pegs[0], pPos, PS),
      head: [0, 0.35, 0], mouth: "grin", helmet: "blue",
    }, t);
    scooter.update(dist, 0.8, t);
    scooter.kickstand.rotation.x = -1.15;
  };


  // ---------- peta menyambung: sekolah -> jalan utama -> persimpangan ->
  // gerbang komplek -> komplek perumahan (rumah krem genteng cokelat) ----------
  const peta = new THREE.Group(); peta.visible = false; scene.add(peta);
  {
    const grass = mesh(new THREE.PlaneGeometry(70, 46), mat("#69b45e", 0.95), 0, -0.05, -4, peta, false);
    grass.rotation.x = -Math.PI / 2;
    const roadM = mat("#565a63", 0.9), walkM = mat("#e2d5b8", 0.92), lineM = mat("#f4ecd2", 0.8);
    const road = (w: number, d: number, x: number, z: number) => {
      const r = mesh(new THREE.PlaneGeometry(w, d), roadM, x, 0, z, peta, false); r.rotation.x = -Math.PI / 2;
      const sw = mesh(new THREE.PlaneGeometry(w + (w > d ? 0 : 1.6), d + (d > w ? 0 : 1.6)), walkM, x, -0.02, z, peta, false);
      sw.rotation.x = -Math.PI / 2;
    };
    road(30, 3.6, -4, 2.7);          // jalan utama dari gerbang sekolah
    road(3.6, 17, 6, -3.4);          // jalan komplek menyambung di persimpangan T
    for (let x = -18; x < 4; x += 2.2) box(1.1, 0.02, 0.16, lineM, x, 0.015, 2.7, peta);
    for (let z = -11; z < 0.5; z += 2.2) box(0.16, 0.02, 1.1, lineM, 6, 0.015, z, peta);
    // zebra cross di persimpangan
    for (let i = 0; i < 5; i++) box(0.45, 0.02, 3.0, mat("#ffffff", 0.8), 2.6 + i * 0.75, 0.02, 2.7, peta);
    // gerbang sekolah di ujung barat jalan utama
    [-1.9, 1.9].forEach((dz) => {
      box(0.8, 2.4, 0.8, mat("#eedfbe", 0.85), -13.5, 1.2, 2.7 + dz, peta);
      box(0.95, 0.2, 0.95, mat("#4a8ac8", 0.6), -13.5, 2.5, 2.7 + dz, peta);
      sph(0.26, mat("#ffffff", 0.35, "#fff2cc", 0.55), -13.5, 2.95, 2.7 + dz, peta, 14);
    });
    // gerbang komplek + pos satpam di mulut jalan komplek
    [3.9, 8.1].forEach((x) => {
      box(0.75, 2.3, 0.75, mat("#eedfbe", 0.85), x, 1.15, -0.9, peta);
      box(0.9, 0.2, 0.9, mat("#4a8ac8", 0.6), x, 2.4, -0.9, peta);
      sph(0.24, mat("#ffffff", 0.35, "#fff2cc", 0.55), x, 2.82, -0.9, peta, 14);
    });
    const pos = new THREE.Group(); pos.position.set(9.3, 0, -0.9); peta.add(pos);
    box(1.7, 2.2, 1.7, mat("#f3ead2", 0.85), 0, 1.1, 0, pos);
    box(2.0, 0.14, 2.0, mat("#a96a4a", 0.85), 0, 2.35, 0, pos);
    box(1.1, 0.9, 0.08, mat("#a8d4ec", 0.15, "#3a6a8a", 0.4), 0, 1.45, 0.87, pos);
    box(0.7, 1.5, 0.08, mat("#7a4a30", 0.6), -0.35, 0.75, -0.87, pos);
    // deretan rumah komplek kiri-kanan jalan, variasi warna dinding
    const wallCols = ["#f0e3c8", "#e8f0e2", "#f6e8d8", "#eef0e4", "#f3e2ee", "#e2ecf6"];
    [-3.2, -7.4, -11.6].forEach((z, i) => {
      const h = makeRumah({ wall: wallCols[i % wallCols.length], gateX: 0, seed: i });
      h.position.set(0.6, 0, z); h.rotation.y = Math.PI / 2; h.scale.setScalar(0.92); peta.add(h);
      const h2 = makeRumah({ wall: wallCols[(i + 3) % wallCols.length], gateX: 0, seed: i + 2 });
      h2.position.set(11.4, 0, z - 1.6); h2.rotation.y = -Math.PI / 2; h2.scale.setScalar(0.92); peta.add(h2);
    });
    // lampu jalan + pohon bulat + taman kecil
    [[-8, 0.4], [-1, 5.0], [3.6, -3.4], [8.4, -6.4], [3.6, -9.6]].forEach(([x, z]) => {
      cyl(0.05, 0.07, 2.9, mat("#2e3238", 0.5), x, 1.45, z, peta, 8);
      sph(0.18, mat("#ffffff", 0.35, "#fff2cc", 0.6), x, 3.05, z, peta, 12);
    });
    [[-10, 6.2], [0, -1.6], [10.5, 4.6], [2.2, -13]].forEach(([x, z], i) => {
      const t = bubbleTree(1.1, i); t.position.set(x, 0, z); peta.add(t);
    });
    box(4.4, 0.25, 2.6, mat("#3f8a45", 0.95), -3.5, 0.12, 7.2, peta);
    for (let i = 0; i < 16; i++) sph(0.09, mat(["#f2a7c3", "#ffffff", "#e88bb0"][i % 3], 0.7), -5.3 + (i % 8) * 0.52, 0.34, 6.6 + Math.floor(i / 8) * 1.1, peta, 8);
  }
  // rute motor 360: waypoint menyambung, heading + lean mengikuti belokan
  const ROUTE: [number, number][] = [[-11, 2.7], [1.5, 2.7], [4.6, 2.45], [6, 0.9], [6, -2.6], [6, -5.6]];
  const routePoint = (k: number) => {
    const segs: number[] = []; let total = 0;
    for (let i = 1; i < ROUTE.length; i++) {
      const d = Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]);
      segs.push(d); total += d;
    }
    let dist = clamp(k) * total;
    for (let i = 0; i < segs.length; i++) {
      if (dist <= segs[i] || i === segs.length - 1) {
        const f = segs[i] ? clamp(dist / segs[i]) : 0;
        const [x0, z0] = ROUTE[i], [x1, z1] = ROUTE[i + 1];
        return { x: lerp(x0, x1, f), z: lerp(z0, z1, f), dx: x1 - x0, dz: z1 - z0, dist: clamp(k) * total };
      }
      dist -= segs[i];
    }
    return { x: 6, z: -5.6, dx: 0, dz: -1, dist: total };
  };

  // kamera dracin: 3 shot per beat, push-in halus, potongan cepat
  type Shot = { pos: V3; look: V3 };
  const CAM: Shot[][] = [
    [{ pos: [0.9, 2.2, 5.6], look: [-0.6, 1.6, 0.6] }, { pos: [2.1, 1.2, 4.4], look: [0.2, 0.8, 1.2] }, { pos: [0, 2.6, 8.6], look: [0, 1.5, -1] }],
    [{ pos: [2.2, 2.2, 5.4], look: [-0.4, 1.6, -0.4] }, { pos: [-1.8, 2.1, 4.4], look: [-0.7, 1.7, -0.4] }, { pos: [0.6, 2.5, 7.4], look: [0.4, 1.5, -1] }],
    [{ pos: [0, 2.6, 8.2], look: [0, 1.8, -1.6] }, { pos: [-2.0, 2.2, 4.6], look: [-0.8, 1.8, -1.2] }, { pos: [2.0, 2.1, 4.4], look: [1.1, 1.7, -0.4] }],
    [{ pos: [-2.2, 2.2, 5.2], look: [-0.8, 1.6, -0.2] }, { pos: [1.9, 2.1, 4.5], look: [0.9, 1.7, -0.2] }, { pos: [0, 2.5, 7.6], look: [0, 1.5, -0.6] }],
    [{ pos: [2.3, 2.2, 5.6], look: [0.2, 1.7, 0.4] }, { pos: [-1.9, 2.1, 4.6], look: [-0.5, 1.8, 0.4] }, { pos: [0, 2.7, 8.8], look: [0, 1.6, 0] }],
    [{ pos: [0, 2.6, 8.4], look: [0, 1.7, -1] }, { pos: [2.0, 2.1, 4.6], look: [0.9, 1.8, -0.4] }, { pos: [-2.0, 2.2, 5.0], look: [-0.9, 1.7, -0.4] }],
    [{ pos: [-2.1, 2.2, 5.2], look: [-0.7, 1.6, -0.6] }, { pos: [0.4, 2.0, 4.3], look: [0, 1.6, -0.8] }, { pos: [2.2, 2.3, 5.6], look: [0.8, 1.6, -0.8] }],
    [{ pos: [1.6, 2.0, 4.4], look: [0.2, 1.5, -0.6] }, { pos: [-1.4, 1.9, 3.9], look: [0, 1.6, -0.6] }, { pos: [0.6, 2.4, 5.4], look: [2.3, 1.7, -2.0] }],
    [{ pos: [0, 2.7, 8.4], look: [0, 2.0, -2] }, { pos: [-2.2, 2.3, 5.0], look: [-1.2, 2.2, -2.2] }, { pos: [1.9, 2.1, 4.5], look: [1.0, 1.7, -0.4] }],
    [{ pos: [-2.4, 2.0, 5.4], look: [-0.5, 1.4, -0.4] }, { pos: [0.9, 1.9, 4.6], look: [-0.1, 1.35, -0.5] }, { pos: [0, 2.7, 8.8], look: [0, 1.6, -0.8] }],
    [{ pos: [0, 2.8, 9.6], look: [0, 1.8, -1.4] }, { pos: [1.1, 2.2, 5.6], look: [1.4, 1.7, -0.6] }, { pos: [0, 3.4, 11.5], look: [0, 1.9, -2] }],
  ];
  const SHOT_PRESETS: CamPresetName[][] = [
    ["hookCloseUp", "insertBenda", "pullBackWide"],
    ["wideEstablishing", "pushInDialog", "mediumDialog"],
    ["wideEstablishing", "pushInDialog", "reactionCloseUp"],
    ["mediumDialog", "pushInDialog", "orbitDolly"],
    ["mediumDialog", "reactionCloseUp", "pullBackWide"],
    ["wideEstablishing", "pushInDialog", "mediumDialog"],
    ["insertBenda", "pushInDialog", "orbitDolly"],
    ["reactionCloseUp", "pushInDialog", "mediumDialog"],
    ["wideEstablishing", "insertBenda", "reactionCloseUp"],
    ["lowAngleHero", "pushInDialog", "wideEstablishing"],
    ["wideEstablishing", "mediumDialog", "trackingMotor360"],
  ];
  const camera = new THREE.PerspectiveCamera(CAMERA_SETTINGS.fovDeg, 720 / 1280, 0.1, 300); // FOV 28 preset kamera skill lamaran

  const update = (t: number) => {
    const beat = Math.min(10, Math.floor(t / 8));
    const u = t - beat * 8;
    sekolah.root.visible = beat === 0 || beat === 10;
    scooter.root.visible = false;
    peta.visible = false;
    lapanganExtra.visible = beat === 10;
    sets.forEach((s, i) => { if (s) s.visible = i === beat; });
    sekolah.update(t);
    held.forEach((h) => (h.visible = false));
    rollRing.visible = beat === 0;
    confetti.forEach((c) => (c.visible = beat === 9 && u > 5.4));
    if (beat === 4) rain.forEach((d, i) => {
      d.position.y = 5.5 - ((t * 3.4 + i * 0.37) % 5.5);
      d.position.x += Math.sin(i) * 0.0006;
    });
    if (beat === 9 && u > 5.4) confetti.forEach((c, i) => {
      const age = ((u - 5.4) * 0.55 + i * 0.13) % 1;
      c.position.set(Math.sin(i * 2.7) * 3.4, 5.2 - age * 5.0, -0.6 + Math.cos(i * 1.9) * 1.6);
      c.rotation.set(t * (2 + (i % 4)), t * 3 + i, i);
    });

    all.forEach((a, i) => rest(a, t, i * 1.31));

    switch (beat) {
      case 0: { // HOOK gerbang sekolah: cincin jatuh menggelinding
        place(roy, -0.85, 1.2, 0.35, 0, 0.94);
        royBox.g.visible = true; holdRight(roy, t);
        roy.face("wow"); roy.head.rotation.x = 0.35; roy.body.rotation.x = 0.16;
        roy.arms[0].rotation.set(-0.7, 0, -0.7);
        const fall = clamp(u / 0.45), roll = smooth(clamp((u - 0.45) / 3.6));
        rollRing.position.set(
          lerp(-0.35, 1.85, roll),
          u < 0.45 ? lerp(1.75, 0.2, fall * fall) : 0.2 + Math.abs(Math.sin(u * 7)) * 0.05 * (1 - roll),
          lerp(1.75, 2.5, roll));
        rollRing.rotation.set(0.3, 0.5, -roll * 9);
        place(sinta, 1.15, 0.2, -0.4, 0, 0.92); sinta.face("wow");
        place(dimas, -2.3, -0.4, 0.5, 0, 0.94); dimas.face("wow"); dimas.arms[1].rotation.z = 2.2;
        place(teman, 2.5, -0.7, -0.5, 0, 0.92); teman.face("wow");
        place(guru, -3.6, -2.2, 0.4, 0, 1); guru.face("squint");
        if (u > 1.6 && u < 4.4) talk(roy, t), roy.face("wow"), holdRight(roy, t);
        if (u > 5.6) {
          // membungkuk mengambil cincin yang jatuh, lalu memegangnya pas
          const bk = smooth(clamp((u - 5.6) / 1.1));
          place(roy, lerp(-0.85, 1.15, bk), lerp(1.2, 2.15, bk), lerp(0.35, 1.1, bk), 0, 0.94);
          const bend = Math.sin(clamp((u - 6.2) / 1.5) * Math.PI);
          roy.body.rotation.x = bend * 0.75;
          roy.arms[0].rotation.set(-0.4 - bend * 0.9, 0, -0.3);
          roy.elbows[0].rotation.x = -0.2;
          if (u > 7.1) rollRing.visible = false; // cincin sudah di tangan Roy
          roy.face(u > 7.1 ? "happy" : "wow");
        }
        break;
      }
      case 1: { // rumah Roy: Ibu menenangkan
        place(roy, 0.7, -0.3, -0.3, 0, 0.94); roy.face("squint"); mourn(roy, t);
        const door = sets[1].userData.door as THREE.Group;
        door.rotation.y = -smooth(clamp(u / 1.6)) * 1.85; // Ibu pegang gagang, pintu terbuka, melangkah masuk tanpa tembus
        walkIn(ibu, -4.6, -0.9, -0.2, u, t, 0.98);
        if (u < 2.4) { ibu.arms[1].rotation.set(-1.0, 0, 0.3); ibu.elbows[1].rotation.x = -0.3; }
        if (u >= 2.4) { place(ibu, -0.9, -0.2, 0.35, 0, 0.98); talk(ibu, t); ibuTray.visible = u > 4.5; if (u > 4.5) holdBoth(ibu, t); }
        place(dimas, 2.6, -1.4, -0.5, 0, 0.94); dimas.face("happy");
        break;
      }
      case 2: { // kelas: Pak Guru mentor
        place(guru, -1.15, -1.15, 0.25, 0, 1); talk(guru, t); point(guru, t);
        place(roy, 1.15, 0.15, -0.35, 0, 0.94); roy.face("normal");
        place(sinta, 2.5, 0.7, -0.5, 0, 0.92); sinta.face("happy");
        place(dimas, -0.1, 0.9, 0.1, 0, 0.94);
        place(teman, -2.6, 0.8, 0.45, 0, 0.92); teman.face("happy");
        break;
      }
      case 3: { // kantin: kotak tertukar bekal
        place(roy, -1.0, 0.1, 0.4, 0, 0.94); roy.face("wow");
        royBox.g.visible = u > 4.2; if (u > 4.2) holdRight(roy, t);
        walkIn(dimas, 3.6, 0.95, 0.0, u, t, 0.94);
        if (u >= 2.4) { place(dimas, 0.95, 0, -0.4, 0, 0.94); talk(dimas, t); dimasLunch.visible = true; holdRight(dimas, t); }
        place(teman, -2.7, 1.5, 0.5, 0, 0.92); teman.face("happy"); clap(teman, t, 1);
        place(warga, 2.9, -1.5, -0.4, 0, 1); warga.face("happy");
        break;
      }
      case 4: { // teras rumah Sinta gerimis
        place(roy, -0.75, 1.1, 0.45, 0, 0.94); royBouquet.visible = true; holdBoth(roy, t); roy.face("squint");
        place(sinta, 0.85, 1.0, -0.45, 0, 0.92);
        sintaUmb.visible = true;
        sinta.arms[1].rotation.set(-2.5, 0, 0.55); sinta.elbows[1].rotation.x = -0.25; // payung di atas berdua
        if (u > 1.6 && u < 4.6) talk(sinta, t), sinta.arms[1].rotation.set(-2.5, 0, 0.55), sinta.elbows[1].rotation.x = -0.25;
        place(papa, 2.7, -0.6, -0.5, 0, 1); papa.face("normal");
        place(ibu, -2.7, -0.4, 0.5, 0, 0.98); ibu.face("happy");
        break;
      }
      case 5: { // balai: mic mati, Ibu menyemangati
        place(roy, -0.9, -0.5, 0.3, 0, 0.94); roy.face("wow");
        dimasMic.visible = true;
        place(dimas, -2.5, 0.35, 0.2, 0, 0.94); holdRight(dimas, t); dimas.face("squint");
        walkIn(ibu, 3.8, 1.05, -0.4, u, t, 0.98);
        if (u >= 2.4) { place(ibu, 1.05, -0.4, -0.3, 0, 0.98); talk(ibu, t); }
        place(tante, 2.8, 0.9, -0.5, 0, 0.98); tante.face("happy");
        place(warga, -3.7, 1.2, 0.5, 0, 1);
        break;
      }
      case 6: { // perpustakaan: proses persiapan langkah demi langkah
        place(roy, -0.55, 0.35, 0.3, 0, 0.94);
        royTray.visible = u < 4.6;
        if (u < 4.6) holdBoth(roy, t); else { talk(roy, t); royBox.g.visible = true; holdRight(roy, t); }
        place(ibu, 1.35, 0.1, -0.4, 0, 0.98); ibu.face("happy"); clap(ibu, t, 2);
        place(dimas, -2.5, -0.2, 0.5, 0, 0.94); dimas.face("happy");
        place(teman, 2.9, 0.9, -0.5, 0, 0.92); teman.face("happy");
        break;
      }
      case 7: { // kamar: titik sedih
        place(roy, 0.1, -0.5, 0.12, 0, 0.94); mourn(roy, t);
        if (u < 5.3) {
          royPhone.visible = true; holdRight(roy, t); // scroll chat di HP, dipegang pas
          roy.head.rotation.x = 0.4; roy.arms[0].rotation.set(-0.85, 0, -0.35); roy.elbows[0].rotation.x = -0.7;
          roy.face("squint");
        } else {
          // ngintip jendela kamar: tangan di kusen, kepala miring, tirai bergeser
          place(roy, 2.55, -2.35, Math.PI, 0, 0.94);
          const cur = sets[7].userData.curtain as THREE.Mesh;
          cur.position.x = 2.55 + smooth(clamp((u - 5.3) / 1.2)) * 0.62;
          roy.arms.forEach((m, i) => m.rotation.set(-1.25, 0, (i ? 1 : -1) * 0.45));
          roy.elbows.forEach((e) => (e.rotation.x = -0.25));
          roy.head.rotation.set(0.05, 0.3, 0.28); roy.face("normal");
        }
        break;
      }
      case 8: { // kelas papan 3 langkah
        place(guru, -1.7, -1.5, 0.3, 0, 1); talk(guru, t); point(guru, t);
        guru.head.rotation.y = Math.sin(t * 0.9) * 0.25;
        place(roy, 1.05, 0.0, -0.3, 0, 0.94); roy.face(u > 5 ? "happy" : "normal");
        if (u > 5) cheer(roy, t, 0.5);
        place(sinta, 2.45, 0.8, -0.5, 0, 0.92); sinta.face("happy");
        place(dimas, -0.2, 1.0, 0.15, 0, 0.94); dimas.face("happy");
        break;
      }
      case 9: { // acara keluarga: berlutut, janji setelah lulus diterima
        place(roy, -0.85, 0.15, Math.PI / 2 - 0.35, 0, 0.94);
        royBox.g.visible = true; kneel(roy, t);
        if (u > 1.4 && u < 5.1) { roy.face(Math.sin(t * 11) > 0.2 ? "talk" : "normal"); }
        place(sinta, 0.95, -0.35, -Math.PI / 2 + 0.35, 0, 0.92);
        if (u > 5.3) { sinta.face("happy"); cheer(sinta, t, 1.2); }
        else { sinta.face("wow"); sinta.arms.forEach((m, i) => m.rotation.set(-0.8, 0, (i ? 1 : -1) * 0.25)); sinta.elbows.forEach((e) => (e.rotation.x = -0.9)); }
        const crowd: [StudioActor, number, number, number][] = [
          [ibu, -2.9, -1.5, 0.55], [papa, 2.9, -1.6, -0.55], [guru, -3.7, 0.2, 0.8],
          [tante, 3.7, 0.1, -0.8], [dimas, -2.5, 1.5, 0.45], [teman, 2.5, 1.6, -0.45], [warga, 0.1, -2.5, 0],
        ];
        crowd.forEach(([a, x, z, ry], i) => {
          place(a, x, z, ry, 0, a === dimas || a === teman ? 0.93 : 0.99);
          if (u > 5.4) (i % 2 ? cheer : clap)(a, t, i * 1.3); else a.face("happy");
        });
        break;
      }
      case 10: { // lapangan sekolah: penutup kelompok + CTA
        const row: [StudioActor, number, number][] = [
          [guru, -3.3, -0.9], [ibu, -2.2, -0.5], [roy, -0.75, 0.1], [sinta, 0.65, 0.1],
          [dimas, 1.95, -0.3], [teman, 3.1, -0.8], [papa, -4.3, -1.7], [tante, 4.2, -1.6],
        ];
        row.forEach(([a, x, z], i) => {
          place(a, x, z, Math.sin(i * 2.1) * 0.18, 0, [roy, sinta, dimas, teman].includes(a) ? 0.93 : 0.99);
          if (a === dimas && u > 1.6 && u < 4.4) { talk(dimas, t); dimasMic.visible = true; holdRight(dimas, t); }
          else if (i % 2) cheer(a, t, i); else clap(a, t, i * 1.7);
        });
        royBox.g.visible = true; holdRight(roy, t); roy.face("happy");
        if (u >= 2.7) {
          // penutup rute menyambung 360: gerbang sekolah -> jalan utama ->
          // persimpangan belok kiri -> gerbang komplek -> berhenti depan
          // rumah komplek. Heading + lean mengikuti belokan, pose duduk
          // mundur pas (poseRiders). Teman berjalan belok di trotoar.
          roy.root.visible = false; sinta.root.visible = false;
          sekolah.root.visible = u < 5.3;
          lapanganExtra.visible = u < 5.3;
          peta.visible = u >= 5.3;
          scooter.root.visible = true;
          const k = smooth(clamp((u - 2.7) / 5.1));
          const rp = routePoint(k);
          const ahead = routePoint(clamp(k + 0.03));
          const yaw = Math.atan2(-(ahead.z - rp.z), ahead.x - rp.x);
          const yawPrev = Math.atan2(-rp.dz, rp.dx);
          let dyaw = yaw - yawPrev;
          while (dyaw > Math.PI) dyaw -= Math.PI * 2;
          while (dyaw < -Math.PI) dyaw += Math.PI * 2;
          scooter.root.rotation.order = "YXZ";
          scooter.root.rotation.set(clamp(dyaw * 1.6, -0.32, 0.32), yaw, 0);
          scooter.root.position.set(rp.x, 0, rp.z);
          poseRiders(t, rp.dist);
          if (u >= 5.3) {
            // teman berjalan 360: lurus lalu belok kanan di trotoar
            // persimpangan, kepala-badan-kaki searah arah jalan
            const wk = clamp((u - 5.3) / 2.7);
            const wx = wk < 0.55 ? lerp(-1.5, 3.4, wk / 0.55) : 3.4;
            const wz = wk < 0.55 ? 5.1 : lerp(5.1, 1.2, (wk - 0.55) / 0.45);
            place(teman, wx, wz, wk < 0.55 ? Math.PI / 2 : Math.PI, 0, 0.92);
            walk(teman, t, 7.5, 0.5); teman.face("happy");
          }
        }
        break;
      }
    }

    // kamera: potongan 3 shot, push-in + drift halus
    const shotIdx = u < 2.7 ? 0 : u < 5.3 ? 1 : 2;
    const shot = CAM[beat][shotIdx];
    const su = shotIdx === 0 ? u / 2.7 : shotIdx === 1 ? (u - 2.7) / 2.6 : (u - 5.3) / 2.7;
    // jarak dikompensasi FOV 28 (x1,54 dari framing FOV 42) lalu push-in/
    // pull-back mengikuti visibleHeight preset kamera skill lamaran
    const preset = SHOT_PRESETS[beat][shotIdx];
    const push = 1.72 * (presetVisibleHeight(preset, su) / presetVisibleHeight(preset, 0));
    const look = new THREE.Vector3(...shot.look);
    const pos = new THREE.Vector3(...shot.pos).sub(look).multiplyScalar(push).add(look);
    pos.x += Math.sin(t * 0.7) * 0.05; pos.y += Math.sin(t * 0.9 + 1) * 0.03;
    if (beat === 10 && u >= 5.3) {
      const sp = scooter.root.position;
      camera.position.set(sp.x - 4.6, 5.6, sp.z + 7.8); // trackingMotor360 high-angle peta menyambung
      camera.lookAt(sp.x, 1.15, sp.z);
    } else {
      camera.position.copy(pos);
      camera.lookAt(look);
    }
    sun.position.set(pos.x + 7, 13, 10);
  };

  // subtitle karaoke kata aktif kuning; satu-satunya teks overlay
  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const line = ROY_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
    if (!line) return;
    const words = line.text.split(" ");
    const size = 41;
    c.font = `800 ${size}px Arial, sans-serif`;
    c.textAlign = "left"; c.textBaseline = "middle";
    const maxW = W * 0.88, spaceW = c.measureText(" ").width;
    const lines: string[][] = [[]]; let lineW = 0;
    for (const w of words) {
      const ww = c.measureText(w).width;
      if (lineW + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lineW = 0; }
      lines[lines.length - 1].push(w); lineW += ww + spaceW;
    }
    const active = Math.floor(clamp((time - line.start) / line.dur) * words.length);
    const y0 = H - (lines.length * size * 1.3 + 56);
    let idx = 0;
    lines.forEach((ln, li) => {
      const totalW = ln.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (ln.length - 1);
      let x = (W - totalW) / 2;
      const y = y0 + li * size * 1.3;
      for (const w of ln) {
        const ww = c.measureText(w).width;
        c.lineWidth = 8; c.lineJoin = "round"; c.strokeStyle = "rgba(0,0,0,.88)";
        c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff";
        c.fillText(w, x, y);
        x += ww + spaceW; idx++;
      }
    });
  };

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: ROY_LINES };
}
