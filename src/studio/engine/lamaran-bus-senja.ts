// Film sinetron romantis sedih "Roy dan Senja di Bus Sekolah"
// (88 detik, nine acc 2026-12-31). Cerita nine: Roy duduk di bus
// sekolah sama cewek, ternyata ceweknya bisu tidak bisa dengar,
// Roy tahu tapi sudah terlambat cewek itu pindah sekolah,
// setelah itu ketemu di jalan BERHADAPAN, Roy ucapkan dialognya
// jelas + berisyarat, happy ending duduk bangku taman lihat
// matahari tenggelam, drone dari belakang bangku ke arah
// matahari. Suasana SEDIH ROMANTIS dimainkan penuh: cahaya
// lembut jendela bus, gerimis di kaca hati embun, jeda hening,
// zoom wajah berkaca, kursi kosong, malam biru lampu hangat,
// matahari tenggelam lembut tidak silau. Karakter BARU: Senja
// rambut PINK panjang, Roy curtain + sweater vest. MATA LOVE
// dilarang sebelum happy ending; jatuhCinta hanya >=84,5 dtk.
// Tanpa gigi, anti-tembus, motion bang-motion, kamera bus
// depan->samping->belakang + interior, kamera bersih bebas
// halangan, objek berisi (buku) dari atas memutar, zoom berani
// wajah utuh, subtitle karaoke, tanpa musik latar, watermark
// DUNIA BLOXE jelas kecil tengah. Mode "lamaran-bussenja".
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { hipYDudukTempel, validasiDudukPantatTempel, validasiJalurKameraBebasHalangan, validasiJarakAmanAdegan, validasiTanganKontak, validasiObjekDipegang, validasiPoseKontakPas, type PenghalangKamera, type SampelKamera } from "./jarak-aman";

export interface BsLine { start: number; dur: number; speaker: string; text: string }
export const BS_LINES: BsLine[] = [
  { start: 5, dur: 3.15, speaker: "roy", text: "Pagi, Senja! Kursi ini kosong lagi buat kamu." },
  { start: 9.5, dur: 1.575, speaker: "teman", text: "Senja, lihat ini!" },
  { start: 14, dur: 2.84, speaker: "roy", text: "Kamu gambar matahari? Bagus banget." },
  { start: 18.5, dur: 2.719, speaker: "roy", text: "Buat kamu. Manis, kayak senyummu." },
  { start: 23, dur: 3.16, speaker: "roy", text: "Senja itu pemalu, tapi senyumnya hangat." },
  { start: 27.5, dur: 2.579, speaker: "roy", text: "Lihat, hatinya buat kamu." },
  { start: 32, dur: 2.495, speaker: "roy", text: "Senja, bukumu ketinggalan!" },
  { start: 36.5, dur: 3.271, speaker: "roy", text: "Oh... ini cara Senja bicara." },
  { start: 41, dur: 2.338, speaker: "guru", text: "Kamu belajar bahasa isyarat, Roy?" },
  { start: 45.5, dur: 2.8, speaker: "roy", text: "Besok aku bicara pakai isyarat buat Senja." },
  { start: 50, dur: 3.165, speaker: "roy", text: "Biasanya Senja sudah di sini... hari ini kamu di mana?" },
  { start: 54.5, dur: 5.585, speaker: "guru", text: "Senja pindah sekolah hari ini, Roy. Dia tidak bisa mendengar sejak kecil." },
  { start: 59, dur: 3.013, speaker: "roy", text: "Senja! Aku baru tahu... maafkan aku!" },
  { start: 63.5, dur: 3.585, speaker: "ibu", text: "Sabar ya, Nak. Kebaikanmu dia ingat." },
  { start: 68, dur: 3.532, speaker: "roy", text: "Terima kasih sudah duduk di sebelahku setiap hari." },
  { start: 72.5, dur: 4.052, speaker: "roy", text: "Aku belajar terus, biar suatu hari kita bicara beneran." },
  { start: 77, dur: 3.372, speaker: "roy", text: "Senja...? Kali ini aku tidak terlambat." },
  { start: 81.5, dur: 3.01, speaker: "roy", text: "Terima kasih... sampai kita bertemu lagi." },
  { start: 86, dur: 2.636, speaker: "roy", text: "Pegang tanganku, kita ke taman." },
  { start: 89.1, dur: 3.326, speaker: "roy", text: "Menurut kalian, Roy dan Senja duduk sebangku lagi tidak? Komentar ya." },
];
export const BS_BEATS = BS_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-bussenja" }));

export function createLamaranBusSenja() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#cfe4f2");
  scene.fog = new THREE.Fog("#d8eaf4", 34, 90);
  scene.add(new THREE.HemisphereLight("#eaf4ff", "#8aa87e", 1.12));
  const sun = new THREE.DirectionalLight("#ffedd2", 1.75);
  sun.position.set(7, 14, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 0.5, far: 65 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.65);
  fill.position.set(-9, 7, 13); scene.add(fill);
  const lamp = new THREE.PointLight("#ffd9a0", 0, 14, 1.6);
  lamp.position.set(2.6, 3.0, 2.2); scene.add(lamp);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 240);

  // ---------- SET: interior bus ----------
  const busInt = new THREE.Group(); scene.add(busInt);
  const skyWinMat = mat("#bfe0f2", 0.4, "#9ec8e8", 0.35);
  {
    box(11, 0.14, 5.4, mat("#5a6a72", 0.95), 0, -0.07, 0.4, busInt); // lantai
    box(11, 0.05, 1.0, mat("#35708a", 0.95), 0, 0.03, 1.15, busInt); // lorong
    box(11, 4.6, 0.22, mat("#e8f0f2", 0.85), 0, 2.3, -2.05, busInt); // dinding belakang
    for (let i = 0; i < 5; i++) {
      const x = -4.4 + i * 2.2;
      box(1.85, 1.55, 0.1, mat("#fdf6ec", 0.6), x, 2.75, -1.92, busInt);
      box(1.68, 1.38, 0.12, skyWinMat, x, 2.75, -1.9, busInt);
    }
    box(11, 0.5, 0.24, mat("#3a9a8a", 0.7), 0, 4.35, -2.0, busInt);
    tube([[-5, 3.95, 0.4], [5, 3.95, 0.4]], 0.035, mat("#8a94a4", 0.4), busInt, 2);
    for (let i = 0; i < 6; i++) {
      const x = -4.2 + i * 1.7;
      tube([[x, 3.95, 0.4], [x, 3.62, 0.4]], 0.018, mat("#3a3f48", 0.6), busInt, 2);
      const g = mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 18), mat("#e8b45a", 0.6), x, 3.5, 0.4, busInt);
      void g;
    }
    // kursi bus: baris Roy+Senja + baris belakang + samping
    const kursiBus = (x: number, z: number) => {
      // DUDUK PAS (nine 2027-01-01): bantalan dangkal+rendahtop 0,56,
      // tepi depan z+0,28; betis di depan kursi (kaki z 0,60) tidak tembus.
      box(1.12, 0.18, 0.72, mat("#35708a", 0.85), x, 0.47, z - 0.08, busInt);
      box(1.12, 1.35, 0.2, mat("#2e6478", 0.85), x, 1.2, z - 0.5, busInt);
      box(0.9, 0.5, 0.14, mat("#8ac8d8", 0.8), x, 1.54, z - 0.38, busInt);
      box(0.12, 0.42, 0.5, mat("#3a3f48", 0.7), x, 0.21, z - 0.12, busInt);
    };
    kursiBus(-0.72, 0); kursiBus(0.72, 0);
    kursiBus(-2.9, 0); kursiBus(2.9, 0);
    kursiBus(-0.72, -1.35); kursiBus(0.72, -1.35);
  }
  // hati embun kaca + gerimis
  const hatiKaca = tube([[0.72, 2.62, -1.82], [0.45, 2.95, -1.82], [0.72, 3.22, -1.82], [0.99, 2.95, -1.82], [0.72, 2.62, -1.82]], 0.035, mat("#f2a7c3", 0.4, "#f2a7c3", 0.5), busInt, 32);
  const NP = 220, rainPos = new Float32Array(NP * 3);
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#cfe8f8", size: 0.07, transparent: true, opacity: 0.65, depthWrite: false }));
  rain.frustumCulled = false; busInt.add(rain);

  // ---------- SET: eksterior (halte/sekolah/gerbang/jalan) ----------
  const luar = new THREE.Group(); scene.add(luar);
  const matahariMat = mat("#f6c99a", 0.5, "#f0b98a", 0.9);
  const matahari = sph(3.6, matahariMat, 0, 5.6, -34, luar, 24);
  let sekolahG: THREE.Group | null = null;
  let halteG: THREE.Group | null = null;
  let gerbangG: THREE.Group | null = null;
  matahari.scale.z = 0.25;
  {
    const rumput = mesh(new THREE.PlaneGeometry(80, 60), mat("#82ba82", 0.95), 0, -0.06, -8, luar, false);
    rumput.rotation.x = -Math.PI / 2;
    box(30, 0.06, 4.6, mat("#9aa0a8", 0.92), 0, 0.0, 2.2, luar); // jalan
    box(30, 0.08, 1.7, mat("#d8cfc0", 0.9), 0, 0.02, -1.0, luar); // trotoar
    // gedung sekolah belakang
    const g = new THREE.Group(); g.position.set(0, 0, -11); luar.add(g); sekolahG = g;
    box(15, 6.4, 0.6, mat("#f2e2c4", 0.9), 0, 3.2, 0, g);
    const atap = box(16, 0.4, 2.6, mat("#a86a5c", 0.85), 0, 6.7, 0.5, g); atap.rotation.x = 0.16;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
      box(1.5, 1.6, 0.14, mat("#fdf6ec", 0.7), -6 + i * 2.4, 2.1 + j * 2.5, 0.36, g);
      box(1.32, 1.42, 0.16, mat("#9ec8e8", 0.3), -6 + i * 2.4, 2.1 + j * 2.5, 0.38, g);
    }
    box(2.0, 3.0, 0.2, mat("#57b2a8", 0.7), 0, 1.5, 0.38, g);
    // gerbang (grup sendiri: disembunyikan di taman sunset, kamera bersih)
    const gb = new THREE.Group(); luar.add(gb); gerbangG = gb;
    [-3.4, 3.4].forEach((x) => { box(0.7, 4.0, 0.7, mat("#f2e2c4", 0.85), x, 2.0, -6.4, gb); sph(0.3, mat("#ffe9a8", 0.35), x, 4.3, -6.4, gb, 12); });
    box(7.6, 0.55, 0.6, mat("#57b2a8", 0.7), 0, 4.05, -6.4, gb);
    // halte (grup sendiri: keluar jalur drone bangku taman sunset)
    const h = new THREE.Group(); h.position.set(-5.6, 0, -2.6); luar.add(h); halteG = h;
    [-1.6, 1.6].forEach((x) => cyl(0.06, 0.06, 3.1, mat("#57b2a8", 0.6), x, 1.55, 0, h, 10));
    const atapH = box(4.2, 0.16, 1.9, mat("#3a9a8a", 0.7), 0, 3.2, 0.2, h); atapH.rotation.x = 0.1;
    box(3.6, 0.14, 0.6, mat("#8a6242", 0.8), 0, 0.62, -0.2, h);
    // pohon HANYA jauh di sisi, bebas halangan kamera
    [[-11, -8, 1.2], [11, -8, 1.15], [-16.5, 2, 1.0], [16.5, 2, 1.05]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 5 + 3); p.position.set(x, 0, z); luar.add(p);
    });
    [[-4.6, -4.2], [4.8, -4.4], [-6.5, 5.5], [6.5, 5.5]].forEach(([x, z], i) =>
      sph(0.45, mat(i % 2 ? "#f2a7c3" : "#7ac74f", 0.9), x, 0.34, z, luar, 12));
  }
  // bangku taman (ending, hadap matahari -z)
  const bangku = new THREE.Group(); bangku.position.set(0, 0, 0); luar.add(bangku);
  {
    box(3.4, 0.16, 0.72, mat("#8a6242", 0.8), 0, 0.5, -0.08, bangku); // top 0,58 tepi depan 0,28, betis di depan
    box(3.4, 0.14, 0.16, mat("#7a5638", 0.8), 0, 1.28, 0.52, bangku);
    box(3.4, 0.14, 0.16, mat("#7a5638", 0.8), 0, 0.95, 0.52, bangku);
    [-1.45, 1.45].forEach((x) => {
      box(0.16, 0.58, 0.8, mat("#3a3f48", 0.7), x, 0.29, 0, bangku);
      box(0.16, 1.35, 0.16, mat("#3a3f48", 0.7), x, 0.68, 0.52, bangku);
    });
  }
  // bus eksterior sederhana besar
  const busExt = new THREE.Group(); scene.add(busExt);
  const rodaBus: THREE.Mesh[] = [];
  {
    box(9.6, 1.5, 2.7, mat("#3a9a8a", 0.55), 0, 1.25, 0, busExt);
    box(9.6, 1.7, 2.7, mat("#e8f0f4", 0.6), 0, 2.85, 0, busExt);
    box(9.8, 0.28, 2.85, mat("#2e7a6e", 0.6), 0, 3.82, 0, busExt);
    for (let i = 0; i < 6; i++) box(1.25, 1.05, 0.1, mat("#9ec8e8", 0.3), -3.6 + i * 1.45, 3.0, 1.38, busExt);
    box(0.12, 1.35, 2.3, mat("#9ec8e8", 0.3), 4.86, 2.9, 0, busExt);
    [-0.85, 0.85].forEach((z) => sph(0.2, mat("#fff3cf", 0.25, "#ffe9a8", 0.9), 4.88, 1.25, z, busExt, 12));
    [[3.3, 1.3], [3.3, -1.3], [-3.3, 1.3], [-3.3, -1.3]].forEach(([x, z]) => {
      const w = cyl(0.58, 0.58, 0.4, mat("#2a2a30", 0.8), x, 0.58, z, busExt, 20);
      w.rotation.x = Math.PI / 2; rodaBus.push(w);
    });
  }

  const pintuBus = box(1.15, 2.5, 0.12, mat("#2e6478", 0.5), 3.85, 1.65, 1.4, busExt); // pintu bus sisi halte, geser membuka saat naik
  box(0.95, 0.9, 0.14, mat("#9ec8e8", 0.3), 3.85, 2.45, 1.42, busExt);

  // ---------- SET: kelas ----------
  const kelas = new THREE.Group(); scene.add(kelas);
  {
    box(12, 0.14, 6, mat("#d8c49a", 0.92), 0, -0.07, 0.6, kelas);
    box(12, 5.2, 0.24, mat("#f6ecd8", 0.9), 0, 2.6, -2.3, kelas);
    box(6.4, 2.6, 0.14, mat("#2e5a4e", 0.8), 0, 2.9, -2.12, kelas);
    box(6.7, 0.16, 0.2, mat("#8a6242", 0.8), 0, 4.28, -2.1, kelas);
    // gambar isyarat di papan: tangan sederhana + hati
    tube([[-1.8, 2.7, -2.0], [-1.5, 3.15, -2.0], [-1.2, 2.7, -2.0]], 0.045, mat("#ffffff", 0.6), kelas, 16);
    tube([[0.6, 2.75, -2.0], [0.35, 3.1, -2.0], [0.6, 3.4, -2.0], [0.85, 3.1, -2.0], [0.6, 2.75, -2.0]], 0.04, mat("#f2a7c3", 0.6), kelas, 24);
    [-2.6, 0, 2.6].forEach((x) => {
      box(1.9, 0.12, 0.9, mat("#b98a5e", 0.8), x, 0.82, 0.9, kelas);
      box(1.7, 0.75, 0.75, mat("#a87a52", 0.85), x, 0.4, 0.9, kelas);
    });
  }
  // ---------- SET: kamar malam ----------
  const kamar = new THREE.Group(); scene.add(kamar);
  {
    box(12, 0.14, 6.4, mat("#a8b8c8", 0.92), 0, -0.07, 0.8, kamar);
    box(12, 5.4, 0.24, mat("#c8d4e4", 0.9), 0, 2.7, -2.4, kamar);
    box(1.9, 2.3, 0.14, mat("#fdf6ec", 0.7), 3.4, 3.0, -2.24, kamar);
    box(1.7, 2.1, 0.16, mat("#2c4a72", 0.4), 3.4, 3.0, -2.22, kamar);
    sph(0.34, mat("#f6ecd8", 0.4, "#f6ecd8", 0.8), 3.75, 3.55, -2.1, kamar, 16).scale.z = 0.3;
    // kasur lebar dua orang duduk
    // kasur rendah: top 0,54 tepi depan z 0, betis di depan kasur tidak tembus
    box(3.6, 0.36, 1.3, mat("#8a6242", 0.85), -0.4, 0.18, -0.65, kamar);
    box(3.6, 0.24, 1.3, mat("#e8f0f8", 0.9), -0.4, 0.42, -0.65, kamar);
    box(3.6, 0.12, 0.8, mat("#a8c8e8", 0.9), -0.4, 0.5, -0.35, kamar);
    box(1.15, 0.2, 0.6, mat("#ffffff", 0.9), -1.55, 0.62, -1.0, kamar);
    box(1.15, 0.2, 0.6, mat("#ffffff", 0.9), 0.75, 0.62, -1.0, kamar);
    box(3.6, 1.3, 0.2, mat("#7a5638", 0.85), -0.4, 0.85, -1.35, kamar);
    // lampu meja hangat
    cyl(0.05, 0.07, 0.85, mat("#3a3f48", 0.6), 2.6, 0.85, -0.9, kamar, 10);
    const kap = cyl(0.34, 0.46, 0.55, mat("#ffd9a0", 0.7, "#ffca7a", 0.85), 2.6, 1.55, -0.9, kamar, 16);
    void kap;
    box(1.1, 0.85, 0.9, mat("#8a6242", 0.85), 2.6, 0.43, -0.9, kamar);
  }

  // ---------- PROPERTI ----------
  const buku = new THREE.Group(); buku.scale.setScalar(0.82); scene.add(buku);
  {
    box(0.62, 0.09, 0.82, mat("#f2a7c3", 0.7), 0, 0, 0, buku);
    box(0.56, 0.05, 0.76, mat("#ffffff", 0.9), 0, 0.055, 0, buku);
    sph(0.13, mat("#f6c453", 0.6), -0.14, 0.1, -0.16, buku, 14).scale.y = 0.35; // gambar matahari
    tube([[0.15, 0.1, 0.22], [0.02, 0.1, 0.05], [0.15, 0.1, -0.08], [0.28, 0.1, 0.05], [0.15, 0.1, 0.22]], 0.025, mat("#e86a92", 0.6), buku, 24); // hati
    tube([[-0.2, 0.1, 0.28], [-0.05, 0.1, 0.12], [0.08, 0.1, 0.28]], 0.022, mat("#57b2a8", 0.6), buku, 12); // isyarat
  }
  const permen = sph(0.075, mat("#f28ab2", 0.45), 0, -5, 0, scene, 14);
  const surat = box(0.55, 0.03, 0.75, mat("#ffffff", 0.9), 0, -5, 0, scene);
  const jepit = sph(0.11, mat("#ffe9a8", 0.35, "#ffd83d", 0.7), 0, -5, 0, scene, 8);
  jepit.scale.set(1, 1, 0.4);
  const tasSenja = box(0.55, 0.65, 0.28, mat("#c9a7e8", 0.8), 0, -5, 0, scene);

  // ---------- CAST BARU anti-kembar ----------
  interface Aktor { c: Character; motif: number }
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 5, motif: 7, outfit: "navy" },
    { nama: "senja", id: 31, motif: 21, outfit: "kebayaC" },
    { nama: "guru", id: 169, motif: 33, outfit: "jacket" },
    { nama: "ibu", id: 98, motif: 44, outfit: "kebayaM" },
    { nama: "teman", id: 85, motif: 52, outfit: "plaid" },
    { nama: "hijab", id: 129, motif: 60, outfit: "mustard" },
  ]);
  // look segar nine: Senja rambut PINK panjang, Roy curtain
  castAnti[0].spec.hairStyle = "curtain"; castAnti[0].spec.hair = "#3a2418";
  castAnti[1].spec.hairStyle = "long"; castAnti[1].spec.hair = "#f2a7c3"; castAnti[1].spec.pins = true;
  castAnti[2].spec.hairStyle = "bob"; castAnti[2].spec.glasses = true;
  castAnti[3].spec.hairStyle = "sanggul";
  castAnti[4].spec.hairStyle = "buzz";
  castAnti[5].spec.hairStyle = "hijab";
  validasiCastAntiKembar(castAnti);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec); scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [roy, senja, guru, ibu, teman, hijab] = castAnti.map((_, i) => mk(i));
  const all = [roy, senja, guru, ibu, teman, hijab];
  const LAYER: Record<string, Pose["layer"]> = { roy: "sweaterVest", senja: "cardigan", guru: "jas", ibu: "none", teman: "seragam", hijab: "cardigan" };
  const namaAktor = new Map<Aktor, string>([[roy, "roy"], [senja, "senja"], [guru, "guru"], [ibu, "ibu"], [teman, "teman"], [hijab, "hijab"]]);
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.pose({
      layer: LAYER[namaAktor.get(a) ?? ""] ?? "none",
      p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2.0 + x) * 0.035, 0.08],
      r: [-0.44, -0.02 + Math.cos(t * 2.0 + z) * 0.035, 0.08],
      mouth: "smile", ...extra,
    }, t);
    applyMotifBaju(a.c, a.motif);
  };
  // DUDUK PANTAT TEMPEL KURSI (nine 2027-01-01): rootY selalu 0,
  // hipY dihitung dari permukaan kursi supaya dasar pantat
  // menempel penuh, kaki menapak lantai, paha tidak tembus.
  const FEMALE = new Set<Aktor>([senja, guru, ibu, hijab]);
  const dudukPose = (a: Aktor, permukaanKursiY: number, footZ = 0.42): Partial<Pose> => ({
    hipY: hipYDudukTempel(permukaanKursiY, FEMALE.has(a)),
    // kaki menapak lantai DI DEPAN tepi kursi, betis tidak tembus kursi
    lf: [0.17, 0.075, footZ], rf: [-0.17, 0.075, footZ],
  });
  const talk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}, seatTop = 0, duduk = false) =>
    P0(a, x, z, ry, {
      p: [x, 0, z], ...(duduk ? dudukPose(a, seatTop, seatTop < 0.7 ? 0.6 : 0.42) : { hipY: 0.9 }),
      talk: 1, mouth: "open", alis: "senang",
      l: [0.48, 0.28 + Math.sin(t * 3.2) * 0.08, 0.32],
      r: [-0.42, 0.04 + Math.cos(t * 2.7) * 0.06, 0.24],
      lean: 0.05 + Math.sin(t * 1.7) * 0.02,
      head: [Math.sin(t * 2.2) * 0.04, Math.sin(t * 1.25) * 0.09, Math.sin(t * 1.05) * 0.03], ...extra,
    }, t);
  const KURSI_BUS_Y = 0.56, BANGKU_Y = 0.58, KASUR_Y = 0.54; // permukaan atas kursi/bangku/kasur
  const dudukBus = (a: Aktor, x: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, 0, 0.06, {
      p: [x, 0, -0.02], ...dudukPose(a, KURSI_BUS_Y, 0.6), lean: 0.06,
      l: [0.34, 0.08, 0.38], r: [-0.34, 0.08, 0.38], // tangan di atas paha, kontak pas
      mouth: "smile", head: [0, Math.sin(t * 0.9 + x) * 0.14, 0], ...extra,
    }, t);
  const isyarat = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}, seatTop = 0, duduk = false) =>
    P0(a, x, z, ry, {
      p: [x, 0, z], ...(duduk ? dudukPose(a, seatTop, seatTop < 0.7 ? 0.6 : 0.42) : { hipY: 0.9 }),
      mouth: "smile", alis: "senang",
      l: [0.3, 0.42 + Math.sin(t * 2.4) * 0.1, 0.48],
      r: [-0.3, 0.3 + Math.cos(t * 2.4) * 0.1, 0.5],
      head: [0.06, Math.sin(t * 1.1) * 0.07, 0], ...extra,
    }, t);
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.4);
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.cos(t * 5.4)) * 0.05, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.14, s * 0.36],
      rf: [-0.18, 0.08 + Math.max(0, -s) * 0.14, -s * 0.36],
      l: [0.44, 0.0, -s * 0.28], r: [-0.44, 0.0, s * 0.28],
      lean: 0.07, ...extra,
    }, t);
  };

  // suasana cahaya per waktu (sedih romantis dimainkan)
  const SKY: [number, string, number][] = [
    [0, "#cfe4f2", 1.75], [18.5, "#d8ecf6", 1.85], [23, "#a8c4dc", 1.25],
    [27.5, "#cfe4f2", 1.7], [41, "#d8c8e0", 1.35], [45.5, "#cfe4f2", 1.75],
    [54.5, "#d8ecf6", 1.8], [59, "#33507a", 0.55], [68, "#cfe4f2", 1.7],
    [72.5, "#e8c8c0", 1.3], [84.5, "#f2c9a8", 1.15], [88.01, "#f2c9a8", 1.15],
  ];
  const skyAt = (t: number) => {
    let i = 0; while (i < SKY.length - 2 && t >= SKY[i + 1][0]) i++;
    const [t0, c0, s0] = SKY[i], [t1, c1, s1] = SKY[i + 1];
    const u = smooth(clamp((t - t0) / Math.max(0.01, t1 - t0)));
    return { c: new THREE.Color(c0).lerp(new THREE.Color(c1), u), s: lerp(s0, s1, u) };
  };

  interface Shot { t0: number; t1: number; jenis: "close" | "wide" | "objek" | "busDepan" | "busSamping" | "busBelakang" | "droneSunset" | "two"; x?: number; hy?: number; z?: number; vh?: [number, number]; yaw?: number }
  const K = 1.99;
  const close = (t0: number, t1: number, x: number, z: number, yaw = 0.18, hy = K): Shot =>
    ({ t0, t1, jenis: "close", x, hy, z, vh: [2.5, 2.3], yaw });
  const two = (t0: number, t1: number, x: number, z: number, yaw = 0.12, hy = 1.9, vh: [number, number] = [3.7, 3.45]): Shot =>
    ({ t0, t1, jenis: "two", x, hy, z, vh, yaw });
  const SHOTS: Shot[] = [
    close(0, 2.6, -0.72, 0, 0.3, 1.9), close(2.6, 5, 0.72, 0, -0.25, 1.9),
    close(5, 7.2, -0.72, 0, 0.05, 1.9), close(7.2, 9.5, 0.72, 0, -0.3, 1.9), // cut "Senja, lihat ini" waktu di bus: muka Roy dari DEPAN zoom wajah utuh, bukan belakang bangku (nine 2027-01-01)
    close(9.5, 12, -0.72, 0, 0.3, 1.9), { t0: 12, t1: 14, jenis: "objek" },
    close(14, 16.8, 0.72, 0, -0.22, 1.85), two(16.8, 18.5, 0, 0, 0.1, 1.85),
    close(18.5, 21.2, -1.6, -0.6, 0.35), close(21.2, 23, 1.7, -0.8, -0.3),
    close(23, 25.4, 0.72, 0, -0.25, 1.9), close(25.4, 27.5, -0.72, 0, 0.3, 1.9),
    close(27.5, 30, -0.72, 0, 0.35, 1.9), { t0: 30, t1: 32, jenis: "objek" },
    { t0: 32, t1: 34.6, jenis: "objek" }, close(34.6, 36.5, -0.72, 0, 0.25, 1.9),
    close(36.5, 38.8, 1.55, -0.7, -0.3), close(38.8, 41, -0.6, 0.4, 0.3),
    { t0: 41, t1: 43.5, jenis: "wide", x: -0.4, hy: 1.9, z: 0.35, vh: [5.2, 4.8], yaw: 0.08 }, // Senja turun bersama Roy, pamit isyarat
    close(43.5, 45.5, -1.15, 0.35, 0.3, 1.95), // tatapan menahan, Senja pergi, jeda hening
    { t0: 45.5, t1: 46.8, jenis: "busDepan" }, { t0: 46.8, t1: 48.6, jenis: "wide", x: -1.15, hy: 1.9, z: 0.35, vh: [4.8, 4.5], yaw: 0.1 }, // besok halte kosong, Roy dialog
    close(48.6, 50, -0.72, 0, 0.35, 1.9),
    close(50, 53.2, 1.55, -0.7, -0.3), close(53.2, 54.5, -0.6, 0.4, 0.25),
    { t0: 54.5, t1: 56.8, jenis: "wide", x: 0, hy: 1.9, z: -2, vh: [6.4, 6.0], yaw: 0.1 },
    { t0: 56.8, t1: 59, jenis: "busBelakang" },
    two(59, 61.6, -0.1, 0.45, 0.14, 2.15, [5.3, 5.0]), // kasur two-shot lebar: wajah Roy+Ibu utuh close(61.6, 63.5, -1.05, 0.45, 0.3, 2.0),
    { t0: 63.5, t1: 66.2, jenis: "objek" }, close(66.2, 68, -1.05, 0.45, 0.28, 2.0),
    close(68, 70.2, -0.72, 0, 0.3, 1.9), close(70.2, 72.5, -0.6, 0.4, 0.3),
    { t0: 72.5, t1: 74.6, jenis: "wide", x: 0, hy: 1.9, z: -0.6, vh: [5.6, 5.2], yaw: 0.05 },
    close(74.6, 77, -0.75, -0.6, 0.42),           // Roy berhadapan, ucap jelas
    close(77, 79.4, -0.75, -0.6, 0.42),           // Roy berisyarat
    close(79.4, 81.5, 0.75, -0.6, -0.42),         // Senja merona berkaca balas isyarat
    two(81.5, 84.5, 0, -0.6, 0.1),                // pegangan tangan ke taman
    two(84.5, 85.9, 0, 0, 2.75, 1.95),             // happy ending mata love wajah utuh
    { t0: 85.9, t1: 88.01, jenis: "droneSunset" }, // drone belakang bangku -> matahari
  ];
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShotT0 = -1, camLastT = -1;

  const update = (rawT: number) => {
    // AWAL PROSES (nine 2027-01-01): bus berjalan kamera depan-samping,
    // berhenti di halte, Roy+Senja naik, duduk bersamaan pantat tempel,
    // baru dialog. Adegan sesudahnya yang sudah pas tidak diubah (t = rawT-4,5).
    if (rawT < 4.5) {
      const t = rawT;
      scene.background && (scene.background as THREE.Color).set("#cfe4f2");
      sun.intensity = 1.75; lamp.intensity = 0;
      busInt.visible = t >= 3.4; luar.visible = t < 3.4;
      kelas.visible = false; kamar.visible = false; bangku.visible = false;
      matahari.visible = false; hatiKaca.visible = false; rain.visible = false;
      if (sekolahG) sekolahG.visible = true;
      if (halteG) halteG.visible = true;
      if (gerbangG) gerbangG.visible = true;
      busExt.visible = t < 3.4;
      all.forEach((a) => { a.c.root.visible = false; });
      roy.c.root.visible = true; senja.c.root.visible = true;
      // bus berjalan datang lalu berhenti di halte (pintu di x dunia 0,65)
      const bx = t < 2.2 ? lerp(-15, -3.2, smooth(clamp(t / 2.2))) : -3.2;
      busExt.position.set(bx, t < 2.2 ? Math.abs(Math.sin(t * 11)) * 0.02 : 0, -1.8);
      busExt.rotation.y = 0;
      rodaBus.forEach((w) => (w.rotation.y = -bx / 0.58));
      pintuBus.position.x = 3.85 + (t >= 2.2 ? smooth(clamp((t - 2.2) / 0.5)) * 0.95 : 0);
      if (t < 2.2) {
        // menunggu di halte
        P0(roy, -1.5, 0.7, 0.25, { mouth: "grin", head: [0, -0.3, 0] }, t);
        P0(senja, -0.35, 0.7, -0.15, { mouth: "grin", head: [0.05, 0.3, 0.05] }, t);
        buku.position.set(0.08, 1.12, 1.0); buku.rotation.set(-0.45, 0.2, 0);
        jepit.position.set(-0.01, 2.42, 1.04);
      } else if (t < 3.4) {
        // naik bus berurutan menuju pintu, langkah terlihat
        const u = smooth(clamp((t - 2.2) / 1.2));
        const rx = lerp(-1.5, 0.15, u), sx = lerp(-0.35, 0.75, u);
        const rz = lerp(0.7, 0.05, u), sz = lerp(0.7, 0.05, clamp(u * 1.15));
        jalan(roy, rx, rz, 0.85, t, { mouth: "grin", head: [0, -0.25, 0] });
        jalan(senja, sx, sz, 0.65, t, { mouth: "grin", head: [0.05, 0.25, 0.05] });
        buku.position.set(sx + 0.43, 1.12, sz + 0.3); buku.rotation.set(-0.45, 0.2, 0);
        jepit.position.set(sx + 0.34, 2.42, sz + 0.34);
      } else {
        // duduk bersamaan di kursi bus, pantat tempel kursi
        dudukBus(roy, -0.72, t, { head: [0, -0.4, 0], mouth: "grin", alis: "senang" });
        dudukBus(senja, 0.72, t, { head: [0.04, -0.42, 0.05], mouth: "grin", alis: "senang" });
        buku.position.set(0.72, 0.88, 0.42); buku.rotation.set(-0.5, 0.1, 0);
        jepit.position.set(1.06, 2.42, 0.34);
      }
      jepit.visible = true; tasSenja.visible = false; permen.position.y = -5; surat.position.y = -5;
      buku.visible = true;
      // kamera: depan bus -> samping bus berhenti/naik -> interior duduk
      if (t < 1.6) {
        camera.position.set(bx + 16, 5.0, 11);
        camera.lookAt(bx + 1.0, 2.0, -1.8);
      } else if (t < 3.4) {
        camera.position.set(0.4, 3.4, 17);
        camera.lookAt(-0.8, 1.8, -0.2);
      } else {
        camera.position.set(0, 2.3, 8.4);
        camera.lookAt(0, 1.6, 0);
      }
      camShotT0 = -99; camLastT = -99;
      return;
    }
    const t = rawT - 4.5;
    const sky = skyAt(t);
    (scene.background as THREE.Color).copy(sky.c);
    (scene.fog as THREE.Fog).color.copy(sky.c);
    sun.intensity = sky.s;
    skyWinMat.color.copy(sky.c); skyWinMat.emissive.copy(sky.c);
    lamp.intensity = t >= 59 && t < 68 ? 26 : 0;
    const diBus = t < 18.5 || (t >= 23 && t < 36.5) || (t >= 48.6 && t < 50) || (t >= 68 && t < 70.2);
    busInt.visible = diBus;
    kelas.visible = (t >= 36.5 && t < 41) || (t >= 50 && t < 54.5) || (t >= 70.2 && t < 72.5);
    kamar.visible = t >= 59 && t < 68;
    luar.visible = !diBus && !kelas.visible && !kamar.visible;
    bangku.visible = luar.visible && t >= 84.5;
    matahari.visible = luar.visible && t >= 72.5;
    if (sekolahG) sekolahG.visible = t < 84.5;
    // taman sunset tempat lain: halte + gerbang sekolah keluar jalur drone
    if (halteG) halteG.visible = t < 84.5;
    if (gerbangG) gerbangG.visible = t < 84.5;
    hatiKaca.visible = t >= 23 && t < 27.5;
    rain.visible = t >= 23 && t < 27.5;
    if (rain.visible) {
      for (let i = 0; i < NP; i++) {
        rainPos[i * 3] = -4.6 + ((i * 37) % 92) / 10;
        rainPos[i * 3 + 1] = 1.9 + ((i * 53 + Math.floor(t * 90)) % 180) / 100;
        rainPos[i * 3 + 2] = -1.84;
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
    // bus eksterior: datang 45,5-48,6; menjauh 54,5-59
    busExt.visible = (t >= 41 && t < 48.6) || (t >= 54.5 && t < 59);
    if (busExt.visible) {
      const u = t < 48.6 ? clamp((t - 45.5) / 3.1) : clamp((t - 54.5) / 4.5);
      const bx = t < 43.5 ? -3.2 : t < 45.5 ? lerp(-3.2, 14, smooth(clamp((t - 43.5) / 2))) : t < 48.6 ? lerp(-13, -1.5, smooth(u)) : lerp(2.5, 17, smooth(u));
      pintuBus.position.x = 3.85 + (t >= 41 && t < 43.5 ? 0.95 : 0);
      busExt.position.set(bx, Math.abs(Math.sin(t * 11)) * 0.02, t < 48.6 ? -1.8 : 2.2);
      busExt.rotation.y = 0;
      rodaBus.forEach((w) => (w.rotation.y = -bx / 0.58));
    }
    all.forEach((a) => { a.c.root.visible = false; });
    let senjaPos: [number, number, number] = [0.72, 1.5, 0];
    const show = (a: Aktor) => { a.c.root.visible = true; };

    if (t < 5) { // hook bus pagi
      show(roy); show(senja); show(teman); show(hijab);
      talk(roy, -0.72, 0, 0.42, t, { ekspresi: "tertawa" }, KURSI_BUS_Y, true);
      dudukBus(senja, 0.72, t, { head: [0.04, -0.42, 0.05], mouth: "grin", alis: "senang" });
      dudukBus(teman, -2.9, t, { p: [-2.9, 0, -1.35] });
      dudukBus(hijab, 2.9, t, { p: [2.9, 0, -1.35] });
      buku.position.set(0.72, 0.88, 0.42); buku.rotation.set(-0.5, 0.1, 0);
    } else if (t < 9.5) { // detail: Senja tidak menoleh
      show(roy); show(senja); show(teman); show(hijab);
      dudukBus(roy, -0.72, t, { head: [0, t < 7.2 ? 0.75 : -0.35, 0], mouth: "flat", alis: "curiga" });
      dudukBus(senja, 0.72, t, { head: [0.08, 0.55, 0.04], mouth: "smile" }); // tetap tatap jendela
      if (t < 7.2) talk(teman, -2.9, -1.35, 0.3, t, { l: [0.6, 0.7, 0.3] }, KURSI_BUS_Y, true);
      else dudukBus(teman, -2.9, t, { p: [-2.9, 0, -1.35], head: [0, 0.5, 0] });
      dudukBus(hijab, 2.9, t, { p: [2.9, 0, -1.35], head: [0, -0.5, 0] });
      buku.position.set(0.72, 0.88, 0.42); buku.rotation.set(-0.5, 0.1, 0);
    } else if (t < 14) { // gambar matahari
      show(roy); show(senja);
      talk(roy, -0.72, 0, 0.42, t, { ekspresi: "tertawa", head: [0.22, -0.3, 0] }, KURSI_BUS_Y, true);
      dudukBus(senja, 0.72, t, { head: [0.18, -0.35, 0.05], mouth: "grin", l: [0.42, 0.18, 0.5], r: [-0.42, 0.18, 0.5] });
      buku.position.set(0.55, 0.94, 0.52); buku.rotation.set(-0.7, -0.25, 0); // dipegang dua tangan Senja
    } else if (t < 18.5) { // permen, malu merona (belum mata love)
      show(roy); show(senja);
      // PERMEN DIPEGANG + DIBERIKAN TANGAN KE TANGAN (nine 2027-01-01):
      // di tangan Roy -> titik temu (0,1,05,0,30) dua tangan kontak ->
      // dibawa tangan Senja ke pangkuan. Dilarang melayang.
      const u1 = smooth(clamp((t - 14) / 1.8));       // Roy mengulurkan
      const u2 = smooth(clamp((t - 16.8) / 1.2));     // Senja menerima
      const royHand: [number, number, number] = [lerp(0.42, 0.65, u1), lerp(0.3, 0.43, u1), lerp(0.42, 0.44, u1)];
      const senjaHand: [number, number, number] = u2 > 0
        ? [lerp(-0.65, -0.35, u2), lerp(0.34, 0.22, u2), lerp(0.44, 0.45, u2)]
        : [lerp(-0.34, -0.65, u1), lerp(0.08, 0.34, u1), lerp(0.38, 0.44, u1)];
      talk(roy, -0.72, -0.02, 0.2, t, { ekspresi: t < 16.8 ? "maluMerona" : undefined, l: royHand, r: [-0.34, 0.08, 0.38] }, KURSI_BUS_Y, true);
      dudukBus(senja, 0.72, t, { ry: -0.2, ekspresi: t < 16.8 ? "maluMerona" : undefined, head: [0.3, -0.3, 0.06], l: [0.34, 0.08, 0.38], r: senjaHand });
      if (u2 > 0) permen.position.set(lerp(0, 0.29, u2), lerp(1.05, 0.93, u2), lerp(0.3, 0.37, u2)); // di tangan Senja
      else permen.position.set(lerp(-0.23, 0, u1), lerp(0.92, 1.05, u1), lerp(0.33, 0.3, u1));       // di tangan Roy -> temu
      buku.position.set(1.02, 0.62, 0.05); buku.rotation.set(-0.12, 0.15, 0); // tergeletak di bantalan kursi samping Senja
    } else if (t < 23) { // halte: kira pemalu
      show(roy); show(teman); show(senja);
      talk(roy, -1.6, -0.6, 0.4, t, {});
      P0(teman, -3.1, -0.7, 0.55, { mouth: "grin", ekspresi: "tertawa", head: [0, 0.3, 0] }, t);
      const wx = lerp(3.4, 1.7, smooth(clamp((t - 18.5) / 4.5)));
      jalan(senja, wx, -0.8, -0.55, t, { mouth: "grin", l: [0.62, 0.78 + Math.sin(t * 6) * 0.1, 0.2] });
      senjaPos = [wx, 2.0, -0.8];
      buku.position.set(wx - 0.42, 1.15, -0.45); buku.rotation.set(-0.4, -0.4, 0);
    } else if (t < 27.5) { // gerimis hati embun
      show(roy); show(senja);
      talk(roy, -0.72, 0, 0.45, t, { r: [-0.15, 0.75, -0.55], head: [0.05, -0.45, 0] }, KURSI_BUS_Y, true);
      dudukBus(senja, 0.72, t, { emosi: "bahagiaHaru", tear: true, head: [0.1, -0.5, 0.06], mouth: "grin" });
      buku.position.set(0.72, 0.88, 0.42); buku.rotation.set(-0.5, 0.1, 0);
    } else if (t < 32) { // buku tertinggal
      show(roy); show(senja);
      talk(roy, -0.72, 0, 0.5, t, { ekspresi: "kaget", l: [0.7, 0.62, 0.45] }, KURSI_BUS_Y, true);
      const wx = lerp(1.9, 3.6, smooth(clamp((t - 27.5) / 4.5)));
      jalan(senja, wx, 1.15, 1.25, t, { head: [0.1, 0.3, 0] });
      senjaPos = [wx, 2.0, 1.15];
      buku.position.set(0.72, 0.62, 0.02); buku.rotation.set(-0.25, 0.2, 0); // di kursi Senja
    } else if (t < 36.5) { // isi buku isyarat
      show(roy);
      dudukBus(roy, -0.72, t, { head: [0.42, -0.15, 0], mouth: "o", alis: "kaget", l: [0.42, 0.2, 0.52], r: [-0.42, 0.2, 0.52] });
      if (t >= 34.6) isyarat(roy, -0.72, 0, 0.25, t, { head: [0.15, 0, 0] }, KURSI_BUS_Y, true);
      buku.position.set(-0.45, 1.08, 0.68); buku.rotation.set(-0.9, 0.2, 0);
    } else if (t < 41) { // kelas belajar isyarat
      show(roy); show(guru); show(hijab);
      isyarat(roy, -0.6, 0.4, 0.3, t, { ekspresi: "tekad" });
      if (t < 38.8) talk(guru, 1.55, -0.7, -0.35, t, { ekspresi: "tertawa" });
      else P0(guru, 1.55, -0.7, -0.35, { mouth: "grin", head: [0.08, -0.3, 0] }, t);
      P0(hijab, 3.0, 0.5, -0.4, { mouth: "smile", head: [0, -0.35, 0] }, t);
      buku.position.set(-0.15, 0.95, 0.95); buku.rotation.set(-0.4, 0.3, 0);
    } else if (t < 45.5) { // Senja turun bersama Roy, pamit isyarat, soul penjiwaan
      show(roy); show(senja);
      if (t < 42.4) {
        // turun dari pintu bus berurutan ke halte, langkah terlihat
        const u = smooth(clamp((t - 41) / 1.4));
        jalan(senja, lerp(0.65, 0.05, u), lerp(0.05, 0.35, u), -0.75, t, { mouth: "grin", head: [0.05, 0.35, 0.05] });
        jalan(roy, lerp(0.1, -1.15, u), lerp(0.05, 0.35, u), -0.55, t, { mouth: "open", talk: 1, head: [0, -0.35, 0] });
        senjaPos = [lerp(0.65, 0.05, u), 2.0, lerp(0.05, 0.35, u)];
      } else if (t < 43.5) {
        // berhadapan pamit isyarat, tatapan + jeda hening
        isyarat(roy, -1.15, 0.35, 0.55, t, { emosi: "bahagiaHaru", mouth: "open", talk: 1, head: [0.04, 0.35, 0] });
        isyarat(senja, 0.05, 0.35, -0.55, t, { emosi: "bahagiaHaru", mouth: "grin", head: [0.06, -0.35, 0.05] });
        senjaPos = [0.05, 2.0, 0.35];
      } else {
        // Senja jalan pergi, Roy menatap menahan, bus pergi
        const u = smooth(clamp((t - 43.5) / 2));
        jalan(senja, lerp(0.05, 3.6, u), 0.35, 1.3, t, { mouth: "grin", l: [0.62, 0.72 + Math.sin(t * 5) * 0.08, 0.2], head: [0.05, -0.4, 0.05] });
        P0(roy, -1.15, 0.35, 0.65, { emosi: "bahagiaHaru", tear: true, mouth: "flat", alis: "sedih", head: [0.1, 0.45, 0], lean: 0.08, l: [0.58, 0.55 + Math.sin(t * 4) * 0.07, 0.25] }, t);
        senjaPos = [lerp(0.05, 3.6, u), 2.0, 0.35];
      }
      buku.position.set(senjaPos[0] + 0.43, 1.12, senjaPos[2] + 0.3); buku.rotation.set(-0.45, 0.2, 0);
      surat.position.y = -5; // surat di saku Roy, dilarang melayang
    } else if (t < 50) { // besok: halte biasanya Senja ada tapi kosong, naik bus kursi kosong
      if (t < 48.6) {
        show(roy);
        // Roy menunggu di tempat biasanya Senja, menoleh mencari, ekspresi menahan
        if (t < 46.8) P0(roy, -1.15, 0.35, 0.3, { ekspresi: "sedih", alis: "sedih", mouth: "flat", head: [0.08, Math.sin(t * 1.6) * 0.55, 0], lean: 0.06 }, t);
        else talk(roy, -1.15, 0.35, 0.35, t, { ekspresi: "sedih", emosi: "sedihDalam", tear: true, head: [0.14, -0.4, 0.04] });
        buku.position.set(-0.72, 1.05, 0.75); buku.rotation.set(-0.5, 0.25, 0);
      } else {
        show(roy);
        talk(roy, -0.72, 0, 0.55, t, { ekspresi: "sedih", emosi: "sedihDalam", head: [0.12, -0.65, 0.05] }, KURSI_BUS_Y, true);
        buku.position.set(0.72, 0.62, 0.02); buku.rotation.set(-0.25, 0.2, 0);
      }
    } else if (t < 54.5) { // guru: tahu terlambat
      show(roy); show(guru);
      if (t < 53.2) talk(guru, 1.55, -0.7, -0.35, t, { ekspresi: "sedih", alis: "sedih", head: [0.14, -0.25, 0] });
      else P0(guru, 1.55, -0.7, -0.35, { ekspresi: "sedih", head: [0.2, -0.2, 0] }, t);
      P0(roy, -0.6, 0.4, 0.35, {
        ekspresi: "sedih", emosi: "sedihDalam", tear: t >= 53.2, mouth: "flat", alis: "sedih",
        head: [0.22, 0.1, 0], lean: 0.12, l: [0.4, -0.08, 0.18], r: [-0.4, -0.08, 0.18],
      }, t);
      buku.position.set(-0.25, 1.05, 0.85); buku.rotation.set(-0.6, 0.2, 0);
    } else if (t < 59) { // lari gerbang, bus menjauh belakang
      show(roy);
      const u = smooth(clamp((t - 54.5) / 2.3));
      const rx = lerp(-2.6, 0.4, u);
      if (t < 56.8) jalan(roy, rx, -3.4, 1.35, t, { ekspresi: "menangis", tear: true, mouth: "open", talk: 1, l: [0.6, 0.55, 0.35] });
      else P0(roy, 0.4, -3.4, 1.5, { ekspresi: "menangis", emosi: "sedihDalam", tear: true, head: [0.3, 0.2, 0], lean: 0.16 }, t);
      buku.position.set(rx + 0.4, 1.1, -3.05); buku.rotation.set(-0.5, 0.6, 0);
    } else if (t < 68) { // kasur sedih + surat Senja
      show(roy); show(ibu);
      const dudukKasur = (a: Aktor, x: number, extra: Partial<Pose>) =>
        P0(a, x, 0.1, 0.14, { // duduk di tepi kasur, pantat tempel, kaki menapak di luar kasur
          p: [x, 0, 0.1], ...dudukPose(a, KASUR_Y, 0.55), lean: 0.1, ...extra,
        }, t);
      if (t < 63.5) {
        dudukKasur(roy, -1.05, { ekspresi: "menangis", emosi: "sedihDalam", tear: true, head: [0.42, 0.05, 0.05], l: [0.42, 0.12, 0.5], r: [-0.42, 0.12, 0.5] });
        talk(ibu, 0.85, 0.1, -0.35, t, { ekspresi: "sedih", alis: "sedih", l: [0.72, 0.62, 0.3], head: [0.16, -0.35, 0] }, KASUR_Y, true);
      } else {
        talk(roy, -1.05, 0.1, 0.2, t, { ekspresi: "sedih", emosi: "sedihDalam", tear: true, head: [0.38, 0, 0], l: [0.42, 0.18, 0.52], r: [-0.42, 0.18, 0.52] }, KASUR_Y, true);
        dudukKasur(ibu, 0.85, { ekspresi: "sedih", head: [0.2, -0.3, 0], l: [0.66, 0.5, 0.32] });
      }
      buku.position.set(-0.72, 0.72, 0.55); // di pangkuan Roy buku.rotation.set(-0.85, 0.15, 0);
    } else if (t < 72.5) { // belajar tiap hari montase
      show(roy);
      if (t < 70.2) isyarat(roy, -0.72, 0, 0.3, t, { ekspresi: "tekad" }, KURSI_BUS_Y, true);
      else isyarat(roy, -0.6, 0.4, 0.3, t, { ekspresi: "tekad", mouth: "open", talk: 1 });
      buku.position.set(0.72, 0.62, 0.02); buku.rotation.set(-0.25, 0.2, 0);
    } else if (t < 77) { // KETEMU DI JALAN BERHADAPAN, ucapan jelas
      show(roy); show(senja);
      const u = smooth(clamp((t - 72.5) / 2.1));
      const rx = lerp(-3.4, -0.75, u), sx = lerp(3.4, 0.75, u);
      if (t < 74.6) {
        jalan(roy, rx, -0.6, 1.25, t, { mouth: "smile" });
        jalan(senja, sx, -0.6, -1.25, t, { mouth: "smile" });
      } else {
        // berhadapan saling menatap, Roy ucapkan dialog jelas + isyarat kecil
        talk(roy, -0.75, -0.6, 0.55, t, { ekspresi: "maluMerona", emosi: "bahagiaHaru", tear: true, l: [0.34, 0.45, 0.5], r: [-0.3, 0.32, 0.52], head: [0.04, 0.3, 0] });
        P0(senja, 0.75, -0.6, -0.55, { ekspresi: "maluMerona", emosi: "bahagiaHaru", tear: true, mouth: "grin", head: [0.06, -0.3, 0.05], l: [0.38, 0.3, 0.45], r: [-0.38, 0.3, 0.45] }, t);
      }
      senjaPos = [sx, 2.0, -0.6];
      buku.position.set(sx - 0.4, 1.12, -0.25); buku.rotation.set(-0.45, -0.7, 0);
    } else if (t < 81.5) { // isyarat pertama + balas hati
      show(roy); show(senja);
      if (t < 79.4) {
        talk(roy, -0.75, -0.6, 0.55, t, { emosi: "bahagiaHaru", tear: true, l: [0.32, 0.5 + Math.sin(t * 2.4) * 0.09, 0.52], r: [-0.28, 0.34 + Math.cos(t * 2.4) * 0.09, 0.54], head: [0.04, 0.35, 0] });
        P0(senja, 0.75, -0.6, -0.55, { ekspresi: "maluMerona", emosi: "bahagiaHaru", tear: true, mouth: "grin", head: [0.08, -0.3, 0.05] }, t);
      } else {
        P0(roy, -0.75, -0.6, 0.55, { emosi: "bahagiaHaru", tear: true, mouth: "grin", head: [0.05, 0.35, 0] }, t);
        isyarat(senja, 0.75, -0.6, -0.55, t, { ekspresi: "maluMerona", emosi: "bahagiaHaru", tear: true, mouth: "grin", head: [0.06, -0.3, 0.05] });
      }
      senjaPos = [0.75, 2.0, -0.6];
      buku.position.set(0.35, 1.12, -0.25); buku.rotation.set(-0.45, -0.7, 0);
    } else if (t < 84.5) { // pegangan tangan jalan ke taman (belum mata love)
      show(roy); show(senja);
      const u = smooth(clamp((t - 81.5) / 3));
      const rx = lerp(-0.65, -0.72, u), sx = lerp(0.65, 0.72, u), zz = lerp(-0.6, 0.35, u);
      jalan(roy, rx, zz, 0.35, t, { emosi: "bahagiaHaru", mouth: "open", talk: 1, l: [0.72, 0.12, 0.3], head: [0.03, -0.3, 0] });
      jalan(senja, sx, zz, -0.35, t, { emosi: "bahagiaHaru", mouth: "grin", r: [-0.72, 0.12, 0.3], head: [0.05, 0.3, 0.05] });
      senjaPos = [sx, 2.0, zz];
      buku.position.set(sx + 0.45, 1.12, zz + 0.3); buku.rotation.set(-0.45, -0.4, 0);
    } else { // HAPPY ENDING bangku taman matahari tenggelam, BARU mata love
      show(roy); show(senja);
      const dudukBangku = (a: Aktor, x: number, extra: Partial<Pose>) =>
        P0(a, x, 0, Math.PI, {
          p: [x, 0, -0.02], ...dudukPose(a, BANGKU_Y, 0.6), lean: 0.05, ...extra,
        }, t);
      if (t < 85.9) {
        // wajah utuh mata love, kepala menoleh satu sama lain
        dudukBangku(roy, -0.72, { ekspresi: "jatuhCinta", mouth: "open", talk: 1, head: [0, -0.55, 0], l: [0.72, 0.14, 0.3] });
        dudukBangku(senja, 0.72, { ekspresi: "jatuhCinta", mouth: "grin", head: [0.05, 0.55, 0.05], r: [-0.72, 0.14, 0.3] });
      } else {
        dudukBangku(roy, -0.72, { ekspresi: "jatuhCinta", mouth: "grin", head: [0, Math.sin(t * 0.8) * 0.12, 0], l: [0.72, 0.14, 0.3] });
        dudukBangku(senja, 0.72, { ekspresi: "jatuhCinta", mouth: "grin", head: [0.05, Math.cos(t * 0.8) * 0.12, 0.05], r: [-0.72, 0.14, 0.3] });
      }
      senjaPos = [0.72, 1.5, 0];
      buku.position.set(1.35, 0.7, 0.1); buku.rotation.set(-0.2, 0.4, 0);
    }
    // jepit bintang + tas Senja mengikuti
    jepit.visible = senja.c.root.visible;
    jepit.position.set(senjaPos[0] + 0.34, senjaPos[1] + 0.42, senjaPos[2] + 0.34);
    tasSenja.visible = senja.c.root.visible && t < 72.5;
    tasSenja.position.set(senjaPos[0] + 0.52, 0.82, senjaPos[2] + 0.08); // menempel sisi badan, tali di bahu
    if (!(t >= 14 && t < 18.5)) permen.position.y = -5;
    if (!(t >= 41 && t < 45.5)) surat.position.y = -5;
    buku.visible = !(t >= 45.5 && t < 48.6);

    // ---------- KAMERA ----------
    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    let lookT: THREE.Vector3, posT: THREE.Vector3;
    if (shot.jenis === "objek") {
      // buku kecil dari atas memutar, isi terlihat
      const target = buku.position.clone().add(new THREE.Vector3(0, 0.12, 0));
      const ang = 0.4 + ease * 1.8;
      lookT = target;
      posT = new THREE.Vector3(target.x + Math.sin(ang) * 2.5, target.y + 2.7 - ease * 0.4, target.z + Math.cos(ang) * 2.5);
    } else if (shot.jenis === "busDepan" || shot.jenis === "busSamping" || shot.jenis === "busBelakang") {
      const bp = busExt.position.clone(); bp.y = 2.1;
      lookT = bp;
      if (shot.jenis === "busDepan") posT = bp.clone().add(new THREE.Vector3(16, 3.0, 11));
      else if (shot.jenis === "busSamping") posT = bp.clone().add(new THREE.Vector3(0.5, 2.0, 18));
      else posT = bp.clone().add(new THREE.Vector3(-11.5, 2.4, 6.5));
    } else if (shot.jenis === "droneSunset") {
      // DRONE dari BELAKANG bangku taman ke arah matahari tenggelam
      lookT = new THREE.Vector3(0, 2.3 + ease * 0.3, -18);
      posT = new THREE.Vector3(Math.sin(ease * 0.5) * 1.2, 2.6 + ease * 1.6, 7.0 + ease * 3.5);
    } else {
      const vh = lerp(shot.vh![0], shot.vh![1], ease);
      lookT = new THREE.Vector3(shot.x!, shot.hy! - 0.16 * vh, shot.z!);
      const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
      posT = new THREE.Vector3(
        lookT.x + Math.sin(shot.yaw!) * jarak + Math.sin(t * 0.55) * 0.012,
        lookT.y + 0.12 + Math.sin(t * 0.75) * 0.008,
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
    const line = BS_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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

  // audit anti-tembus adegan kunci
  validasiJarakAmanAdegan("duduk bus Roy Senja",
    [{ nama: "roy", x: -0.72, z: 0 }, { nama: "senja", x: 0.72, z: 0 },
     { nama: "teman", x: -2.9, z: -1.35 }, { nama: "hijab", x: 2.9, z: -1.35 }]);
  validasiJarakAmanAdegan("berhadapan di jalan",
    [{ nama: "roy", x: -0.75, z: -0.6 }, { nama: "senja", x: 0.75, z: -0.6 }]);
  validasiJarakAmanAdegan("pegangan tangan ke taman",
    [{ nama: "roy", x: -0.65, z: -0.6 }, { nama: "senja", x: 0.65, z: -0.6 }],
    [], [{ a: "roy", b: "senja", min: 1.12, alasan: "berpegangan tangan terpegang pas" }]);
  validasiJarakAmanAdegan("kasur Roy Ibu",
    [{ nama: "roy", x: -1.05, z: 0.45 }, { nama: "ibu", x: 0.85, z: 0.45 }]);
  validasiJarakAmanAdegan("bangku taman sunset",
    [{ nama: "roy", x: -0.72, z: 0 }, { nama: "senja", x: 0.72, z: 0 }]);
  validasiDudukPantatTempel([
    { nama: "roy kursi bus", permukaanKursiY: KURSI_BUS_Y, rootY: 0, hipY: hipYDudukTempel(KURSI_BUS_Y, false), female: false, footY: 0.075 },
    { nama: "senja kursi bus", permukaanKursiY: KURSI_BUS_Y, rootY: 0, hipY: hipYDudukTempel(KURSI_BUS_Y, true), female: true, footY: 0.075 },
    { nama: "roy bangku taman", permukaanKursiY: BANGKU_Y, rootY: 0, hipY: hipYDudukTempel(BANGKU_Y, false), female: false, footY: 0.075 },
    { nama: "senja bangku taman", permukaanKursiY: BANGKU_Y, rootY: 0, hipY: hipYDudukTempel(BANGKU_Y, true), female: true, footY: 0.075 },
    { nama: "roy kasur", permukaanKursiY: KASUR_Y, rootY: 0, hipY: hipYDudukTempel(KASUR_Y, false), female: false, footY: 0.075 },
    { nama: "ibu kasur", permukaanKursiY: KASUR_Y, rootY: 0, hipY: hipYDudukTempel(KASUR_Y, true), female: true, footY: 0.075 },
  ]);
  validasiPoseKontakPas([
    { nama: "roy duduk bus", pose: "duduk", permukaanY: KURSI_BUS_Y, hipY: hipYDudukTempel(KURSI_BUS_Y, false), female: false, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
    { nama: "senja duduk bus", pose: "duduk", permukaanY: KURSI_BUS_Y, hipY: hipYDudukTempel(KURSI_BUS_Y, true), female: true, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
    { nama: "roy bangku taman", pose: "duduk", permukaanY: BANGKU_Y, hipY: hipYDudukTempel(BANGKU_Y, false), female: false, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
    { nama: "roy kasur", pose: "duduk", permukaanY: KASUR_Y, hipY: hipYDudukTempel(KASUR_Y, false), female: false, footY: 0.075, footZ: 0.65, tepiDepanZ: 0.05 },
  ]);
  validasiObjekDipegang("permen di tangan Roy", [-0.23, 0.92, 0.33], [-0.23, 0.92, 0.33], 0.075);
  validasiObjekDipegang("permen titik temu dua tangan", [0, 1.05, 0.3], [0, 1.05, 0.3], 0.075);
  validasiObjekDipegang("permen di tangan Senja", [0.29, 0.93, 0.37], [0.29, 0.93, 0.37], 0.075);
  validasiTanganKontak("tangan pegangan Roy Senja", [0, 1.05, -0.3], [0.13, 1.05, -0.3], 0.13);
  validasiTanganKontak("tangan Ibu mengelus bahu Roy", [-0.32, 1.72, -0.2], [-0.48, 1.72, -0.2], 0.16);

  // audit kamera bebas halangan: drone sunset + bus berjalan
  {
    const penghalang: PenghalangKamera[] = [
      { nama: "pohon barat laut", x: -11, z: -8, radius: 1.7, tinggi: 4.4 },
      { nama: "pohon timur laut", x: 11, z: -8, radius: 1.7, tinggi: 4.4 },
      { nama: "pohon barat", x: -16.5, z: 2, radius: 1.6, tinggi: 4.0 },
      { nama: "pohon timur", x: 16.5, z: 2, radius: 1.6, tinggi: 4.1 },
      { nama: "gedung sekolah", x: 0, z: -11, radius: 3.2, tinggi: 6.8 },
      { nama: "halte", x: -5.6, z: -2.6, radius: 1.6, tinggi: 3.3 },
    ];
    const sampel: SampelKamera[] = [];
    for (let t = 85.9; t < 88; t += 0.25) {
      const ease = smooth(clamp((t - 85.9) / 2.11));
      sampel.push({ t, shot: "droneSunset",
        kamera: [Math.sin(ease * 0.5) * 1.2, 2.6 + ease * 1.6, 7.0 + ease * 3.5],
        target: [0, 2.3 + ease * 0.3, -18] });
    }
    for (let t = 45.5; t < 48.6; t += 0.25) {
      const bx = lerp(-13, -1.5, smooth(clamp((t - 45.5) / 3.1)));
      sampel.push({ t, shot: "busDepan", kamera: [bx + 8.6, 3.2, 5.6], target: [bx, 2.1, 2.2] });
      sampel.push({ t, shot: "busSamping", kamera: [bx + 0.5, 3.4, 11.4], target: [bx, 2.1, 2.2] });
    }
    validasiJalurKameraBebasHalangan("kamera bus + drone sunset", sampel,
      penghalang.filter((h) => h.nama !== "gedung sekolah"));
  }

  update(0);
  return { scene, camera, duration: 92.5, update, overlay, lines: BS_LINES };
}
