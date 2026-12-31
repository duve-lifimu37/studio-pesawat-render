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
// Revisi nine 2026-12-31: KOLAM BESAR diameter 6,6 memenuhi
// halaman (penonton puas), seluncuran TINGGI menara 4,6,
// kamera DRONE dari atas mengikuti karung/perahu/Bimo
// meluncur ke bawah splash. Utamakan penonton puas, jangan
// tanggung. Drone hanya adegan meluncur/kolam; dialog tetap
// zoom berani wajah utuh.
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { validasiJarakAmanAdegan, validasiTanganKontak, validasiJalurMeluncur } from "./jarak-aman";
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
    const paving = mesh(new THREE.PlaneGeometry(17, 12), mat("#e6d9bd", 0.92), 0, 0.0, 0.6, halaman, false);
    paving.rotation.x = -Math.PI / 2;
    for (let i = -8; i <= 8; i++) box(0.06, 0.012, 12, mat("#c9b896", 0.9), i * 1.0, 0.006, 0.6, halaman);
    // rumah belakang
    const rumah = new THREE.Group(); rumah.position.set(0, 0, -7.0); halaman.add(rumah);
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
    [[-7.6, -5.2, 1.5], [8.2, -5.0, 1.65], [-8.6, 3.2, 1.4], [9.0, 3.6, 1.55]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 5); p.position.set(x, 0, z); halaman.add(p);
    });
    // pagar samping
    [-7.8, 7.8].forEach((x) => {
      for (let i = 0; i < 10; i++) box(0.09, 1.15, 0.09, mat("#5c8a6a", 0.8), x, 0.58, -5.4 + i * 1.25, halaman);
      box(0.07, 0.09, 11.4, mat("#5c8a6a", 0.8), x, 1.05, 0.15, halaman);
      box(0.07, 0.09, 11.4, mat("#5c8a6a", 0.8), x, 0.45, 0.15, halaman);
    });
  }
  // jemuran tetangga kanan (Rania/Bimo muncul dari baliknya)
  const jemuran = new THREE.Group(); jemuran.position.set(5.6, 0, -3.4); scene.add(jemuran);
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
  const kolam = makeKolamKaret(3.3); // BESAR diameter 6,6 penonton puas
  kolam.group.position.set(0.4, 0, 1.1); scene.add(kolam.group);
  const menara = makeMenaraSeluncuran(4.6); // TINGGI
  menara.scale.set(1.35, 1, 1.35);
  menara.position.set(-4.4, 0, -1.6); scene.add(menara);
  const seluncuran = makeSeluncuranAir([-3.55, 4.68, -1.55], [0.1, 0.62, 1.05]);
  scene.add(seluncuran.group);
  const kincirSepeda = makeKincirSepeda();
  kincirSepeda.group.position.set(5.3, 0, 3.4);
  kincirSepeda.group.rotation.y = -0.5;
  scene.add(kincirSepeda.group);
  const perahu = makePerahuKaret(); scene.add(perahu);
  const karung = makeKarungUji(); scene.add(karung);
  const ember = makeEmberBesar(); ember.position.set(3.6, 0, 4.9); scene.add(ember);
  const meteran = makeMeteran(3.4);
  meteran.position.set(-3.4, 0.02, 4.6); meteran.rotation.y = -0.25; scene.add(meteran);
  const keran = makeKeranPipa(); keran.position.set(-6.2, 0, -6.3); scene.add(keran);
  const selangAwal = makeSelang([[-6.2, 0.8, -6.0], [-4.8, 0.25, -3.6], [-3.0, 0.18, -0.8], [-2.4, 0.55, 0.4]]);
  scene.add(selangAwal);
  const selangAtas = makeSelang([[-6.2, 0.8, -6.0], [-5.6, 2.2, -4.2], [-4.9, 4.2, -2.6], [-3.8, 5.05, -1.7]]);
  scene.add(selangAtas);
  const selangMuncrat = makeSelang([[-6.2, 0.8, -6.0], [-2.5, 0.3, -3.2], [1.6, 1.0, -3.0], [4.3, 1.9, -3.3]]);
  scene.add(selangMuncrat);
  // tali pengangkat perahu dari kincir ke menara (muncul langkah 7)
  const tali = tube([[5.5, 1.9, 2.2], [0.8, 5.6, 0.2], [-4.1, 5.55, -1.6]], 0.028, mat("#8a5a34", 0.8), scene, 24);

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
    { nama: "roy", id: 1, motif: 2, outfit: "green" },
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

  // posisi perahu sepanjang film — ANTI-TEMBUS MELUNCUR
  // (nine 2026-12-31 "pas mau meluncur masih tembus"):
  // dulu perahu LOMPAT 0,6 m dari platform (-4,15) ke awal
  // ramp (-3,55) di t=65,8 menembus pagar/platform, lebar
  // perahu 2,04 > lebar seluncuran 0,92 menembus dinding
  // samping, dan jatuh lompat di akhir ramp. Sekarang:
  // seluncuran dilebarkan 2,05, perahu skala 0,92 (setengah
  // lebar 0,94 < dinding samping 1,06), dasar perahu
  // menempel permukaan ramp, posisi berkesinambungan
  // platform -> awal ramp -> meluncur -> mengapung.
  const PERAHU_PLATFORM = { x: -3.85, y: 4.64, z: -1.58, ry: 0.95 };
  const posPerahu = (t: number): { x: number; y: number; z: number; ry: number } => {
    if (t < 54.5) return { x: 5.0, y: 0.02, z: 5.1, ry: -0.4 };            // di samping kolam
    if (t < 59) { const u = smooth(clamp((t - 56.5) / 2.5));              // diangkat kincir ke menara
      return { x: lerp(5.0, PERAHU_PLATFORM.x, u), y: lerp(0.02, PERAHU_PLATFORM.y, u) + Math.sin(u * Math.PI) * 0.7, z: lerp(5.1, PERAHU_PLATFORM.z, u), ry: lerp(-0.4, PERAHU_PLATFORM.ry, u) }; }
    if (t < 63.5) return { ...PERAHU_PLATFORM, y: PERAHU_PLATFORM.y + Math.sin(t * 2.4) * 0.015 }; // dasar di platform (atas platform 4,66)
    if (t < 65.8) { const u = smooth(clamp((t - 63.5) / 2.3));            // didorong pelan platform -> awal ramp, tanpa lompat
      const a = seluncuran.titik(0);
      return { x: lerp(PERAHU_PLATFORM.x, a.x, u), y: lerp(PERAHU_PLATFORM.y, a.y + 0.03, u), z: lerp(PERAHU_PLATFORM.z, a.z, u), ry: PERAHU_PLATFORM.ry }; }
    if (t < 67.7) { const u = clamp((t - 65.8) / 1.9); const e = u * u;   // meluncur, dasar menempel ramp
      const p = seluncuran.titik(e);
      return { x: p.x, y: p.y + 0.03, z: p.z, ry: 0.95 - e * 0.3 }; }
    if (t < 68.6) { const u = smooth(clamp((t - 67.7) / 0.9));            // akhir ramp -> mengapung, tanpa jatuh lompat
      const a = seluncuran.titik(1);
      return { x: lerp(a.x, 0.55, u), y: lerp(a.y + 0.03, 0.38, u), z: lerp(a.z, 1.25, u), ry: lerp(0.65, 0.65, u) }; }
    const apung = Math.sin(t * 2.1) * 0.035;                              // mengapung di kolam
    return { x: 0.55, y: 0.38 + apung, z: 1.25, ry: 0.65 + Math.sin(t * 0.8) * 0.05 };
  };

  // ===== KAMERA: pembicara penuh wajah utuh + insert aksi =====
  interface Shot { t0: number; t1: number; x: number; hy: number; z: number; vh: [number, number]; yaw: number; siapa: string; drone?: "karung" | "perahu" | "bimo" | "kolam" }
  const K = 1.99;
  const SHOTS: Shot[] = [
    { t0: 0, t1: 2.2, x: -2.2, hy: 2.2, z: 3.6, vh: [6.2, 5.8], yaw: 0.15, siapa: "hook halaman luas meteran" },
    { t0: 2.2, t1: 5, x: -2.6, hy: K, z: 5.2, vh: [2.55, 2.35], yaw: 0.25, siapa: "roy langkah satu ukur" },
    { t0: 5, t1: 7.6, x: 5.3, hy: K, z: -2.2, vh: [2.55, 2.38], yaw: -0.3, siapa: "rania mengejek dari jemuran" },
    { t0: 7.6, t1: 9.5, x: 0.4, hy: 1.6, z: 1.1, vh: [7.6, 7.0], yaw: 0.05, siapa: "DRONE KOLAM BESAR pop-in memenuhi halaman", drone: "kolam" },
    { t0: 9.5, t1: 12.2, x: -3.4, hy: K, z: 3.6, vh: [2.55, 2.35], yaw: 0.3, siapa: "roy langkah dua pasang kolam" },
    { t0: 12.2, t1: 14, x: 0.4, hy: 1.4, z: 1.1, vh: [7.2, 6.7], yaw: -0.1, siapa: "DRONE air isi kolam besar selang", drone: "kolam" },
    { t0: 14, t1: 16.6, x: -5.6, hy: K, z: 2.2, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo bocor air mancur" },
    { t0: 16.6, t1: 18.5, x: 2.78, hy: 1.0, z: 3.48, vh: [4.2, 3.9], yaw: 0.6, siapa: "bocor muncrat dekat" },
    { t0: 18.5, t1: 21.2, x: 3.6, hy: 1.6, z: 4.4, vh: [2.7, 2.5], yaw: 0.55, siapa: "roy langkah tiga tambal" },
    { t0: 21.2, t1: 23, x: 2.78, hy: 0.95, z: 3.48, vh: [3.8, 3.5], yaw: 0.6, siapa: "tambal ditekan rapat" },
    { t0: 23, t1: 25.6, x: 5.3, hy: K, z: -2.2, vh: [2.55, 2.38], yaw: -0.3, siapa: "rania pompa sepeda serius" },
    { t0: 25.6, t1: 27.5, x: 5.3, hy: 1.7, z: 3.6, vh: [5.2, 4.9], yaw: -0.35, siapa: "sepeda bekas pop-in" },
    { t0: 27.5, t1: 30.2, x: 5.5, hy: 1.9, z: 3.6, vh: [2.75, 2.55], yaw: -0.4, siapa: "roy langkah empat kayuh pompa" },
    { t0: 30.2, t1: 32, x: 2.2, hy: 1.6, z: 0.2, vh: [7.4, 6.9], yaw: 0.15, siapa: "air naik kolam besar muncrat" },
    { t0: 32, t1: 34.6, x: 5.7, hy: K, z: -2.4, vh: [2.6, 2.42], yaw: 0.45, siapa: "bimo muncrat jemuranku" },
    { t0: 34.6, t1: 36.5, x: 5.6, hy: 1.8, z: -3.4, vh: [5.0, 4.7], yaw: -0.15, siapa: "jemuran basah muncrat" },
    { t0: 36.5, t1: 39.2, x: -3.2, hy: K, z: 3.4, vh: [2.55, 2.35], yaw: 0.35, siapa: "roy langkah lima belokkan selang" },
    { t0: 39.2, t1: 41, x: -2.6, hy: 3.2, z: -0.4, vh: [7.8, 7.3], yaw: 0.3, siapa: "MENARA TINGGI seluncuran air mengalir" },
    { t0: 41, t1: 43.6, x: 4.6, hy: K, z: 5.4, vh: [2.55, 2.38], yaw: -0.35, siapa: "rania licin hati-hati" },
    { t0: 43.6, t1: 45.5, x: -0.6, hy: 1.7, z: 0.6, vh: [6.4, 6.0], yaw: 0.35, siapa: "roy kepleset aman di kolam besar" },
    { t0: 45.5, t1: 48.2, x: -4.4, hy: 5.9, z: -1.6, vh: [3.1, 2.9], yaw: 0.4, siapa: "roy langkah enam uji karung di menara tinggi" },
    { t0: 48.2, t1: 50, x: 0, hy: 2, z: 0, vh: [8, 7], yaw: 0.3, siapa: "DRONE karung meluncur dari atas", drone: "karung" },
    { t0: 50, t1: 52.4, x: -5.6, hy: K, z: 2.2, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo karung juara" },
    { t0: 52.4, t1: 54.5, x: 0.4, hy: 1.5, z: 1.1, vh: [8, 7], yaw: 0.05, siapa: "DRONE kolam besar splash sorak", drone: "kolam" },
    { t0: 54.5, t1: 57.4, x: 3.9, hy: K, z: 5.2, vh: [2.6, 2.42], yaw: -0.2, siapa: "roy langkah tujuh kincir sepeda" },
    { t0: 57.4, t1: 59, x: 0.2, hy: 3.0, z: 0.8, vh: [8.4, 7.9], yaw: 0.1, siapa: "perahu diangkat kincir ke menara tinggi" },
    { t0: 59, t1: 61.6, x: 2.7, hy: K, z: 5.3, vh: [2.55, 2.38], yaw: -0.2, siapa: "rania perahu naik mau coba" },
    { t0: 61.6, t1: 63.5, x: -4.15, hy: 5.8, z: -1.6, vh: [5.6, 5.2], yaw: 0.4, siapa: "perahu di atas menara tinggi" },
    { t0: 63.5, t1: 66.2, x: -4.15, hy: 6.1, z: -1.6, vh: [3.7, 3.5], yaw: 0.45, siapa: "roy langkah delapan naik berdua" },
    { t0: 66.2, t1: 68, x: 0, hy: 2, z: 0, vh: [8, 7], yaw: 0.3, siapa: "DRONE perahu meluncur dari atas splash", drone: "perahu" },
    { t0: 68, t1: 70.4, x: -5.6, hy: K, z: 2.2, vh: [2.55, 2.38], yaw: 0.4, siapa: "bimo aku juga mau" },
    { t0: 70.4, t1: 72.5, x: 0, hy: 2, z: 0, vh: [8, 7], yaw: 0.3, siapa: "DRONE bimo meluncur dari atas", drone: "bimo" },
    { t0: 72.5, t1: 75.2, x: 1.35, hy: 1.8, z: 1.7, vh: [2.85, 2.65], yaw: -0.2, siapa: "rania seru tarik ejekan" },
    { t0: 75.2, t1: 77, x: 0.4, hy: 1.6, z: 1.1, vh: [8, 7], yaw: 0.05, siapa: "DRONE semua tertawa kolam besar", drone: "kolam" },
    { t0: 77, t1: 79.6, x: -2.2, hy: K, z: 5.6, vh: [2.55, 2.35], yaw: 0.25, siapa: "roy wahana resmi dibuka" },
    { t0: 79.6, t1: 81.5, x: 0, hy: 2.4, z: 3.2, vh: [8.6, 8.1], yaw: 0.05, siapa: "grup pose depan wahana besar" },
    { t0: 81.5, t1: 84.4, x: 1.8, hy: K, z: 5.6, vh: [2.55, 2.35], yaw: -0.25, siapa: "rania besok tutorial apa lagi" },
    { t0: 84.4, t1: 88.01, x: 0, hy: 2.4, z: 3.2, vh: [8.6, 8.1], yaw: 0.05, siapa: "penutup sorak loop hook" },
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
    { const ms = t >= 36.5 ? skalaPopIn(t, 36.5) : 1; menara.scale.set(1.35 * ms, ms, 1.35 * ms); }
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
    perahu.scale.setScalar(0.92); // setengah lebar 0,94 muat di seluncuran lebar 2,05
    perahu.rotation.set(Math.sin(t * 2.1) * 0.02, pp.ry, Math.cos(t * 1.8) * 0.025);
    // karung uji meluncur langkah 6
    if (t >= 45.5 && t < 54.5) {
      karung.visible = true;
      const u = clamp((t - 48.2) / 1.7);
      const p = seluncuran.titik(u * u);
      karung.position.set(t < 48.2 ? -3.55 : p.x, (t < 48.2 ? 4.72 : p.y + 0.04), t < 48.2 ? -1.55 : p.z); // dasar karung menempel ramp
      karung.rotation.z = u * 2.2;
    } else karung.visible = false;
    // jemuran basah setelah muncrat
    bajuJemur.forEach((b, i) => {
      b.rotation.x = Math.sin(t * 1.7 + i) * 0.05;
      (b.material as THREE.MeshStandardMaterial).roughness = t >= 32 ? 0.35 : 0.85;
    });
    // partikel air per masalah/langkah
    if (t >= 12.2 && t < 14) setPartikel(percik(t, [-2.4, 0.6, 0.4], [0.8, 0.75, 0.5], 1.4));       // isi kolam
    else if (t >= 14 && t < 19.5) setPartikel(percik(t, [2.78, 0.5, 3.48], [0.55, 1.4, 0.75], 1.8)); // bocor muncrat
    else if (t >= 30.2 && t < 36.5) setPartikel(percik(t, [4.3, 1.95, -3.3], [0.85, 0.9, -0.25], 2.2)); // muncrat jemuran
    else if (t >= 39.2 && t < 45.5) setPartikel(percik(t, [-3.7, 5.0, -1.65], [0.95, -0.35, 0.65], 3.6)); // aliran seluncuran
    else if ((t >= 49.6 && t < 54.5) || (t >= 67.4 && t < 72.5) || (t >= 71.6 && t < 75.2))
      setPartikel(percik(t, [0.4, 0.65, 1.15], [0.15, 1.5, 0.2], 1.9));                                  // splash kolam
    else if (t >= 75.2) setPartikel(percik(t, [-3.7, 5.0, -1.65], [0.95, -0.35, 0.65], 3.6));
    else setPartikel(() => null);

    // ===== AKTOR per langkah =====
    // Sinta penonton bawa ember/handuk di kanan depan
    if (t < 63.5) P0(sinta, 6.4, 4.6, -0.55, { mouth: t >= 50 ? "grin" : "smile", ekspresi: t >= 50 ? "tertawa" : undefined, l: [0.46, 0.18, 0.3], r: [-0.44, 0.05, 0.18], head: [0, -0.3 + Math.sin(t * 0.9) * 0.12, 0] }, t);
    else cheer(sinta, 6.4, 4.6, -0.55, t, 1.5);

    if (t < 5) { // langkah 1 ukur
      if (t < 2.2) gerakKe(roy, -5.2, 5.4, -2.6, 5.2, t, t, 2.2, { mouth: "grin", ekspresi: "sombong", l: [0.5, 0.25, 0.4] });
      else talk(roy, -2.6, 5.2, 0.3, t, { ekspresi: "sombong", l: [0.62, 0.5, 0.35], r: [-0.3, -0.25, 0.45], lean: 0.12 });
      P0(rania, 5.3, -4.3, -0.5, { mouth: "smile" }, t); // di balik jemuran
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile", head: [0, 0.35, 0] }, t);
    } else if (t < 9.5) { // rania mengejek, kolam pop-in
      talk(rania, 5.3, -2.2, -0.45, t, { ekspresi: "sombong", alis: "curiga", hidung: "kerut", l: [0.34, 0.34, 0.3], r: [-0.34, 0.34, 0.3], head: [0.05, -0.25, 0.09] });
      P0(roy, -2.6, 5.2, 0.55, { mouth: "o", alis: "kaget", head: [0, 0.55, 0] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 14) { // langkah 2 pasang kolam isi air
      talk(roy, -3.4, 3.6, 0.45, t, { ekspresi: "tekad", l: [0.58, 0.32, 0.42], r: [-0.5, 0.18, 0.4] });
      P0(rania, 5.3, -2.2, -0.45, { mouth: "smile", alis: "curiga", head: [0, -0.3, 0] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile" }, t);
    } else if (t < 18.5) { // bocor!
      talk(bimo, -5.6, 2.2, 0.7, t, { ekspresi: "tertawa", l: [0.66, 0.62, 0.35], head: [-0.1, 0.2, 0] });
      P0(roy, 3.6, 4.4, 0.9, { mouth: "o", ekspresi: "kaget", alis: "kaget", lean: 0.22, l: [0.5, 0.3, 0.45], r: [-0.5, 0.3, 0.45], head: [0.25, -0.3, 0] }, t);
      P0(rania, 5.3, -2.2, -0.45, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 23) { // langkah 3 tambal
      talk(roy, 3.6, 4.4, 0.75, t, { ekspresi: "tekad", lean: 0.3, hipY: 0.78, l: [0.42, -0.18, 0.5], r: [-0.2, -0.22, 0.52], head: [0.32, -0.15, 0] });
      P0(rania, 5.3, -2.2, -0.45, { mouth: "smile", alis: "curiga" }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile" }, t);
    } else if (t < 27.5) { // rania pompa sepeda?
      talk(rania, 5.3, -2.2, -0.45, t, { ekspresi: "kaget", alis: "curiga", head: [0.08, -0.3, 0.12] });
      P0(roy, 4.0, 5.0, -0.5, { mouth: "grin", ekspresi: "sombong", l: [0.55, 0.55, 0.3] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 32) { // langkah 4 kayuh pompa sepeda
      const pedalA = t * 3.4;
      P0(roy, 5.5, 3.6, -0.55, {
        p: [5.5, 0.42, 3.6], hipY: 0.62, lean: 0.16,
        mouth: "open", talk: 1, ekspresi: "tekad", alis: "marah", hidung: "kembang",
        lf: [0.2, 0.08 + Math.sin(pedalA) * 0.17, 0.3 + Math.cos(pedalA) * 0.2],
        rf: [-0.2, 0.08 - Math.sin(pedalA) * 0.17, 0.3 - Math.cos(pedalA) * 0.2],
        l: [0.48, 0.42, 0.48], r: [-0.48, 0.42, 0.48],
        head: [0.12 + Math.sin(pedalA * 0.5) * 0.04, -0.2, 0],
      }, t);
      P0(rania, 5.3, -2.2, -0.45, { mouth: "o", ekspresi: "kaget" }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile" }, t);
    } else if (t < 36.5) { // muncrat jemuran!
      talk(bimo, 5.7, -2.4, -0.3, t, { ekspresi: "kaget", alis: "kaget", l: [0.6, 0.8, 0.25], r: [-0.6, 0.8, 0.25], head: [-0.15, -0.2, 0] });
      P0(roy, 5.5, 3.6, -0.55, { p: [5.5, 0.42, 3.6], hipY: 0.62, mouth: "o", ekspresi: "gugupBerkeringat", l: [0.48, 0.42, 0.48], r: [-0.48, 0.42, 0.48], lf: [0.2, 0.1, 0.42], rf: [-0.2, 0.1, 0.42] }, t);
      P0(rania, 4.2, -2.2, -0.6, { mouth: "o", ekspresi: "kaget", head: [0, -0.4, 0] }, t);
    } else if (t < 41) { // langkah 5 belokkan selang
      talk(roy, -3.2, 3.4, 0.5, t, { ekspresi: "tekad", l: [0.62, 0.72, 0.35], r: [-0.42, 0.3, 0.4], head: [-0.12, 0.25, 0] });
      P0(rania, 4.6, 5.4, -0.55, { mouth: "smile", alis: "curiga" }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile" }, t);
    } else if (t < 45.5) { // licin, roy kepleset aman
      talk(rania, 4.6, 5.4, -0.55, t, { ekspresi: "kaget", alis: "kaget", l: [0.55, 0.65, 0.3] });
      if (t < 43.6) P0(roy, -0.95, 0.35, 0.9, { mouth: "o", ekspresi: "kaget", lean: 0.28, l: [0.66, 0.7, 0.2], r: [-0.66, 0.7, 0.2] }, t);
      else P0(roy, -0.35, 0.95, 0.7, { p: [-0.35, 0.18, 0.95], hipY: 0.45, rx: -0.35, mouth: "grin", ekspresi: "tertawa", lf: [0.18, 0.08, 0.55], rf: [-0.18, 0.08, 0.5], l: [0.6, 0.35, 0.25], r: [-0.6, 0.35, 0.25], head: [-0.18, 0.2, 0] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "grin", ekspresi: "tertawa" }, t);
    } else if (t < 50) { // langkah 6 uji karung
      P0(roy, -4.4, -1.6, 0.85, {
        p: [-4.4, 4.66, -1.6], mouth: "open", talk: 1, ekspresi: "tekad",
        l: [0.55, 0.35, 0.42], r: [-0.45, 0.2, 0.4], head: [0.1, 0.3, 0],
      }, t);
      P0(rania, 4.6, 5.4, -0.55, { mouth: "o", ekspresi: "kaget", head: [-0.15, -0.35, 0] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "o", ekspresi: "kaget" }, t);
    } else if (t < 54.5) { // karung juara
      talk(bimo, -5.6, 2.2, 0.7, t, { ekspresi: "tertawa", l: [0.6, 0.8, 0.25], r: [-0.6, 0.8, 0.25] });
      P0(roy, -4.4, -1.6, 0.85, { p: [-4.4, 4.66, -1.6], mouth: "grin", ekspresi: "sombong", l: [0.6, 0.75, 0.2], r: [-0.6, 0.75, 0.2] }, t);
      cheer(rania, 4.6, 5.4, -0.55, t, 0.8);
    } else if (t < 59) { // langkah 7 kincir pengangkat
      talk(roy, 3.9, 5.2, -0.35, t, { ekspresi: "tekad", l: [0.62, 0.68, 0.35], head: [-0.1, -0.25, 0] });
      P0(rania, 4.6, 5.4, -0.55, { mouth: "o", ekspresi: "kaget", head: [-0.2, -0.4, 0] }, t);
      // rania geser agar tidak tembus roy: posisi sebenarnya di bawah
      P0(rania, 2.7, 5.3, -0.35, { mouth: "o", ekspresi: "kaget", head: [-0.2, -0.4, 0] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "o", ekspresi: "kaget", head: [-0.18, 0.4, 0] }, t);
    } else if (t < 63.5) { // rania mau coba, naik tangga
      if (t < 61.6) talk(rania, 2.7, 5.3, -0.35, t, { ekspresi: "jatuhCinta", l: [0.58, 0.62, 0.3] });
      else gerakKe(rania, 2.7, 5.3, -2.8, 3.8, t - 61.6, t, 1.9, { mouth: "grin", ekspresi: "tertawa" });
      P0(roy, -4.4, -1.6, 0.85, { p: [-4.4, 4.66, -1.6], mouth: "grin", ekspresi: "sombong", l: [0.55, 0.4, 0.35] }, t);
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "smile", alis: "curiga" }, t);
    } else if (t < 68) { // langkah 8 naik berdua meluncur
      const royX = pp.x - Math.cos(pp.ry) * 0.0, royZ = pp.z;
      dudukPerahu(roy, pp.x + Math.sin(pp.ry + Math.PI / 2) * -0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * -0.42, pp.ry, t,
        { mouth: "open", talk: t < 66.2 ? 1 : 0, ekspresi: t < 66.2 ? "tekad" : "tertawa" });
      dudukPerahu(rania, pp.x + Math.sin(pp.ry + Math.PI / 2) * 0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * 0.42, pp.ry, t,
        { ekspresi: "tertawa", head: [-0.14, 0.25, 0] });
      void royX; void royZ;
      P0(bimo, -5.6, 2.2, 0.65, { mouth: "o", ekspresi: "kaget", l: [0.58, 0.7, 0.25] }, t);
    } else if (t < 72.5) { // bimo ikut meluncur
      dudukPerahu(roy, pp.x + Math.sin(pp.ry + Math.PI / 2) * -0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * -0.42, pp.ry, t, {});
      dudukPerahu(rania, pp.x + Math.sin(pp.ry + Math.PI / 2) * 0.42, pp.y + 0.42, pp.z + Math.cos(pp.ry + Math.PI / 2) * 0.42, pp.ry, t, {});
      if (t < 70.4) talk(bimo, -5.6, 2.2, 0.7, t, { ekspresi: "tertawa", l: [0.62, 0.78, 0.3] });
      else {
        const u = clamp((t - 70.4) / 1.8);
        const p = seluncuran.titik(u * u);
        P0(bimo, p.x, p.z, 1.0, {
          p: [p.x, p.y + 0.02, p.z], hipY: 0.5, // kaki menempel permukaan ramp, tidak tembus/melayang lean: -0.15, mouth: "grin", ekspresi: "tertawa",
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
      talk(roy, -2.2, 5.6, 0.3, t, t >= 81.5 ? { mouth: "grin", ekspresi: "tertawa", talk: 0 } : { ekspresi: "sombong", l: [0.62, 0.72, 0.3] });
      if (t >= 81.5) talk(rania, 1.8, 5.6, -0.3, t, { ekspresi: "jatuhCinta", l: [0.58, 0.6, 0.32] });
      else cheer(rania, 1.8, 5.6, -0.3, t, 0.5);
      cheer(bimo, -4.2, 5.4, 0.45, t, 1.2);
      cheer(sinta, 4.4, 5.4, -0.45, t, 2.0);
    }

    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    const vh = lerp(shot.vh[0], shot.vh[1], ease);
    let lookT = new THREE.Vector3(shot.x, shot.hy - 0.18 * vh, shot.z);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    let posT = new THREE.Vector3(
      lookT.x + Math.sin(shot.yaw) * jarak + Math.sin(t * 0.6) * 0.012,
      lookT.y + 0.1 + Math.sin(t * 0.8) * 0.008,
      lookT.z + Math.cos(shot.yaw) * jarak,
    );
    if (!shot.drone && vh > 6) posT.y += (vh - 6) * 1.5; // establishing tinggi, kolam besar terlihat
    if (shot.drone) {
      // KAMERA DRONE: sorot dari atas, ikuti meluncur ke bawah
      let target: THREE.Vector3;
      if (shot.drone === "kolam") target = new THREE.Vector3(0.4, 0.6, 1.1);
      else {
        const u0 = shot.drone === "karung" ? clamp((t - 48.2) / 1.7)
          : shot.drone === "perahu" ? clamp((t - 65.8) / 1.9) : clamp((t - 70.4) / 1.8);
        target = seluncuran.titik(u0 * u0).clone(); target.y += 0.35;
      }
      const turun = shot.drone === "kolam" ? ease : clamp((t - shot.t0) / (shot.t1 - shot.t0));
      lookT = target;
      posT = new THREE.Vector3(
        target.x + 5.2 - turun * 1.2,
        target.y + 11.5 - turun * 3.4,
        target.z + 9.5 - turun * 2.0,
      );
    }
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
    // watermark DUNIA BLOXE kecil di tengah, JELAS terlihat (nine
    // 2026-12-31 "watermark DUNIA BLOXE mana"): alpha 0,62, 32px,
    // outline+shadow gelap kuat supaya terbaca di latar terang kolam,
    // tetap kecil semi transparan tidak mengganggu wajah/subtitle.
    c.save();
    c.font = "800 32px Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(8,20,45,0.85)"; c.shadowBlur = 6; c.shadowOffsetY = 2;
    c.lineJoin = "round"; c.lineWidth = 5;
    c.strokeStyle = "rgba(8,20,45,0.55)";
    c.strokeText("Dunia Bloxe", W / 2, H / 2);
    c.fillStyle = "rgba(255,255,255,0.62)";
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
    [{ nama: "roy", x: -2.6, z: 5.2 }, { nama: "rania", x: 5.3, z: -4.3 }, { nama: "bimo", x: -5.6, z: 2.2 }, { nama: "sinta", x: 6.4, z: 4.6 }],
    [{ nama: "rumah", x: 0, z: -7.0, lebar: 13, dalam: 0.5 }, { nama: "jemuran", x: 5.6, z: -3.4, lebar: 3.1, dalam: 0.3 }],
    [{ a: "rania", b: "jemuran", alasan: "Rania di balik jemuran mengejek" }]);
  validasiJarakAmanAdegan("tambal kolam",
    [{ nama: "roy", x: 3.6, z: 4.4 }, { nama: "rania", x: 5.3, z: -2.2 }, { nama: "bimo", x: -5.6, z: 2.2 }, { nama: "sinta", x: 6.4, z: 4.6 }],
    [{ nama: "kolam karet", x: 0.4, z: 1.1, lebar: 6.9, dalam: 6.9 }, { nama: "jemuran", x: 5.6, z: -3.4, lebar: 3.1, dalam: 0.3 }],
    [{ a: "roy", b: "kolam karet", alasan: "Roy menambal dinding kolam dari luar, tangan di permukaan tambal" },
     { a: "rania", b: "jemuran", alasan: "Rania di depan jemuran" }]);
  validasiJarakAmanAdegan("kayuh pompa sepeda",
    [{ nama: "roy", x: 5.5, z: 3.6 }, { nama: "rania", x: 5.3, z: -2.2 }, { nama: "bimo", x: -5.6, z: 2.2 }, { nama: "sinta", x: 6.4, z: 4.6 }],
    [{ nama: "kolam karet", x: 0.4, z: 1.1, lebar: 6.9, dalam: 6.9 }, { nama: "kincir sepeda", x: 5.9, z: 3.2, lebar: 2.4, dalam: 1.8 }],
    [{ a: "roy", b: "kincir sepeda", alasan: "Roy duduk sadel mengayuh pedal, tangan di stang" },
     { a: "sinta", b: "kincir sepeda", alasan: "Sinta penonton di samping kincir" }]);
  validasiJarakAmanAdegan("perahu berdua meluncur",
    [{ nama: "roy", x: -0.05, z: 0.95 }, { nama: "rania", x: 0.92, z: 1.5 }, { nama: "bimo", x: -5.6, z: 2.2 }, { nama: "sinta", x: 6.4, z: 4.6 }],
    [{ nama: "kolam karet", x: 0.4, z: 1.1, lebar: 6.9, dalam: 6.9 }],
    [{ a: "roy", b: "rania", min: 0.8, alasan: "duduk berdua di bangku perahu terpisah, kepala tidak saling masuk" },
     { a: "roy", b: "kolam karet", alasan: "perahu mengapung di kolam" },
     { a: "rania", b: "kolam karet", alasan: "perahu mengapung di kolam" }]);
  validasiJarakAmanAdegan("penutup grup wahana",
    [{ nama: "roy", x: -2.2, z: 5.6 }, { nama: "rania", x: 1.8, z: 5.6 }, { nama: "bimo", x: -4.2, z: 5.4 }, { nama: "sinta", x: 4.4, z: 5.4 }],
    [{ nama: "kolam karet", x: 0.4, z: 1.1, lebar: 6.9, dalam: 6.9 }]);
  // validasi jalur meluncur anti-tembus (platform->ramp->air)
  {
    const sampelPerahu = [];
    for (let tt = 63.5; tt <= 68.6; tt += 1 / 30) {
      const pp2 = posPerahu(tt);
      const diRamp = tt >= 65.8 && tt < 67.7;
      const u2 = clamp((tt - 65.8) / 1.9);
      sampelPerahu.push({ t: tt, x: pp2.x, y: pp2.y, z: pp2.z,
        dasarY: pp2.y + 0.018, rampY: diRamp ? seluncuran.titik(u2 * u2).y + 0.045 : null });
    }
    validasiJalurMeluncur("perahu berdua meluncur", sampelPerahu, 0.94, 1.06);
    const sampelKarung = [];
    for (let tt = 48.2; tt <= 49.9; tt += 1 / 30) {
      const u2 = clamp((tt - 48.2) / 1.7); const p2 = seluncuran.titik(u2 * u2);
      sampelKarung.push({ t: tt, x: p2.x, y: p2.y + 0.04, z: p2.z, dasarY: p2.y + 0.05, rampY: p2.y + 0.045 });
    }
    validasiJalurMeluncur("karung uji meluncur", sampelKarung, 0.34, 1.06);
    const sampelBimo = [];
    for (let tt = 70.4; tt <= 72.2; tt += 1 / 30) {
      const u2 = clamp((tt - 70.4) / 1.8); const p2 = seluncuran.titik(u2 * u2);
      sampelBimo.push({ t: tt, x: p2.x, y: p2.y + 0.02, z: p2.z, dasarY: p2.y + 0.12, rampY: p2.y + 0.045 });
    }
    validasiJalurMeluncur("bimo meluncur", sampelBimo, 0.53, 1.06);
  }
  validasiTanganKontak("tangan roy menekan tambal kolam", [2.85, 0.8, 3.55], [2.78, 0.5, 3.48], 0.3);
  validasiTanganKontak("tangan roy pegangan perahu", [0.45, 1.05, 1.55], [0.35, 0.95, 1.75], 0.22);
  validasiTanganKontak("tangan rania pegangan perahu", [1.15, 1.05, 1.15], [1.05, 0.95, 1.0], 0.22);

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: WA_LINES };
}
