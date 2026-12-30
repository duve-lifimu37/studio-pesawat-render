// Film "Kursi Geser di Rumah Calon Mertua" (88 detik, 11 beat x 8 detik).
// Horor komedi lamaran, ide pilihan nine. Karakter CLONE asli lamaran
// (katalog 200, mayoritas ganteng/cantik muda, kulit gelap sedikit,
// wajah bersih tanpa jerawat/tonggos), motif baju beda tiap pemeran,
// celana/rok/kaki padat tidak tembus. Hook kursi geser sendiri + lampu
// berkedip, mentor Pak RT, gagal 3x karena takut, titik sedih, 3 langkah
// tenang-periksa-berani, ternyata kucing di bawah kursi, lamaran diterima,
// penutup hangat loop (kursi geser lagi oleh kucing) + CTA. Full film
// subtitle karaoke saja, malam biru lembut terang tidak merah/kuning/
// gelap pekat, tanpa musik latar (efek aksi di merge), properti dipegang
// pas, jalan normal manusia. Render GitHub mode "lamaran-kursi".
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, glow, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { specKarakter200 } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import * as P from "./props";

export interface KursiLine { start: number; dur: number; speaker: string; text: string }
export const KURSI_LINES: KursiLine[] = [
  { start: 1.4, dur: 2.5, speaker: "bimo", text: "Kursinya geser sendiri… lampunya berkedip!" },
  { start: 9.6, dur: 3.17, speaker: "laras", text: "Bimo, tenang… ini rumahku, bukan rumah hantu." },
  { start: 17.6, dur: 3.86, speaker: "pakrt", text: "Dengar Bapak. Takut itu wajar, mundur itu jangan." },
  { start: 25.6, dur: 2.36, speaker: "bimo", text: "Aku coba lagi… pintunya bunyi sendiri!" },
  { start: 33.6, dur: 3.3, speaker: "ibu", text: "Nak, seserahannya pegang yang erat, jangan jatuh." },
  { start: 41.6, dur: 2.36, speaker: "bimo", text: "Bayangan lewat… aku sembunyi dulu, ya!" },
  { start: 49.6, dur: 3.79, speaker: "pakrt", text: "Kita periksa sama-sama. Pelan-pelan, tetap berani." },
  { start: 57.6, dur: 3.88, speaker: "bimo", text: "Kalau aku penakut… apa aku pantas melamar Laras?" },
  { start: 65.6, dur: 3.31, speaker: "pakrt", text: "Ingat tiga langkah: tenang, periksa, berani." },
  { start: 73.4, dur: 2.59, speaker: "bimo", text: "Laras, maukah kamu menikah denganku?" },
  { start: 77.3, dur: 3.07, speaker: "laras", text: "Mau, Bimo! Kursi gesernya ternyata kucingku!" },
  { start: 81.6, dur: 2.97, speaker: "nara", text: "Apa-apa apantat! Kucingnya lucu banget!" },
  { start: 84.7, dur: 2.02, speaker: "bimo", text: "Terima kasih! Jangan lupa subscribe, ya!" },
];
export const KURSI_BEATS = KURSI_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-kursi" }));

type V3 = [number, number, number];

// ---------- kursi kayu yang bisa bergeser sendiri ----------
function makeKursiGeser() {
  const g = new THREE.Group();
  const wood = mat("#8a5a34", 0.65), wood2 = mat("#a8713f", 0.6);
  box(0.78, 0.09, 0.72, wood2, 0, 0.62, 0, g); // dudukan
  box(0.7, 0.06, 0.62, mat("#3a8a8a", 0.85), 0, 0.69, 0, g); // bantalan
  [[-0.32, -0.28], [0.32, -0.28], [-0.32, 0.28], [0.32, 0.28]].forEach(([x, z]) =>
    cyl(0.045, 0.055, 0.62, wood, x, 0.31, z, g, 10));
  [-0.32, 0.32].forEach((x) => cyl(0.04, 0.045, 1.05, wood, x, 1.15, -0.3, g, 10));
  [1.62, 1.32, 1.02].forEach((y) => box(0.72, 0.13, 0.06, wood2, 0, y, -0.3, g));
  sph(0.07, wood2, -0.32, 1.72, -0.3, g, 10); sph(0.07, wood2, 0.32, 1.72, -0.3, g, 10);
  return g;
}

// ---------- kucing oranye lucu ----------
function makeKucing() {
  const g = new THREE.Group();
  const fur = mat("#e8944a", 0.8), cream = mat("#fdf3e0", 0.85), dark = mat("#2b2118", 0.5);
  const body = sph(0.3, fur, 0, 0.3, 0, g, 18); body.scale.set(1.25, 0.85, 0.9);
  sph(0.2, cream, 0.08, 0.2, 0.14, g, 14).scale.set(1.1, 0.7, 0.7);
  const head = new THREE.Group(); head.position.set(0.42, 0.48, 0); g.add(head);
  sph(0.24, fur, 0, 0, 0, head, 18);
  sph(0.13, cream, 0.1, -0.09, 0.1, head, 12).scale.set(1, 0.75, 0.9);
  [-1, 1].forEach((s) => {
    const ear = mesh(new THREE.ConeGeometry(0.09, 0.2, 10), fur, -0.05, 0.24, s * 0.14, head);
    ear.rotation.x = s * 0.25;
    sph(0.035, dark, 0.19, 0.05, s * 0.1, head, 8); // mata
    sph(0.012, mat("#ffffff", 0.3), 0.215, 0.075, s * 0.1, head, 6);
  });
  sph(0.03, mat("#e88bb0", 0.5), 0.23, -0.05, 0, head, 8); // hidung
  [[0.24, 0.16], [0.24, -0.16], [-0.26, 0.16], [-0.26, -0.16]].forEach(([x, z]) => {
    cyl(0.055, 0.065, 0.3, fur, x, 0.15, z, g, 10);
    sph(0.07, cream, x + 0.03, 0.045, z, g, 10).scale.set(1.3, 0.55, 1);
  });
  const tail = new THREE.Group(); tail.position.set(-0.38, 0.42, 0); g.add(tail);
  tube([[0, 0, 0], [-0.28, 0.12, 0.05], [-0.42, 0.42, 0.1], [-0.34, 0.68, 0.05]], 0.05, fur, tail, 14);
  sph(0.07, cream, -0.34, 0.7, 0.05, tail, 10);
  // garis belang
  [-0.15, 0.02, 0.19].forEach((x) => {
    const stripe = mesh(new THREE.TorusGeometry(0.27, 0.028, 8, 24), mat("#c96f2e", 0.8), x, 0.32, 0, g);
    stripe.rotation.y = Math.PI / 2; stripe.scale.set(1, 0.9, 1);
  });
  return { g, head, tail };
}

// ---------- lampu gantung berkedip ----------
function makeLampu(g: THREE.Group, x: number, y: number, z: number) {
  cyl(0.02, 0.02, 1.1, mat("#2e3238", 0.5), x, y + 0.85, z, g, 8);
  mesh(new THREE.ConeGeometry(0.42, 0.4, 20, 1, true), mat("#3a8a8a", 0.45), x, y + 0.32, z, g);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: "#fff3cf", roughness: 0.3, emissive: "#ffca60", emissiveIntensity: 1.6,
    transparent: false, opacity: 1, depthWrite: true,
  });
  const bulb = mesh(new THREE.SphereGeometry(0.16, 18, 14), bulbMat, x, y, z, g, false);
  const halo = glow("#ffd890", 2.2, 0.5); halo.position.set(x, y, z); g.add(halo);
  const light = new THREE.PointLight("#ffd9a0", 26, 13, 1.8);
  light.position.set(x, y - 0.1, z + 0.4); g.add(light);
  return { bulbMat, halo, light, bulb };
}
const flicker = (t: number, seed = 0) => {
  // kedip horor: kebanyakan terang, sesekali redup sebentar (tidak gelap pekat)
  const n = Math.sin(t * 23 + seed) * Math.sin(t * 7.3 + seed * 2) * Math.sin(t * 3.1 + seed);
  return n > 0.72 ? 0.25 : n > 0.55 ? 0.55 : 1;
};

function interior(wall: string, floor: string) {
  const g = new THREE.Group();
  const fl = mesh(new THREE.PlaneGeometry(28, 22), mat(floor, 0.95), 0, 0, 2, g, false);
  fl.rotation.x = -Math.PI / 2;
  box(19, 8, 0.3, mat(wall, 0.9), 0, 4, -3.8, g);
  box(19, 0.5, 0.34, mat("#5b9bd5", 0.7), 0, 0.25, -3.78, g);
  return g;
}
function jendelaMalam(g: THREE.Group, x: number, y: number, w = 2.0, h = 2.3) {
  box(w + 0.2, h + 0.2, 0.12, mat("#fbf7ec", 0.7), x, y, -3.62, g);
  box(w, h, 0.14, mat("#4a7ab8", 0.2, "#2a4a7a", 0.7), x, y, -3.6, g); // langit biru lembut
  box(0.07, h, 0.16, mat("#fbf7ec", 0.7), x, y, -3.59, g);
  box(w, 0.07, 0.16, mat("#fbf7ec", 0.7), x, y, -3.59, g);
  sph(0.24, mat("#fff6d8", 0.4, "#ffe9a0", 1.3), x + w * 0.3, y + h * 0.32, -3.5, g, 14).scale.z = 0.3; // bulan
  for (let i = 0; i < 14; i++)
    sph(0.035, mat("#ffffff", 0.3, "#d8ecff", 1.2), x - w / 2 + 0.2 + ((i * 37) % 10) / 10 * (w - 0.4),
      y - h / 2 + 0.25 + ((i * 53) % 10) / 10 * (h - 0.5), -3.5, g, 6).scale.z = 0.3;
  // tirai
  box(0.4, h + 0.3, 0.07, mat("#f2a7c3", 0.85), x - w / 2 - 0.05, y, -3.52, g);
  box(0.4, h + 0.3, 0.07, mat("#f2a7c3", 0.85), x + w / 2 + 0.05, y, -3.52, g);
}
function mejaSeserahan(g: THREE.Group, x: number, z: number) {
  P.table(g, x, z, 2.7, 1.05, 0.95, mat("#fbf7ec", 0.8));
  const cols = ["#5b9bd5", "#f2a7c3", "#57b25e", "#c9a7e8"];
  cols.forEach((c, i) => {
    const bx = x - 1.0 + i * 0.66;
    box(0.52, 0.36, 0.44, mat(c, 0.55), bx, 1.18, z, g);
    box(0.54, 0.06, 0.46, mat("#f4ecd2", 0.6), bx, 1.39, z, g);
    sph(0.075, mat("#f2a7c3", 0.65), bx, 1.5, z, g, 8);
  });
}
function garland(g: THREE.Group, y: number, z: number, w = 8) {
  const cols = ["#f2a7c3", "#ffffff", "#5b9bd5", "#f6c453", "#57b25e"];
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
    c.fillText("1. TENANG", W / 2, 145);
    c.fillText("2. PERIKSA", W / 2, 295);
    c.fillText("3. BERANI", W / 2, 445);
  });
  mesh(new THREE.PlaneGeometry(4.15, 2.45), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), x, y, z + 0.07, g, false);
}

export function createLamaranKursi() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#6f9fd0"); // malam biru lembut terang
  scene.add(new THREE.HemisphereLight("#cfe4ff", "#8a7a5e", 1.35));
  const moon = new THREE.DirectionalLight("#d8ecff", 1.7);
  moon.position.set(7, 13, 10); moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048); moon.shadow.normalBias = 0.03;
  Object.assign(moon.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 60 });
  scene.add(moon); scene.add(moon.target);
  const fill = new THREE.DirectionalLight("#fff2dc", 0.85); fill.position.set(-6, 6, 11); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(42, 720 / 1280, 0.1, 200);

  // ---------- set per beat ----------
  const sets: THREE.Group[] = [];
  const lamps: ReturnType<typeof makeLampu>[] = [];

  // 0 HOOK ruang tamu calon mertua
  const ruangTamu = interior("#e8e2f2", "#cbb894");
  jendelaMalam(ruangTamu, -3.8, 3.8); jendelaMalam(ruangTamu, 4.0, 3.8, 1.6, 2.0);
  P.sofa(ruangTamu, -3.0, -2.3, "#5b9bd5", 0, 3.0);
  mejaSeserahan(ruangTamu, 3.2, -2.0);
  P.plant(ruangTamu, 5.2, -2.6, 1.25); P.plant(ruangTamu, -5.4, -2.4, 1.1);
  garland(ruangTamu, 6.2, -3.5, 9);
  box(1.5, 1.9, 0.07, mat("#fbf7ec", 0.8), 0.2, 4.3, -3.62, ruangTamu); // bingkai foto keluarga
  sph(0.4, mat("#f2a7c3", 0.7), 0.2, 4.55, -3.56, ruangTamu, 14).scale.z = 0.25;
  lamps[0] = makeLampu(ruangTamu, 0.4, 4.6, -0.6);
  scene.add(ruangTamu); sets[0] = ruangTamu;

  // 1 teras rumah Laras
  const teras = new THREE.Group();
  const rumahLaras = makeRumah({ wall: "#eef0e4", gateX: 2.8, seed: 5 });
  rumahLaras.position.set(0, 0, -6.2); teras.add(rumahLaras);
  const halaman = mesh(new THREE.PlaneGeometry(44, 26), mat("#7ab87a", 0.95), 0, -0.02, 3, teras, false);
  halaman.rotation.x = -Math.PI / 2;
  const jalanSetapak = mesh(new THREE.PlaneGeometry(4.2, 16), mat("#d8cbb2", 0.9), 0, 0.0, 2.5, teras, false);
  jalanSetapak.rotation.x = -Math.PI / 2;
  [[-5.6, -2.6, 1.3], [5.8, -3.0, 1.45], [-6.8, 1.2, 1.0], [7.0, 1.0, 1.05]].forEach(([x, z, s], i) => {
    const pohon = bubbleTree(s, i * 3 + 1); pohon.position.set(x, 0, z); teras.add(pohon);
  });
  P.streetLamp(teras, -3.4, 1.8, true, true); P.streetLamp(teras, 3.6, 1.6, true, true);
  sph(0.55, mat("#fff6d8", 0.4, "#ffe9a0", 1.2), 6.5, 8.6, -14, teras, 18); // bulan
  for (let i = 0; i < 40; i++)
    sph(0.06, mat("#ffffff", 0.3, "#d8ecff", 1.1), -13 + ((i * 61) % 26), 6.5 + ((i * 37) % 50) / 10, -15, teras, 6);
  scene.add(teras); sets[1] = teras;

  // 2 pos ronda Pak RT
  const posRonda = interior("#e2ecdc", "#c9b896");
  jendelaMalam(posRonda, 4.2, 3.9, 1.7, 2.0);
  box(4.6, 0.16, 1.1, mat("#a8713f", 0.7), -2.6, 0.75, -2.4, posRonda); // bangku panjang
  [-4.6, -0.6].forEach((x) => box(0.16, 0.75, 0.95, mat("#8a5a34", 0.7), x, 0.37, -2.4, posRonda));
  cyl(0.3, 0.36, 0.85, mat("#5b9bd5", 0.6), 3.2, 0.43, -2.3, posRonda, 16); // galon
  P.table(posRonda, 0.8, -2.2, 1.7, 0.85, 0.85);
  cyl(0.09, 0.07, 0.16, mat("#ffffff", 0.5), 0.5, 0.98, -2.2, posRonda, 12);
  cyl(0.09, 0.07, 0.16, mat("#f2a7c3", 0.5), 1.05, 0.98, -2.1, posRonda, 12);
  P.plant(posRonda, -5.6, -2.4, 1.15);
  lamps[2] = makeLampu(posRonda, -0.6, 4.5, -0.8);
  scene.add(posRonda); sets[2] = posRonda;

  // 3 lorong rumah, pintu bunyi sendiri (gagal 1)
  const lorong = interior("#efe6d4", "#c4ad84");
  const doorPivot = new THREE.Group(); doorPivot.position.set(-1.15, 0, -3.55); lorong.add(doorPivot);
  box(2.5, 4.1, 0.14, mat("#fbf7ec", 0.7), 1.15, 2.05, -0.06, doorPivot);
  box(2.25, 3.9, 0.16, mat("#7a4a30", 0.6), 1.15, 1.95, 0.03, doorPivot);
  box(1.7, 1.5, 0.18, mat("#8a5a3a", 0.6), 1.15, 2.9, 0.04, doorPivot);
  sph(0.09, mat("#d8b040", 0.3, undefined, 1, 0.8), 2.05, 1.95, 0.18, doorPivot, 12);
  jendelaMalam(lorong, 4.4, 4.0, 1.5, 1.9);
  P.plant(lorong, -4.4, -2.5, 1.3); P.plant(lorong, 5.8, -2.4, 1.1);
  const karpetLorong = mesh(new THREE.PlaneGeometry(2.6, 8), mat("#3a8a8a", 0.95), 0, 0.02, 0.4, lorong, false);
  karpetLorong.rotation.x = -Math.PI / 2;
  lamps[3] = makeLampu(lorong, 0, 4.7, -0.4);
  scene.add(lorong); sets[3] = lorong;

  // 4 ruang seserahan + Ibu (gagal 2)
  const ruangSeserahan = interior("#f2e8dc", "#d3bd97");
  jendelaMalam(ruangSeserahan, -4.2, 3.9, 1.7, 2.1);
  mejaSeserahan(ruangSeserahan, -2.9, -2.0); mejaSeserahan(ruangSeserahan, 3.1, -2.0);
  garland(ruangSeserahan, 6.1, -3.5, 9);
  P.sofa(ruangSeserahan, 0.2, -2.9, "#e88bb0", 0, 2.6);
  lamps[4] = makeLampu(ruangSeserahan, 0.2, 4.6, -0.7);
  scene.add(ruangSeserahan); sets[4] = ruangSeserahan;

  // 5 halaman belakang pohon besar, bayangan lewat (gagal 3)
  const halamanBelakang = new THREE.Group();
  const tanah5 = mesh(new THREE.PlaneGeometry(44, 26), mat("#6fae6a", 0.95), 0, -0.02, 3, halamanBelakang, false);
  tanah5.rotation.x = -Math.PI / 2;
  const pohonBesar = bubbleTree(2.1, 7); pohonBesar.position.set(-3.6, 0, -4.2); halamanBelakang.add(pohonBesar);
  const pohon2 = bubbleTree(1.5, 11); pohon2.position.set(5.2, 0, -3.6); halamanBelakang.add(pohon2);
  box(19, 2.6, 0.3, mat("#e8dcc2", 0.9), 0, 1.3, -5.6, halamanBelakang); // pagar tembok
  for (let i = 0; i < 12; i++) box(0.18, 2.9, 0.2, mat("#d8c8a4", 0.9), -8.2 + i * 1.5, 1.45, -5.45, halamanBelakang);
  P.streetLamp(halamanBelakang, 3.4, 0.6, true, true);
  sph(0.6, mat("#fff6d8", 0.4, "#ffe9a0", 1.25), -6.8, 8.8, -14, halamanBelakang, 18);
  for (let i = 0; i < 44; i++)
    sph(0.06, mat("#ffffff", 0.3, "#d8ecff", 1.1), -13 + ((i * 53) % 26), 6.2 + ((i * 41) % 52) / 10, -15, halamanBelakang, 6);
  // bayangan misterius lewat (siluet kucing raksasa di pagar, lucu)
  const bayangan = new THREE.Group(); halamanBelakang.add(bayangan);
  const shadowMat = new THREE.MeshBasicMaterial({ color: "#33507a", transparent: true, opacity: 0.55 });
  const sb = mesh(new THREE.SphereGeometry(0.85, 18, 14), shadowMat, 0, 1.5, 0, bayangan, false);
  sb.scale.set(1.3, 0.85, 0.18);
  mesh(new THREE.SphereGeometry(0.55, 16, 12), shadowMat, 1.05, 1.95, 0, bayangan, false).scale.z = 0.18;
  [-0.3, 0.3].forEach((dz) => {
    const ear = mesh(new THREE.ConeGeometry(0.2, 0.45, 8), shadowMat, 0.95, 2.55, dz * 0.4, bayangan, false);
    ear.scale.z = 0.18;
  });
  tube([[ -1.0, 1.6, 0], [-1.7, 2.0, 0], [-1.85, 2.7, 0]], 0.13, shadowMat, bayangan, 12);
  bayangan.position.set(-7, 0, -5.38);
  scene.add(halamanBelakang); sets[5] = halamanBelakang;

  // 6 ruang tamu periksa bersama (proses) — set sama keluarga, kursi di tengah
  const ruangPeriksa = interior("#e4ecf4", "#cbb894");
  jendelaMalam(ruangPeriksa, 4.0, 3.9, 1.8, 2.2);
  P.sofa(ruangPeriksa, -3.4, -2.4, "#57b25e", 0, 2.8);
  mejaSeserahan(ruangPeriksa, 3.4, -2.2);
  P.plant(ruangPeriksa, -5.6, -2.4, 1.2);
  garland(ruangPeriksa, 6.2, -3.5, 9);
  lamps[6] = makeLampu(ruangPeriksa, 0.2, 4.6, -0.6);
  scene.add(ruangPeriksa); sets[6] = ruangPeriksa;

  // 7 teras malam titik sedih, bulan bintang
  const terasSedih = new THREE.Group();
  const rumah2 = makeRumah({ wall: "#f0e3c8", gateX: -2.8, seed: 8 });
  rumah2.position.set(0, 0, -6.4); terasSedih.add(rumah2);
  const tanah7 = mesh(new THREE.PlaneGeometry(44, 26), mat("#74b06e", 0.95), 0, -0.02, 3, terasSedih, false);
  tanah7.rotation.x = -Math.PI / 2;
  [[-5.8, -2.4, 1.35], [6.0, -2.8, 1.2]].forEach(([x, z, s], i) => {
    const pohon = bubbleTree(s, i * 5 + 2); pohon.position.set(x, 0, z); terasSedih.add(pohon);
  });
  P.streetLamp(terasSedih, 3.2, 1.4, true, true);
  sph(0.65, mat("#fff6d8", 0.4, "#ffe9a0", 1.3), 5.4, 9.2, -14, terasSedih, 18);
  for (let i = 0; i < 50; i++)
    sph(0.06, mat("#ffffff", 0.3, "#d8ecff", 1.15), -13 + ((i * 47) % 26), 6.4 + ((i * 43) % 54) / 10, -15, terasSedih, 6);
  scene.add(terasSedih); sets[7] = terasSedih;

  // 8 pos ronda papan 3 langkah
  const posLangkah = interior("#e8f0e2", "#c9b896");
  papanLangkah(posLangkah, -1.6, 3.9, -3.6);
  jendelaMalam(posLangkah, 4.4, 4.0, 1.5, 1.9);
  box(4.2, 0.16, 1.05, mat("#a8713f", 0.7), 2.4, 0.75, -2.5, posLangkah);
  [0.5, 4.3].forEach((x) => box(0.16, 0.75, 0.9, mat("#8a5a34", 0.7), x, 0.37, -2.5, posLangkah));
  P.plant(posLangkah, -5.8, -2.4, 1.15);
  lamps[8] = makeLampu(posLangkah, 0.4, 4.6, -0.7);
  scene.add(posLangkah); sets[8] = posLangkah;

  // 9 set acara lamaran
  const acara = interior("#f4ecf0", "#e2d6bd");
  [-3.8, 3.8].forEach((x) => box(3.4, 6.8, 0.16, mat("#f2d8e4", 0.9), x, 3.6, -3.55, acara));
  box(4.4, 6.8, 0.14, mat("#fdf6ec", 0.9), 0, 3.6, -3.58, acara);
  mesh(new THREE.TorusGeometry(2.3, 0.11, 10, 40, Math.PI), mat("#c89838", 0.35, undefined, 1, 0.6), 0, 2.6, -3.1, acara);
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI;
    sph(0.14, mat(["#f2a7c3", "#ffffff", "#e88bb0"][i % 3], 0.65), Math.cos(a) * 2.3, 2.6 + Math.sin(a) * 2.3, -3.02, acara, 8);
  }
  const karpetAcara = mesh(new THREE.PlaneGeometry(2.6, 8), mat("#3a8a8a", 0.95), 0, 0.02, 0.5, acara, false);
  karpetAcara.rotation.x = -Math.PI / 2;
  mejaSeserahan(acara, -3.6, -1.9); mejaSeserahan(acara, 3.6, -1.9);
  garland(acara, 6.7, -3.35, 9);
  lamps[9] = makeLampu(acara, 0, 5.0, -0.8);
  scene.add(acara); sets[9] = acara;

  // 10 penutup kelompok teras terang + loop kursi
  const penutup = interior("#f0ead8", "#d8c8a8");
  jendelaMalam(penutup, -4.4, 4.0, 1.7, 2.1); jendelaMalam(penutup, 4.4, 4.0, 1.7, 2.1);
  mejaSeserahan(penutup, -3.8, -2.1); mejaSeserahan(penutup, 3.8, -2.1);
  garland(penutup, 6.3, -3.5, 10);
  const banner = canvasTex(1024, 220, (c, W, H) => {
    c.fillStyle = "#fdf6ec"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#1c4a7a"; c.textAlign = "center";
    c.font = "bold 104px Arial, sans-serif";
    c.fillText("TERIMA KASIH", W / 2, 148);
  });
  mesh(new THREE.PlaneGeometry(5.2, 1.12), new THREE.MeshStandardMaterial({ map: banner, roughness: 0.9 }), 0, 5.3, -3.6, penutup, false);
  lamps[10] = makeLampu(penutup, 0, 4.4, -0.5);
  scene.add(penutup); sets[10] = penutup;

  // kursi geser + kucing (aktor utama horor komedi)
  const kursi = makeKursiGeser(); scene.add(kursi);
  const kucing = makeKucing(); scene.add(kucing.g);
  const confetti: THREE.Mesh[] = [];
  for (let i = 0; i < 70; i++) {
    const m = box(0.09, 0.14, 0.015, mat(["#f2a7c3", "#5b9bd5", "#57b25e", "#f6c453", "#c9a7e8"][i % 5], 0.6), 0, -10, 0, scene);
    m.castShadow = false; confetti.push(m);
  }

  // ---------- pemeran clone lamaran, motif beda ----------
  interface Aktor { c: Character; motif: number; s: number }
  const mk = (id: number, motif: number, outfit: string, scale = 1): Aktor => {
    const c = new Character(specKarakter200(id, { outfit }));
    c.root.scale.setScalar(scale);
    scene.add(c.root);
    return { c, motif, s: scale };
  };
  const bimo = mk(3, 1, "green");            // hero muda ganteng, batik mega mendung
  const laras = mk(33, 13, "kebayaG");       // girl muda cantik, floral tropis
  const pakrt = mk(187, 25, "brown");        // uncle peci berwibawa, flanel
  const bapak = mk(63, 37, "maroon");        // papa uban kacamata kumis, denim motif
  const ibu = mk(99, 16, "kebayaM");         // mom sanggul, dress floral pastel
  const tante = mk(131, 64, "mustard");      // aunt hijab, hijab bunga
  const sis = mk(167, 15, "kebayaC");        // sis muda, sakura
  const teman = mk(79, 19, "plaid");         // friend muda, hawaii
  const sepupu = mk(147, 59, "navy");        // cousin muda, streetwear
  const nara = mk(169, 21, "kebayaC", 0.62); // anak kecil, kupu-kupu
  const all = [bimo, laras, pakrt, bapak, ibu, tante, sis, teman, sepupu, nara];

  // pose bantu (tangan/kaki target lokal karakter, IK menempel pas)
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
  const takut = (a: Aktor, x: number, z: number, ry: number, t: number, shake = 1) =>
    P0(a, x, z, ry, {
      mouth: "o", brow: 1, lids: 0, lean: -0.12,
      p: [x + Math.sin(t * 26) * 0.02 * shake, Math.abs(Math.sin(t * 9)) * 0.05, z],
      l: [0.3, 0.55, 0.34], r: [-0.3, 0.55, 0.34], // tangan di dada
      head: [-0.12, Math.sin(t * 6) * 0.14 * shake, Math.sin(t * 8) * 0.05],
      lf: [0.2, 0.07, 0.12], rf: [-0.2, 0.07, -0.1],
    }, t);
  const jalan = (a: Aktor, x0: number, x1: number, z: number, u: number, t: number, dur = 2.6) => {
    const k = smooth(clamp(u / dur));
    const x = lerp(x0, x1, k);
    const dir = x1 >= x0 ? Math.PI / 2 : -Math.PI / 2; // kepala-badan-kaki searah jalan
    const ry = k < 0.9 ? dir : lerp(dir, 0, (k - 0.9) / 0.1);
    const step = Math.sin(t * 8.5) * (k < 0.98 ? 1 : 0);
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.sin(t * 8.5)) * 0.045 * (k < 0.98 ? 1 : 0), z],
      lf: [0.15, 0.07 + Math.max(0, step) * 0.14, step * 0.34],
      rf: [-0.15, 0.07 + Math.max(0, -step) * 0.14, -step * 0.34],
      l: [0.44, 0.02, -step * 0.3], r: [-0.44, 0.02, step * 0.3], // ayunan lengan berlawanan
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
      hold: "ring", mouth: kneelPose ? "smile" : "grin", brow: 0.35,
      hipY: kneelPose ? 0.48 : 0.9,
      p: [x, 0, z],
      l: [0.2, kneelPose ? 0.62 : 0.22, 0.42], r: [-0.2, kneelPose ? 0.62 : 0.22, 0.42],
      lf: kneelPose ? [0.18, 0.07, 0.42] : [0.15, 0.07, 0.05],
      rf: kneelPose ? [-0.18, 0.07, -0.38] : [-0.15, 0.07, -0.05],
      head: [kneelPose ? -0.22 : -0.05, 0, 0], lean: kneelPose ? 0.08 : 0,
      talk: kneelPose ? 1 : 0,
    }, t);

  type Shot = { pos: V3; look: V3 };
  const CAM: Shot[][] = [
    [{ pos: [1.6, 2.0, 6.2], look: [0.2, 1.3, -0.6] }, { pos: [-1.8, 1.7, 5.2], look: [-0.6, 1.4, -0.4] }, { pos: [0, 2.6, 9.2], look: [0, 1.5, -1] }],
    [{ pos: [2.2, 2.2, 7.2], look: [0, 1.5, -1] }, { pos: [-2.0, 2.0, 5.6], look: [-0.6, 1.5, -0.4] }, { pos: [0, 2.8, 10.4], look: [0, 1.7, -1.6] }],
    [{ pos: [0, 2.5, 9.0], look: [0, 1.6, -1] }, { pos: [-2.1, 2.1, 5.6], look: [-0.8, 1.6, -0.6] }, { pos: [2.0, 2.0, 5.4], look: [0.9, 1.5, -0.4] }],
    [{ pos: [1.9, 2.1, 6.4], look: [0.2, 1.7, -1.4] }, { pos: [-2.0, 1.9, 5.2], look: [-0.7, 1.5, -0.6] }, { pos: [0, 2.6, 9.4], look: [0, 1.6, -1] }],
    [{ pos: [-2.2, 2.2, 6.6], look: [-0.6, 1.5, -0.8] }, { pos: [1.9, 2.0, 5.4], look: [0.8, 1.5, -0.5] }, { pos: [0, 2.6, 9.6], look: [0, 1.5, -1] }],
    [{ pos: [2.3, 2.3, 7.4], look: [0.2, 1.6, -1.2] }, { pos: [-2.1, 2.0, 5.8], look: [-0.8, 1.5, -0.6] }, { pos: [0, 3.0, 11.0], look: [0, 1.8, -2] }],
    [{ pos: [0, 2.5, 9.2], look: [0, 1.5, -1] }, { pos: [2.1, 2.0, 5.6], look: [0.9, 1.5, -0.6] }, { pos: [-2.1, 2.1, 5.8], look: [-0.9, 1.5, -0.6] }],
    [{ pos: [1.7, 2.0, 5.8], look: [0.1, 1.4, -0.6] }, { pos: [-1.7, 1.9, 5.2], look: [-0.2, 1.45, -0.6] }, { pos: [0.6, 2.9, 8.6], look: [1.2, 2.2, -2] }],
    [{ pos: [0, 2.7, 9.6], look: [-0.4, 2.0, -1.6] }, { pos: [-2.3, 2.3, 6.0], look: [-1.4, 2.1, -2] }, { pos: [2.0, 2.0, 5.6], look: [1.0, 1.5, -0.5] }],
    [{ pos: [-2.4, 2.0, 6.6], look: [-0.4, 1.3, -0.6] }, { pos: [1.0, 1.9, 5.6], look: [0, 1.3, -0.6] }, { pos: [0, 2.8, 10.0], look: [0, 1.6, -1] }],
    [{ pos: [0, 2.7, 10.4], look: [0, 1.7, -1.2] }, { pos: [1.8, 2.0, 6.2], look: [0.7, 1.4, -0.6] }, { pos: [0, 2.5, 9.4], look: [0.4, 1.3, -0.8] }],
  ];

  const update = (t: number) => {
    const beat = Math.min(10, Math.floor(t / 8));
    const u = t - beat * 8;
    sets.forEach((s, i) => (s.visible = i === beat));
    all.forEach((a) => (a.c.root.visible = false));
    kursi.visible = [0, 6, 9, 10].includes(beat);
    kucing.g.visible = [0, 6, 9, 10].includes(beat);
    confetti.forEach((c) => (c.visible = beat === 9 && u > 5.2));
    if (beat === 9 && u > 5.2) confetti.forEach((c, i) => {
      const age = ((u - 5.2) * 0.5 + i * 0.13) % 1;
      c.position.set(Math.sin(i * 2.7) * 3.6, 5.4 - age * 5.2, -0.6 + Math.cos(i * 1.9) * 1.7);
      c.rotation.set(t * (2 + (i % 4)), t * 3 + i, i);
    });
    // lampu berkedip di beat horor, stabil terang di beat hangat
    const lamp = lamps[beat];
    if (lamp) {
      const horor = [0, 3, 4, 5, 6].includes(beat);
      const f = horor ? flicker(t, beat * 1.7) : 1;
      lamp.bulbMat.emissiveIntensity = 0.35 + f * 1.5;
      lamp.light.intensity = 7 + f * 21;
      (lamp.halo.material as THREE.SpriteMaterial).opacity = 0.16 + f * 0.4;
    }
    scene.background = new THREE.Color(beat === 10 ? "#87b8e2" : "#6f9fd0");
    // ekor kucing selalu bergoyang
    kucing.tail.rotation.z = Math.sin(t * 4.2) * 0.28;
    kucing.head.rotation.y = Math.sin(t * 1.6) * 0.25;

    switch (beat) {
      case 0: { // HOOK: kursi geser sendiri + lampu berkedip, Bimo mau melamar
        const geser = smooth(clamp((u - 0.5) / 2.2)); // kursi meluncur pelan
        kursi.position.set(lerp(1.5, 0.35, geser), 0, -0.7);
        kursi.rotation.y = lerp(0.25, -0.3, geser) + (u > 0.5 && u < 2.8 ? Math.sin(t * 30) * 0.012 : 0);
        // kucing sembunyi di bawah kursi, ekor terlihat
        kucing.g.position.set(kursi.position.x + 0.1, 0, -0.85);
        kucing.g.rotation.y = Math.PI * 0.92;
        kucing.g.scale.setScalar(0.92);
        if (u < 1.2) holdRing(bimo, -1.15, 0.5, 0.35, t);
        else takut(bimo, -1.35, 0.65, 0.3, t);
        P0(laras, 2.3, -1.3, -0.45, { mouth: "o", brow: 0.8, l: [0.34, 0.5, 0.34], r: [-0.34, 0.5, 0.34] }, t);
        P0(bapak, -3.1, -1.5, 0.5, { mouth: "flat", brow: 0.6 }, t);
        P0(ibu, 3.5, -0.6, -0.55, { mouth: "o", brow: 0.8, l: [0.3, 0.52, 0.32], r: [-0.3, 0.52, 0.32] }, t);
        P0(nara, -2.5, 0.9, 0.4, { mouth: "o", brow: 0.7 }, t);
        break;
      }
      case 1: { // teras: Laras menenangkan
        jalan(bimo, -4.4, -1.0, 0.7, u, t, 2.4);
        if (u >= 2.4) takut(bimo, -1.0, 0.7, 0.25, t, 0.55);
        if (u < 5.6) talkPose(laras, 1.05, 0.35, -0.35, t);
        else P0(laras, 1.05, 0.35, -0.35, { mouth: "grin", l: [0.3, 0.42, 0.4], r: [-0.3, 0.42, 0.4] }, t);
        P0(sis, 2.7, -0.7, -0.5, { mouth: "smile" }, t);
        P0(teman, -3.1, -0.9, 0.5, { mouth: "grin" }, t);
        break;
      }
      case 2: { // pos ronda: Pak RT mentor
        talkPose(pakrt, -1.25, -0.7, 0.3, t);
        P0(bimo, 1.0, 0.15, -0.35, { mouth: "flat", brow: 0.5, head: [0.12, -0.1, 0] }, t);
        if (u > 5.2) P0(bimo, 1.0, 0.15, -0.35, { mouth: "smile", brow: 0.2 }, t);
        P0(sepupu, 2.7, -0.8, -0.5, { mouth: "smile" }, t);
        P0(teman, -3.3, -1.2, 0.55, { mouth: "smile" }, t);
        break;
      }
      case 3: { // GAGAL 1 lorong: pintu bunyi + terbuka sendiri
        const buka = smooth(clamp((u - 1.1) / 1.8)) * (u > 5.6 ? 1 - smooth(clamp((u - 5.6) / 1.2)) * 0.85 : 1);
        doorPivot.rotation.y = -buka * 0.85 + (u > 1.1 && u < 3 ? Math.sin(t * 18) * 0.02 : 0);
        if (u < 2.2) jalan(bimo, -3.8, -0.7, 0.9, u, t, 2.2);
        else if (u < 4.6) takut(bimo, -0.85, 0.95, 0.15, t);
        else jalan(bimo, -0.85, -4.3, 1.15, u - 4.6, t, 2.2); // lari mundur menjauh
        P0(laras, 2.6, -0.6, -0.5, { mouth: "o", brow: 0.8 }, t);
        P0(nara, 3.6, 0.8, -0.45, { mouth: "grin" }, t);
        break;
      }
      case 4: { // GAGAL 2 seserahan goyang, lampu berkedip
        const goyang = u > 1.4 && u < 4.4 ? Math.sin(t * 13) * 0.05 : 0;
        P0(bimo, -0.75, 0.45, 0.3, {
          hold: "glowing", mouth: u > 1.4 ? "o" : "smile", brow: 0.9,
          p: [-0.75 + goyang, Math.abs(Math.sin(t * 10)) * (u > 1.4 && u < 4.4 ? 0.05 : 0), 0.45],
          l: [0.26, 0.3, 0.44], r: [-0.26, 0.3, 0.44], lean: goyang * 2.2,
        }, t);
        if (u < 5.4) talkPose(ibu, 1.35, -0.15, -0.4, t);
        else P0(ibu, 1.35, -0.15, -0.4, { mouth: "smile", l: [0.3, 0.4, 0.4], r: [-0.3, 0.4, 0.4] }, t);
        P0(tante, 3.1, -1.1, -0.55, { mouth: "smile" }, t);
        P0(sis, -3.2, -1.0, 0.55, { mouth: "o", brow: 0.7 }, t);
        break;
      }
      case 5: { // GAGAL 3 halaman belakang: bayangan kucing raksasa lewat
        const lewat = clamp((u - 0.8) / 4.6);
        bayangan.position.x = lerp(-7.5, 7.5, lewat);
        bayangan.visible = u > 0.8 && u < 6.2;
        if (u < 2.0) jalan(bimo, 3.9, 0.9, 0.9, u, t, 2.0);
        else if (u < 4.8) takut(bimo, 0.9, 0.9, -0.2, t);
        else P0(bimo, -0.4, 0.55, 0.9, { // sembunyi jongkok di balik pohon kecil
          hipY: 0.52, mouth: "o", brow: 1, lean: 0.3,
          l: [0.34, 0.62, 0.3], r: [-0.34, 0.62, 0.3],
          lf: [0.24, 0.07, 0.3], rf: [-0.24, 0.07, 0.3], head: [0.15, 0.4, 0],
        }, t);
        P0(sepupu, -3.4, -0.7, 0.55, { mouth: "o", brow: 0.8 }, t);
        P0(laras, 3.3, -0.9, -0.5, { mouth: "flat", brow: 0.5 }, t);
        break;
      }
      case 6: { // PROSES periksa bersama Pak RT, senter HP
        kursi.position.set(0.55, 0, -0.85);
        kursi.rotation.y = -0.28 + (u > 3.4 && u < 5.2 ? Math.sin(t * 24) * 0.02 : 0);
        const geserKecil = smooth(clamp((u - 3.4) / 1.6));
        kursi.position.x = lerp(0.55, 0.15, geserKecil);
        kucing.g.position.set(kursi.position.x + 0.08, 0, -1.0);
        kucing.g.rotation.y = Math.PI * 0.9;
        kucing.g.scale.setScalar(0.92);
        talkPose(pakrt, -1.7, 0.15, 0.45, t);
        P0(bimo, 1.75, 0.55, -0.55, {
          hold: "phone", mouth: "flat", brow: 0.6, lean: 0.14,
          r: [-0.3, 0.42, 0.48], l: [0.42, 0.02, 0.1], head: [0.18, -0.15, 0],
        }, t);
        P0(laras, 3.3, -1.0, -0.55, { mouth: "smile" }, t);
        P0(teman, -3.5, -1.1, 0.55, { mouth: "smile" }, t);
        break;
      }
      case 7: { // titik sedih teras malam bulan bintang
        P0(bimo, -0.35, 0.35, 0.18, {
          hold: "phone", mouth: "flat", brow: 0.85, lean: 0.16, tear: u > 2.2 && u < 6.4,
          head: [0.34, Math.sin(t * 0.8) * 0.08, 0.06],
          r: [-0.28, 0.3, 0.42], l: [0.4, -0.05, 0.08],
          p: [-0.35, Math.sin(t * 1.8) * 0.012, 0.35],
        }, t);
        if (u > 5.8) P0(bimo, -0.35, 0.35, 0.18, { // menengadah bulan bintang
          mouth: "smile", brow: 0.3, head: [-0.42, 0.15, 0], hold: "phone",
          r: [-0.4, -0.02, 0.1], l: [0.42, -0.02, 0.08],
        }, t);
        P0(laras, 2.9, -1.2, -0.5, { mouth: "flat", brow: 0.6 }, t);
        break;
      }
      case 8: { // papan 3 langkah Pak RT
        talkPose(pakrt, -2.5, -0.9, 0.5, t);
        if (u > 1.2) P0(pakrt, -2.5, -0.9, 0.5, { // menunjuk papan
          talk: 1, mouth: "open", brow: 0.4,
          l: [0.62, 0.78, -0.15], r: [-0.42, 0.02, 0.12], head: [0, 0.35, 0],
        }, t);
        if (u < 5.4) P0(bimo, 1.05, 0.1, -0.3, { mouth: "flat", brow: 0.5, head: [0.1, -0.12, 0] }, t);
        else cheer(bimo, 1.05, 0.1, -0.2, t, 0.5);
        P0(laras, 2.7, -0.6, -0.5, { mouth: "grin" }, t);
        P0(sepupu, -0.2, 1.1, 0.1, { mouth: "smile" }, t);
        break;
      }
      case 9: { // kucing keluar + berlutut melamar, diterima
        kursi.position.set(2.15, 0, -1.15); kursi.rotation.y = -0.5;
        const keluar = smooth(clamp((u - 0.4) / 2.0));
        kucing.g.position.set(lerp(2.2, 1.55, keluar), Math.abs(Math.sin(u * 7)) * 0.05 * (u < 2.6 ? 1 : 0), lerp(-1.3, -0.25, keluar));
        kucing.g.rotation.y = lerp(Math.PI * 0.9, -0.7, keluar);
        kucing.g.scale.setScalar(1);
        if (u < 1.6) takut(bimo, -1.25, 0.55, 0.4, t, 0.7);
        else holdRing(bimo, -0.85, 0.25, Math.PI / 2 - 0.4, t, true);
        if (u < 5.2) P0(laras, 0.95, -0.35, -Math.PI / 2 + 0.4, {
          mouth: "o", brow: 0.8, l: [0.3, 0.52, 0.34], r: [-0.3, 0.52, 0.34],
        }, t);
        else cheer(laras, 0.95, -0.35, -0.35, t, 1.2);
        const crowd: [Aktor, number, number, number][] = [
          [ibu, -3.0, -1.4, 0.55], [bapak, 3.1, -1.7, -0.55], [pakrt, -3.9, 0.1, 0.8],
          [tante, 4.0, -0.1, -0.8], [sis, -2.7, 1.4, 0.45], [teman, 2.9, 1.3, -0.45], [nara, 0.15, -2.4, 0],
        ];
        crowd.forEach(([a, x, z, ry], i) => {
          if (u > 5.2) (i % 2 ? cheer : clap)(a, x, z, ry, t, i * 1.3);
          else P0(a, x, z, ry, { mouth: "smile" }, t);
        });
        break;
      }
      case 10: { // penutup kelompok hangat + loop kursi geser oleh kucing
        const row: [Aktor, number, number][] = [
          [pakrt, -3.5, -1.0], [ibu, -2.35, -0.55], [bimo, -0.8, 0.05], [laras, 0.6, 0.05],
          [sis, 1.95, -0.45], [teman, 3.15, -0.9], [bapak, -4.5, -1.9], [tante, 4.35, -1.8],
        ];
        row.forEach(([a, x, z], i) => {
          if (a === bimo && u > 4.6) talkPose(bimo, x, z, 0.1, t, "grin");
          else if (i % 2) cheer(a, x, z, Math.sin(i * 2.1) * 0.16, t, i);
          else clap(a, x, z, Math.sin(i * 2.1) * 0.16, t, i * 1.7);
        });
        if (u < 3.4) talkPose(nara, 1.35, 1.15, -0.25, t, "grin");
        else cheer(nara, 1.35, 1.15, -0.2, t, 2.2);
        // loop: kursi di samping bergeser lagi, kucing nongol = nyambung hook awal
        const loopGeser = smooth(clamp((u - 5.6) / 1.9));
        kursi.position.set(lerp(3.3, 2.45, loopGeser), 0, 0.75);
        kursi.rotation.y = lerp(0.3, -0.32, loopGeser);
        kucing.g.position.set(kursi.position.x + 0.05, 0, 0.6);
        kucing.g.rotation.y = Math.PI * 0.88;
        kucing.g.scale.setScalar(0.95);
        break;
      }
    }

    const shotIdx = u < 2.7 ? 0 : u < 5.3 ? 1 : 2;
    const shot = CAM[beat][shotIdx];
    const su = shotIdx === 0 ? u / 2.7 : shotIdx === 1 ? (u - 2.7) / 2.6 : (u - 5.3) / 2.7;
    const look = new THREE.Vector3(...shot.look);
    const pos = new THREE.Vector3(...shot.pos).sub(look)
      .multiplyScalar(1.06 - su * 0.13).add(look); // push-in halus
    pos.x += Math.sin(t * 0.7) * 0.05; pos.y += Math.sin(t * 0.9 + 1) * 0.03;
    camera.position.copy(pos);
    camera.lookAt(look);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const line = KURSI_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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
  return { scene, camera, duration: 88, update, overlay, lines: KURSI_LINES };
}
