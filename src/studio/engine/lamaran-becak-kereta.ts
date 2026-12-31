// Film tutorial "Roy Ubah Becak Tua Jadi Kereta Mini Keliling
// Komplek" (88 detik, nine acc storyboard 2026-12-31).
// Pola TUTORIAL: hook mustahil detik 1, satu gang komplek
// berubah tahap demi tahap, langkah 1-9 DITUNJUKKAN, masalah->
// perbaikan (ban kempes, rel bengkok, gerbong lepas), tetangga
// mengejek lalu antre naik, skala BESAR penonton puas
// (lokomotif + 3 gerbong, rel melingkar penuh), uji karung
// dulu, penutup tanya komentar. Kamera transportasi
// depan->samping->belakang, objek berisi dari atas memutar
// (gerbong/ember tiket), drone dari atas rel/kereta, dialog
// zoom berani wajah utuh. Tanpa gigi, anti-tembus, motion
// bang-motion, anti-kembar, tidak silau, subtitle karaoke,
// tanpa musik latar, watermark DUNIA BLOXE jelas kecil tengah.
// Mode render "lamaran-becakkereta".
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { validasiJalurKameraBebasHalangan, validasiJarakAmanAdegan, validasiKoridorJalurBebasPenghalang, validasiTanganKontak, type PenghalangKamera, type SampelKamera } from "./jarak-aman";
import { makeEmberTiket, makeGerbong, makeLokomotifBecak, makeRelMelingkar, makeStasiunMini, skalaPopIn } from "./becak-kereta-tutorial";
import { makeKarungUji, makeMeteran } from "./wahana-air-tutorial";

export interface BkLine { start: number; dur: number; speaker: string; text: string }
export const BK_LINES: BkLine[] = [
  { start: 0.5, dur: 3.586, speaker: "roy", text: "Langkah satu: ukur gang, becak tua ini jadi kereta!" },
  { start: 5.0, dur: 2.443, speaker: "bimo", text: "Kereta? Itu becak mau pensiun, Roy!" },
  { start: 9.5, dur: 3.629, speaker: "roy", text: "Langkah dua: cuci dan cat, pasang cerobong sama loncengnya." },
  { start: 14.0, dur: 2.514, speaker: "rania", text: "Bannya kempes, keretanya miring tuh!" },
  { start: 18.5, dur: 3.559, speaker: "roy", text: "Langkah tiga: ganti roda kereta besi, pas di relnya." },
  { start: 23.0, dur: 3.208, speaker: "roy", text: "Langkah empat: pasang rel melingkar keliling komplek!" },
  { start: 27.5, dur: 2.336, speaker: "bimo", text: "Belokannya bengkok, bisa nyangkut tuh!" },
  { start: 32.0, dur: 3.418, speaker: "roy", text: "Langkah lima: luruskan belokan, kasih bantalan kayu." },
  { start: 36.5, dur: 3.032, speaker: "roy", text: "Langkah enam: sambung tiga gerbong warna-warni!" },
  { start: 41.0, dur: 3.014, speaker: "rania", text: "Gerbongnya muat banyak, ada ember tiketnya juga!" },
  { start: 45.5, dur: 2.979, speaker: "roy", text: "Langkah tujuh: uji dulu pakai karung, biar aman." },
  { start: 50.0, dur: 2.155, speaker: "bimo", text: "Gerbong terakhir lepas, ketinggalan tuh!" },
  { start: 54.5, dur: 3.453, speaker: "roy", text: "Langkah delapan: pasang rantai pengaman dan stasiun mini." },
  { start: 59.0, dur: 2.576, speaker: "rania", text: "Aku antre paling depan, mau naik duluan!" },
  { start: 63.5, dur: 2.892, speaker: "roy", text: "Langkah sembilan: semua duduk, kereta berangkat!" },
  { start: 68.0, dur: 1.909, speaker: "bimo", text: "Kita keliling komplek beneran!" },
  { start: 72.5, dur: 2.872, speaker: "rania", text: "Seru banget! Aku tarik lagi ejekanku!" },
  { start: 77.0, dur: 2.12, speaker: "roy", text: "Kereta mini komplek resmi dibuka!" },
  { start: 81.5, dur: 2.693, speaker: "bimo", text: "Besok buat tutorial apa lagi? Komentar ya!" },
];
export const BK_BEATS = BK_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-becakkereta" }));

const RX = 8.2, RZ = 5.2, CZ = -0.5, A0 = Math.PI / 2;
const trackPos = (a: number) => new THREE.Vector3(Math.cos(a) * RX, 0.1, CZ + Math.sin(a) * RZ);
const trackRy = (a: number) => Math.atan2(RX * Math.sin(a), -RZ * Math.cos(a)); // arah gerak sudut mengecil

export function createLamaranBecakKereta() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#bfe0f2");
  scene.fog = new THREE.Fog("#cfe8f5", 38, 85);
  scene.add(new THREE.HemisphereLight("#eaf6ff", "#7a9a6a", 1.15));
  const sun = new THREE.DirectionalLight("#fff2d8", 1.85);
  sun.position.set(8, 15, 11); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 0.5, far: 65 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.7);
  fill.position.set(-9, 7, 13); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 220);

  // ===== KOMPLEK PERUMAHAN =====
  {
    const rumput = mesh(new THREE.PlaneGeometry(72, 46), mat("#7ab87a", 0.95), 0, -0.05, 0, scene, false);
    rumput.rotation.x = -Math.PI / 2;
    const jalan = mesh(new THREE.RingGeometry(0.78, 1.22, 72), mat("#9aa0a8", 0.92), 0, -0.01, CZ, scene, false);
    jalan.rotation.x = -Math.PI / 2; jalan.scale.set(RX, RZ, 1);
    const taman = mesh(new THREE.CircleGeometry(1, 48), mat("#8fc48a", 0.95), 0, 0.0, CZ, scene, false);
    taman.rotation.x = -Math.PI / 2; taman.scale.set(RX * 0.72, RZ * 0.72, 1);
    // rumah-rumah komplek bervariasi
    const rumahAt = (x: number, z: number, ry: number, dinding: string, atapC: string) => {
      const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = ry; scene.add(h);
      box(4.6, 3.4, 0.4, mat(dinding, 0.9), 0, 1.7, 0, h);
      const atap = box(5.2, 0.26, 1.9, mat(atapC, 0.85), 0, 3.65, 0.45, h); atap.rotation.x = 0.2;
      [-1.35, 1.35].forEach((wx) => {
        box(1.25, 1.5, 0.12, mat("#fdf6ec", 0.7), wx, 2.0, 0.24, h);
        box(1.1, 1.35, 0.14, mat("#9ec8e8", 0.3), wx, 2.0, 0.26, h);
      });
      box(1.05, 2.2, 0.15, mat("#57b2a8", 0.7), 0, 1.1, 0.24, h);
      box(4.6, 0.16, 1.2, mat("#d8c49a", 0.9), 0, 0.08, 0.75, h);
      for (let i = 0; i < 6; i++) box(0.07, 0.85, 0.07, mat("#5c8a6a", 0.8), -2.1 + i * 0.84, 0.43, 1.55, h);
      box(4.4, 0.07, 0.07, mat("#5c8a6a", 0.8), 0, 0.78, 1.55, h);
    };
    rumahAt(-8.5, -9.5, 0.12, "#f2e2c4", "#b4765c");
    rumahAt(-2.8, -10.2, 0, "#e8f0e2", "#7a9a7a");
    rumahAt(3.0, -10.2, -0.06, "#f6e8ee", "#a86a7a");
    rumahAt(8.8, -9.4, -0.14, "#e2ecf6", "#5c7a9a");
    rumahAt(-12.6, -2.5, Math.PI / 2.4, "#f2e2c4", "#b4765c");
    rumahAt(12.6, -2.5, -Math.PI / 2.4, "#e8f0e2", "#7a9a7a");
    rumahAt(-11.8, 5.5, Math.PI / 3, "#f6e8ee", "#a86a7a");
    rumahAt(11.8, 5.5, -Math.PI / 3, "#e2ecf6", "#5c7a9a");
    // gerbang komplek + pos satpam (belakang)
    [-1.9, 1.9].forEach((x) => { box(0.55, 3.0, 0.55, mat("#f2e2c4", 0.85), x, 1.5, -8.8, scene); sph(0.24, mat("#ffe9a8", 0.35), x, 3.25, -8.8, scene, 12); });
    box(4.4, 0.4, 0.5, mat("#57b2a8", 0.7), 0, 3.05, -8.8, scene);
    const pos = new THREE.Group(); pos.position.set(3.6, 0, -8.6); scene.add(pos);
    box(1.7, 2.3, 1.7, mat("#fdf6ec", 0.85), 0, 1.15, 0, pos);
    box(2.0, 0.18, 2.0, mat("#2e9e8f", 0.7), 0, 2.42, 0, pos);
    box(1.2, 0.9, 0.1, mat("#9ec8e8", 0.3), 0, 1.5, 0.88, pos);
    // KAMERA BEBAS HALANGAN (nine 2026-12-31): pohon tinggi
    // HANYA latar jauh di belakang rumah utara, jauh keluar
    // koridor rel + jalur kamera. Taman tengah lingkaran rel
    // hanya semak/bunga/bangku RENDAH di bawah garis pandang,
    // supaya tidak ada pohon menutup kereta berjalan direkam.
    [[-13.5, -12.5, 1.15], [-6.0, -13.0, 1.0], [6.0, -13.0, 1.05], [13.5, -12.5, 1.15]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 7); p.position.set(x, 0, z); scene.add(p);
    });
    [[-3.6, -2.4], [3.8, -2.6], [-1.2, 1.8], [2.2, 1.4]].forEach(([x, z], i) => {
      sph(0.42, mat(i % 2 ? "#7ac74f" : "#57b25e", 0.9), x, 0.32, z, scene, 12);
    });
    sph(0.55, mat("#f2a7c3", 0.8), -1.8, 0.35, -1.2, scene, 12);
    sph(0.45, mat("#a8d8a8", 0.8), 2.0, 0.3, -0.6, scene, 12);
    box(1.8, 0.12, 0.55, mat("#8a6242", 0.8), 0, 0.45, -2.2, scene);
  }
  // jemuran tetangga kanan depan
  const jemuran = new THREE.Group(); jemuran.position.set(-11.4, 0, 6.6); jemuran.rotation.y = 0.5; // jauh keluar koridor rel + jalur kamera (bebas halangan) scene.add(jemuran);
  const bajuJemur: THREE.Mesh[] = [];
  {
    cyl(0.045, 0.05, 2.5, mat("#8a94a4", 0.5), -1.5, 1.25, 0, jemuran, 10);
    cyl(0.045, 0.05, 2.5, mat("#8a94a4", 0.5), 1.5, 1.25, 0, jemuran, 10);
    tube([[-1.5, 2.42, 0], [0, 2.3, 0], [1.5, 2.42, 0]], 0.02, mat("#e6d9bd", 0.8), jemuran, 16);
    ["#8fd4f2", "#f2a7c3", "#a8d8a8", "#c9a7e8"].forEach((c, i) => {
      bajuJemur.push(box(0.62, 0.85, 0.05, mat(c, 0.85), -1.05 + i * 0.7, 1.92, 0, jemuran));
    });
  }

  // ===== KERETA + REL + STASIUN =====
  const rel = makeRelMelingkar(RX, RZ, CZ); scene.add(rel.group);
  const loco = makeLokomotifBecak(); scene.add(loco.group);
  const gerbong = [makeGerbong("#e86a92", "#f6c453"), makeGerbong("#3a9ad8", "#a8dcf5"), makeGerbong("#57b25e", "#f2e2a8")];
  gerbong.forEach((g) => scene.add(g.group));
  const stasiun = makeStasiunMini(); stasiun.position.set(-7.6, 0, 6.9); stasiun.rotation.y = 0.35; scene.add(stasiun); // sudut barat daya, keluar jalur kamera->kereta
  const ember = makeEmberTiket(); ember.position.set(3.3, 0.32, 6.35); scene.add(ember);
  const karung = makeKarungUji(); scene.add(karung);
  const meteran = makeMeteran(3.6); meteran.position.set(-3.2, 0.03, 7.6); meteran.rotation.y = -0.2; scene.add(meteran);
  // rantai pengaman antar gerbong (muncul langkah 8)
  const rantai: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = tube([[0, 0, 0], [0, -0.16, 0.42], [0, 0, 0.84]], 0.035, mat("#6a6a72", 0.4), scene, 10);
    rantai.push(r as unknown as THREE.Mesh);
  }
  // asap cerobong lembut tidak silau
  const NP = 140;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(NP * 3);
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const asap = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: "#eef4f8", size: 0.22, transparent: true, opacity: 0.4, depthWrite: false }));
  asap.frustumCulled = false; scene.add(asap);

  // sudut kereta sepanjang film
  const sudutKereta = (t: number): number => {
    if (t < 45.5) return A0;
    if (t < 50) return A0 - smooth(clamp((t - 45.5) / 4.5)) * 1.15;          // uji karung
    if (t < 54.5) return A0 - 1.15 - smooth(clamp((t - 50) / 4.5)) * 0.55;   // gerbong lepas tertinggal
    if (t < 63.5) return A0;                                                  // kembali stasiun (potongan)
    if (t < 77) { const u = clamp((t - 63.5) / 13.5); return A0 - (u - 0.1 * Math.sin(u * Math.PI * 2) / (Math.PI * 2)) * Math.PI * 2; }
    return A0;
  };
  const DELTA = 0.34; // jarak antar gerbong (sudut), celah aman sambungan
  const sudutGerbong = (t: number, i: number): number => {
    if (i === 2 && t >= 50 && t < 54.5) return A0 - 1.15 + 3 * DELTA; // tertinggal diam
    return sudutKereta(t) + (i + 1) * DELTA;
  };
  const placeOnTrack = (g: THREE.Group, a: number, bob = 0) => {
    const p = trackPos(a);
    g.position.set(p.x, 0.1 + bob, p.z);
    g.rotation.set(0, trackRy(a), 0);
    return p;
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
  const LAYER: Record<string, Pose["layer"]> = { roy: "hoodie", rania: "cardigan", sinta: "sweaterVest", bimo: "jaketDenim" };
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
      l: [0.5, 0.3 + Math.sin(t * 3.4) * 0.09, 0.3 + Math.cos(t * 2.6) * 0.04],
      r: [-0.42, 0.05 + Math.cos(t * 2.9) * 0.07, 0.22],
      lean: 0.05 + Math.sin(t * 1.8) * 0.025,
      head: [Math.sin(t * 2.4) * 0.045, Math.sin(t * 1.35) * 0.09, Math.sin(t * 1.1) * 0.03], ...extra,
    }, t);
  const cheer = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0, y = 0) =>
    P0(a, x, z, ry, {
      p: [x, y + Math.pow(0.5 - 0.5 * Math.cos(t * 5.2 + fase), 1.4) * 0.13, z],
      mouth: "grin", ekspresi: "tertawa", alis: "kaget",
      l: [0.55, 0.85 + Math.sin(t * 4.4 + fase) * 0.09, 0.12],
      r: [-0.55, 0.85 + Math.cos(t * 4.4 + fase) * 0.09, 0.12],
      head: [-0.12, Math.sin(t * 3 + fase) * 0.12, 0],
    }, t);
  /** Duduk di gerbong/loko: pantat di bangku, kaki di lantai,
   * tangan pegang pegangan/lonceng pas, hadap arah jalan. */
  const dudukKereta = (a: Aktor, sudut: number, t: number, extra: Partial<Pose> = {}, geserZ = 0) => {
    const p = trackPos(sudut), ry = trackRy(sudut);
    const x = p.x + Math.sin(ry) * geserZ, z = p.z + Math.cos(ry) * geserZ;
    P0(a, x, z, ry, {
      p: [x, 0.62, z], hipY: 0.52, lean: 0.07,
      lf: [0.18, 0.08, 0.44], rf: [-0.18, 0.08, 0.44],
      l: [0.62, 0.3, 0.12], r: [-0.62, 0.3, 0.12],
      mouth: "grin", ekspresi: "tertawa", alis: "senang",
      head: [Math.sin(t * 2.2) * 0.04, Math.sin(t * 1.3) * 0.1, Math.sin(t * 2.8) * 0.03], ...extra,
    }, t);
  };

  // posisi panggung depan stasiun
  const POS = { roy: [-2.5, 7.7] as const, rania: [2.5, 7.7] as const, sinta: [-5.3, 7.3] as const, bimo: [5.5, 7.2] as const };

  interface Shot { t0: number; t1: number; jenis: "close" | "wide" | "drone" | "objek" | "depan" | "samping" | "belakang"; x?: number; hy?: number; z?: number; vh?: [number, number]; yaw?: number }
  const K = 1.99;
  const close = (t0: number, t1: number, p: readonly [number, number], yaw = 0.2): Shot =>
    ({ t0, t1, jenis: "close", x: p[0], hy: K, z: p[1], vh: [2.55, 2.35], yaw });
  const SHOTS: Shot[] = [
    { t0: 0, t1: 2.2, jenis: "wide", x: -1.3, hy: 2.0, z: 6.0, vh: [7.8, 7.2], yaw: 0.05 },
    close(2.2, 5, POS.roy, 0.3),
    close(5, 7.8, POS.bimo, -0.35),
    { t0: 7.8, t1: 9.5, jenis: "wide", x: 0, hy: 1.8, z: 4.7, vh: [8.2, 7.6], yaw: 0.1 },
    close(9.5, 12.2, POS.roy, 0.3),
    { t0: 12.2, t1: 14, jenis: "wide", x: 0.4, hy: 1.7, z: 4.7, vh: [6.4, 6.0], yaw: 0.25 },
    close(14, 16.6, POS.rania, -0.25),
    { t0: 16.6, t1: 18.5, jenis: "wide", x: 0.8, hy: 1.2, z: 4.9, vh: [5.2, 4.9], yaw: 0.4 },
    close(18.5, 21.2, POS.roy, 0.3),
    { t0: 21.2, t1: 23, jenis: "wide", x: 0, hy: 1.3, z: 4.7, vh: [6.0, 5.6], yaw: 0.2 },
    close(23, 25.4, POS.roy, 0.3),
    { t0: 25.4, t1: 27.5, jenis: "drone" },
    close(27.5, 30.2, POS.bimo, -0.35),
    { t0: 30.2, t1: 32, jenis: "wide", x: 6.4, hy: 1.4, z: 1.6, vh: [6.2, 5.8], yaw: 0.7 },
    close(32, 34.6, POS.roy, 0.3),
    { t0: 34.6, t1: 36.5, jenis: "wide", x: 5.6, hy: 1.5, z: 2.2, vh: [6.6, 6.1], yaw: 0.55 },
    close(36.5, 39.2, POS.roy, 0.3),
    { t0: 39.2, t1: 41, jenis: "wide", x: -2.2, hy: 1.8, z: 4.9, vh: [9.2, 8.6], yaw: 0.08 },
    close(41, 43.0, POS.rania, -0.25),
    { t0: 43.0, t1: 45.5, jenis: "objek" },
    close(45.5, 47.3, POS.roy, 0.3),
    { t0: 47.3, t1: 48.2, jenis: "depan" },
    { t0: 48.2, t1: 49.1, jenis: "samping" },
    { t0: 49.1, t1: 50, jenis: "belakang" },
    close(50, 52.6, POS.bimo, -0.35),
    { t0: 52.6, t1: 54.5, jenis: "wide", x: 4.8, hy: 1.8, z: 2.4, vh: [8.4, 7.9], yaw: -0.15 }, // kamera selatan bersih, rumah timur daya tidak menutup kereta
    close(54.5, 57.2, POS.roy, 0.3),
    { t0: 57.2, t1: 59, jenis: "wide", x: -0.6, hy: 2.0, z: 5.6, vh: [9.0, 8.4], yaw: 0.05 },
    close(59, 61.6, POS.rania, -0.25),
    { t0: 61.6, t1: 63.5, jenis: "wide", x: 1.2, hy: 1.8, z: 6.2, vh: [8.6, 8.1], yaw: 0.05 },
    { t0: 63.5, t1: 66.0, jenis: "depan" }, // Roy masinis di loko, kamera depan kereta
    { t0: 66.0, t1: 68, jenis: "samping" },
    { t0: 68, t1: 70.4, jenis: "drone" },
    { t0: 70.4, t1: 72.5, jenis: "samping" },
    { t0: 72.5, t1: 74.6, jenis: "belakang" },
    { t0: 74.6, t1: 77, jenis: "samping" }, // Rania masih di gerbong, kamera samping kereta
    close(77, 79.6, POS.roy, 0.3),
    { t0: 79.6, t1: 81.5, jenis: "wide", x: -0.4, hy: 2.1, z: 5.8, vh: [9.4, 8.8], yaw: 0.05 },
    close(81.5, 84.4, POS.bimo, -0.35),
    { t0: 84.4, t1: 88.01, jenis: "wide", x: -0.4, hy: 2.1, z: 5.8, vh: [9.4, 8.8], yaw: 0.05 },
  ];
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShotT0 = -1, camLastT = -1;

  const update = (t: number) => {
    all.forEach((a) => { a.c.root.visible = true; a.c.root.scale.setScalar(1); });
    // tahapan bangun
    loco.oldG.visible = t < 9.5;
    loco.newG.visible = t >= 9.5;
    loco.cerobong.visible = t >= 9.5;
    loco.rodaKaret.visible = t < 18.5;
    loco.rodaBesi.visible = t >= 18.5;
    loco.banKiri.scale.y = t >= 14 && t < 18.5 ? 0.55 : 1; // ban kempes
    const miring = t >= 14 && t < 18.5 ? 0.09 : 0;
    const aLoco = sudutKereta(t);
    const jalan = (t >= 45.5 && t < 54.5) || (t >= 63.5 && t < 77);
    placeOnTrack(loco.group, aLoco, jalan ? Math.abs(Math.sin(t * 7)) * 0.02 : 0);
    loco.group.rotation.z = miring;
    gerbong.forEach((g, i) => {
      g.group.visible = t >= 36.5 + i * 0.45;
      const s = t >= 36.5 + i * 0.45 ? skalaPopIn(t, 36.5 + i * 0.45) : 1;
      g.group.scale.setScalar(s);
      placeOnTrack(g.group, sudutGerbong(t, i), jalan ? Math.abs(Math.sin(t * 7 + i)) * 0.018 : 0);
    });
    // rel tumbuh melingkar langkah 4; belokan bengkok 27,5-36,5
    rel.segments.forEach((seg, i) => {
      const frac = t < 23 ? 0 : clamp((t - 23) / 4.5);
      // segmen awal di stasiun (sudut pi/2 = indeks 16) tumbuh dua arah
      const jarakIdx = Math.min(Math.abs(i - 16), 64 - Math.abs(i - 16));
      seg.visible = t >= 23 && jarakIdx <= frac * 32;
      seg.position.y = 0; seg.rotation.y = 0;
      if (t >= 27.5 && t < 36.5 && (i === 6 || i === 7)) { // belokan kanan bengkok
        seg.position.x = 0.34; seg.rotation.y = 0.16;
      }
    });
    stasiun.visible = t >= 54.5;
    stasiun.scale.setScalar(t >= 54.5 ? skalaPopIn(t, 54.5) : 1);
    ember.visible = t >= 41;
    ember.scale.setScalar(t >= 41 ? skalaPopIn(t, 41) : 1);
    meteran.visible = t < 9.5;
    meteran.scale.setScalar(skalaPopIn(t, 0.2));
    // rantai pengaman menghubungkan gerbong (langkah 8+)
    rantai.forEach((r, i) => {
      r.visible = t >= 54.5;
      if (!r.visible) return;
      const aDepan = i === 0 ? aLoco : sudutGerbong(t, i - 1);
      const aBelakang = sudutGerbong(t, i);
      const pD = trackPos(aDepan), pB = trackPos(aBelakang);
      const mid = pD.clone().add(pB).multiplyScalar(0.5);
      r.position.set(mid.x, 0.85, mid.z);
      r.rotation.y = Math.atan2(pD.x - pB.x, pD.z - pB.z) + Math.PI / 2;
      r.scale.set(1, 1, Math.max(0.4, pD.distanceTo(pB) - 1.7));
    });
    // karung uji di gerbong 1
    if (t >= 41 && t < 54.5) {
      karung.visible = true;
      const p = trackPos(sudutGerbong(t, 0));
      karung.position.set(p.x, 1.02, p.z);
      karung.rotation.y = trackRy(sudutGerbong(t, 0));
    } else karung.visible = false;
    // asap cerobong saat jalan / baru dicat
    {
      const p = trackPos(aLoco), ry = trackRy(aLoco);
      const cx = p.x + Math.sin(ry) * 0.72, cz = p.z + Math.cos(ry) * 0.72;
      const aktif = jalan || (t >= 9.5 && t < 14);
      for (let i = 0; i < NP; i++) {
        if (!aktif) { pPos[i * 3 + 1] = -5; continue; }
        const u = (t * 0.55 + i * 0.618) % 1;
        pPos[i * 3] = cx + Math.sin(i * 12.9) * 0.14 + u * -Math.sin(ry) * 1.1;
        pPos[i * 3 + 1] = 2.45 + u * 1.7;
        pPos[i * 3 + 2] = cz + Math.cos(i * 7.3) * 0.14 + u * -Math.cos(ry) * 1.1;
      }
      pGeo.attributes.position.needsUpdate = true;
    }
    bajuJemur.forEach((b, i) => { b.rotation.x = Math.sin(t * 1.7 + i) * 0.05; });

    // ===== AKTOR =====
    const naik = t >= 63.5 && t < 77;
    if (naik) {
      dudukKereta(roy, aLoco, t, { mouth: t < 66 ? "open" : "grin", talk: t < 66 ? 1 : 0, ekspresi: t < 66 ? "tekad" : "tertawa", l: [0.52, 0.55, 0.42], r: [-0.5, 0.3, 0.45] }, -0.55);
      dudukKereta(rania, sudutGerbong(t, 0), t, { l: [0.64, 0.8, 0.15], r: [-0.64, 0.8, 0.15] }, 0.35);
      dudukKereta(bimo, sudutGerbong(t, 1), t, { mouth: t >= 68 && t < 70.4 ? "open" : "grin", talk: t >= 68 && t < 70.4 ? 1 : 0, l: [0.64, 0.82, 0.15], r: [-0.64, 0.82, 0.15] }, 0.35);
      dudukKereta(sinta, sudutGerbong(t, 2), t, { l: [0.64, 0.78, 0.15], r: [-0.64, 0.78, 0.15] }, 0.35);
    } else if (t >= 77) {
      // penutup grup di peron depan kereta panjang
      if (t < 81.5) talk(roy, POS.roy[0], POS.roy[1], 0.3, t, { ekspresi: "sombong", l: [0.62, 0.72, 0.3] });
      else cheer(roy, POS.roy[0], POS.roy[1], 0.3, t, 0.4);
      cheer(rania, POS.rania[0], POS.rania[1], -0.3, t, 0.9);
      cheer(sinta, POS.sinta[0], POS.sinta[1], 0.45, t, 1.6);
      if (t >= 81.5) talk(bimo, POS.bimo[0], POS.bimo[1], -0.35, t, { ekspresi: "tertawa", l: [0.58, 0.6, 0.32] });
      else cheer(bimo, POS.bimo[0], POS.bimo[1], -0.35, t, 1.2);
    } else {
      // panggung bangun: pembicara berganti, lain bereaksi
      const bicara = BK_LINES.find((l) => t >= l.start - 0.5 && t < l.start + 4.2)?.speaker ?? "roy";
      const poseOrang = (a: Aktor, nama: string, p: readonly [number, number], ry: number) => {
        if (bicara === nama) {
          const ejek = nama === "bimo" && t < 54.5;
          talk(a, p[0], p[1], ry, t, ejek
            ? { ekspresi: "sombong", alis: "curiga", hidung: "kerut", head: [0.05, -0.2, 0.09] }
            : nama === "rania" && t >= 59 ? { ekspresi: "jatuhCinta", l: [0.58, 0.62, 0.3] }
            : { ekspresi: "tekad" });
        } else if (t >= 59 && nama !== "roy") {
          // antre tiket daun di peron
          const antre: Record<string, [number, number]> = { rania: [2.5, 7.7], sinta: [3.9, 7.55], bimo: [5.3, 7.4] };
          const q = antre[nama] ?? p;
          P0(a, q[0], q[1], -0.4, { mouth: "grin", ekspresi: "tertawa", l: [0.4, 0.42, 0.48], r: [-0.4, 0.42, 0.48], head: [0.15, -0.3, 0] }, t);
        } else {
          P0(a, p[0], p[1], ry, {
            mouth: t >= 36.5 ? "grin" : "smile",
            ekspresi: t >= 36.5 ? "tertawa" : undefined,
            head: [0, Math.sin(t * 0.9 + p[0]) * 0.22, 0],
          }, t);
        }
      };
      poseOrang(roy, "roy", POS.roy, 0.3);
      poseOrang(rania, "rania", POS.rania, -0.3);
      poseOrang(sinta, "sinta", POS.sinta, 0.45);
      poseOrang(bimo, "bimo", POS.bimo, -0.35);
      if (t >= 74.6 && t < 77) talk(rania, POS.rania[0], POS.rania[1], -0.3, t, { ekspresi: "maluMerona" });
    }

    // ===== KAMERA =====
    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    let lookT: THREE.Vector3, posT: THREE.Vector3;
    const trainP = trackPos(aLoco + DELTA * 1.5); trainP.y = 1.5; // tengah rangkaian loko+3 gerbong
    if (shot.jenis === "drone") {
      // DRONE dari atas: rel tumbuh / kereta keliling komplek
      lookT = t < 40 ? new THREE.Vector3(0, 0.4, CZ) : trainP.clone();
      posT = new THREE.Vector3(lookT.x + 4.5 - ease * 0.8, 19.5 - ease * 2.0, lookT.z + 8.5 - ease * 1.2);
    } else if (shot.jenis === "objek") {
      // OBJEK BERISI dari atas memutar: ember tiket + gerbong
      const target = new THREE.Vector3(3.3, 0.85, 6.35);
      const ang = 0.5 + ease * 1.7; // orbit pelan mengelilingi objek
      lookT = target;
      posT = new THREE.Vector3(target.x + Math.sin(ang) * 3.1, 4.1 - ease * 0.5, target.z + Math.cos(ang) * 3.1);
    } else if (shot.jenis === "depan" || shot.jenis === "samping" || shot.jenis === "belakang") {
      // TRANSPORTASI: depan -> samping -> belakang mengikuti
      const ry = trackRy(aLoco);
      const fwd = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
      const side = new THREE.Vector3(fwd.z, 0, -fwd.x);
      const locoP = trackPos(aLoco); locoP.y = 1.5;
      const lastP = trackPos(sudutGerbong(t, 2)); lastP.y = 1.5;
      const ryLast = trackRy(sudutGerbong(t, 2));
      const fwdLast = new THREE.Vector3(Math.sin(ryLast), 0, Math.cos(ryLast));
      const sideLast = new THREE.Vector3(fwdLast.z, 0, -fwdLast.x);
      lookT = trainP.clone();
      // depan dari loko, samping dari tengah rangkaian,
      // belakang dari GERBONG TERAKHIR (bukan loko, supaya
      // kamera tidak masuk gerbong di belakang loko)
      if (shot.jenis === "depan") posT = locoP.clone().addScaledVector(fwd, 7.4).addScaledVector(side, 2.0);
      else if (shot.jenis === "samping") posT = trainP.clone().addScaledVector(side, 7.4);
      else posT = lastP.clone().addScaledVector(fwdLast, -7.4).addScaledVector(sideLast, 2.0);
      posT.y = 3.6;
    } else {
      const vh = lerp(shot.vh![0], shot.vh![1], ease);
      lookT = new THREE.Vector3(shot.x!, shot.hy! - 0.18 * vh, shot.z!);
      const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
      posT = new THREE.Vector3(
        lookT.x + Math.sin(shot.yaw!) * jarak + Math.sin(t * 0.6) * 0.012,
        lookT.y + 0.1 + Math.sin(t * 0.8) * 0.008 + (vh > 6 ? (vh - 6) * 1.35 : 0),
        lookT.z + Math.cos(shot.yaw!) * jarak,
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
      springV(camPos, camVelP, posT, 26, 0.86);
      springV(camLook, camVelL, lookT, 38, 0.88);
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
    // watermark DUNIA BLOXE kecil tengah JELAS terlihat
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
    const line = BK_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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
  validasiJarakAmanAdegan("hook ukur gang",
    [{ nama: "roy", x: POS.roy[0], z: POS.roy[1] }, { nama: "rania", x: POS.rania[0], z: POS.rania[1] },
     { nama: "bimo", x: POS.bimo[0], z: POS.bimo[1] }, { nama: "sinta", x: POS.sinta[0], z: POS.sinta[1] }],
    [{ nama: "lokomotif becak", x: 0, z: 4.7, lebar: 2.6, dalam: 1.7 }, { nama: "jemuran", x: -11.4, z: 6.6, lebar: 3.1, dalam: 0.4 }]);
  validasiJarakAmanAdegan("antre tiket peron",
    [{ nama: "rania", x: 2.5, z: 7.7 }, { nama: "sinta", x: 3.9, z: 7.55 }, { nama: "bimo", x: 5.3, z: 7.4 }, { nama: "roy", x: POS.roy[0], z: POS.roy[1] }],
    [{ nama: "stasiun mini", x: -7.6, z: 6.9, lebar: 7.8, dalam: 1.9 }, { nama: "ember tiket", x: 3.3, z: 6.35, lebar: 0.9, dalam: 0.9 }],
    [{ a: "rania", b: "stasiun mini", alasan: "antre di peron depan stasiun" },
     { a: "sinta", b: "stasiun mini", alasan: "antre di peron" },
     { a: "bimo", b: "stasiun mini", alasan: "antre di peron" },
     { a: "roy", b: "stasiun mini", alasan: "Roy di peron" },
     { a: "stasiun mini", b: "ember tiket", alasan: "ember tiket berdiri di atas peron stasiun, dasar menempel peron" }]);
  validasiJarakAmanAdegan("penumpang duduk gerbong",
    [{ nama: "roy", x: 0, z: 4.7 }, { nama: "rania", x: -2.35, z: 4.45 }, { nama: "bimo", x: -4.55, z: 3.85 }, { nama: "sinta", x: -6.45, z: 2.95 }]);
  validasiTanganKontak("tangan roy lonceng lokomotif", [0.72, 1.62, 5.05], [0.52, 1.62, 5.05], 0.2);
  validasiTanganKontak("tangan rania pegangan gerbong", [-1.53, 1.25, 4.85], [-1.75, 1.25, 4.85], 0.22);

  // ===== AUDIT KAMERA BEBAS HALANGAN (nine 2026-12-31) =====
  // Dilarang pohon/barang apa pun menghalangi kereta berjalan
  // direkam. Sampel semua shot drone/depan/samping/belakang/
  // wide rel: segmen kamera->kereta tidak boleh melewati
  // pohon, jemuran, rumah, pilar gerbang, pos satpam, stasiun.
  {
    const penghalang: PenghalangKamera[] = [
      { nama: "pohon latar barat laut", x: -13.5, z: -12.5, radius: 1.7, tinggi: 4.4 },
      { nama: "pohon latar utara kiri", x: -6.0, z: -13.0, radius: 1.5, tinggi: 4.0 },
      { nama: "pohon latar utara kanan", x: 6.0, z: -13.0, radius: 1.6, tinggi: 4.1 },
      { nama: "pohon latar timur laut", x: 13.5, z: -12.5, radius: 1.7, tinggi: 4.4 },
      { nama: "jemuran tetangga", x: -11.4, z: 6.6, radius: 1.7, tinggi: 2.6 },
      { nama: "rumah utara 1", x: -8.5, z: -9.5, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah utara 2", x: -2.8, z: -10.2, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah utara 3", x: 3.0, z: -10.2, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah utara 4", x: 8.8, z: -9.4, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah barat", x: -12.6, z: -2.5, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah timur", x: 12.6, z: -2.5, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah barat daya", x: -11.8, z: 5.5, radius: 2.6, tinggi: 3.9 },
      { nama: "rumah timur daya", x: 11.8, z: 5.5, radius: 2.6, tinggi: 3.9 },
      { nama: "pilar gerbang kiri", x: -1.9, z: -8.8, radius: 0.45, tinggi: 3.4 },
      { nama: "pilar gerbang kanan", x: 1.9, z: -8.8, radius: 0.45, tinggi: 3.4 },
      { nama: "pos satpam", x: 3.6, z: -8.6, radius: 1.3, tinggi: 2.6 },
      { nama: "stasiun mini", x: -7.6, z: 6.9, radius: 1.6, tinggi: 3.1 },
    ];
    const titikRel = Array.from({ length: 72 }, (_, i) => {
      const q = trackPos((i / 72) * Math.PI * 2);
      return { x: q.x, z: q.z };
    });
    validasiKoridorJalurBebasPenghalang("koridor rel becak kereta", titikRel,
      penghalang.filter((h) => !h.nama.startsWith("rumah") && h.nama !== "stasiun mini"), 2.0);
    const sampel: SampelKamera[] = [];
    for (const shot of SHOTS) {
      if (!["drone", "depan", "samping", "belakang", "wide"].includes(shot.jenis)) continue;
      for (let t = shot.t0; t < shot.t1; t += 0.25) {
        const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
        const ease = su * su * (3 - 2 * su);
        const aL = sudutKereta(t);
        const trainP = trackPos(aL + DELTA * 1.5); trainP.y = 1.5;
        let lookT: THREE.Vector3, posT: THREE.Vector3;
        if (shot.jenis === "drone") {
          lookT = t < 40 ? new THREE.Vector3(0, 0.4, CZ) : trainP.clone();
          posT = new THREE.Vector3(lookT.x + 4.5 - ease * 0.8, 19.5 - ease * 2.0, lookT.z + 8.5 - ease * 1.2);
        } else if (shot.jenis === "wide") {
          const vh = lerp(shot.vh![0], shot.vh![1], ease);
          lookT = new THREE.Vector3(shot.x!, shot.hy! - 0.18 * vh, shot.z!);
          const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
          posT = new THREE.Vector3(
            lookT.x + Math.sin(shot.yaw!) * jarak,
            lookT.y + 0.1 + (vh > 6 ? (vh - 6) * 1.35 : 0),
            lookT.z + Math.cos(shot.yaw!) * jarak,
          );
          // target wide = kereta di stasiun/rel, bukan titik tengah shot
          lookT = trainP.clone();
        } else {
          const ry = trackRy(aL);
          const fwd = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
          const side = new THREE.Vector3(fwd.z, 0, -fwd.x);
          const locoP = trackPos(aL); locoP.y = 1.5;
          const lastP = trackPos(sudutGerbong(t, 2)); lastP.y = 1.5;
          const ryLast = trackRy(sudutGerbong(t, 2));
          const fwdLast = new THREE.Vector3(Math.sin(ryLast), 0, Math.cos(ryLast));
          const sideLast = new THREE.Vector3(fwdLast.z, 0, -fwdLast.x);
          lookT = trainP.clone();
          if (shot.jenis === "depan") posT = locoP.clone().addScaledVector(fwd, 7.4).addScaledVector(side, 2.0);
          else if (shot.jenis === "samping") posT = trainP.clone().addScaledVector(side, 7.4);
          else posT = lastP.clone().addScaledVector(fwdLast, -7.4).addScaledVector(sideLast, 2.0);
          posT.y = 3.6;
        }
        sampel.push({
          t, shot: shot.jenis,
          kamera: [posT.x, posT.y, posT.z],
          target: [lookT.x, lookT.y, lookT.z],
        });
      }
    }
    validasiJalurKameraBebasHalangan("kamera kereta becak mini", sampel, penghalang);
  }

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: BK_LINES };
}
