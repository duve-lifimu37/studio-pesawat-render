// ============================================================
// KLIP UJI PARADE EFEK — SKILL LAMARAN (nine, 2026-12-30;
// diperbaiki 2026-12-31 keluhan "adegan jangan silau ya" +
// "susah di tonton": ANTI-SILAU + MUDAH DITONTON mengikat).
// 26 efek x 3,2 detik = 83,2 detik vertikal 720x1280 30fps,
// mode render "efek". SATU efek fokus tiap adegan, Roy + Laras
// BESAR terbaca utuh anti-kembar (visibleHeight 5,2-6,5, dulu
// 7,5-10 karakter kecil), kamera stabil yaw +-2,5 derajat
// push-in pelan, efek pastel lembut tanpa flash putih (batas
// di ANTI_SILAU efek-pustaka.ts), partikel sedikit tidak
// menutupi karakter, latar siang terang / malam biru lembut
// lampu hangat tanpa merah/kuning jenuh, TANPA tulisan
// keterangan adegan / tanpa dialog (efek terlihat sendiri),
// watermark kecil Dunia Bloxe di tengah, tanpa musik latar
// (SFX lembut per efek saja).
// Sumber efek: assets/efek-pustaka.ts (KATALOG_EFEK).
// ============================================================
import * as THREE from "three";
import { clamp, mat, mesh, sky, smooth } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { CAMERA_SETTINGS, WATERMARK_CHANNEL, jarakKamera } from "./camera-settings";
import { buatEfek, KATALOG_EFEK, type Efek } from "./efek-pustaka";

export const EFEK_DURASI_PER = 3.2; // cukup lama dipahami (dulu 2,0 terlalu cepat)
export const EFEK_DURATION = KATALOG_EFEK.length * EFEK_DURASI_PER; // 83,2 detik
export const EFEK_URUTAN = KATALOG_EFEK.map((e) => e.id);

// langit + tanah per efek (terang, lembut, tanpa merah/kuning jenuh)
const LATAR: Record<string, { langit: string; tanah: string; malam?: boolean }> = {
  "lari-flash": { langit: "#97bfda", tanah: "#c7dac0" },
  "kekuatan-super": { langit: "#a3c6dc", tanah: "#cfc7b1" },
  "teleport": { langit: "#97b4d6", tanah: "#c0cfdf" },
  "petir": { langit: "#819cbb", tanah: "#a1b7a7" },
  "angin-kencang": { langit: "#9dc6dc", tanah: "#bad7ad" },
  "gunung-meletus": { langit: "#a6bfd3", tanah: "#c3b298" },
  "ombak-kencang": { langit: "#94c6de", tanah: "#e6d9b8" },
  "mesin-waktu": { langit: "#a6b5d8", tanah: "#c4ccdf" },
  "perpindahan-waktu": { langit: "#cbbe9b", tanah: "#cfc5ad" },
  "terbang": { langit: "#81b7da", tanah: "#b7d7e8" },
  "api": { langit: "#627ca3", tanah: "#b1a183", malam: true },
  "es-beku": { langit: "#b0cdde", tanah: "#e1ecf3" },
  "air-pusaran": { langit: "#94c6de", tanah: "#c7dfd4" },
  "tanah-retak": { langit: "#a3c6dc", tanah: "#c3ad8d" },
  "ledakan-lembut": { langit: "#a6c2d8", tanah: "#cbbca1" },
  "portal": { langit: "#81a2ca", tanah: "#bbcadb" },
  "aura-kekuatan": { langit: "#97bfda", tanah: "#c7dac0" },
  "slow-motion": { langit: "#accbde", tanah: "#ccdfc0" },
  "hujan-deras": { langit: "#84a0ba", tanah: "#97b1a1" },
  "badai": { langit: "#728caa", tanah: "#8da596" },
  "salju": { langit: "#b5cfde", tanah: "#eaeff5" },
  "kabut": { langit: "#b5c3d1", tanah: "#b2c1ad" },
  "kembang-api": { langit: "#3d5c8a", tanah: "#8299b2", malam: true },
  "cahaya-penyembuh": { langit: "#a3cbb4", tanah: "#c7dfb8" },
  "perisai-energi": { langit: "#97bfda", tanah: "#c7dac0" },
  "jurus-cahaya": { langit: "#9ec2da", tanah: "#cfc7a9" },
};

function buatMobil() {
  const g = new THREE.Group();
  const bodi = mat("#4a90d8", 0.35, undefined, 1, 0.25);
  mesh(new THREE.BoxGeometry(2.5, 0.62, 1.25), bodi, 0, 0.55, 0, g);
  mesh(new THREE.BoxGeometry(1.45, 0.58, 1.12), mat("#bfe3f7", 0.2, undefined, 1, 0.3), -0.12, 1.12, 0, g);
  mesh(new THREE.BoxGeometry(1.55, 0.14, 1.18), bodi, -0.12, 1.46, 0, g);
  [[-0.85, 0.58], [0.85, 0.58], [-0.85, -0.58], [0.85, -0.58]].forEach(([x, z]) => {
    const roda = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 18), mat("#2e3440", 0.9), x, 0.24, z, g);
    roda.rotation.x = Math.PI / 2;
    const velg = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.24, 14), mat("#d8e2ec", 0.4, undefined, 1, 0.5), x, 0.24, z, g, false);
    velg.rotation.x = Math.PI / 2;
  });
  mesh(new THREE.BoxGeometry(0.1, 0.2, 0.34), mat("#fff3d6", 0.4, "#ffe9b8", 0.7), 1.27, 0.62, 0.4, g, false);
  mesh(new THREE.BoxGeometry(0.1, 0.2, 0.34), mat("#fff3d6", 0.4, "#ffe9b8", 0.7), 1.27, 0.62, -0.4, g, false);
  return g;
}

export function createEfekParadeTest() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#a8d4f2");
  scene.fog = new THREE.Fog("#cfe8f8", 30, 68);
  scene.add(new THREE.HemisphereLight("#eef6ff", "#8a9a7a", 0.85)); // anti-silau: lampu adegan lembut
  const sun = new THREE.DirectionalLight("#fff1dc", 1.35);
  sun.position.set(6, 12, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 0.5, far: 50 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#eaf6ff", 0.5); fill.position.set(-6, 5, 10); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(CAMERA_SETTINGS.fovDeg, 720 / 1280, 0.05, 220);
  scene.add(sky("#5f9fd2", "#93c8ec", "#cfe6f4", "#ffffff77", 46, 0, 6)); // langit pastel, tanpa putih menyilaukan

  const tanahMat = new THREE.MeshStandardMaterial({ color: "#cfe3c8", roughness: 0.95 });
  const tanah = mesh(new THREE.CylinderGeometry(42, 42, 0.12, 44), tanahMat, 0, -0.06, 0, scene, false);
  tanah.receiveShadow = true;
  const karpet = mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.05, 38), mat("#bcd8ea", 0.9), 0, 0.025, 0.2, scene, false);
  karpet.receiveShadow = true;

  const rumah = makeRumah({ wall: "#f2e4c8", gateX: 2.8, seed: 4 });
  rumah.position.set(-2.2, 0, -11); scene.add(rumah);
  const pohonKiri = bubbleTree(1.4, 7); pohonKiri.position.set(-5.6, 0, -4.6); scene.add(pohonKiri);
  const pohonKanan = bubbleTree(1.55, 12); pohonKanan.position.set(5.4, 0, -4.2); scene.add(pohonKanan);
  const pohonDekat = bubbleTree(1.15, 21); pohonDekat.position.set(3.1, 0, -1.6); scene.add(pohonDekat);

  // bulan untuk adegan malam biru lembut
  const bulan = new THREE.Group(); bulan.position.set(-3.4, 6.4, -9); scene.add(bulan);
  mesh(new THREE.SphereGeometry(0.85, 22, 16), mat("#e8e2cc", 0.7, "#d8cdb0", 0.25), 0, 0, 0, bulan, false); // bulan lembut tidak menyilaukan
  [[-0.3, 0.25, 0.2], [0.35, -0.2, 0.15], [0.1, 0.45, 0.12]].forEach(([x, y, r]) =>
    mesh(new THREE.SphereGeometry(r, 12, 9), mat("#e8dcc0", 0.9), x, y, 0.72, bulan, false));

  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 3, motif: 2, outfit: "green" },
    { nama: "laras", id: 33, motif: 13, outfit: "kebayaG" },
  ]);
  interface Aktor { c: Character; motif: number; layer: Pose["layer"] }
  const roy: Aktor = { c: new Character(castAnti[0].spec), motif: castAnti[0].motif!, layer: "hoodie" };
  const laras: Aktor = { c: new Character(castAnti[1].spec), motif: castAnti[1].motif!, layer: "cardigan" };
  scene.add(roy.c.root, laras.c.root);

  const P = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    a.c.root.visible = true;
    a.c.pose({
      layer: a.layer, p: [x, 0, z], ry, hipY: 0.9,
      l: [0.46, -0.02 + Math.sin(t * 2.2 + x) * 0.04, 0.1],
      r: [-0.46, -0.02 + Math.cos(t * 2.2 + z) * 0.04, 0.1],
      mouth: "smile", alis: "senang", ...extra,
    }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const kaget = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P(a, x, z, ry, t, { ekspresi: "kaget", mouth: "o", alis: "kaget", hidung: "kembang",
      l: [0.58, 0.62, 0.22], r: [-0.58, 0.62, 0.22], ...extra });

  // semua efek dibuat sekali, ditampilkan bergantian
  const efekMap = new Map<string, Efek>();
  for (const id of EFEK_URUTAN) {
    const fx = buatEfek(id, { intensitas: 0.85 }); // anti-silau (dulu 1,15)
    fx.group.visible = false; scene.add(fx.group); efekMap.set(id, fx);
  }
  const mobil = buatMobil(); mobil.visible = false; scene.add(mobil);
  const batuSasaran = mesh(new THREE.DodecahedronGeometry(0.85), mat("#9a8a76", 1), 0, 0.75, 0, scene);
  batuSasaran.visible = false;

  const cam = (lookX: number, lookY: number, vh: number, yawDeg = 0, pitchDeg = 4) => {
    const d = jarakKamera(vh);
    const yaw = (yawDeg * Math.PI) / 180, pitch = (pitchDeg * Math.PI) / 180;
    camera.position.set(lookX + Math.sin(yaw) * Math.cos(pitch) * d, lookY + Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d);
    camera.lookAt(lookX, lookY, 0);
  };

  const update = (t: number) => {
    const idx = Math.min(EFEK_URUTAN.length - 1, Math.floor(t / EFEK_DURASI_PER));
    const id = EFEK_URUTAN[idx];
    const u = clamp((t - idx * EFEK_DURASI_PER) / EFEK_DURASI_PER);
    const latar = LATAR[id] ?? LATAR["lari-flash"];
    (scene.background as THREE.Color).set(latar.langit);
    tanahMat.color.set(latar.tanah);
    bulan.visible = !!latar.malam;
    bulan.position.set(id === "kembang-api" ? -2.1 : -3.4, id === "kembang-api" ? 5.3 : 6.4, -9); bulan.scale.setScalar(id === "kembang-api" ? 0.75 : 1);
    rumah.visible = id !== "gunung-meletus" && id !== "ombak-kencang" && id !== "terbang" && id !== "kembang-api"; // kembang api melawan langit malam, bukan atap
    pohonDekat.visible = id === "angin-kencang" || id === "badai";
    pohonDekat.rotation.z = (id === "angin-kencang" || id === "badai") ? -(0.16 + Math.sin(t * 5.2) * 0.09) : 0;
    mobil.visible = id === "kekuatan-super";
    batuSasaran.visible = id === "jurus-cahaya";
    efekMap.forEach((fx, key) => { fx.group.visible = key === id; fx.group.position.set(0, 0, 0); fx.group.scale.setScalar(1); });
    const fx = efekMap.get(id)!;
    roy.c.root.visible = true; laras.c.root.visible = true;

    // kamera dasar: medium-wide rapat, push-in lembut (efek tetap terlihat utuh)
    let lookX = 0, lookY = 1.85, vh = 5.45 - u * 0.3, yaw = Math.sin(u * Math.PI) * 2.5; // kamera stabil, karakter besar

    switch (id) {
      case "lari-flash": {
        const x = -2.1 + smooth(u) * 4.0;
        const langkah = Math.sin(t * 9); // langkah terbaca, tidak blur cepat
        P(roy, x, 0.15, 0.85, t, { ekspresi: "tekad", mouth: "grin", alis: "marah",
          p: [x, Math.abs(Math.sin(t * 9)) * 0.12, 0.15],
          l: [0.5, 0.25 + langkah * 0.4, 0.35], r: [-0.5, 0.25 - langkah * 0.4, 0.35],
          head: [0.08, 0.5, 0] });
        fx.group.position.set(x, 0, 0.15);
        kaget(laras, 2.35, -1.15, -0.5, t);
        lookX = x * 0.5; vh = 5.31 - u * 0.30;
        break;
      }
      case "kekuatan-super": {
        const angkat = smooth(clamp(u * 1.5));
        P(roy, -0.55, 0.1, 0.15, t, { ekspresi: "tekad", mouth: "grin", alis: "kaget",
          l: [0.52, 0.1, 0.15], r: [-0.18, 1.32, 0.12], head: [-0.22, 0.1, 0] });
        mobil.position.set(-0.35, 2.85 + angkat * 0.4 + Math.sin(t * 2.4) * 0.04, -0.15); // di atas kepala, anti-tembus
        mobil.rotation.z = Math.sin(t * 1.8) * 0.035; mobil.rotation.y = -0.18;
        fx.group.position.set(-0.55, 0, 0.1);
        kaget(laras, 1.65, -0.35, -0.45, t);
        vh = 5.63 - u * 0.38; lookY = 2.2;
        break;
      }
      case "teleport": {
        const pindah = u > 0.52;
        const x = pindah ? 1.55 : -1.55;
        roy.c.root.visible = !(u > 0.44 && u <= 0.52);
        P(roy, x, 0.1, pindah ? -0.3 : 0.3, t, { ekspresi: "tekad", mouth: "grin",
          l: [0.55, 0.75, 0.2], r: [-0.55, 0.75, 0.2] });
        fx.group.position.set(x, 0, 0.1);
        kaget(laras, -0.95, -1.25, 0.35, t); // di belakang kiri, jarak aman dari kolom teleport
        vh = 5.25 - u * 0.30;
        break;
      }
      case "petir": {
        P(roy, -0.75, 0.15, 0.3, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.6, 0.85, 0.2], r: [-0.6, 0.85, 0.2], head: [-0.3, 0.45, 0] });
        fx.group.position.set(-0.75, 0, -0.25);
        kaget(laras, -2.0, -0.5, 0.45, t);
        vh = 5.69 - u * 0.30; lookY = 2.05;
        break;
      }
      case "angin-kencang": {
        P(roy, -0.85, 0.1, 0.25, t, { mouth: "o", alis: "kaget", head: [0.1, 0.35, 0.18],
          l: [0.62, 0.55, 0.25], r: [-0.3, 0.15, 0.3] });
        P(laras, 0.75, -0.25, -0.2, t, { mouth: "o", alis: "kaget", head: [0.12, -0.3, 0.2],
          l: [0.35, 0.95, 0.2], r: [-0.6, 0.4, 0.25] });
        vh = 5.25 - u * 0.30;
        break;
      }
      case "gunung-meletus": {
        fx.group.position.set(0.4, 0, -4.6); fx.group.scale.setScalar(1.12);
        P(roy, -1.05, 0.7, 0.35, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          r: [-0.75, 0.95, -0.25], head: [-0.18, 0.3, 0] });
        kaget(laras, 0.85, 0.55, -0.3, t);
        vh = 6.45 - u * 0.38; lookY = 2.5;
        break;
      }
      case "ombak-kencang": {
        fx.group.position.set(0, 0, -0.15);
        P(roy, -1.0, 1.05, 0.3, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.6, 0.8, 0.2], r: [-0.6, 0.8, 0.2], head: [-0.15, 0.3, 0] });
        P(laras, 0.85, 0.95, -0.3, t, { ekspresi: "kaget", mouth: "grin", alis: "kaget",
          l: [0.62, 0.9, 0.2], r: [-0.62, 0.9, 0.2] });
        vh = 5.82 - u * 0.34; lookY = 1.95;
        break;
      }
      case "mesin-waktu": {
        fx.group.position.set(-0.75, 0, -0.2); fx.group.scale.setScalar(1.38);
        P(roy, -0.75, 0.05, 0.1, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.5, 0.7, 0.35], r: [-0.5, 0.7, 0.35] });
        P(laras, 1.75, -0.3, -0.45, t, { mouth: "grin", l: [0.6, 0.95 + Math.sin(t * 7) * 0.14, 0.2] });
        vh = 5.82 - u * 0.34; lookY = 2.0; lookX = 0.25;
        break;
      }
      case "perpindahan-waktu": {
        // warna latar berubah lembut: masa lalu sepia -> sekarang biru -> masa depan ungu lembut
        const cA = new THREE.Color("#ecd9ae"), cB = new THREE.Color("#a8d4f2"), cC = new THREE.Color("#c3b3ec");
        const c = u < 0.5 ? cA.clone().lerp(cB, u * 2) : cB.clone().lerp(cC, (u - 0.5) * 2);
        (scene.background as THREE.Color).copy(c);
        fx.group.position.set(-0.45, 0, 0);
        P(roy, -0.45, 0.25, 0.1, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.58, 0.8, 0.2], r: [-0.58, 0.8, 0.2], head: [-0.2, 0.25, 0] });
        kaget(laras, 1.55, -0.4, -0.45, t);
        vh = 5.57 - u * 0.34; lookY = 1.95;
        break;
      }
      case "terbang": {
        const y = 1.25 + Math.sin(t * 2.6) * 0.16;
        P(roy, -0.35, 0, 0.15, t, { ekspresi: "tekad", mouth: "grin", p: [-0.35, y, 0],
          l: [0.85, 0.75, 0.1], r: [-0.85, 0.75, 0.1], head: [-0.12, 0.15, 0] });
        fx.group.position.set(-0.35, y, 0);
        P(laras, 1.35, 0.55, -0.4, t, { mouth: "grin", alis: "kaget", head: [-0.35, -0.2, 0],
          l: [0.6, 1.0 + Math.sin(t * 7) * 0.15, 0.2] });
        vh = 5.50 - u * 0.30; lookY = 2.15;
        break;
      }
      case "api": {
        fx.group.position.set(0, 0, 0.85);
        P(roy, -1.35, 0.25, 0.5, t, { mouth: "grin", l: [0.55, 0.35, 0.5], r: [-0.2, 0.3, 0.55] });
        P(laras, 1.35, 0.25, -0.5, t, { ekspresi: "maluMerona", mouth: "grin", l: [0.2, 0.3, 0.55], r: [-0.55, 0.35, 0.5] });
        vh = 5.19 - u * 0.30; lookY = 1.6;
        break;
      }
      case "es-beku": {
        fx.group.position.set(0.55, 0, 0.1);
        P(laras, 0.55, 0.15, -0.1, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.72, 0.65, 0.15], r: [-0.72, 0.65, 0.15] });
        P(roy, -1.55, -0.3, 0.45, t, { mouth: "o", alis: "sedih", head: [0.15, 0.3, 0.08],
          l: [0.3, 0.35, 0.42], r: [-0.3, 0.35, 0.42] });
        vh = 5.31 - u * 0.30;
        break;
      }
      case "air-pusaran": {
        fx.group.position.set(0.35, 0, -0.35);
        kaget(roy, -1.95, 0.35, 0.5, t);
        P(laras, 2.15, 0.25, -0.5, t, { ekspresi: "kaget", mouth: "grin", alis: "kaget",
          l: [0.62, 0.9, 0.2], r: [-0.62, 0.9, 0.2] });
        vh = 5.63 - u * 0.34; lookY = 1.9;
        break;
      }
      case "tanah-retak": {
        fx.group.position.set(-0.45, 0, 0.1);
        const hentak = u < 0.3 ? Math.sin(u / 0.3 * Math.PI) * 0.3 : 0;
        P(roy, -0.45, 0.15, 0.15, t, { ekspresi: "tekad", mouth: "grin", p: [-0.45, hentak, 0.15],
          l: [0.55, -0.15, 0.25], r: [-0.55, -0.15, 0.25], head: [0.22, 0.1, 0] });
        P(laras, 1.6, -0.35, -0.45, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          p: [1.6, Math.abs(Math.sin(t * 9)) * 0.16, -0.35], l: [0.6, 0.85, 0.2], r: [-0.6, 0.85, 0.2] });
        vh = 5.38 - u * 0.30;
        break;
      }
      case "ledakan-lembut": {
        fx.group.position.set(1.55, 0, -1.5);
        P(roy, -1.15, 0.35, 0.45, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.45, 0.95, 0.4], r: [-0.2, 0.9, 0.45], head: [0.1, 0.4, 0.12] });
        P(laras, -0.15, -0.15, 0.15, t, { ekspresi: "kaget", mouth: "o", alis: "kaget", hipY: 0.68,
          l: [0.5, 0.8, 0.4], r: [-0.5, 0.8, 0.4] });
        vh = 5.63 - u * 0.30; lookX = 0.35; lookY = 1.85;
        break;
      }
      case "portal": {
        fx.group.position.set(1.55, 0, -0.35);
        P(roy, -0.75, 0.25, 0.55, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.85, 0.65, 0.15], head: [-0.1, 0.5, 0] });
        P(laras, -1.95, -0.35, 0.5, t, { mouth: "o", alis: "kaget", l: [0.55, 0.7, 0.2] });
        vh = 5.50 - u * 0.30; lookX = 0.3; lookY = 1.85;
        break;
      }
      case "aura-kekuatan": {
        fx.group.position.set(-0.45, 0, 0.1);
        P(roy, -0.45, 0.15, 0.1, t, { ekspresi: "tekad", mouth: "grin", alis: "kaget",
          l: [0.68, 0.15, 0.2], r: [-0.68, 0.15, 0.2], head: [-0.16, 0.1, 0] });
        kaget(laras, 1.6, -0.4, -0.45, t);
        vh = 5.31 - u * 0.34; lookY = 1.85;
        break;
      }
      case "slow-motion": {
        fx.group.position.set(0.35, 0, 0);
        P(laras, 0.35, 0.3, -0.1, t, { ekspresi: "jatuhCinta", mouth: "grin",
          l: [0.55, 1.05, 0.3], head: [-0.3, 0.1, 0] });
        P(roy, -1.55, -0.25, 0.45, t, { mouth: "o", alis: "kaget", head: [-0.25, 0.35, 0],
          l: [0.6, 0.75, 0.2] });
        vh = 5.44 - u * 0.30; lookY = 1.95;
        break;
      }
      case "hujan-deras": {
        P(roy, -0.8, 0.15, 0.25, t, { mouth: "o", alis: "sedih", head: [0.18, 0.2, 0],
          l: [0.4, 1.05, 0.25], r: [-0.4, 1.05, 0.25] });
        P(laras, 0.8, -0.1, -0.25, t, { mouth: "o", alis: "kaget", head: [0.15, -0.2, 0],
          l: [0.42, 1.05, 0.25], r: [-0.42, 1.05, 0.25] });
        vh = 5.38 - u * 0.30; lookY = 1.95;
        break;
      }
      case "badai": {
        P(roy, -0.85, 0.15, 0.3, t, { ekspresi: "tekad", mouth: "o", head: [0.2, 0.3, 0.22],
          l: [0.62, 0.5, 0.3], r: [-0.35, 0.2, 0.3] });
        P(laras, 0.7, -0.2, -0.2, t, { mouth: "o", alis: "kaget", head: [0.18, -0.25, 0.24],
          l: [0.4, 1.0, 0.2], r: [-0.62, 0.45, 0.25] });
        vh = 5.44 - u * 0.30; lookY = 1.95;
        break;
      }
      case "salju": {
        P(laras, 0.65, 0.2, -0.15, t, { ekspresi: "jatuhCinta", mouth: "grin",
          l: [0.55, 0.55, 0.5], r: [-0.55, 0.55, 0.5], head: [-0.28, 0.1, 0] });
        P(roy, -1.25, -0.15, 0.4, t, { mouth: "grin", l: [0.6, 0.9 + Math.sin(t * 7) * 0.14, 0.2] });
        vh = 5.31 - u * 0.30;
        break;
      }
      case "kabut": {
        P(roy, -0.72, 0.25, 0.3, t, { mouth: "o", alis: "kaget", head: [0.05, 0.4, 0],
          l: [0.55, 0.45, 0.35] });
        P(laras, 0.72, 0.1, -0.3, t, { mouth: "o", alis: "kaget", head: [0.05, -0.4, 0],
          r: [-0.55, 0.45, 0.35] });
        vh = 5.19 - u * 0.30; lookY = 1.65;
        break;
      }
      case "kembang-api": {
        P(roy, -0.8, 0.35, 0.3, t, { mouth: "grin", alis: "kaget", head: [-0.42, 0.25, 0],
          l: [0.65, 1.05, 0.1] });
        P(laras, 0.8, 0.25, -0.3, t, { ekspresi: "jatuhCinta", mouth: "grin", head: [-0.42, -0.2, 0],
          r: [-0.65, 1.05, 0.1] });
        vh = 5.94 - u * 0.34; lookY = 2.35;
        break;
      }
      case "cahaya-penyembuh": {
        fx.group.position.set(0.75, 0, 0.1);
        P(laras, 0.75, 0.15, -0.2, t, { ekspresi: "sedih", mouth: "smile", alis: "sedih", hipY: 0.6,
          head: [0.25, -0.15, 0], l: [0.35, 0.25, 0.45], r: [-0.35, 0.25, 0.45] });
        P(roy, -1.05, 0.2, 0.5, t, { mouth: "smile", alis: "sedih", head: [0.15, 0.35, 0],
          l: [0.75, 0.55, 0.35], r: [-0.1, 0.45, 0.45] });
        vh = 5.25 - u * 0.34; lookY = 1.7;
        break;
      }
      case "perisai-energi": {
        fx.group.position.set(0.55, 0, 0.1);
        P(laras, 0.55, 0.15, -0.1, t, { ekspresi: "kaget", mouth: "o", alis: "kaget",
          l: [0.6, 0.75, 0.25], r: [-0.6, 0.75, 0.25] });
        P(roy, -1.65, -0.2, 0.5, t, { mouth: "grin", l: [0.8, 0.7, 0.15], head: [-0.15, 0.4, 0] });
        vh = 5.38 - u * 0.30; lookY = 1.85;
        break;
      }
      case "jurus-cahaya": {
        fx.group.position.set(-1.55, 0, 0.1);
        batuSasaran.position.set(2.55, 0.78, 0.1);
        batuSasaran.rotation.set(0.4, t * 0.2, 0.2);
        P(roy, -1.55, 0.15, 0.35, t, { ekspresi: "tekad", mouth: "grin", alis: "kaget",
          l: [0.88, 0.72, 0.12], r: [-0.45, 0.05, 0.25], head: [0, 0.45, 0] });
        kaget(laras, -2.35, -0.85, 0.5, t);
        vh = 5.82 - u * 0.34; lookX = 0.45; lookY = 1.8;
        break;
      }
      default: {
        P(roy, -0.8, 0.1, 0.25, t); P(laras, 0.85, -0.2, -0.25, t);
      }
    }
    // MUDAH DITONTON: padatkan panggung ke tengah frame vertikal
    // supaya Roy+Laras BESAR utuh tidak terpotong tepi, satu efek
    // fokus di sekitar mereka. Jarak antar karakter dijaga
    // >= 1,32 m (anti-tembus kepala, jarak-aman.ts).
    const padat = id === "teleport" ? 0.5 : 0.62;
    for (const a of [roy, laras]) {
      a.c.root.position.x = Math.max(-1.02, Math.min(1.02, a.c.root.position.x * padat));
    }
    fx.group.position.x = Math.max(-1.0, Math.min(1.0, fx.group.position.x * padat));
    mobil.position.x *= padat; batuSasaran.position.x *= padat;
    lookX *= padat;
    if (id === "jurus-cahaya" || id === "portal") {
      // fokus satu tokoh + efek menyamping: Laras tidak ikut
      // berdesakan di tepi frame (dulu terpotong/susah dibaca)
      laras.c.root.visible = false;
      if (id === "portal") { roy.c.root.position.x = -0.85; fx.group.position.x = 0.5; fx.group.scale.setScalar(0.8); }
      if (id === "jurus-cahaya") { roy.c.root.position.x = -0.88; fx.group.position.set(-0.6, 0.7, 0.1); fx.group.scale.setScalar(0.52); batuSasaran.position.x = 1.12; batuSasaran.scale.setScalar(0.72); } // sinar setinggi tangan/dada, terbaca
    } else if (roy.c.root.visible && laras.c.root.visible) {
      const dx = laras.c.root.position.x - roy.c.root.position.x;
      const dz = laras.c.root.position.z - roy.c.root.position.z;
      if (Math.hypot(dx, dz) < 1.32) {
        const tengah = (roy.c.root.position.x + laras.c.root.position.x) / 2;
        const arah = dx >= 0 ? 1 : -1;
        const setengah = Math.sqrt(Math.max(0.2, 1.32 * 1.32 - dz * dz)) / 2;
        roy.c.root.position.x = tengah - arah * setengah;
        laras.c.root.position.x = tengah + arah * setengah;
      }
    }
    for (const a of [roy, laras]) a.c.root.position.x = Math.max(-0.88, Math.min(0.88, a.c.root.position.x)); // wajah utuh tidak terpotong tepi
    if (id === "portal" || id === "ledakan-lembut" || id === "mesin-waktu") lookX = 0;
    if (id === "perpindahan-waktu") fx.group.scale.setScalar(0.85);
    if (id === "mesin-waktu") fx.group.scale.setScalar(1.05);
    if (id === "kembang-api") fx.group.scale.setScalar(0.85);
    if (id === "slow-motion") fx.group.scale.set(0.62, 1, 1);
    if (id === "petir") fx.group.scale.setScalar(0.9);
    if (id === "api") fx.group.position.z = 1.0;
    fx.update(u, t);
    cam(lookX, lookY, vh, yaw);
  };

  const overlay = (c: CanvasRenderingContext2D) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.3, W / 2, H * 0.5, H * 0.8);
    vg.addColorStop(0, "rgba(255,250,235,0.02)"); // anti-silau
    vg.addColorStop(0.65, "rgba(30,60,100,0)");
    vg.addColorStop(1, "rgba(25,50,90,0.12)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    // watermark kecil Dunia Bloxe di TENGAH — satu-satunya teks di frame
    c.save();
    c.font = `700 ${WATERMARK_CHANNEL.ukuranPx720}px Arial, sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(20,40,70,0.45)"; c.shadowBlur = 5; c.shadowOffsetY = 1;
    c.fillStyle = `rgba(255,255,255,${WATERMARK_CHANNEL.alpha})`;
    c.fillText(WATERMARK_CHANNEL.teks, W / 2, H / 2);
    c.restore();
  };

  update(0);
  return { scene, camera, duration: EFEK_DURATION, update, overlay };
}
