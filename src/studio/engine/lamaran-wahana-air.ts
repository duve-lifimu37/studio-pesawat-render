// Film tutorial "Roy Buat Wahana Air di Halaman" (88 detik).
// Pola TUTORIAL bangun wahana langkah demi langkah (orisinal,
// bukan salju sama sekali): narasi langkah 1-8 cepat ceria,
// tiap langkah proses buat DITUNJUKKAN (ukur, pasang, tambal,
// sambung, belokkan, uji, pasang kincir, naik), masalah muncul
// lalu diperbaiki langkah berikutnya (bocor, pompa lemah,
// muncrat ke jemuran, licin), sepeda bekas dipakai ulang jadi
// kincir pengangkat perahu karet, uji karung dulu, Rania+Bimo
// tetangga mengejek akhirnya ikut naik tertawa, penutup tanya
// komentar buat tutorial apa lagi. Barang tutorial boleh
// dibesarkan/dimunculkan pop-in skala halus (ember, meteran).
// Tanpa gigi, anti-tembus jarak-aman, motion bang-motion
// (mesin karakter pegas berlapis), anti-kembar, zoom berani
// FOV 23 wajah pembicara utuh, tidak silau, subtitle karaoke
// saja tanpa title card, tanpa musik latar, watermark Dunia
// Bloxe kecil tengah. Mode render "lamaran-wahanaair".
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { validasiJarakAmanAdegan, validasiTanganKontak } from "./jarak-aman";
import {
  makeEmberBesar, makeKarungUji, makeKeranPipa, makeKincirSepeda,
  makeKolamKaret, makeMenaraSeluncuran, makeMeteran, makePerahuKaret,
  makeSelang, makeSeluncuranAir, skalaPopIn,
} from "./wahana-air-tutorial";

export interface WaLine { start: number; dur: number; speaker: string; text: string }
export const WA_LINES: WaLine[] = [
  { start: 0.5, dur: 3.09, speaker: "roy", text: "Langkah satu: ukur halaman, tandai tempat kolamnya!" },
  { start: 5.0, dur: 2.98, speaker: "rania", text: "Roy, itu kolam atau ember raksasa?" },
  { start: 9.5, dur: 3.03, speaker: "roy", text: "Langkah dua: pasang kolam karet, isi air pelan-pelan." },
  { start: 14.0, dur: 2.8, speaker: "bimo", text: "Airnya bocor tuh, kayak air mancur gratis!" },
  { start: 18.5, dur: 3.07, speaker: "roy", text: "Langkah tiga: tambal bocornya, tekan sampai rapat." },
  { start: 23.0, dur: 2.67, speaker: "rania", text: "Pompa sepeda? Kamu serius, Roy?" },
  { start: 27.5, dur: 2.84, speaker: "roy", text: "Langkah empat: sambung pompa sepeda, kayuh terus!" },
  { start: 32.0, dur: 2.37, speaker: "bimo", text: "Waduh, muncrat ke jemuranku!" },
  { start: 36.5, dur: 3.07, speaker: "roy", text: "Langkah lima: belokkan selang ke atas seluncuran." },
  { start: 41.0, dur: 2.48, speaker: "rania", text: "Seluncurannya licin banget, hati-hati!" },
  { start: 45.5, dur: 2.91, speaker: "roy", text: "Langkah enam: uji dulu pakai karung, biar aman." },
  { start: 50.0, dur: 2.05, speaker: "bimo", text: "Karungnya meluncur kayak juara!" },
  { start: 54.5, dur: 3.45, speaker: "roy", text: "Langkah tujuh: pasang kincir sepeda pengangkat perahu." },
  { start: 59.0, dur: 2.68, speaker: "rania", text: "Perahunya naik beneran? Aku mau coba!" },
  { start: 63.5, dur: 2.96, speaker: "roy", text: "Langkah delapan: naik berdua, pegangan yang kuat!" },
  { start: 68.0, dur: 2.3, speaker: "bimo", text: "Aku juga mau! Tungguin dong!" },
  { start: 72.5, dur: 2.87, speaker: "rania", text: "Seru banget! Aku tarik lagi ejekanku!" },
  { start: 77.0, dur: 2.4, speaker: "roy", text: "Wahana air halaman resmi dibuka!" },
  { start: 81.5, dur: 2.69, speaker: "rania", text: "Besok buat tutorial apa lagi? Komentar ya!" },
];
export const WA_BEATS = WA_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-wahanaair" }));

export function createLamaranWahanaAir() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#bfe0f2"); // siang tropis terang
  scene.fog = new THREE.Fog("#cfe8f5", 34, 78);
  scene.add(new THREE.HemisphereLight("#eaf6ff", "#7a9a6a", 1.15));
  const sun = new THREE.DirectionalLight("#fff2d8", 1.85);
  sun.position.set(7, 14, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 0.5, far: 60 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.7);
  fill.position.set(-8, 6, 12); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 200);

  // ===== HALAMAN RUMAH TROPIS =====
  const halaman = new THREE.Group(); scene.add(halaman);
  {
    const rumput = mesh(new THREE.PlaneGeometry(60, 36), mat("#7ab87a", 0.95), 0, -0.04, 0, halaman, false);
    rumput.rotation.x = -Math.PI / 2;
    const paving = mesh(new THREE.PlaneGeometry(11, 8), mat("#e6d9bd", 0.92), 0, 0.0, 0.6, halaman, false);
    paving.rotation.x = -Math.PI / 2;
    for (let i = -5; i <= 5; i++) box(0.06, 0.012, 8, mat("#c9b896", 0.9), i * 1.0, 0.006, 0.6, halaman);
    // rumah belakang
    const rumah = new THREE.Group(); rumah.position.set(0, 0, -5.6); halaman.add(rumah);
    box(13, 5.0, 0.4, mat("#f2e2c4", 0.9), 0, 2.5, 0, rumah);
    const atap = box(13.8, 0.28, 2.2, mat("#b4765c", 0.85), 0, 5.35, 0.5, rumah);
    atap.rotation.x = 0.18;
    for (let i = 0; i < 4; i++) {
      box(1.9, 2.2, 0.12, mat("#fdf6ec", 0.7), -4.8 + i * 3.2, 2.9, 0.24, rumah);
      box(1.7, 2.0, 0.14, mat("#9ec8e8", 0.3), -4.8 + i * 3.2, 2.9, 0.26, rumah);
    }
    box(1.5, 3.0, 0.16, mat("#57b2a8", 0.7), 5.6, 1.5, 0.24, rumah); // pintu
    sph(0.07, mat("#f6c453", 0.35), 5.05, 1.5, 0.36, rumah, 10);
    // teras + tanaman pot
    box(13, 0.18, 1.6, mat("#d8c49a", 0.9), 0, 0.09, 0.9, rumah);
    [[-6.2, -4.2, 1.3], [6.8, -4.0, 1.45], [-7.4, 2.6, 1.2], [7.8, 3.0, 1.35]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 5); p.position.set(x, 0, z); halaman.add(p);
    });
    // pagar samping
    [-5.6, 5.6].forEach((x) => {
      for (let i = 0; i < 7; i++) box(0.09, 1.15, 0.09, mat("#5c8a6a", 0.8), x, 0.58, -3.6 + i * 1.25, halaman);
      box(0.07, 0.09, 7.8, mat("#5c8a6a", 0.8), x, 1.05, 0.15, halaman);
      box(0.07, 0.09, 7.8, mat("#5c8a6a", 0.8), x, 0.45, 0.15, halaman);
    });
  }
  // jemuran tetangga kanan (Rania/Bimo muncul dari baliknya)
  const jemuran = new THREE.Group(); jemuran.position.set(3.9, 0, -2.2); scene.add(jemuran);
  const bajuJemur: THREE.Mesh[] = [];
  {
    cyl(0.045, 0.05, 2.5, mat("#8a94a4", 0.5), -1.5, 1.25, 0, jemuran, 10);
    cyl(0.045, 0.05, 2.5, mat("#8a94a4", 0.5), 1.5, 1.25, 0, jemuran, 10);
    tube([[-1.5, 2.42, 0], [0, 2.3, 0], [1.5, 2.42, 0]], 0.02, mat("#e6d9bd", 0.8), jemuran, 16);
    const cols = ["#8fd4f2", "#f2a7c3", "#a8d8a8", "#c9a7e8"];
    cols.forEach((c, i) => {
      const b = box(0.62, 0.85, 0.05, mat(c, 0.85), -1.05 + i * 0.7, 1.92, 0, jemuran);
      bajuJemur.push(b);
    });
  }

  // ===== BAHAN WAHANA (pop-in / dibangun bertahap) =====
  const kolam = makeKolamKaret(1.9);
  kolam.group.position.set(0.2, 0, 0.9); scene.add(kolam.group);
  const menara = makeMenaraSeluncuran(2.25);
  menara.position.set(-2.9, 0, -0.7); scene.add(menara);
  const seluncuran = makeSeluncuranAir([-2.15, 2.32, -0.7], [-0.55, 0.62, 0.75]);
  scene.add(seluncuran.group);
  const kincirSepeda = makeKincirSepeda();
  kincirSepeda.group.position.set(2.35, 0, 1.75);
  kincirSepeda.group.rotation.y = -0.5;
  scene.add(kincirSepeda.group);
  const perahu = makePerahuKaret(); scene.add(perahu);
  const karung = makeKarungUji(); scene.add(karung);
  const ember = makeEmberBesar(); ember.position.set(1.95, 0, 3.15); scene.add(ember);
  const meteran = makeMeteran(3.4);
  meteran.position.set(-1.7, 0.02, 2.9); meteran.rotation.y = -0.25; scene.add(meteran);
  const keran = makeKeranPipa(); keran.position.set(-4.4, 0, -4.9); scene.add(keran);
  const selangAwal = makeSelang([[-4.4, 0.8, -4.6], [-3.4, 0.25, -2.6], [-2.2, 0.18, -0.6], [-1.2, 0.5, 0.2]]);
  scene.add(selangAwal);
  const selangAtas = makeSelang([[-4.4, 0.8, -4.6], [-3.9, 1.4, -3.0], [-3.3, 2.5, -1.5], [-2.35, 2.75, -0.75]]);
  scene.add(selangAtas);
  const selangMuncrat = makeSelang([[-4.4, 0.8, -4.6], [-2.0, 0.3, -1.8], [0.8, 0.9, -1.6], [2.6, 1.7, -2.0]]);
  scene.add(selangMuncrat);
  // tali pengangkat perahu dari kincir ke menara (muncul langkah 7)
  const tali = tube([[3.35, 1.8, 1.35], [0.6, 3.15, 0.2], [-2.5, 3.3, -0.7]], 0.028, mat("#8a5a34", 0.8), scene, 24);

  // partikel air lembut (bocor/muncrat/aliran/splash), tidak silau
  const NP = 260;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(NP * 3);
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const partikel = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: "#a8dcf5", size: 0.085, transparent: true, opacity: 0.75, depthWrite: false,
  }));
  partikel.frustumCulled = false;
  scene.add(partikel);
  const setPartikel = (fn: (i: number) => [number, number, number] | null) => {
    for (let i = 0; i < NP; i++) {
      const p = fn(i);
      pPos[i * 3] = p ? p[0] : 0; pPos[i * 3 + 1] = p ? p[1] : -5; pPos[i * 3 + 2] = p ? p[2] : 0;
    }
    pGeo.attributes.position.needsUpdate = true;
  };
  const percik = (t: number, asal: [number, number, number], arah: [number, number, number], kuat: number) =>
    (i: number): [number, number, number] => {
      const u = ((t * 1.7 + i * 0.618) % 1);
      const sebar = Math.sin(i * 12.9898) * 0.16;
      return [
        asal[0] + arah[0] * u * kuat + sebar,
        asal[1] + arah[1] * u * kuat - 2.6 * u * u + Math.cos(i * 7.3) * 0.06,
        asal[2] + arah[2] * u * kuat + Math.cos(i * 5.1) * 0.14,
      ];
    };

  // ===== CAST anti-kembar =====
  interface Aktor { c: Character; motif: number }
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 3, motif: 2, outfit: "green" },
    { nama: "rania", id: 31, motif: 13, outfit: "kebayaG" },
    { nama: "sinta", id: 37, motif: 14, outfit: "kebayaC" },
    { nama: "bimo", id: 83, motif: 19, outfit: "plaid" },
  ]);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec); scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [roy, rania, sinta, bimo] = castAnti.map((_, i) => mk(i));
  const all = [roy, rania, sinta, bimo];
  const LAYER: Record<string, Pose["layer"]> = {
    roy: "hoodie", rania: "cardigan", sinta: "sweaterVest", bimo: "jaketDenim",
  };
  const namaAktor = new Map<Aktor, string>([[roy, "roy"], [rania, "rania"], [sinta, "sinta"], [bimo, "bimo"]]);
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.pose({
      layer: LAYER[namaAktor.get(a) ?? ""] ?? "none",
      p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2.2 + x) * 0.04, 0.08],
      r: [-0.44, -0.02 + Math.cos(t * 2.2 + z) * 0.04, 0.08],
      mouth: "smile", ...extra,
    }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const talk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, {
      talk: 1, mouth: "open", alis: "senang",
      l: [0.5, 0.3 + Math.sin(t * 3.4) * 0.09 + Math.sin(t * 5.7) * 0.03, 0.3 + Math.cos(t * 2.6) * 0.04],
      r: [-0.42, 0.05 + Math.cos(t * 2.9) * 0.07, 0.22 + Math.sin(t * 2.2) * 0.035],
      lean: 0.05 + Math.sin(t * 1.8) * 0.025,
      head: [Math.sin(t * 2.4) * 0.045, Math.sin(t * 1.35) * 0.09, Math.sin(t * 1.1) * 0.03], ...extra,
    }, t);
  const cheer = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) =>
    P0(a, x, z, ry, {
      p: [x, Math.pow(0.5 - 0.5 * Math.cos(t * 5.2 + fase), 1.4) * 0.13, z],
      mouth: "grin", ekspresi: "tertawa", alis: "kaget",
      l: [0.55, 0.85 + Math.sin(t * 4.4 + fase) * 0.09, 0.12],
      r: [-0.55, 0.85 + Math.cos(t * 4.4 + fase) * 0.09, 0.12],
      head: [-0.12, Math.sin(t * 3 + fase) * 0.12, 0],
    }, t);
  const gerakKe = (a: Aktor, x0: number, z0: number, x1: number, z1: number, u: number, t: number, dur: number, extra: Partial<Pose> = {}) => {
    const k0 = clamp(u / dur);
    const k = k0 * k0 * k0 * (k0 * (k0 * 6 - 15) + 10);
    const x = lerp(x0, x1, k), z = lerp(z0, z1, k);
    const ry = Math.atan2(x1 - x0, z1 - z0);
    const jarakTotal = Math.hypot(x1 - x0, z1 - z0);
    const fase = (k * jarakTotal / 0.46) * Math.PI;
    const jalan = Math.sin(Math.PI * clamp(k0 * 1.15)) * (k0 > 0 && k0 < 1 ? 1 : 0);
    const step = Math.sin(fase) * Math.min(1, jalan + 0.25);
    const angkatL = Math.max(0, Math.cos(fase)) * jalan;
    const angkatR = Math.max(0, -Math.cos(fase)) * jalan;
    const bob = Math.abs(Math.sin(fase)) * 0.032 * jalan;
    P0(a, x, z, ry, {
      p: [x, bob, z], lean: 0.055 * (0.4 + 0.6 * jalan),
      lf: [0.15, 0.07 + angkatL * 0.15, step * 0.27],
      rf: [-0.15, 0.07 + angkatR * 0.15, -step * 0.27],
      l: [0.44, 0.02 + angkatR * 0.03, -step * 0.22],
      r: [-0.44, 0.02 + angkatL * 0.03, step * 0.22],
      head: [0.03 * jalan, Math.sin(fase * 0.5) * 0.05 * jalan, Math.sin(fase) * 0.03 * jalan],
      ...extra,
    }, t);
    return { x, z, ry, k };
  };
  /** Duduk di perahu: pantat di bangku, kaki menekuk di lantai
   * perahu, tangan pegang pegangan sisi pas. */
  const dudukPerahu = (a: Aktor, px: number, py: number, pz: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, px, pz, ry, {
      p: [px, py, pz], hipY: 0.52, lean: 0.08,
      lf: [0.18, 0.1, 0.42], rf: [-0.18, 0.1, 0.42],
      l: [0.58, 0.22, 0.1], r: [-0.58, 0.22, 0.1],
      mouth: "grin", ekspresi: "tertawa", alis: "senang", ...extra,
    }, t);

  // posisi perahu sepanjang film
  const posPerahu = (t: number): { x: number; y: number; z: number; ry: number } => {
    if (t < 54.5) return { x: 3.1, y: 0.02, z: 3.3, ry: -0.4 };            // di samping kolam
    if (t < 59) { const u = smooth(clamp((t - 56.5) / 2.5));              // diangkat kincir ke menara
      return { x: lerp(3.1, -2.55, u), y: lerp(0.02, 2.42, u) + Math.sin(u * Math.PI) * 0.5, z: lerp(3.3, -0.7, u), ry: lerp(-0.4, 1.15, u) }; }
    if (t < 63.5) return { x: -2.55, y: 2.42 + Math.sin(t * 2.4) * 0.02, z: -0.7, ry: 1.15 }; // di platform atas
    if (t < 68) { const u = clamp((t - 65.8) / 1.9); const e = u * u;    // meluncur!
      const p = seluncuran.titik(e);
      return { x: p.x, y: p.y + 0.12, z: p.z, ry: 1.15 - e * 0.5 }; }
    const apung = Math.sin(t * 2.1) * 0.035;                              // mengapung di kolam
    return { x: 0.35, y: 0.38 + apung, z: 1.05, ry: 0.65 + Math.sin(t * 0.8) * 0.05 };
  };

  // ===== KAMERA: pembicara penuh wajah utuh + insert aksi =====
  interface Shot { t0: number; t1: number; x: number; hy: number; z: number; vh: [number, number]; yaw: number; siapa: string }
  const K = 1.99;
  const SHOTS: Shot[] = [
    { t0: 0, t1: 2.2, x: -0.6, hy: 1.8, z: 2.2, vh: [5.2, 4.6], yaw: 0.1, siapa: "hook halaman meteran kolam pop-in" },
    { t0: 2.2, t1: 5, x: -1.55, hy: K, z: 2.75, vh: [2.55, 2.35], yaw: 0.25, siapa: "roy langkah satu ukur" },
    { t0: 5, t1: 7.6, x: 3.55, hy: K, z: -1.15, vh: [2.55, 2.38], yaw: -0.3, siapa: "rania mengejek dari jemuran" },
    { t0: 7.6, t1: 9.5, x: 0.2, hy: 1.5, z: 0.9, vh: [4.8, 4.4], yaw: 0.05, siapa: "kolam pop-in membesar" },
    { t0: 9.5, t1: 12.2, x: -1.7, hy: K, z: 2.3, vh: [2.55, 2.35], yaw: 0.3, siapa: "roy langkah dua pasang kolam" },
    { t0: 12.2, t1: 14, x: 0.2, hy: 1.3, z: 0.9, vh: [4.6, 4.2], yaw: -0.1, siapa: "air isi kolam selang" },
    { t0: 14, t1: 16.6, x: -3.6, hy: K, z: 1.6, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo bocor air mancur" },
    { t0: 16.6, t1: 18.5, x: 1.55, hy: 0.9, z: 2.25, vh: [3.6, 3.3], yaw: 0.6, siapa: "bocor muncrat dekat" },
    { t0: 18.5, t1: 21.2, x: 1.75, hy: 1.55, z: 2.5, vh: [2.7, 2.5], yaw: 0.55, siapa: "roy langkah tiga tambal" },
    { t0: 21.2, t1: 23, x: 1.55, hy: 0.85, z: 2.25, vh: [3.4, 3.15], yaw: 0.6, siapa: "tambal ditekan rapat" },
    { t0: 23, t1: 25.6, x: 3.55, hy: K, z: -1.15, vh: [2.55, 2.38], yaw: -0.3, siapa: "rania pompa sepeda serius" },
    { t0: 25.6, t1: 27.5, x: 2.6, hy: 1.5, z: 1.8, vh: [4.4, 4.1], yaw: -0.35, siapa: "sepeda bekas pop-in" },
    { t0: 27.5, t1: 30.2, x: 2.55, hy: 1.85, z: 1.85, vh: [2.75, 2.55], yaw: -0.4, siapa: "roy langkah empat kayuh pompa" },
    { t0: 30.2, t1: 32, x: 1.6, hy: 1.5, z: 0.6, vh: [4.8, 4.4], yaw: 0.15, siapa: "air naik muncrat" },
    { t0: 32, t1: 34.6, x: 3.9, hy: K, z: -1.5, vh: [2.6, 2.42], yaw: -0.2, siapa: "bimo muncrat jemuranku" },
    { t0: 34.6, t1: 36.5, x: 3.9, hy: 1.7, z: -2.2, vh: [4.2, 3.9], yaw: -0.15, siapa: "jemuran basah muncrat" },
    { t0: 36.5, t1: 39.2, x: -1.9, hy: K, z: 1.9, vh: [2.55, 2.35], yaw: 0.35, siapa: "roy langkah lima belokkan selang" },
    { t0: 39.2, t1: 41, x: -2.2, hy: 2.2, z: -0.5, vh: [4.4, 4.1], yaw: 0.3, siapa: "selang ke atas seluncuran air mengalir" },
    { t0: 41, t1: 43.6, x: 2.9, hy: K, z: 2.6, vh: [2.55, 2.38], yaw: -0.35, siapa: "rania licin hati-hati" },
    { t0: 43.6, t1: 45.5, x: -1.4, hy: 1.6, z: 0.1, vh: [4.4, 4.1], yaw: 0.35, siapa: "roy kepleset aman di kolam" },
    { t0: 45.5, t1: 48.2, x: -2.55, hy: 3.6, z: -0.7, vh: [2.9, 2.7], yaw: 0.4, siapa: "roy langkah enam uji karung di menara" },
    { t0: 48.2, t1: 50, x: -1.3, hy: 1.7, z: 0.1, vh: [4.6, 4.25], yaw: 0.3, siapa: "karung meluncur" },
    { t0: 50, t1: 52.4, x: -3.6, hy: K, z: 1.6, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo karung juara" },
    { t0: 52.4, t1: 54.5, x: 0.2, hy: 1.4, z: 0.9, vh: [4.8, 4.45], yaw: 0.05, siapa: "splash kolam sorak" },
    { t0: 54.5, t1: 57.4, x: 2.7, hy: K, z: 2.5, vh: [2.6, 2.42], yaw: -0.4, siapa: "roy langkah tujuh kincir sepeda" },
    { t0: 57.4, t1: 59, x: 0.4, hy: 2.0, z: 0.8, vh: [5.0, 4.65], yaw: 0.1, siapa: "perahu diangkat kincir" },
    { t0: 59, t1: 61.6, x: 2.9, hy: K, z: 2.6, vh: [2.55, 2.38], yaw: -0.35, siapa: "rania perahu naik mau coba" },
    { t0: 61.6, t1: 63.5, x: -2.55, hy: 3.5, z: -0.7, vh: [4.2, 3.9], yaw: 0.4, siapa: "perahu di atas menara" },
    { t0: 63.5, t1: 66.2, x: -2.55, hy: 3.75, z: -0.7, vh: [3.1, 2.9], yaw: 0.45, siapa: "roy langkah delapan naik berdua" },
    { t0: 66.2, t1: 68, x: -0.8, hy: 1.7, z: 0.3, vh: [4.8, 4.45], yaw: 0.3, siapa: "perahu meluncur splash" },
    { t0: 68, t1: 70.4, x: -3.6, hy: K, z: 1.6, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo aku juga mau" },
    { t0: 70.4, t1: 72.5, x: -1.6, hy: 1.9, z: 0.2, vh: [4.6, 4.3], yaw: 0.3, siapa: "bimo meluncur seluncuran" },
    { t0: 72.5, t1: 75.2, x: 1.15, hy: 1.75, z: 1.5, vh: [2.75, 2.55], yaw: -0.2, siapa: "rania seru tarik ejekan" },
    { t0: 75.2, t1: 77, x: 0.2, hy: 1.5, z: 0.9, vh: [4.8, 4.45], yaw: 0.05, siapa: "semua tertawa di kolam" },
    { t0: 77, t1: 79.6, x: -1.55, hy: K, z: 3.1, vh: [2.55, 2.35], yaw: 0.25, siapa: "roy wahana resmi dibuka" },
    { t0: 79.6, t1: 81.5, x: 0.2, hy: 1.6, z: 1.6, vh: [4.9, 4.55], yaw: 0.05, siapa: "grup pose depan wahana" },
    { t0: 81.5, t1: 84.4, x: 1.55, hy: K, z: 3.1, vh: [2.55, 2.35], yaw: -0.25, siapa: "rania besok tutorial apa lagi" },
    { t0: 84.4, t1: 88.01, x: 0.2, hy: 1.6, z: 1.6, vh: [4.7, 4.4], yaw: 0.05, siapa: "penutup sorak loop hook" },
  ];
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShotT0 = -1, camLastT = -1;

  const update = (t: number) => {
    all.forEach((a) => { a.c.root.visible = true; a.c.root.scale.setScalar(1); });
    // bahan dibangun bertahap + pop-in tutorial
    kolam.group.visible = t >= 7.6;
    kolam.group.scale.setScalar(t >= 7.6 ? skalaPopIn(t, 7.6) : 1);
    kolam.tambal.visible = t >= 19.5;
    kolam.air.position.y = 0.3 + clamp((t - 9.5) / 8) * 0.22 + Math.sin(t * 2.6) * 0.008;
    menara.visible = t >= 36.5;
    menara.scale.setScalar(t >= 36.5 ? skalaPopIn(t, 36.5) : 1);
    seluncuran.group.visible = t >= 36.5;
    kincirSepeda.group.visible = t >= 25.6;
    kincirSepeda.group.scale.setScalar(t >= 25.6 ? skalaPopIn(t, 25.6) : 1);
    const kayuh = (t >= 27.5 && t < 36.5) || (t >= 54.5 && t < 63.5);
    kincirSepeda.kincir.rotation.z = kayuh ? -t * 2.6 : -27.5 * 2.6;
    kincirSepeda.pedal.rotation.z = kayuh ? -t * 3.4 : 0.6;
    ember.visible = t >= 4.2;
    ember.scale.setScalar(t >= 4.2 ? skalaPopIn(t, 4.2) * 1.5 : 1); // ember dibesarkan tutorial
    meteran.visible = t < 9.5;
    meteran.scale.setScalar(skalaPopIn(t, 0.2));
    selangAwal.visible = t >= 9.5 && t < 27.5;
    selangMuncrat.visible = t >= 27.5 && t < 36.5;
    selangAtas.visible = t >= 36.5;
    tali.visible = t >= 54.5;
    const pp = posPerahu(t);
    perahu.visible = t >= 52.4;
    perahu.position.set(pp.x, pp.y, pp.z);
    perahu.rotation.set(Math.sin(t * 2.1) * 0.02, pp.ry, Math.cos(t * 1.8) * 0.025);
    // karung uji meluncur langkah 6
    if (t >= 45.5 && t < 54.5) {
      karung.visible = true;
      const u = clamp((t - 48.2) / 1.7);
      const p = seluncuran.titik(u * u);
      karung.position.set(t < 48.2 ? -2.15 : p.x, (t < 48.2 ? 2.45 : p.y + 0.18), t < 48.2 ? -0.7 : p.z);
      karung.rotation.z = u * 2.2;
    } else karung.visible = false;
    // jemuran basah setelah muncrat
    bajuJemur.forEach((b, i) => {
      b.rotation.x = Math.sin(t * 1.7 + i) * 0.05;
      (b.material as THREE.MeshStandardMaterial).roughness = t >= 32 ? 0.35 : 0.85;
    });
    // partikel air per masalah/langkah
    if (t >= 12.2 && t < 14) setPartikel(percik(t, [-1.2, 0.55, 0.2], [0.8, 0.75, 0.5], 1.4));       // isi kolam
    else if (t >= 14 && t < 19.5) setPartikel(percik(t, [1.55, 0.45, 2.25], [0.55, 1.25, 0.75], 1.5)); // bocor muncrat
    else if (t >= 30.2 && t < 36.5) setPartikel(percik(t, [2.6, 1.75, -2.0], [0.75, 0.85, -0.25], 1.9)); // muncrat jemuran
    else if (t >= 39.2 && t < 45.5) setPartikel(percik(t, [-2.3, 2.7, -0.75], [0.9, -0.25, 0.55], 2.4)); // aliran seluncuran
    else if ((t >= 49.6 && t < 54.5) || (t >= 67.4 && t < 72.5) || (t >= 71.6 && t < 75.2))
      setPartikel(percik(t, [0.2, 0.6, 0.95], [0.15, 1.15, 0.2], 1.35));                                  // splash kolam
    else if (t >= 75.2) setPartikel(percik(t, [-2.3, 2.7, -0.75], [0.9, -0.25, 0.55], 2.4));
    else setPartikel(() => null);

    // ===== AKTOR per langkah =====
    // Sinta penonton bawa ember/handuk di kanan depan
    if (t < 63.5) P0(sinta, 3.35, 3.0, -0.55, { mouth: t >= 50 ? "grin" : "smile", ekspresi: t >= 50 ? "tertawa" : undefined, l: [0.46, 0.18, 0.3], r: [-0.44, 0.05, 0.18], head: [0, -0.3 + Math.sin(t * 0.9) * 0.12, 0] }, t);
    else cheer(sinta, 3.35, 3.0, -0.55, t, 1.5);

    if (t < 5) { // langkah 1 ukur
      if (t < 2.2) gerakKe(roy, -3.4, 3.4, -1.55, 2.75, t, t, 2.2, { mouth: "grin", ekspresi: "sombong", l: [0.5, 0.25, 0.4] });
      else talk(roy, -1.55, 2.75, 0.3, t, { ekspresi: "sombong", l: [0.62, 0.5, 0.35], r: [-0.3, -0.25, 0.45], lean: 0.12 });
      P0(rania, 3.55, -2.6, -0.5, { mouth: "smile" }, t); // di balik jemuran
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile", head: [0, 0.35, 0] }, t);
    } else if (t < 9.5) { // rania mengejek, kolam pop-in
      talk(rania, 3.55, -1.15, -0.45, t, { ekspresi: "sombong", alis: "curiga", hidung: "kerut", l: [0.34, 0.34, 0.3], r: [-0.34, 0.34, 0.3], head: [0.05, -0.25, 0.09] });
      P0(roy, -1.55, 2.75, 0.55, { mouth: "o", alis: "kaget", head: [0, 0.55, 0] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 14) { // langkah 2 pasang kolam isi air
      talk(roy, -1.7, 2.3, 0.45, t, { ekspresi: "tekad", l: [0.58, 0.32, 0.42], r: [-0.5, 0.18, 0.4] });
      P0(rania, 3.55, -1.15, -0.45, { mouth: "smile", alis: "curiga", head: [0, -0.3, 0] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile" }, t);
    } else if (t < 18.5) { // bocor!
      talk(bimo, -3.6, 1.6, 0.7, t, { ekspresi: "tertawa", l: [0.66, 0.62, 0.35], head: [-0.1, 0.2, 0] });
      P0(roy, 1.75, 2.5, 0.9, { mouth: "o", ekspresi: "kaget", alis: "kaget", lean: 0.22, l: [0.5, 0.3, 0.45], r: [-0.5, 0.3, 0.45], head: [0.25, -0.3, 0] }, t);
      P0(rania, 3.55, -1.15, -0.45, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 23) { // langkah 3 tambal
      talk(roy, 1.75, 2.5, 0.75, t, { ekspresi: "tekad", lean: 0.3, hipY: 0.78, l: [0.42, -0.18, 0.5], r: [-0.2, -0.22, 0.52], head: [0.32, -0.15, 0] });
      P0(rania, 3.55, -1.15, -0.45, { mouth: "smile", alis: "curiga" }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile" }, t);
    } else if (t < 27.5) { // rania pompa sepeda?
      talk(rania, 3.55, -1.15, -0.45, t, { ekspresi: "kaget", alis: "curiga", head: [0.08, -0.3, 0.12] });
      P0(roy, 2.55, 2.5, -0.5, { mouth: "grin", ekspresi: "sombong", l: [0.55, 0.55, 0.3] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 32) { // langkah 4 kayuh pompa sepeda
      const pedalA = t * 3.4;
      P0(roy, 2.55, 1.95, -0.55, {
        p: [2.55, 0.42, 1.95], hipY: 0.62, lean: 0.16,
        mouth: "open", talk: 1, ekspresi: "tekad", alis: "marah", hidung: "kembang",
        lf: [0.2, 0.08 + Math.sin(pedalA) * 0.17, 0.3 + Math.cos(pedalA) * 0.2],
        rf: [-0.2, 0.08 - Math.sin(pedalA) * 0.17, 0.3 - Math.cos(pedalA) * 0.2],
        l: [0.48, 0.42, 0.48], r: [-0.48, 0.42, 0.48],
        head: [0.12 + Math.sin(pedalA * 0.5) * 0.04, -0.2, 0],
      }, t);
      P0(rania, 3.55, -1.15, -0.45, { mouth: "o", ekspresi: "kaget" }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile" }, t);
    } else if (t < 36.5) { // muncrat jemuran!
      talk(bimo, 3.9, -1.5, -0.3, t, { ekspresi: "kaget", alis: "kaget", l: [0.6, 0.8, 0.25], r: [-0.6, 0.8, 0.25], head: [-0.15, -0.2, 0] });
      P0(roy, 2.55, 1.95, -0.55, { p: [2.55, 0.42, 1.95], hipY: 0.62, mouth: "o", ekspresi: "gugupBerkeringat", l: [0.48, 0.42, 0.48], r: [-0.48, 0.42, 0.48], lf: [0.2, 0.1, 0.42], rf: [-0.2, 0.1, 0.42] }, t);
      P0(rania, 2.55, -1.15, -0.6, { mouth: "o", ekspresi: "kaget", head: [0, -0.4, 0] }, t);
    } else if (t < 41) { // langkah 5 belokkan selang
      talk(roy, -1.9, 1.9, 0.5, t, { ekspresi: "tekad", l: [0.62, 0.72, 0.35], r: [-0.42, 0.3, 0.4], head: [-0.12, 0.25, 0] });
      P0(rania, 2.9, 2.6, -0.55, { mouth: "smile", alis: "curiga" }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile" }, t);
    } else if (t < 45.5) { // licin, roy kepleset aman
      talk(rania, 2.9, 2.6, -0.55, t, { ekspresi: "kaget", alis: "kaget", l: [0.55, 0.65, 0.3] });
      if (t < 43.6) P0(roy, -0.95, 0.35, 0.9, { mouth: "o", ekspresi: "kaget", lean: 0.28, l: [0.66, 0.7, 0.2], r: [-0.66, 0.7, 0.2] }, t);
      else P0(roy, -0.35, 0.95, 0.7, { p: [-0.35, 0.18, 0.95], hipY: 0.45, rx: -0.35, mouth: "grin", ekspresi: "tertawa", lf: [0.18, 0.08, 0.55], rf: [-0.18, 0.08, 0.5], l: [0.6, 0.35, 0.25], r: [-0.6, 0.35, 0.25], head: [-0.18, 0.2, 0] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 50) { // langkah 6 uji karung
      P0(roy, -2.9, -0.7, 0.85, {
        p: [-2.9, 2.31, -0.7], mouth: "open", talk: 1, ekspresi: "tekad",
        l: [0.55, 0.35, 0.42], r: [-0.45, 0.2, 0.4], head: [0.1, 0.3, 0],
      }, t);
      P0(rania, 2.9, 2.6, -0.55, { mouth: "o", ekspresi: "kaget", head: [-0.15, -0.35, 0] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "o", ekspresi: "kaget" }, t);
    } else if (t < 54.5) { // karung juara
      talk(bimo, -3.6, 1.6, 0.7, t, { ekspresi: "tertawa", l: [0.6, 0.8, 0.25], r: [-0.6, 0.8, 0.25] });
      P0(roy, -2.9, -0.7, 0.85, { p: [-2.9, 2.31, -0.7], mouth: "grin", ekspresi: "sombong", l: [0.6, 0.75, 0.2], r: [-0.6, 0.75, 0.2] }, t);
      cheer(rania, 2.9, 2.6, -0.55, t, 0.8);
    } else if (t < 59) { // langkah 7 kincir pengangkat
      talk(roy, 2.7, 2.5, -0.55, t, { ekspresi: "tekad", l: [0.62, 0.68, 0.35], head: [-0.1, -0.25, 0] });
      P0(rania, 2.9, 2.6, -0.55, { mouth: "o", ekspresi: "kaget", head: [-0.2, -0.4, 0] }, t);
      // rania geser agar tidak tembus roy: posisi sebenarnya di bawah
      P0(rania, 1.55, 3.25, -0.35, { mouth: "o", ekspresi: "kaget", head: [-0.2, -0.4, 0] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "o", ekspresi: "kaget", head: [-0.18, 0.4, 0] }, t);
    } else if (t < 63.5) { // rania mau coba, naik tangga
      if (t < 61.6) talk(rania, 1.55, 3.25, -0.35, t, { ekspresi: "jatuhCinta", l: [0.58, 0.62, 0.3] });
      else gerakKe(rania, 1.55, 3.25, -1.4, 1.9, t - 61.6, t, 1.9, { mouth: "grin", ekspresi: "tertawa" });
      P0(roy, -2.9, -0.7, 0.85, { p: [-2.9, 2.31, -0.7], mouth: "grin", ekspresi: "sombong", l: [0.55, 0.4, 0.35] }, t);
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "smile", alis: "curiga" }, t);
    } else if (t < 68) { // langkah 8 naik berdua meluncur
      const royX = pp.x - Math.cos(pp.ry) * 0.0, royZ = pp.z;
      dudukPerahu(roy, pp.x + Math.sin(pp.ry + Math.PI / 2) * -0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * -0.42, pp.ry, t,
        { mouth: "open", talk: t < 66.2 ? 1 : 0, ekspresi: t < 66.2 ? "tekad" : "tertawa" });
      dudukPerahu(rania, pp.x + Math.sin(pp.ry + Math.PI / 2) * 0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * 0.42, pp.ry, t,
        { ekspresi: "tertawa", head: [-0.14, 0.25, 0] });
      void royX; void royZ;
      P0(bimo, -3.6, 1.6, 0.65, { mouth: "o", ekspresi: "kaget", l: [0.58, 0.7, 0.25] }, t);
    } else if (t < 72.5) { // bimo ikut meluncur
      dudukPerahu(roy, pp.x + Math.sin(pp.ry + Math.PI / 2) * -0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * -0.42, pp.ry, t, {});
      dudukPerahu(rania, pp.x + Math.sin(pp.ry + Math.PI / 2) * 0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * 0.42, pp.ry, t, {});
      if (t < 70.4) talk(bimo, -3.6, 1.6, 0.7, t, { ekspresi: "tertawa", l: [0.62, 0.78, 0.3] });
      else {
        const u = clamp((t - 70.4) / 1.8);
        const p = seluncuran.titik(u * u);
        P0(bimo, p.x, p.z, 1.0, {
          p: [p.x, p.y + 0.3, p.z], hipY: 0.5, lean: -0.15, mouth: "grin", ekspresi: "tertawa",
          lf: [0.17, 0.1, 0.5], rf: [-0.17, 0.1, 0.5],
          l: [0.64, 0.82, 0.15], r: [-0.64, 0.82, 0.15], head: [-0.16, 0, 0],
        }, t);
      }
    } else if (t < 77) { // rania tarik ejekan, semua tertawa
      dudukPerahu(roy, pp.x + Math.sin(pp.ry + Math.PI / 2) * -0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * -0.42, pp.ry, t, {});
      dudukPerahu(rania, pp.x + Math.sin(pp.ry + Math.PI / 2) * 0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * 0.42, pp.ry, t,
        { mouth: "open", talk: 1, ekspresi: "maluMerona", l: [0.52, 0.55, 0.35], head: [0.05, 0.3, 0.06] });
      P0(bimo, -1.35, 2.35, 0.6, { p: [-1.35, 0.15, 2.35], hipY: 0.55, mouth: "grin", ekspresi: "tertawa", lf: [0.17, 0.08, 0.5], rf: [-0.17, 0.08, 0.45], l: [0.6, 0.7, 0.2], r: [-0.6, 0.7, 0.2] }, t);
    } else { // penutup grup depan wahana
      talk(roy, -1.55, 3.1, 0.3, t, t >= 81.5 ? { mouth: "grin", ekspresi: "tertawa", talk: 0 } : { ekspresi: "sombong", l: [0.62, 0.72, 0.3] });
      if (t >= 81.5) talk(rania, 1.55, 3.1, -0.3, t, { ekspresi: "jatuhCinta", l: [0.58, 0.6, 0.32] });
      else cheer(rania, 1.55, 3.1, -0.3, t, 0.5);
      cheer(bimo, -3.1, 2.9, 0.45, t, 1.2);
      cheer(sinta, 3.1, 2.9, -0.45, t, 2.0);
    }

    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    const vh = lerp(shot.vh[0], shot.vh[1], ease);
    const lookT = new THREE.Vector3(shot.x, shot.hy - 0.18 * vh, shot.z);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(
      lookT.x + Math.sin(shot.yaw) * jarak + Math.sin(t * 0.6) * 0.012,
      lookT.y + 0.1 + Math.sin(t * 0.8) * 0.008,
      lookT.z + Math.cos(shot.yaw) * jarak,
    );
    if (camShotT0 !== shot.t0 || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0);
      camShotT0 = shot.t0;
    } else {
      const dt = Math.max(0.001, t - camLastT);
      const springV = (cur: THREE.Vector3, vel: THREE.Vector3, tgt: THREE.Vector3, k: number, zeta: number) => {
        const c = 2 * zeta * Math.sqrt(k), sub = 3, h = dt / sub;
        for (let i = 0; i < sub; i++) {
          vel.addScaledVector(tgt.clone().sub(cur), k * h).addScaledVector(vel, -c * h);
          cur.addScaledVector(vel, h);
        }
      };
      springV(camPos, camVelP, posT, 30, 0.86);
      springV(camLook, camVelL, lookT, 42, 0.88);
    }
    camLastT = t;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.3, W / 2, H * 0.5, H * 0.8);
    vg.addColorStop(0, "rgba(255,244,220,0.06)");
    vg.addColorStop(1, "rgba(20,45,85,0.16)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    // watermark kecil Dunia Bloxe di tengah, semi transparan
    c.save();
    c.font = "700 26px Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(10,25,55,0.5)"; c.shadowBlur = 5; c.shadowOffsetY = 1;
    c.fillStyle = "rgba(255,255,255,0.38)";
    c.fillText("Dunia Bloxe", W / 2, H / 2);
    c.restore();
    // subtitle karaoke saja (narasi langkah), kata aktif kuning
    const line = WA_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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

  // audit jarak aman adegan kunci (throw bila tembus)
  validasiJarakAmanAdegan("hook ukur halaman",
    [{ nama: "roy", x: -1.55, z: 2.75 }, { nama: "rania", x: 3.55, z: -2.6 }, { nama: "bimo", x: -3.6, z: 1.6 }, { nama: "sinta", x: 3.35, z: 3.0 }],
    [{ nama: "rumah", x: 0, z: -5.6, lebar: 13, dalam: 0.5 }, { nama: "jemuran", x: 3.9, z: -2.2, lebar: 3.1, dalam: 0.3 }],
    [{ a: "rania", b: "jemuran", alasan: "Rania di balik jemuran mengejek" }]);
  validasiJarakAmanAdegan("tambal kolam",
    [{ nama: "roy", x: 1.75, z: 2.5 }, { nama: "rania", x: 3.55, z: -1.15 }, { nama: "bimo", x: -3.6, z: 1.6 }, { nama: "sinta", x: 3.35, z: 3.0 }],
    [{ nama: "kolam karet", x: 0.2, z: 0.9, lebar: 4.3, dalam: 4.3 }, { nama: "jemuran", x: 3.9, z: -2.2, lebar: 3.1, dalam: 0.3 }],
    [{ a: "roy", b: "kolam karet", alasan: "Roy menambal dinding kolam dari luar, tangan di permukaan tambal" },
     { a: "rania", b: "jemuran", alasan: "Rania di depan jemuran" }]);
  validasiJarakAmanAdegan("kayuh pompa sepeda",
    [{ nama: "roy", x: 2.55, z: 1.95 }, { nama: "rania", x: 3.55, z: -1.15 }, { nama: "bimo", x: -3.6, z: 1.6 }, { nama: "sinta", x: 3.35, z: 3.0 }],
    [{ nama: "kolam karet", x: 0.2, z: 0.9, lebar: 4.3, dalam: 4.3 }, { nama: "kincir sepeda", x: 2.9, z: 1.6, lebar: 2.6, dalam: 1.4 }],
    [{ a: "roy", b: "kincir sepeda", alasan: "Roy duduk sadel mengayuh pedal, tangan di stang" },
     { a: "sinta", b: "kincir sepeda", alasan: "Sinta penonton di samping kincir" }]);
  validasiJarakAmanAdegan("perahu berdua meluncur",
    [{ nama: "roy", x: -0.1, z: 0.75 }, { nama: "rania", x: 0.72, z: 1.28 }, { nama: "bimo", x: -3.6, z: 1.6 }, { nama: "sinta", x: 3.35, z: 3.0 }],
    [{ nama: "kolam karet", x: 0.2, z: 0.9, lebar: 4.3, dalam: 4.3 }],
    [{ a: "roy", b: "rania", min: 0.8, alasan: "duduk berdua di bangku perahu terpisah, kepala tidak saling masuk" },
     { a: "roy", b: "kolam karet", alasan: "perahu mengapung di kolam" },
     { a: "rania", b: "kolam karet", alasan: "perahu mengapung di kolam" }]);
  validasiJarakAmanAdegan("penutup grup wahana",
    [{ nama: "roy", x: -1.55, z: 3.1 }, { nama: "rania", x: 1.55, z: 3.1 }, { nama: "bimo", x: -3.1, z: 2.9 }, { nama: "sinta", x: 3.1, z: 2.9 }],
    [{ nama: "kolam karet", x: 0.2, z: 0.9, lebar: 4.3, dalam: 4.3 }]);
  validasiTanganKontak("tangan roy menekan tambal kolam", [1.5, 0.72, 2.28], [1.55, 0.45, 2.25], 0.3);
  validasiTanganKontak("tangan roy pegangan perahu", [0.45, 1.05, 1.55], [0.35, 0.95, 1.75], 0.22);
  validasiTanganKontak("tangan rania pegangan perahu", [1.15, 1.05, 1.15], [1.05, 0.95, 1.0], 0.22);

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: WA_LINES };
}
