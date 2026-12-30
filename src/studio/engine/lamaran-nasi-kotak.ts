// Film "Demo Nasi Kotak" (88 detik, 11 beat x 8 detik). Komedi lamaran
// pilihan nine cerita 6. Karakter CLONE asli lamaran (katalog 200,
// mayoritas ganteng/cantik muda, kulit gelap sedikit, wajah bersih),
// motif beda, celana/rok/kaki padat. Hook nasi kotak terakhir jatuh
// saat demo damai, mentor Ibu, gagal 3x, titik sedih, 3 langkah
// ikhlas-rapi-berbagi, kebaikan dibalas warga, lamaran diterima di
// balai warga, penutup makan bersama loop+CTA. Siang terang tidak
// merah/kuning/gelap, full film subtitle karaoke, tanpa musik latar,
// nasi kotak+air mineral dipegang pas dua tangan. Mode "lamaran-nasi".
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import * as P from "./props";

export interface NasiLine { start: number; dur: number; speaker: string; text: string }
export const NASI_LINES: NasiLine[] = [
  { start: 1.4, dur: 2.394, speaker: "raka", text: "Aduh! Nasi kotak terakhirnya jatuh!" },
  { start: 9.6, dur: 3.787, speaker: "ibu", text: "Raka, demo boleh semangat, berbagi harus tetap jalan." },
  { start: 17.6, dur: 3.336, speaker: "sinta", text: "Ayo susun lagi. Nasi dan airnya, satu-satu ya!" },
  { start: 25.6, dur: 2.456, speaker: "raka", text: "Gerimis! Kotaknya jangan sampai basah!" },
  { start: 33.6, dur: 3.287, speaker: "sinta", text: "Sabar, Bapak Ibu… semua pasti kebagian!" },
  { start: 41.6, dur: 2.96, speaker: "raka", text: "Kotaknya habis… padahal Nenek belum dapat." },
  { start: 49.6, dur: 3.458, speaker: "ibu", text: "Kita masak lagi sama-sama. Warga pasti membantu." },
  { start: 57.6, dur: 4.372, speaker: "raka", text: "Kalau berbagi saja gagal… apa aku pantas melamar Sinta?" },
  { start: 65.6, dur: 4.128, speaker: "ibu", text: "Ingat tiga langkah: ikhlas, rapi, berbagi." },
  { start: 73.4, dur: 2.514, speaker: "raka", text: "Sinta, maukah kamu menikah denganku?" },
  { start: 77.3, dur: 3.243, speaker: "sinta", text: "Mau, Raka! Kebaikanmu dibalas semua warga!" },
  { start: 81.6, dur: 2.625, speaker: "nara", text: "Hihu! Nasi kotaknya enak banget!" },
  { start: 84.7, dur: 2.219, speaker: "raka", text: "Terima kasih! Jangan lupa subscribe, ya!" },
];
export const NASI_BEATS = NASI_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-nasi" }));
type V3 = [number, number, number];

// nasi kotak cokelat + lauk terlihat saat terbuka
function makeNasiKotak(open = false) {
  const g = new THREE.Group();
  box(0.62, 0.2, 0.46, mat("#c89a62", 0.75), 0, 0.1, 0, g);
  box(0.66, 0.05, 0.5, mat("#a87a48", 0.75), 0, 0.22, 0, g);
  if (open) {
    const lid = box(0.62, 0.04, 0.46, mat("#dcb47e", 0.75), 0, 0.34, -0.3, g);
    lid.rotation.x = -1.15;
    sph(0.17, mat("#ffffff", 0.9), -0.13, 0.26, 0.02, g, 14).scale.set(1.15, 0.55, 1); // nasi
    sph(0.11, mat("#b8683a", 0.7), 0.17, 0.26, -0.08, g, 12).scale.set(1.2, 0.6, 0.9); // ayam
    sph(0.08, mat("#57b25e", 0.7), 0.18, 0.25, 0.13, g, 10).scale.set(1.3, 0.45, 0.8); // sayur
    sph(0.055, mat("#e88bb0", 0.6), -0.2, 0.27, 0.14, g, 8); // kerupuk
  } else {
    box(0.2, 0.03, 0.14, mat("#57b25e", 0.6), 0, 0.26, 0, g); // stiker hijau
  }
  return g;
}
function makeAirMineral() {
  const g = new THREE.Group();
  const botol = cyl(0.075, 0.085, 0.42, mat("#bfe4f8", 0.25), 0, 0.21, 0, g, 14);
  botol.material = new THREE.MeshStandardMaterial({ color: "#bfe4f8", roughness: 0.2, transparent: true, opacity: 0.75 });
  cyl(0.078, 0.078, 0.13, mat("#2e6fd8", 0.5), 0, 0.2, 0, g, 14); // label biru
  cyl(0.035, 0.055, 0.09, mat("#bfe4f8", 0.3), 0, 0.46, 0, g, 10);
  cyl(0.04, 0.04, 0.05, mat("#2e6fd8", 0.5), 0, 0.52, 0, g, 10); // tutup
  return g;
}
function tumpukanKotak(g: THREE.Group, x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const k = makeNasiKotak(false);
    k.position.set(x + (i % 2) * 0.68 - 0.34, y + Math.floor(i / 2) * 0.27, z);
    k.rotation.y = (i % 3 - 1) * 0.06;
    g.add(k);
  }
}
function spanduk(g: THREE.Group, x: number, y: number, z: number, teks: string, warna = "#1c4a7a") {
  [-2.6, 2.6].forEach((dx) => cyl(0.05, 0.06, 3.6, mat("#8a5a34", 0.7), x + dx, y - 0.6, z, g, 10));
  const t = canvasTex(1024, 240, (c, W, H) => {
    c.fillStyle = "#fdf6ec"; c.fillRect(0, 0, W, H);
    c.fillStyle = warna; c.textAlign = "center";
    c.font = "bold 118px Arial, sans-serif";
    c.fillText(teks, W / 2, 158);
  });
  mesh(new THREE.PlaneGeometry(5.4, 1.26), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide }), x, y + 0.7, z, g, false);
}
function poster(g: THREE.Group, x: number, y: number, z: number, teks: string, ry = 0) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; g.add(grp);
  cyl(0.035, 0.04, 1.5, mat("#8a5a34", 0.7), 0, -0.55, 0, grp, 8);
  const t = canvasTex(512, 340, (c, W, H) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#1c4a7a"; c.textAlign = "center";
    c.font = "bold 84px Arial, sans-serif";
    teks.split("\n").forEach((s, i) => c.fillText(s, W / 2, 140 + i * 100));
  });
  mesh(new THREE.PlaneGeometry(1.25, 0.83), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide }), 0, 0.55, 0.03, grp, false);
  return grp;
}
function balai(g: THREE.Group, z = -5.4) {
  box(15, 5.6, 0.4, mat("#f2e6c8", 0.9), 0, 2.8, z, g);
  const atap = mesh(new THREE.ConeGeometry(6.4, 2.4, 4), mat("#3a8a8a", 0.7), 0, 6.9, z + 0.4, g);
  atap.rotation.y = Math.PI / 4; atap.scale.set(1.65, 1, 0.62);
  [-5.4, -2.7, 2.7, 5.4].forEach((x) => cyl(0.22, 0.26, 4.6, mat("#fdf6ec", 0.8), x, 2.3, z + 1.7, g, 12));
  box(13.4, 0.35, 2.2, mat("#e0d0a4", 0.85), 0, 4.85, z + 1.0, g);
  box(2.2, 3.6, 0.18, mat("#7a4a30", 0.65), 0, 1.8, z + 0.25, g);
  [-4.1, 4.1].forEach((x) => {
    box(2.0, 2.2, 0.16, mat("#fdf6ec", 0.8), x, 3.1, z + 0.24, g);
    box(1.8, 2.0, 0.18, mat("#7ab8e2", 0.25), x, 3.1, z + 0.26, g);
  });
  const t = canvasTex(1024, 180, (c, W, H) => {
    c.fillStyle = "#1f4a36"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#ffffff"; c.textAlign = "center";
    c.font = "bold 104px Arial, sans-serif";
    c.fillText("BALAI WARGA", W / 2, 126);
  });
  mesh(new THREE.PlaneGeometry(5.6, 0.98), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), 0, 5.55, z + 0.45, g, false);
  // bendera
  cyl(0.035, 0.045, 4.4, mat("#d8dce2", 0.4), -6.4, 2.2, z + 2.4, g, 8);
  box(0.95, 0.3, 0.03, mat("#e05a5a", 0.7), -5.9, 4.15, z + 2.4, g);
  box(0.95, 0.3, 0.03, mat("#ffffff", 0.7), -5.9, 3.85, z + 2.4, g);
}
function tanahJalan(g: THREE.Group, aspal = true) {
  const rumput = mesh(new THREE.PlaneGeometry(46, 28), mat("#7ab87a", 0.95), 0, -0.03, 2, g, false);
  rumput.rotation.x = -Math.PI / 2;
  if (aspal) {
    const jalan = mesh(new THREE.PlaneGeometry(30, 7), mat("#5a6270", 0.95), 0, 0, 1.6, g, false);
    jalan.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 9; i++) {
      const marka = mesh(new THREE.PlaneGeometry(1.5, 0.18), mat("#ffffff", 0.8), -12 + i * 3, 0.015, 1.6, g, false);
      marka.rotation.x = -Math.PI / 2;
    }
    [-1.75, 4.95].forEach((z) => {
      const trotoar = mesh(new THREE.PlaneGeometry(30, 0.9), mat("#d8cbb2", 0.9), 0, 0.02, z, g, false);
      trotoar.rotation.x = -Math.PI / 2;
    });
  }
}
function pohonPohon(g: THREE.Group) {
  [[-6.4, -3.2, 1.35], [6.6, -3.4, 1.5], [-7.6, 1.4, 1.05], [7.8, 1.2, 1.1]].forEach(([x, z, s], i) => {
    const p = bubbleTree(s, i * 3 + 2); p.position.set(x, 0, z); g.add(p);
  });
  sph(0.5, mat("#fff3b0", 0.4, "#ffdf70", 0.9), 7.5, 8.8, -14, g, 16); // matahari lembut
  [[-6, 8.6], [0, 9.4], [5, 8.2]].forEach(([x, y]) => {
    sph(0.75, mat("#ffffff", 0.95), x, y, -14, g, 14).scale.set(1.7, 0.55, 0.5);
    sph(0.55, mat("#ffffff", 0.95), x + 0.9, y + 0.25, -14, g, 12).scale.set(1.5, 0.5, 0.5);
  });
}
function interior(wall: string, floor: string) {
  const g = new THREE.Group();
  const fl = mesh(new THREE.PlaneGeometry(28, 22), mat(floor, 0.95), 0, 0, 2, g, false);
  fl.rotation.x = -Math.PI / 2;
  box(19, 8, 0.3, mat(wall, 0.9), 0, 4, -3.8, g);
  box(19, 0.5, 0.34, mat("#3a8a8a", 0.7), 0, 0.25, -3.78, g);
  return g;
}
function jendelaSiang(g: THREE.Group, x: number, y: number, w = 1.9, h = 2.2) {
  box(w + 0.2, h + 0.2, 0.12, mat("#fdf6ec", 0.7), x, y, -3.62, g);
  box(w, h, 0.14, mat("#a8d4f2", 0.2), x, y, -3.6, g);
  box(0.07, h, 0.16, mat("#fdf6ec", 0.7), x, y, -3.59, g);
  sph(0.22, mat("#fff3b0", 0.4, "#ffdf70", 0.8), x + w * 0.28, y + h * 0.3, -3.5, g, 12).scale.z = 0.3;
}
function garland(g: THREE.Group, y: number, z: number, w = 9) {
  const cols = ["#f2a7c3", "#ffffff", "#5b9bd5", "#57b25e", "#c9a7e8"];
  for (let i = 0; i <= 24; i++) {
    const x = -w / 2 + (i / 24) * w;
    sph(0.09, mat(cols[i % cols.length], 0.65), x, y - Math.sin((i / 24) * Math.PI) * 0.55, z, g, 8);
  }
}
function papanLangkah(g: THREE.Group, x: number, y: number, z: number) {
  box(4.4, 2.7, 0.1, mat("#5c3a20", 0.7), x, y, z, g);
  const t = canvasTex(900, 540, (c, W, H) => {
    c.fillStyle = "#1f4a36"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#eef4ea"; c.textAlign = "center";
    c.font = "bold 96px Arial, sans-serif";
    c.fillText("1. IKHLAS", W / 2, 145);
    c.fillText("2. RAPI", W / 2, 295);
    c.fillText("3. BERBAGI", W / 2, 445);
  });
  mesh(new THREE.PlaneGeometry(4.15, 2.45), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), x, y, z + 0.07, g, false);
}
function mejaKotak(g: THREE.Group, x: number, z: number, nKotak = 8) {
  P.table(g, x, z, 3.4, 1.15, 0.92, mat("#fdf6ec", 0.8));
  tumpukanKotak(g, x - 0.8, 0.98, z, nKotak);
  for (let i = 0; i < 4; i++) {
    const air = makeAirMineral();
    air.position.set(x + 0.75 + (i % 2) * 0.3, 0.95, z - 0.22 + Math.floor(i / 2) * 0.44);
    g.add(air);
  }
}
function tenda(g: THREE.Group, x: number, z: number, warna = "#2e6fd8") {
  const atap = mesh(new THREE.ConeGeometry(3.1, 1.5, 4), mat(warna, 0.75), x, 3.9, z, g);
  atap.rotation.y = Math.PI / 4; atap.scale.set(1.25, 1, 0.95);
  [[-2.4, -1.6], [2.4, -1.6], [-2.4, 1.6], [2.4, 1.6]].forEach(([dx, dz]) =>
    cyl(0.05, 0.06, 3.3, mat("#d8dce2", 0.4), x + dx, 1.65, z + dz, g, 8));
}

export function createLamaranNasi() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8fc7ee"); // siang biru terang
  scene.add(new THREE.HemisphereLight("#e8f4ff", "#8a7a5e", 1.15));
  const sun = new THREE.DirectionalLight("#fff2dc", 1.9);
  sun.position.set(7, 13, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 60 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#ffffff", 0.8); fill.position.set(-6, 6, 11); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(42, 720 / 1280, 0.1, 200);
  const sets: THREE.Group[] = [];

  // 0 HOOK demo damai di jalan depan balai
  const demo = new THREE.Group();
  tanahJalan(demo); balai(demo, -6.2); pohonPohon(demo);
  spanduk(demo, 0, 3.1, -3.4, "DEMO DAMAI");
  poster(demo, -3.6, 1.15, -1.2, "HIDUP\nWARGA", 0.3);
  poster(demo, 3.7, 1.15, -1.0, "DAMAI\nSELALU", -0.3);
  P.streetLamp(demo, -4.6, 3.6, false, true); P.streetLamp(demo, 4.8, 3.6, false, true);
  scene.add(demo); sets[0] = demo;

  // 1 tenda dapur relawan, Ibu mentor
  const dapur = new THREE.Group();
  tanahJalan(dapur, false); pohonPohon(dapur);
  const rumah1 = makeRumah({ wall: "#eef0e4", gateX: 2.8, seed: 4 });
  rumah1.position.set(-1, 0, -7.2); dapur.add(rumah1);
  tenda(dapur, 0.6, -1.6);
  mejaKotak(dapur, 0.6, -1.7, 8);
  cyl(0.55, 0.48, 0.7, mat("#9aa4ae", 0.35), -3.1, 0.55, -1.4, dapur, 18); // panci besar
  cyl(0.58, 0.58, 0.08, mat("#c4ccd4", 0.3), -3.1, 0.94, -1.4, dapur, 18);
  box(1.1, 0.5, 0.8, mat("#5a6270", 0.7), -3.1, 0.25, -1.4, dapur); // kompor
  spanduk(dapur, 3.6, 2.5, -4.4, "DAPUR RELAWAN", "#1f4a36");
  scene.add(dapur); sets[1] = dapur;

  // 2 rencana bagi nasi di meja panjang, antrian rapi
  const bagi = new THREE.Group();
  tanahJalan(bagi); balai(bagi, -6.4); pohonPohon(bagi);
  mejaKotak(bagi, 0, -1.8, 10);
  spanduk(bagi, 0, 3.0, -3.9, "BAGI NASI KOTAK", "#1f4a36");
  scene.add(bagi); sets[2] = bagi;

  // 3 GAGAL 1 gerimis, tenda bocor
  const gerimis = new THREE.Group();
  tanahJalan(gerimis, false); pohonPohon(gerimis);
  tenda(gerimis, 0.4, -1.6, "#3a8a8a");
  mejaKotak(gerimis, 0.4, -1.7, 8);
  const hujan: THREE.Mesh[] = [];
  for (let i = 0; i < 90; i++) {
    const d = cyl(0.012, 0.012, 0.34, mat("#7ab8e2", 0.3), 0, -10, 0, gerimis, 5);
    d.castShadow = false; hujan.push(d);
  }
  scene.add(gerimis); sets[3] = gerimis;

  // 4 GAGAL 2 antrian berebut
  const antri = new THREE.Group();
  tanahJalan(antri); balai(antri, -6.4); pohonPohon(antri);
  mejaKotak(antri, -0.6, -2.0, 6);
  poster(antri, 3.9, 1.15, -0.8, "ANTRI\nYA!", -0.35);
  scene.add(antri); sets[4] = antri;

  // 5 GAGAL 3 kotak habis, nenek belum dapat
  const habis = new THREE.Group();
  tanahJalan(habis); pohonPohon(habis);
  const rumah5 = makeRumah({ wall: "#f0e3c8", gateX: -2.8, seed: 7 });
  rumah5.position.set(0, 0, -7.0); habis.add(rumah5);
  P.table(habis, 0.4, -1.9, 3.4, 1.15, 0.92, mat("#fdf6ec", 0.8));
  const kotakTerakhirMeja = makeNasiKotak(false);
  kotakTerakhirMeja.position.set(0.4, 0.98, -1.9); habis.add(kotakTerakhirMeja);
  scene.add(habis); sets[5] = habis;

  // 6 PROSES masak + bungkus bersama warga
  const masak = new THREE.Group();
  tanahJalan(masak, false); pohonPohon(masak);
  tenda(masak, 0, -2.0, "#2e6fd8");
  mejaKotak(masak, 1.4, -2.1, 8);
  cyl(0.62, 0.54, 0.78, mat("#9aa4ae", 0.35), -2.7, 0.62, -1.7, masak, 18);
  sph(0.5, mat("#ffffff", 0.9), -2.7, 1.02, -1.7, masak, 16).scale.set(1, 0.4, 1); // nasi mengepul
  box(1.2, 0.5, 0.9, mat("#5a6270", 0.7), -2.7, 0.25, -1.7, masak);
  const uap: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) {
    const s = sph(0.16, mat("#ffffff", 0.95), -2.7, 1.3, -1.7, masak, 10);
    s.castShadow = false; uap.push(s);
  }
  scene.add(masak); sets[6] = masak;

  // 7 titik sedih sore di bangku balai
  const sedih = new THREE.Group();
  tanahJalan(sedih); balai(sedih, -6.4); pohonPohon(sedih);
  box(3.2, 0.16, 0.95, mat("#a8713f", 0.7), -0.4, 0.72, -0.6, sedih);
  [-1.8, 1.0].forEach((x) => box(0.16, 0.72, 0.85, mat("#8a5a34", 0.7), x, 0.36, -0.6, sedih));
  scene.add(sedih); sets[7] = sedih;

  // 8 dalam balai papan 3 langkah
  const langkah = interior("#cfe0c8", "#c9b896");
  papanLangkah(langkah, -1.7, 3.9, -3.6);
  jendelaSiang(langkah, 4.3, 4.0, 1.7, 2.1);
  mejaKotak(langkah, 2.6, -2.2, 6);
  garland(langkah, 6.3, -3.5, 9);
  P.plant(langkah, -5.7, -2.4, 1.2);
  scene.add(langkah); sets[8] = langkah;

  // 9 acara lamaran di balai warga
  const acara = interior("#e4d4b4", "#c8ae80");
  [-3.8, 3.8].forEach((x) => box(3.4, 6.8, 0.16, mat("#cfe4d4", 0.9), x, 3.6, -3.55, acara));
  box(4.4, 6.8, 0.14, mat("#fdf6ec", 0.9), 0, 3.6, -3.58, acara);
  mesh(new THREE.TorusGeometry(2.3, 0.11, 10, 40, Math.PI), mat("#c89838", 0.35, undefined, 1, 0.6), 0, 2.6, -3.1, acara);
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI;
    sph(0.14, mat(["#f2a7c3", "#ffffff", "#57b25e"][i % 3], 0.65), Math.cos(a) * 2.3, 2.6 + Math.sin(a) * 2.3, -3.02, acara, 8);
  }
  const karpet = mesh(new THREE.PlaneGeometry(2.6, 8), mat("#3a8a8a", 0.95), 0, 0.02, 0.5, acara, false);
  karpet.rotation.x = -Math.PI / 2;
  mejaKotak(acara, -3.7, -1.9, 6); mejaKotak(acara, 3.7, -1.9, 6);
  garland(acara, 6.7, -3.35, 9);
  scene.add(acara); sets[9] = acara;

  // 10 penutup makan bersama di halaman balai
  const penutup = new THREE.Group();
  tanahJalan(penutup, false); balai(penutup, -6.6); pohonPohon(penutup);
  const tikar = mesh(new THREE.PlaneGeometry(8.6, 3.6), mat("#57b25e", 0.95), 0, 0.02, 0.7, penutup, false);
  tikar.rotation.x = -Math.PI / 2;
  const tikar2 = mesh(new THREE.PlaneGeometry(8.6, 0.5), mat("#f2d8a7", 0.95), 0, 0.03, 0.7, penutup, false);
  tikar2.rotation.x = -Math.PI / 2;
  spanduk(penutup, 0, 3.2, -4.2, "TERIMA KASIH", "#1f4a36");
  scene.add(penutup); sets[10] = penutup;

  // properti aktor: tumpukan di tangan Raka + kotak jatuh + kotak makan
  const stackRaka = new THREE.Group(); scene.add(stackRaka);
  for (let i = 0; i < 2; i++) {
    const k = makeNasiKotak(false); k.position.set(0, i * 0.27, 0); stackRaka.add(k);
  }
  const kotakJatuh = makeNasiKotak(false); scene.add(kotakJatuh);
  const kotakMakan: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) { const k = makeNasiKotak(true); scene.add(k); kotakMakan.push(k); }
  const airMakan: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) { const a = makeAirMineral(); scene.add(a); airMakan.push(a); }
  const confetti: THREE.Mesh[] = [];
  for (let i = 0; i < 70; i++) {
    const m = box(0.09, 0.14, 0.015, mat(["#f2a7c3", "#5b9bd5", "#57b25e", "#f6c453", "#c9a7e8"][i % 5], 0.6), 0, -10, 0, scene);
    m.castShadow = false; confetti.push(m);
  }

  interface Aktor { c: Character; motif: number }
  // ATURAN PENAMPILAN anti-kembar: cast wajib lewat pilihCastAntiKembar
  const castAnti = pilihCastAntiKembar([
    { nama: "raka", id: 7, motif: 2, outfit: "green" },
    { nama: "sinta", id: 41, motif: 13, outfit: "kebayaG" },
    { nama: "ibu", id: 103, motif: 16, outfit: "kebayaM" },
    { nama: "bapak", id: 65, motif: 37, outfit: "maroon" },
    { nama: "nenek", id: 135, motif: 64, outfit: "mustard" },
    { nama: "sis", id: 171, motif: 15, outfit: "kebayaC" },
    { nama: "teman", id: 83, motif: 19, outfit: "plaid" },
    { nama: "sepupu", id: 151, motif: 59, outfit: "navy" },
    { nama: "pakrt", id: 189, motif: 25, outfit: "brown" },
    { nama: "nara", id: 173, motif: 21, outfit: "kebayaC", scale: 0.62 },
  ]);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec);
    scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [raka, sinta, ibu, bapak, nenek, sis, teman, sepupu, pakrt, nara] =
    castAnti.map((_, i) => mk(i));
  const all = [raka, sinta, ibu, bapak, nenek, sis, teman, sepupu, pakrt, nara];

  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.pose({
      p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2.2 + x) * 0.04, 0.08],
      r: [-0.44, -0.02 + Math.cos(t * 2.2 + z) * 0.04, 0.08],
      mouth: "smile", ...extra,
    }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const talkPose = (a: Aktor, x: number, z: number, ry: number, t: number, mouth: Pose["mouth"] = "open") =>
    P0(a, x, z, ry, {
      talk: 1, mouth, brow: 0.3,
      l: [0.5, 0.28 + Math.sin(t * 5.2) * 0.1, 0.3],
      r: [-0.42, 0.05 + Math.cos(t * 4.6) * 0.08, 0.22],
      head: [Math.sin(t * 3.1) * 0.05, Math.sin(t * 1.7) * 0.1, 0],
    }, t);
  // pegang nasi kotak dua tangan pas di depan dada
  const pegangKotak = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, {
      l: [0.3, 0.24, 0.46], r: [-0.3, 0.24, 0.46], ...extra,
    }, t);
  const jalan = (a: Aktor, x0: number, x1: number, z: number, u: number, t: number, dur = 2.6) => {
    const k = smooth(clamp(u / dur));
    const x = lerp(x0, x1, k);
    const dir = x1 >= x0 ? Math.PI / 2 : -Math.PI / 2;
    const ry = k < 0.9 ? dir : lerp(dir, 0, (k - 0.9) / 0.1);
    const step = Math.sin(t * 8.5) * (k < 0.98 ? 1 : 0);
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.sin(t * 8.5)) * 0.045 * (k < 0.98 ? 1 : 0), z],
      lf: [0.15, 0.07 + Math.max(0, step) * 0.14, step * 0.34],
      rf: [-0.15, 0.07 + Math.max(0, -step) * 0.14, -step * 0.34],
      l: [0.44, 0.02, -step * 0.3], r: [-0.44, 0.02, step * 0.3],
      mouth: "smile",
    }, t);
    return k;
  };
  const cheer = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) =>
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.sin(t * 6 + fase)) * 0.14, z], mouth: "grin", brow: 0.4,
      l: [0.55, 0.85 + Math.sin(t * 7 + fase) * 0.08, 0.12],
      r: [-0.55, 0.85 + Math.cos(t * 7 + fase) * 0.08, 0.12],
      head: [-0.1, Math.sin(t * 3 + fase) * 0.12, 0],
    }, t);
  const clap = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) => {
    const c = Math.sin(t * 9 + fase) * 0.16;
    P0(a, x, z, ry, {
      mouth: "grin", l: [0.16 + c, 0.42, 0.42], r: [-0.16 - c, 0.42, 0.42],
      head: [0, Math.sin(t * 2.4 + fase) * 0.1, 0],
    }, t);
  };
  const holdRing = (a: Aktor, x: number, z: number, ry: number, t: number, kneelPose = false) =>
    P0(a, x, z, ry, {
      hold: "ring", mouth: "smile", brow: 0.35,
      hipY: kneelPose ? 0.48 : 0.9, p: [x, 0, z],
      l: [0.2, kneelPose ? 0.62 : 0.22, 0.42], r: [-0.2, kneelPose ? 0.62 : 0.22, 0.42],
      lf: kneelPose ? [0.18, 0.07, 0.42] : [0.15, 0.07, 0.05],
      rf: kneelPose ? [-0.18, 0.07, -0.38] : [-0.15, 0.07, -0.05],
      head: [kneelPose ? -0.22 : -0.05, 0, 0], lean: kneelPose ? 0.08 : 0,
      talk: kneelPose ? 1 : 0,
    }, t);
  // duduk lesehan makan: kotak di pangkuan, tangan menyuap bergantian
  const makan = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) => {
    const suap = Math.sin(t * 2.6 + fase);
    P0(a, x, z, ry, {
      hipY: 0.42, p: [x, 0, z], mouth: suap > 0.55 ? "o" : "grin", brow: 0.3,
      lf: [0.42, 0.07, 0.34], rf: [-0.42, 0.07, 0.34], // kaki bersila lebar padat
      l: [0.3, 0.1, 0.44],
      r: [-0.24, 0.12 + Math.max(0, suap) * 0.42, 0.44 - Math.max(0, suap) * 0.16],
      head: [0.14 - Math.max(0, suap) * 0.1, Math.sin(t * 1.4 + fase) * 0.1, 0],
      lean: 0.1,
    }, t);
  };

  type Shot = { pos: V3; look: V3 };
  const CAM: Shot[][] = [
    [{ pos: [1.7, 2.1, 6.4], look: [0.1, 1.4, -0.4] }, { pos: [-2.0, 1.9, 5.4], look: [-0.7, 1.4, -0.4] }, { pos: [0, 2.8, 10.2], look: [0, 1.7, -1.4] }],
    [{ pos: [0, 2.6, 9.4], look: [0, 1.6, -1.2] }, { pos: [-2.1, 2.1, 5.6], look: [-0.8, 1.5, -0.6] }, { pos: [2.0, 2.0, 5.6], look: [0.9, 1.5, -0.5] }],
    [{ pos: [2.2, 2.2, 7.0], look: [0.1, 1.5, -0.8] }, { pos: [-2.0, 2.0, 5.4], look: [-0.7, 1.5, -0.6] }, { pos: [0, 2.8, 10.4], look: [0, 1.7, -1.4] }],
    [{ pos: [-2.1, 2.2, 6.6], look: [-0.5, 1.5, -0.8] }, { pos: [1.9, 2.0, 5.4], look: [0.8, 1.5, -0.5] }, { pos: [0, 2.7, 9.8], look: [0, 1.6, -1.2] }],
    [{ pos: [2.3, 2.3, 7.2], look: [0.2, 1.5, -0.9] }, { pos: [-2.0, 2.0, 5.6], look: [-0.8, 1.5, -0.6] }, { pos: [0, 2.9, 10.6], look: [0, 1.7, -1.5] }],
    [{ pos: [1.8, 2.0, 6.0], look: [0.1, 1.4, -0.8] }, { pos: [-1.9, 1.9, 5.3], look: [-0.6, 1.4, -0.6] }, { pos: [0, 2.7, 9.6], look: [0, 1.6, -1.2] }],
    [{ pos: [0, 2.6, 9.6], look: [0, 1.6, -1.2] }, { pos: [2.1, 2.0, 5.6], look: [0.9, 1.5, -0.7] }, { pos: [-2.1, 2.1, 5.8], look: [-0.9, 1.5, -0.7] }],
    [{ pos: [1.7, 2.0, 5.8], look: [0, 1.3, -0.6] }, { pos: [-1.8, 1.9, 5.2], look: [-0.3, 1.35, -0.6] }, { pos: [0.4, 2.9, 8.8], look: [0.6, 2.0, -2] }],
    [{ pos: [0, 2.7, 9.6], look: [-0.4, 2.0, -1.6] }, { pos: [-2.3, 2.3, 6.0], look: [-1.4, 2.1, -2] }, { pos: [2.0, 2.0, 5.6], look: [1.0, 1.5, -0.5] }],
    [{ pos: [-2.4, 2.0, 6.6], look: [-0.4, 1.3, -0.6] }, { pos: [1.0, 1.9, 5.6], look: [0, 1.3, -0.6] }, { pos: [0, 2.8, 10.0], look: [0, 1.6, -1] }],
    [{ pos: [0, 2.9, 10.6], look: [0, 1.5, -0.6] }, { pos: [2.0, 2.2, 6.6], look: [0.8, 1.2, 0] }, { pos: [0, 2.6, 9.6], look: [0.3, 1.3, -0.4] }],
  ];

  const update = (t: number) => {
    const beat = Math.min(10, Math.floor(t / 8));
    const u = t - beat * 8;
    sets.forEach((s, i) => (s.visible = i === beat));
    all.forEach((a) => (a.c.root.visible = false));
    stackRaka.visible = beat === 0 || beat === 2;
    kotakJatuh.visible = beat === 0 || (beat === 10 && u > 5.6);
    kotakMakan.forEach((k) => (k.visible = beat === 10));
    airMakan.forEach((a) => (a.visible = beat === 10));
    confetti.forEach((c) => (c.visible = beat === 9 && u > 5.2));
    if (beat === 9 && u > 5.2) confetti.forEach((c, i) => {
      const age = ((u - 5.2) * 0.5 + i * 0.13) % 1;
      c.position.set(Math.sin(i * 2.7) * 3.6, 5.4 - age * 5.2, -0.6 + Math.cos(i * 1.9) * 1.7);
      c.rotation.set(t * (2 + (i % 4)), t * 3 + i, i);
    });
    scene.background = new THREE.Color(beat === 3 ? "#9ec4e2" : beat === 7 ? "#a8c8e8" : "#8fc7ee");

    switch (beat) {
      case 0: { // HOOK demo damai: kotak atas tumpukan jatuh
        pegangKotak(raka, -0.9, 0.7, 0.25, t, {
          mouth: u > 0.9 ? "o" : "grin", brow: u > 0.9 ? 1 : 0.3,
          p: [-0.9, u > 0.9 && u < 2 ? Math.abs(Math.sin(t * 10)) * 0.06 : 0, 0.7],
          head: [u > 0.9 ? 0.3 : 0, 0.15, 0],
        });
        stackRaka.position.set(-0.72, 1.18, 1.18);
        stackRaka.rotation.y = 0.25;
        stackRaka.rotation.z = u < 0.9 ? Math.sin(u * 9) * 0.05 * u : 0.04;
        const jatuh = clamp((u - 0.55) / 0.85);
        kotakJatuh.position.set(
          lerp(-0.55, 0.15, jatuh),
          lerp(1.95, 0.02, jatuh * jatuh),
          lerp(1.3, 1.75, jatuh));
        kotakJatuh.rotation.set(jatuh * 2.4, 0.4, jatuh * 1.6);
        if (u > 2.6) { // Sinta memungut kotak, pegang dua tangan
          const pungut = smooth(clamp((u - 2.6) / 1.4));
          kotakJatuh.position.set(lerp(0.15, 1.15, pungut), lerp(0.02, 1.28, pungut), lerp(1.75, 1.05, pungut));
          kotakJatuh.rotation.set(lerp(2.4, 0, pungut), 0.2, lerp(1.6, 0, pungut));
        }
        pegangKotak(sinta, 1.35, 0.55, -0.3, t, { mouth: u < 2.6 ? "o" : "grin", brow: 0.7, lean: u > 2.6 && u < 4 ? 0.3 : 0.05 });
        P0(teman, -3.0, -0.6, 0.45, { hold: "mic", mouth: "open", talk: 1, r: [-0.34, 0.62, 0.3], l: [0.55, 0.8, 0.1] }, t); // orator megafon
        cheer(sepupu, -2.0, -1.5, 0.4, t, 1);
        cheer(sis, 2.9, -1.4, -0.45, t, 2);
        P0(pakrt, 4.1, 0.3, -0.6, { mouth: "smile" }, t);
        P0(nara, -2.6, 1.3, 0.4, { mouth: "o", brow: 0.7 }, t);
        break;
      }
      case 1: { // Ibu mentor di dapur relawan
        talkPose(ibu, -1.3, 0.1, 0.35, t);
        pegangKotak(raka, 0.9, 0.5, -0.3, t, { mouth: "flat", brow: 0.5, head: [0.12, -0.1, 0] });
        if (u > 5.4) pegangKotak(raka, 0.9, 0.5, -0.3, t, { mouth: "grin", brow: 0.25 });
        pegangKotak(sinta, 2.6, -0.5, -0.5, t, { mouth: "smile" });
        P0(sepupu, -3.2, -1.0, 0.55, { mouth: "smile", l: [0.4, 0.3, 0.3], r: [-0.4, 0.3, 0.3] }, t);
        break;
      }
      case 2: { // rencana bagi: susun kotak + air, antrian rapi
        talkPose(sinta, -1.5, 0.3, 0.35, t, "grin");
        pegangKotak(raka, 0.35, 0.65, -0.1, t, { mouth: "grin", lean: Math.sin(t * 3) * 0.05 });
        stackRaka.position.set(0.5, 1.16, 1.12);
        stackRaka.rotation.set(0, -0.1, Math.sin(t * 3) * 0.02);
        const antriWarga: [Aktor, number][] = [[nenek, 2.3], [bapak, 3.3], [sis, 4.3]];
        antriWarga.forEach(([a, x], i) => {
          const maju = smooth(clamp((u - i * 1.6) / 2.2)) * 0.7;
          P0(a, x - maju, 1.15, -0.7, { mouth: "smile", p: [x - maju, Math.abs(Math.sin(t * 4 + i)) * 0.02, 1.15] }, t);
        });
        P0(ibu, -3.1, -0.9, 0.55, { mouth: "smile" }, t);
        break;
      }
      case 3: { // GAGAL 1 gerimis tenda bocor, Raka payungi kotak
        hujan.forEach((d, i) => {
          const fall = ((t * 2.6 + i * 0.37) % 1);
          d.position.set(-5.5 + (i * 53 % 110) / 10, 5.6 - fall * 5.6, -2.5 + (i * 29 % 60) / 10);
          d.rotation.z = 0.18;
        });
        P0(raka, -0.7, 0.5, 0.3, {
          mouth: "o", brow: 0.9, lean: 0.22,
          l: [0.62, 0.95, 0.3], r: [-0.62, 0.95, 0.3], // tangan memayungi kotak
          head: [0.28, 0.1, 0],
        }, t);
        pegangKotak(sinta, 1.2, 0.35, -0.35, t, { mouth: "o", brow: 0.8, lean: 0.18 });
        P0(ibu, -2.9, -0.8, 0.55, { mouth: "flat", brow: 0.6 }, t);
        P0(nenek, 3.0, -0.7, -0.5, { mouth: "flat", brow: 0.5 }, t);
        break;
      }
      case 4: { // GAGAL 2 antrian berebut, Sinta menenangkan
        talkPose(sinta, -1.6, 0.2, 0.4, t);
        pegangKotak(raka, 0.5, 0.7, -0.15, t, {
          mouth: "o", brow: 0.9,
          p: [0.5 + Math.sin(t * 7) * 0.07, Math.abs(Math.sin(t * 7)) * 0.04, 0.7],
          lean: Math.sin(t * 7) * 0.08,
        });
        const rebut: [Aktor, number, number][] = [[bapak, 2.2, 1.2], [sepupu, 3.2, 0.7], [sis, 2.6, 1.9], [teman, 4.1, 1.4]];
        rebut.forEach(([a, x, z], i) => {
          const dorong = u < 4.6 ? Math.sin(t * 5 + i * 2) * 0.14 : 0;
          P0(a, x + dorong, z, -0.75, {
            mouth: u < 4.6 ? "open" : "smile", brow: u < 4.6 ? 0.8 : 0.3,
            l: [0.55, 0.5 + Math.sin(t * 6 + i) * 0.12, 0.3], r: [-0.4, 0.3, 0.25],
            lean: u < 4.6 ? 0.14 : 0.03,
          }, t);
        });
        P0(pakrt, -3.4, -1.0, 0.6, { mouth: "flat", brow: 0.6 }, t);
        break;
      }
      case 5: { // GAGAL 3 kotak habis, nenek belum dapat
        pegangKotak(raka, -0.8, 0.55, 0.3, t, { mouth: "flat", brow: 0.85, head: [0.22, 0.1, 0], lean: 0.12 });
        if (u > 1.4) jalan(nenek, 4.4, 1.3, 0.75, u - 1.4, t, 2.6);
        else P0(nenek, 4.4, 0.75, -0.6, { mouth: "smile" }, t);
        if (u > 4.2) P0(nenek, 1.3, 0.75, -0.55, { mouth: "flat", brow: 0.6, l: [0.3, 0.35, 0.4], r: [-0.3, 0.35, 0.4] }, t);
        pegangKotak(sinta, -2.7, -0.5, 0.55, t, { mouth: "flat", brow: 0.6 });
        P0(ibu, 3.2, -1.2, -0.55, { mouth: "flat", brow: 0.6 }, t);
        break;
      }
      case 6: { // PROSES masak + bungkus bersama
        uap.forEach((s, i) => {
          const age = ((t * 0.45 + i * 0.17) % 1);
          s.position.set(-2.7 + Math.sin(t * 2 + i) * 0.22, 1.35 + age * 1.5, -1.7);
          s.scale.setScalar(0.7 + age * 1.1);
        });
        talkPose(ibu, -1.15, 0.35, 0.4, t, "grin");
        P0(raka, 0.85, 0.6, -0.3, { // mengaduk panci / melipat kotak
          mouth: "grin", lean: 0.18,
          r: [-0.35 + Math.sin(t * 4.5) * 0.18, 0.42, 0.42],
          l: [0.3, 0.2, 0.44], head: [0.2, -0.1, 0],
        }, t);
        pegangKotak(sinta, 2.5, 0.1, -0.5, t, { mouth: "grin", lean: Math.sin(t * 3.4) * 0.05 });
        P0(sepupu, -3.6, 0.5, 0.6, { mouth: "grin", l: [0.45, 0.35 + Math.sin(t * 5) * 0.1, 0.3], r: [-0.45, 0.35, 0.3] }, t);
        P0(sis, 3.9, -0.9, -0.6, { mouth: "grin" }, t);
        P0(nenek, -0.2, 1.5, 0.1, { mouth: "grin" }, t);
        break;
      }
      case 7: { // titik sedih bangku balai, kotak terakhir di pangkuan
        P0(raka, -0.4, -0.15, 0.15, {
          hipY: 0.58, p: [-0.4, 0, -0.15], mouth: "flat", brow: 0.85, lean: 0.18,
          tear: u > 2.2 && u < 6.4,
          l: [0.3, 0.08, 0.46], r: [-0.3, 0.08, 0.46],
          lf: [0.2, 0.07, 0.34], rf: [-0.2, 0.07, 0.3],
          head: [0.36, Math.sin(t * 0.8) * 0.08, 0.06],
        }, t);
        if (u > 5.9) P0(raka, -0.4, -0.15, 0.15, { // menengadah langit sore
          hipY: 0.58, p: [-0.4, 0, -0.15], mouth: "smile", brow: 0.3,
          l: [0.3, 0.08, 0.46], r: [-0.3, 0.08, 0.46],
          lf: [0.2, 0.07, 0.34], rf: [-0.2, 0.07, 0.3],
          head: [-0.4, 0.12, 0],
        }, t);
        pegangKotak(sinta, 2.9, -1.1, -0.5, t, { mouth: "flat", brow: 0.6 });
        break;
      }
      case 8: { // papan 3 langkah Ibu
        talkPose(ibu, -2.6, -0.9, 0.5, t);
        if (u > 1.2) P0(ibu, -2.6, -0.9, 0.5, {
          talk: 1, mouth: "open", brow: 0.4,
          l: [0.62, 0.78, -0.15], r: [-0.42, 0.02, 0.12], head: [0, 0.35, 0],
        }, t);
        if (u < 5.4) pegangKotak(raka, 1.05, 0.1, -0.3, t, { mouth: "flat", brow: 0.5, head: [0.1, -0.12, 0] });
        else cheer(raka, 1.05, 0.1, -0.2, t, 0.5);
        pegangKotak(sinta, 2.7, -0.6, -0.5, t, { mouth: "grin" });
        P0(nenek, -0.2, 1.1, 0.1, { mouth: "smile" }, t);
        break;
      }
      case 9: { // kebaikan dibalas warga + lamaran diterima di balai
        if (u < 1.6) pegangKotak(raka, -1.25, 0.55, 0.4, t, { mouth: "o", brow: 0.7 });
        else holdRing(raka, -0.85, 0.25, Math.PI / 2 - 0.4, t, true);
        if (u < 5.2) pegangKotak(sinta, 0.95, -0.35, -Math.PI / 2 + 0.4, t, { mouth: "o", brow: 0.8 });
        else cheer(sinta, 0.95, -0.35, -0.35, t, 1.2);
        const crowd: [Aktor, number, number, number][] = [
          [ibu, -3.0, -1.4, 0.55], [bapak, 3.1, -1.7, -0.55], [pakrt, -3.9, 0.1, 0.8],
          [nenek, 4.0, -0.1, -0.8], [sis, -2.7, 1.4, 0.45], [teman, 2.9, 1.3, -0.45], [nara, 0.15, -2.4, 0],
        ];
        crowd.forEach(([a, x, z, ry], i) => {
          if (u > 5.2) (i % 2 ? cheer : clap)(a, x, z, ry, t, i * 1.3);
          else pegangKotak(a, x, z, ry, t, { mouth: "grin" }); // warga bawa lauk+seserahan
        });
        break;
      }
      case 10: { // penutup makan bersama + loop kotak terakhir
        const row: [Aktor, number, number][] = [
          [pakrt, -3.4, -0.5], [ibu, -2.3, -0.15], [raka, -0.85, 0.25], [sinta, 0.55, 0.25],
          [sis, 1.9, -0.1], [teman, 3.1, -0.5], [nenek, -4.4, -1.3], [bapak, 4.25, -1.25],
        ];
        row.forEach(([a, x, z], i) => {
          if (a === raka && u > 4.6) talkPose(raka, x, z, 0.1, t, "grin");
          else makan(a, x, z, Math.sin(i * 2.1) * 0.14, t, i * 1.4);
          kotakMakan[i].position.set(x + Math.sin(Math.sin(i * 2.1) * 0.14) * 0.42, 0.34, z + 0.46);
          kotakMakan[i].rotation.y = Math.sin(i * 2.1) * 0.14;
          airMakan[i].position.set(x + 0.52, 0.03, z + 0.55);
        });
        if (u < 3.4) talkPose(nara, 1.35, 1.35, -0.25, t, "grin");
        else cheer(nara, 1.35, 1.35, -0.2, t, 2.2);
        // loop: kotak terakhir terangkat lalu ditangkap = nyambung hook jatuh
        const loopU = clamp((u - 5.8) / 1.9);
        kotakJatuh.position.set(
          lerp(2.6, 1.7, loopU),
          1.5 + Math.sin(loopU * Math.PI) * 0.75 - loopU * 0.25,
          1.15);
        kotakJatuh.rotation.set(loopU * 2.2, 0.3, loopU * 1.4);
        break;
      }
    }

    const shotIdx = u < 2.7 ? 0 : u < 5.3 ? 1 : 2;
    const shot = CAM[beat][shotIdx];
    const su = shotIdx === 0 ? u / 2.7 : shotIdx === 1 ? (u - 2.7) / 2.6 : (u - 5.3) / 2.7;
    const look = new THREE.Vector3(...shot.look);
    const pos = new THREE.Vector3(...shot.pos).sub(look)
      .multiplyScalar(1.74 - su * 0.2).add(look);
    pos.x += Math.sin(t * 0.7) * 0.05; pos.y += Math.sin(t * 0.9 + 1) * 0.03;
    camera.position.copy(pos);
    camera.lookAt(look);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const line = NASI_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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
  return { scene, camera, duration: 88, update, overlay, lines: NASI_LINES };
}
