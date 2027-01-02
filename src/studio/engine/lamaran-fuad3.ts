// FUAD Ep.3 "Sopir Pengantin Salah Jemput" 95 detik, 5 klip x 19 detik.
// Mobil pengantin bisa dinaiki anti-tembus: pintu dipegang gagangnya,
// pengantin duduk pantat tempel jok, gaun tidak tembus pintu/jok,
// Fuad duduk tengah jok tangan di setir. Tanpa watermark; nama
// Dunia Bloxe plang pilar gedung + stiker pintu mobil, tersorot sebentar.
import * as THREE from "three";
import { box, clamp, cyl, mat, mesh, sph, textPlane } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { makePerwiraFuad, makePakWira } from "./karakter-pejabat-perwira";
import { validasiJarakAmanAdegan, validasiSorotKameraAntiTembus } from "./jarak-aman";

export interface Fu3Line { start: number; dur: number; speaker: string; scene: number; text: string }
export const FU3_LINES: Fu3Line[] = [
  { start: 2.6, dur: 2.208, speaker: "ibukos", scene: 0, text: "FUAD! Kamu bawa pengantin orang?!" },
  { start: 5.158, dur: 3.399, speaker: "fuad", scene: 0, text: "Hari ini aku sopir pengantin. Baru sampai, sudah disalahkan." },
  { start: 8.907, dur: 1.537, speaker: "arman", scene: 0, text: "Lho, itu bukan pengantinku!" },
  { start: 10.793, dur: 1.537, speaker: "ratna", scene: 0, text: "Lho, ini bukan gedungku?" },
  { start: 12.68, dur: 2.147, speaker: "fuad", scene: 0, text: "Kok gue yang disalahkan? Gue cuma sopir." },
  { start: 15.177, dur: 2.086, speaker: "burt", scene: 0, text: "Pengantinnya salah, Bu. Salah orang." },
  { start: 19.4, dur: 2.33, speaker: "roy", scene: 1, text: "Bang, catatannya Gang Melati lima." },
  { start: 22.08, dur: 2.696, speaker: "fuad", scene: 1, text: "Tulisanmu kelipet, Roy. Kelihatan lima belas." },
  { start: 25.127, dur: 1.781, speaker: "ibukos", scene: 1, text: "Nama kos Ibu ikut malu!" },
  { start: 27.257, dur: 0.651, speaker: "ibuibu", scene: 1, text: "PLEIBOI!" },
  { start: 28.259, dur: 1.994, speaker: "fuad", scene: 1, text: "Bu, saya mau menjelaskan dulu." },
  { start: 30.603, dur: 2.971, speaker: "ratna", scene: 1, text: "Sopir asliku mogok. Makanya aku ikut mobil ini." },
  { start: 33.924, dur: 1.689, speaker: "arman", scene: 1, text: "Pengantinku Dewi masih di rumah?!" },
  { start: 40.2, dur: 2.635, speaker: "ratna", scene: 2, text: "Mas sopir pengantin, ya? Mobilku mogok." },
  { start: 43.985, dur: 1.872, speaker: "fuad", scene: 2, text: "Siap. Tujuan gedung mana, Mbak?" },
  { start: 46.608, dur: 2.513, speaker: "ratna", scene: 2, text: "Gedung Seruni, Mas. Cepat, akadku sebentar lagi." },
  { start: 52.071, dur: 2.88, speaker: "fuad", scene: 2, text: "Alamatnya mirip, gedungnya beda. Aku belum tahu." },
  { start: 57.3, dur: 3.093, speaker: "dewi", scene: 3, text: "Roy, aku Dewi. Aku masih di Gang Melati lima!" },
  { start: 60.643, dur: 2.422, speaker: "fuad", scene: 3, text: "Siap. Mbak Ratna kuantar dulu, gedungnya sebelah." },
  { start: 64.515, dur: 1.811, speaker: "bimo", scene: 3, text: "Ratna! Akhirnya kamu datang." },
  { start: 66.576, dur: 2.513, speaker: "ratna", scene: 3, text: "Makasih, Mas Fuad. Kamu penyelamatku." },
  { start: 70.34, dur: 2.239, speaker: "fuad", scene: 3, text: "Mbak Dewi, maaf lama. Silakan naik." },
  { start: 72.828, dur: 2.33, speaker: "dewi", scene: 3, text: "Cepat, Mas. Akadku sepuluh menit lagi." },
  { start: 78.2, dur: 1.872, speaker: "arman", scene: 4, text: "Dewi! Itu pengantinku!" },
  { start: 80.322, dur: 1.598, speaker: "dewi", scene: 4, text: "Untung Mas Fuad datang." },
  { start: 82.17, dur: 2.727, speaker: "ibukos", scene: 4, text: "Fuad salah jemput, tapi dua pengantin selamat." },
  { start: 85.147, dur: 2.635, speaker: "burt", scene: 4, text: "Tadi kita tuduh, sekarang kita malu." },
  { start: 88.032, dur: 1.872, speaker: "fuad", scene: 4, text: "Kok gue lagi yang jadi korban?" },
  { start: 90.155, dur: 2.269, speaker: "ibukos", scene: 4, text: "Tuh kan, Fuad sama dua pengantin!" },
  { start: 93.074, dur: 1.17, speaker: "fuad", scene: 4, text: "Besok gue jelaskan." },
];
export const FU3_BEATS = FU3_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "fuad-ep3" }));
export const FU3_DUR = 95.0;
const lineOf = (t: number) => { let li = 0; FU3_LINES.forEach((l, i) => { if (t >= l.start) li = i; }); return li; };
const ease = (u: number) => { u = clamp(u); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, u: number) => a + (b - a) * ease(u);

export function createLamaranFuad3() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#bcd9ea");
  scene.fog = new THREE.Fog("#bcd9ea", 45, 110);
  scene.add(new THREE.HemisphereLight("#fff6e8", "#7a8a72", 1.5));
  const sun = new THREE.DirectionalLight("#ffedd2", 1.7);
  sun.position.set(8, 15, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 0.5, far: 80 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#ffe8d8", 0.8); fill.position.set(-9, 8, 14); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 300);

  // ---------- SET: 4 lokasi warna seimbang 60-30-10 ----------
  const ground = mesh(new THREE.PlaneGeometry(90, 60), mat("#8fae7e", 0.95), 0, -0.06, 0, scene, false);
  ground.rotation.x = -Math.PI / 2;
  box(34, 0.08, 7.5, mat("#9aa0a4", 0.95), 0, -0.01, -1.2, scene); // jalan aspal
  box(34, 0.09, 0.28, mat("#f2ead8", 0.9), 0, 0.0, -1.2, scene); // marka
  box(34, 0.1, 2.2, mat("#cbb894", 0.95), 0, 0.0, 2.6, scene); // trotoar

  function gedung(warna: string, aksen: string, nama: string, plang?: string) {
    const g = new THREE.Group(); scene.add(g);
    box(22, 7.2, 0.5, mat(warna, 0.9), 0, 3.6, -5.2, g);
    box(23, 0.7, 1.6, mat(aksen, 0.85), 0, 7.4, -5.0, g); // atap lis
    box(6.4, 4.4, 0.3, mat("#6a4a34", 0.85), 0, 2.2, -4.9, g); // pintu masuk kayu
    box(5.6, 3.8, 0.32, mat("#b8d8ea", 0.3), 0, 2.1, -4.88, g);
    box(0.18, 3.8, 0.34, mat("#6a4a34", 0.85), 0, 2.1, -4.86, g);
    [-8.5, -5.2, 5.2, 8.5].forEach((x) => { box(2.2, 3.2, 0.2, mat("#fdf6ec", 0.8), x, 3.4, -4.92, g); box(1.9, 2.9, 0.22, mat("#a8cce0", 0.3), x, 3.4, -4.9, g); });
    [-3.6, 3.6].forEach((x) => { cyl(0.32, 0.38, 5.6, mat("#f2e6d2", 0.85), x, 2.8, -4.2, g, 14); box(0.95, 0.35, 0.95, mat(aksen, 0.85), x, 5.75, -4.2, g); });
    const sign = textPlane(nama, 5.2, 0.85, "#ffffff", aksen, "bold 58px Arial, sans-serif");
    sign.position.set(0, 6.35, -4.9); g.add(sign);
    // karpet tosca + bunga aksen kecil + tanaman
    box(3.4, 0.06, 5.5, mat("#3f8a8a", 0.95), 0, 0.03, -2.2, g);
    [-2.6, 2.6].forEach((x) => { cyl(0.42, 0.5, 0.6, mat("#a86a4a", 0.9), x, 0.3, -3.9, g, 14); sph(0.62, mat("#5f9a68", 0.9), x, 1.15, -3.9, g);
      ["#f2a8c0", "#fdf0f4", "#f6d878"].forEach((w, i) => sph(0.13, mat(w, 0.85), x + Math.cos(i * 2.1) * 0.45, 1.35 + (i % 2) * 0.2, -3.55, g)); });
    if (plang) { // plang Dunia Bloxe pilar gerbang, tersorot sebentar saat mobil masuk
      box(0.85, 3.4, 0.85, mat("#e8d8bc", 0.9), -3.9, 1.7, -3.6, g);
      const p = textPlane(plang, 1.9, 0.55, "#ffffff", "#2e6a8a", "bold 64px Arial, sans-serif");
      p.position.set(-3.9, 2.55, -3.14); g.add(p);
      sph(0.2, mat("#f6e8b8", 0.4, "#f6d878", 0.8), -3.9, 3.65, -3.6, g);
    }
    return g;
  }
  function rumah(warna: string, aksen: string, gang: string) {
    const g = new THREE.Group(); scene.add(g);
    box(13, 5.4, 0.5, mat(warna, 0.9), 1.5, 2.7, -5.4, g);
    const atap = box(14, 0.35, 3.4, mat("#7a4a38", 0.9), 1.5, 5.7, -4.6, g); atap.rotation.x = 0.32;
    box(1.7, 3.2, 0.25, mat(aksen, 0.85), 3.4, 1.6, -5.1, g); // pintu
    sph(0.08, mat("#c8a85a", 0.35), 2.85, 1.55, -4.92, g);
    [-2.2, 0.6, 6.2].forEach((x) => { box(1.9, 2.0, 0.2, mat("#fdf6ec", 0.8), x, 3.0, -5.12, g); box(1.6, 1.7, 0.22, mat("#a8cce0", 0.3), x, 3.0, -5.1, g); });
    box(9, 0.18, 2.4, mat("#cbb894", 0.95), 1.5, 0.09, -3.9, g); // teras
    [-3.5, -1, 1.5, 4, 6.5].forEach((x) => box(0.16, 1.15, 0.16, mat("#5a4632", 0.9), x, 0.58, -2.85, g));
    box(11, 0.14, 0.14, mat("#5a4632", 0.9), 1.5, 1.12, -2.85, g);
    const sign = textPlane(gang, 2.6, 0.6, "#ffffff", "#2e6a4a", "bold 60px Arial, sans-serif");
    sign.position.set(-4.6, 2.3, -3.4); g.add(sign);
    box(0.16, 2.3, 0.16, mat("#6a5638", 0.9), -4.6, 1.15, -3.45, g);
    [[-5.8, -4.2], [7.8, -4.0]].forEach(([x, z]) => { cyl(0.22, 0.3, 1.7, mat("#7a5638", 0.95), x, 0.85, z, g, 10); sph(1.15, mat("#5f9a68", 0.9), x, 2.6, z, g); sph(0.8, mat("#74ae7e", 0.9), x + 0.7, 2.1, z + 0.3, g); });
    return g;
  }
  const setGedung = gedung("#e3c9a2", "#8a5a3a", "GEDUNG MELATI", "Dunia Bloxe");
  const setSeruni = gedung("#a8b89a", "#5a6e4a", "GEDUNG SERUNI");
  const setRatna = rumah("#c08a68", "#2e7a8a", "Gang Melati 15");
  const setDewi = rumah("#8aa4b8", "#a85a5a", "Gang Melati 5");
  // mobil mogok Ratna: kap terbuka, sopir di samping
  const mogok = new THREE.Group(); mogok.position.set(5.6, 0, -3.3); mogok.rotation.y = 0.12; setRatna.add(mogok);
  box(3.4, 0.7, 1.5, mat("#7a9ab8", 0.6), 0, 0.65, 0, mogok);
  box(1.9, 0.85, 1.35, mat("#9ab8cc", 0.35), -0.25, 1.4, 0, mogok);
  const kap = box(1.25, 0.1, 1.4, mat("#5a7a94", 0.6), 1.55, 1.35, 0, mogok); kap.rotation.z = 0.75;
  [[-1.15, 0.78], [1.15, 0.78]].forEach(([x, z]) => { const w = cyl(0.36, 0.36, 0.24, mat("#2e2e36", 0.9), x, 0.36, z, mogok, 18); w.rotation.x = Math.PI / 2; });

  // ---------- MOBIL PENGANTIN bisa dinaiki anti-tembus ----------
  const car = new THREE.Group(); scene.add(car);
  const pearl = mat("#f4efe6", 0.35), tosca = mat("#2e8a8a", 0.5), kaca = mat("#a8cce0", 0.25), jokM = mat("#b98a5e", 0.9);
  const kacaPintu = new THREE.MeshStandardMaterial({ color: "#b8d8ea", transparent: true, opacity: 0.32, roughness: 0.25 });
  box(5.1, 0.78, 1.92, pearl, 0, 0.78, 0, car); // bodi bawah
  box(5.15, 0.2, 1.96, tosca, 0, 0.42, 0, car); // lis tosca
  box(1.15, 0.5, 1.8, pearl, 2.15, 1.28, 0, car); // kap depan
  box(0.9, 0.45, 1.8, pearl, -2.25, 1.25, 0, car); // bagasi
  // kabin terbuka sisi kamera: atap, pilar, sisi belakang, kaca depan/belakang
  box(3.1, 0.16, 1.85, pearl, -0.2, 2.8, 0, car);
  box(3.1, 1.3, 0.12, pearl, -0.2, 1.85, -0.9, car); // sisi jauh
  box(2.9, 0.85, 0.1, kaca, -0.2, 2.0, -0.88, car);
  [[-1.68, 0.88], [-0.38, 0.88], [1.22, 0.88], [-1.68, -0.88], [1.22, -0.88]].forEach(([x, z]) => box(0.16, 1.65, 0.16, pearl, x, 1.98, z, car));
  const kacaDepan = box(0.1, 1.25, 1.7, kaca, 1.42, 1.92, 0, car); kacaDepan.rotation.z = -0.28;
  const kacaBelakang = box(0.1, 1.15, 1.7, kaca, -1.85, 1.9, 0, car); kacaBelakang.rotation.z = 0.3;
  // jok: belakang + depan, dudukan y0,95 pantat tempel, sandaran
  box(1.15, 0.22, 1.6, jokM, -1.0, 0.95, 0, car); box(0.24, 1.05, 1.6, jokM, -1.55, 1.45, 0, car);
  box(1.0, 0.22, 0.78, jokM, 0.62, 0.95, 0.42, car); box(0.24, 1.05, 0.78, jokM, 0.12, 1.45, 0.42, car);
  box(1.0, 0.22, 0.78, jokM, 0.62, 0.95, -0.42, car); box(0.24, 1.05, 0.78, jokM, 0.12, 1.45, -0.42, car);
  box(0.5, 0.55, 1.7, mat("#6a5638", 0.85), 1.55, 1.32, 0, car); // dashboard
  const setir = mesh(new THREE.TorusGeometry(0.34, 0.055, 10, 24), mat("#2e2e36", 0.6), 1.28, 1.62, 0.42, car);
  setir.rotation.y = Math.PI / 2 - 0.25;
  // pintu sisi kamera berengsel, gagang dipegang Fuad
  function pintu(hingeX: number, lebar: number, stiker: boolean) {
    const h = new THREE.Group(); h.position.set(hingeX, 0, 0.97); car.add(h);
    box(lebar, 0.95, 0.1, pearl, lebar / 2, 1.05, 0, h);
    box(lebar - 0.14, 1.0, 0.08, kacaPintu, lebar / 2, 2.12, 0, h);
    box(lebar, 0.12, 0.11, pearl, lebar / 2, 2.68, 0, h);
    box(0.34, 0.09, 0.09, mat("#c8a85a", 0.35), lebar - 0.28, 1.42, 0.09, h); // gagang
    if (stiker) { const s = textPlane("Dunia Bloxe", 0.95, 0.3, "#ffffff", "#2e6a8a", "bold 64px Arial, sans-serif");
      s.position.set(lebar / 2, 0.95, 0.07); h.add(s); }
    return h;
  }
  const pintuBelakang = pintu(-1.62, 1.18, true);
  const pintuDepan = pintu(-0.32, 1.45, false);
  const roda: THREE.Object3D[] = [];
  [[-1.72, 0.95], [1.72, 0.95], [-1.72, -0.95], [1.72, -0.95]].forEach(([x, z]) => {
    const w = new THREE.Group(); w.position.set(x, 0.44, z); car.add(w);
    const ban = cyl(0.44, 0.44, 0.26, mat("#2e2e36", 0.9), 0, 0, 0, w, 22); ban.rotation.x = Math.PI / 2;
    const velg = cyl(0.24, 0.24, 0.28, mat("#d8d8dc", 0.35), 0, 0, 0, w, 18); velg.rotation.x = Math.PI / 2;
    roda.push(w);
  });
  [[2.58, 0.62], [2.58, -0.62]].forEach(([x, z]) => sph(0.17, mat("#f6e8b8", 0.35, "#f6d878", 0.7), x, 1.05, z, car));
  // pita + bunga di kap
  const pita = box(0.14, 0.06, 1.5, tosca, 2.15, 1.56, 0, car); pita.rotation.y = 0.0;
  ["#f2a8c0", "#fdf0f4", "#f6d878"].forEach((w, i) => sph(0.15, mat(w, 0.85), 2.15 + (i - 1) * 0.22, 1.66, (i % 2) * 0.3 - 0.15, car));

  // properti: buket x2, catatan, HP
  function buketBaru() { const b = new THREE.Group(); scene.add(b);
    cyl(0.05, 0.16, 0.55, mat("#7ab88a", 0.85), 0, -0.28, 0, b, 10);
    ["#f28ab0", "#f6c8d8", "#fdf0f4", "#f2a8c0", "#ffffff"].forEach((w, i) => sph(0.17, mat(w, 0.85), Math.cos(i * 1.26) * 0.24, 0.12 + (i % 2) * 0.14, Math.sin(i * 1.26) * 0.24, b));
    return b; }
  const buketRatna = buketBaru(), buketDewi = buketBaru();
  const catatan = new THREE.Group(); scene.add(catatan);
  box(0.62, 0.8, 0.04, mat("#ffffff", 0.9), 0, 0, 0, catatan);
  const ct = textPlane("Gang Melati 15", 0.58, 0.3, "#2e2e36", "#ffffff", "bold 52px Arial, sans-serif");
  ct.position.set(0, 0.12, 0.04); catatan.add(ct);
  const lipat = box(0.62, 0.34, 0.05, mat("#f2ead8", 0.9), 0, -0.24, 0.05, catatan); lipat.rotation.x = -0.5;
  const hp = box(0.3, 0.55, 0.06, mat("#2e2e36", 0.4), 0, -5, 0, scene);
  const props = [buketRatna, buketDewi, catatan, hp];
  // gaun pengantin mengikuti Ratna/Dewi
  function gaunBaru(warna: string) { const g = new THREE.Group(); scene.add(g);
    const cone = cyl(0.3, 0.62, 1.25, mat(warna, 0.85), 0, 0.62, 0, g, 24); cone.scale.z = 0.88;
    return g; }
  const gaunRatna = gaunBaru("#fdf4ec"), gaunDewi = gaunBaru("#f6e8f0");

  // ---------- CAST anti-kembar ----------
  const castAnti = pilihCastAntiKembar([
    { nama: "ratna", id: 52, motif: 16, outfit: "kebayaC" },
    { nama: "dewi", id: 88, motif: 15, outfit: "kebayaG" },
    { nama: "arman", id: 24, motif: 35, outfit: "navy" },
    { nama: "bimo", id: 33, motif: 36, outfit: "brown" },
    { nama: "roy", id: 41, motif: 59, outfit: "green" },
    { nama: "ibukos", id: 138, motif: 64, outfit: "mustard" },
    { nama: "burt", id: 168, motif: 41, outfit: "kebayaM" },
    { nama: "butini", id: 103, motif: 48, outfit: "kebayaM" },
    { nama: "sopir", id: 67, motif: 38, outfit: "plaid" },
  ]);
  const hairFix: Record<string, string> = { ratna: "sanggul", dewi: "long", arman: "swoop", bimo: "curly", roy: "fringe", ibukos: "hijab", burt: "hijabSegi", butini: "bun", sopir: "buzz" };
  castAnti.forEach((ca) => { (ca.spec as any).hairStyle = hairFix[ca.nama]; });
  const CEWEK = new Set(["ratna", "dewi", "ibukos", "burt", "butini"]);
  castAnti.forEach((ca) => { if (CEWEK.has(ca.nama)) { ca.spec.female = true; ca.spec.mustache = false; ca.spec.peci = false; } });
  validasiCastAntiKembar(castAnti);
  interface Aktor { c: Character; motif: number; nama: string }
  const aktor: Record<string, Aktor> = {};
  castAnti.forEach((ca) => { const c = new Character(ca.spec); scene.add(c.root); aktor[ca.nama] = { c, motif: ca.motif!, nama: ca.nama }; });
  const fuadC = makePerwiraFuad(); scene.add(fuadC.root); aktor.fuad = { c: fuadC, motif: 0, nama: "fuad" };
  const wiraC = makePakWira(); scene.add(wiraC.root); aktor.pakwira = { c: wiraC, motif: 0, nama: "pakwira" };
  const all = Object.values(aktor);
  const LAYER: Record<string, Pose["layer"]> = { arman: "jas", bimo: "jas", roy: "hoodie" };
  let kacamata: THREE.Object3D | null = null;
  fuadC.root.traverse((o) => { if (o.name === "kacamata-fuad") kacamata = o; });
  const setKacamataAtas = (atas: boolean) => { if (!kacamata) return;
    if (atas) { kacamata.position.set(0, 0.4, 0.16); kacamata.rotation.set(-0.38, 0, 0); }
    else { kacamata.position.set(0, 0, 0); kacamata.rotation.set(0, 0, 0); } };
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.root.visible = true; a.c.root.rotation.set(0, 0, 0);
    a.c.pose({ layer: LAYER[a.nama] ?? "none", p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2 + x) * 0.035, 0.08], r: [-0.44, -0.02 + Math.cos(t * 2 + z) * 0.035, 0.08],
      mouth: "smile", ...extra }, t);
    if (a.motif) applyMotifBaju(a.c, a.motif);
  };
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.2);
    P0(a, x, z, ry, { p: [x, Math.abs(Math.cos(t * 5.2)) * 0.06, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.16, s * 0.38], rf: [-0.18, 0.08 + Math.max(0, -s) * 0.16, -s * 0.38],
      l: [0.44, 0, -s * 0.3], r: [-0.44, 0, s * 0.3], lean: 0.1, ...extra }, t);
  };

  type Place = [number, number, number, string];
  const IBU: Record<string, Place> = { ibukos: [3.1, 0.35, -0.55, "bisik"], burt: [4.45, 0.05, -0.65, "bisik"], butini: [5.8, 0.35, -0.75, "bisik"] };
  const GEDUNG: Record<string, Place> = { fuad: [-1.95, 0.4, 0.35, "diri"], ratna: [-0.55, 0.4, 0.25, "diri"], arman: [1.65, -0.25, -0.35, "diri"], pakwira: [3.0, -2.1, -0.4, "diri"], ...IBU };
  const PLACE: Record<number, Record<string, Place>> = {
    0: { ...GEDUNG },
    1: { ...GEDUNG, roy: [0.85, 0.6, -0.3, "diri"], arman: [2.05, -0.6, -0.4, "diri"] },
    2: { ratna: [2.7, -1.6, -0.7, "diri"], sopir: [4.1, -2.3, 0.5, "diri"], fuad: [-0.2, -0.1, 0.6, "diri"] },
    3: { ...GEDUNG, roy: [0.85, 0.6, -0.3, "diri"] },
    4: { fuad: [-1.95, 0.4, 0.35, "diri"], dewi: [-0.55, 0.4, 0.25, "diri"], arman: [1.65, -0.25, -0.35, "diri"], pakwira: [3.0, -2.1, -0.4, "diri"], ...IBU },
  };
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShot = -1, camLastT = -1;

  const update = (t: number) => {
    const li = lineOf(t), line = FU3_LINES[li], s = line.scene;
    all.forEach((a) => { a.c.root.visible = false; });
    props.forEach((p) => { p.visible = false; });
    gaunRatna.visible = false; gaunDewi.visible = false;
    setKacamataAtas(t >= 26.6 && t < 88.0);
    // lokasi aktif
    const diSeruni = t >= 63.6 && t < 69.9, diRatna = s === 2, diDewi = t >= 69.9 && t < 76;
    setGedung.visible = !diSeruni && !diRatna && !diDewi;
    setSeruni.visible = diSeruni; setRatna.visible = diRatna; setDewi.visible = diDewi;
    // mobil: posisi + pintu
    let carX = -1.45, bukaB = 0, bukaD = 0;
    if (t < 1.3) carX = lerp(-8.5, -1.45, t / 1.3);
    else if (s === 2 && t < 40.2) carX = lerp(-8.5, -0.7, (t - 38) / 2.2);
    else if (s === 2 && t >= 51.6) carX = lerp(-0.7, 9.5, (t - 51.6) / 5.4);
    else if (s === 2) carX = -0.7;
    else if (t >= 63.3 && t < 63.6) carX = lerp(-1.45, 8.5, (t - 63.3) / 0.3);
    else if (diSeruni) carX = -1.45;
    else if (diDewi && t < 75.0) carX = -0.7;
    else if (diDewi) carX = lerp(-0.7, 8.5, (t - 75.0) / 1.0);
    else if (s === 4 && t < 76.9) carX = lerp(-8.5, -1.45, (t - 76) / 0.9);
    car.position.set(carX, 0, -1.75);
    const pintuBuka = (a: number, b: number, c: number, d: number) =>
      t < a ? 0 : t < b ? ease((t - a) / (b - a)) : t < c ? 1 : t < d ? 1 - ease((t - c) / (d - c)) : 0;
    if (t < 19) { bukaD = pintuBuka(1.3, 1.7, 2.0, 2.4); bukaB = pintuBuka(1.9, 2.3, 2.9, 3.3); }
    else if (s === 2) { bukaD = pintuBuka(40.2, 40.6, 42.6, 43.0); bukaB = pintuBuka(43.4, 43.9, 50.6, 51.1); if (t >= 51.1) bukaD = pintuBuka(51.1, 51.3, 51.5, 51.7); }
    else if (s === 3 && t < 63.6) { bukaB = pintuBuka(57.3, 57.8, 62.4, 62.9); }
    else if (diSeruni) { bukaB = pintuBuka(63.6, 64.1, 65.4, 65.9); }
    else if (diDewi) { bukaB = pintuBuka(69.9, 70.3, 74.4, 74.9); }
    else if (s === 4 && t < 80) { bukaB = pintuBuka(76.9, 77.3, 78.6, 79.1); }
    pintuBelakang.rotation.y = -1.85 * bukaB;
    pintuDepan.rotation.y = -1.85 * bukaD;
    roda.forEach((w) => { w.rotation.z = -carX / 0.44; });

    const place: Record<string, Place> = { ...(diSeruni ? { fuad: [-1.95, 0.4, 0.35, "diri"] as Place, ratna: [-0.55, 0.4, 0.25, "diri"] as Place, bimo: [1.65, -0.25, -0.35, "diri"] as Place }
      : diDewi ? { fuad: [-1.7, 0.4, 0.35, "diri"] as Place, dewi: [2.2, -1.6, -0.6, "diri"] as Place }
      : PLACE[s]) };
    // proses naik/turun mobil anti-tembus
    const dudukB: Place = [carX - 1.0, -1.75, Math.PI / 2, "dudukmobil"];
    const dudukD: Place = [carX + 0.62, -1.75, Math.PI / 2, "sopir"];
    const campur = (a: Place, b: Place, u: number): Place => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), u < 0.55 ? "jalan" : b[3]];
    if (t < 2.6) { // hook: Fuad turun, buka pintu belakang, Ratna keluar pegang lengan
      place.fuad = t < 1.3 ? dudukD : t < 2.0 ? campur(dudukD, [-1.95, 0.4, 0.35, "diri"], (t - 1.3) / 0.7) : [-1.95, 0.4, 0.35, "diri"];
      place.ratna = t < 2.0 ? dudukB : campur(dudukB, [-0.55, 0.4, 0.25, "diri"], (t - 2.0) / 0.6);
      delete place.arman; delete place.pakwira;
      if (t < 1.6) { delete place.ibukos; delete place.burt; delete place.butini; }
    }
    if (s === 2) {
      place.fuad = t < 40.2 ? dudukD : t < 43.4 ? campur(dudukD, [-1.7, 0.35, 0.5, "diri"], (t - 40.2) / 1.0)
        : t < 51.1 ? [-1.7, 0.35, 0.5, "diri"] : t < 51.7 ? campur([-1.7, 0.35, 0.5, "diri"], dudukD, (t - 51.1) / 0.6) : dudukD;
      place.ratna = t < 46.6 ? [2.7, -1.6, -0.7, "diri"] : t < 50.6 ? campur([2.7, -1.6, -0.7, "jalan"], dudukB, (t - 46.6) / 4.0) : dudukB;
    }
    if (s === 3 && t < 63.6) { // Ratna naik lagi, proses terlihat
      place.ratna = t < 61.5 ? campur([-0.55, 0.4, 0.25, "jalan"], dudukB, (t - 57.3) / 4.2) : dudukB;
      place.fuad = t < 62.9 ? [-2.45, 0.35, 0.5, "diri"] : dudukD;
      delete place.arman; delete place.pakwira; delete place.ibukos; delete place.burt; delete place.butini;
    }
    if (diSeruni) {
      place.ratna = t < 64.8 ? campur(dudukB, [-0.55, 0.4, 0.25, "diri"], (t - 63.6) / 1.2) : [-0.55, 0.4, 0.25, "diri"];
      place.fuad = t < 65.9 ? [-1.95, 0.4, 0.35, "diri"] : dudukD;
    }
    if (diDewi) {
      place.dewi = t < 72.6 ? campur([2.2, -1.6, -0.6, "jalan"], dudukB, (t - 69.9) / 2.7) : dudukB;
      place.fuad = t < 74.9 ? [-1.7, 0.4, 0.35, "diri"] : dudukD;
    }
    if (s === 4 && t < 78.2) {
      place.fuad = t < 76.9 ? dudukD : [-1.95, 0.4, 0.35, "diri"];
      place.dewi = t < 77.3 ? dudukB : campur(dudukB, [-0.55, 0.4, 0.25, "diri"], (t - 77.3) / 0.9);
    }

    for (const [nama, [x, z, ry, pose]] of Object.entries(place)) {
      const a = aktor[nama];
      const speaking = line.speaker === nama || (line.speaker === "ibuibu" && ["ibukos", "burt", "butini"].includes(nama));
      const masuk = clamp((t - line.start) / 0.35), easeM = masuk * masuk * (3 - 2 * masuk);
      const denyut = Math.sin(t * 7.5 + x * 1.7), denyut2 = Math.sin(t * 7.5 + x * 1.7 + Math.PI);
      const napas = Math.sin(t * 1.9 + x * 2.3 + z), goyang = Math.sin(t * 0.9 + x * 1.3) * 0.05;
      const spkNama = line.speaker === "ibuibu" ? "ibukos" : line.speaker;
      const spPos = place[spkNama] ?? [x, z, ry, pose];
      const yawDengar = Math.max(-0.65, Math.min(0.65, Math.atan2(spPos[0] - x, spPos[1] - z) - ry));
      let gx = x + (pose === "diri" || pose === "bisik" ? goyang : 0), gz = z, glean = 0.03 + napas * 0.02;
      let ghead: [number, number, number] = [0.03 + napas * 0.03, yawDengar * 0.75 + Math.sin(t * 0.8 + x) * 0.06, Math.sin(t * 1.1 + z) * 0.05];
      let gl: [number, number, number] = [0.44, -0.02 + napas * 0.04, 0.1];
      let gr: [number, number, number] = [-0.44, -0.02 - napas * 0.04, 0.1];
      let ghip = 0.9 + Math.abs(Math.sin(t * 1.9 + x)) * 0.012;
      const extra: Partial<Pose> = { talk: speaking ? 1 : 0, mouth: speaking ? "open" : "smile" };
      if (speaking && pose === "diri") {
        const maju = 0.2 * easeM; gx += Math.sin(ry) * maju; gz += Math.cos(ry) * maju;
        glean = 0.13 + denyut * 0.045;
        ghead = [0.06 + Math.sin(t * 7.5 + x) * 0.07, Math.sin(t * 2.2 + x) * 0.16, Math.sin(t * 3.1 + z) * 0.07];
        gl = [0.4, 0.42 * (0.55 + 0.45 * Math.max(0, denyut)), 0.42];
        gr = [-0.4, 0.42 * (0.55 + 0.45 * Math.max(0, denyut2)), 0.42];
        ghip = 0.9 + Math.abs(Math.sin(t * 7.5 + x)) * 0.02;
        if (nama === "ibukos" && li === 0) { gl = [0.55, 0.85, 0.35]; gr = [-0.3, 0.6, 0.4]; extra.ekspresi = "galak"; }
        if (nama === "fuad" && (li === 4 || li === 27)) { gl = [0.55, 0.3, 0.35]; gr = [-0.55, 0.3, 0.35]; extra.ekspresi = "kaget"; }
        if (line.speaker === "ibuibu") { gl = [0.48, 0.78, 0.3]; gr = [-0.48, 0.78, 0.3];
          ghip = 0.9 + Math.abs(Math.sin(t * 10 + x)) * 0.07; extra.ekspresi = "kaget"; }
        if (nama === "ratna" || nama === "dewi") { gl = [0.3, 0.38, 0.45]; gr = [-0.3, 0.38, 0.45]; } // buket di pangkuan
        if (nama === "roy" && li === 6) { gl = [0.32, 0.5, 0.5]; gr = [-0.32, 0.5, 0.5]; }
      } else if (pose === "diri" || pose === "bisik") {
        if ([0, 2, 8, 12, 23].includes(li)) { const mundur = Math.sin(easeM * Math.PI) * 0.18;
          gx -= Math.sin(ry) * mundur; gz -= Math.cos(ry) * mundur; ghead = [-0.12, yawDengar * 0.8, 0]; extra.ekspresi = "kaget"; }
        if ((nama === "ratna" || nama === "dewi")) { gl = [0.3, 0.36, 0.45]; gr = [-0.3, 0.36, 0.45]; }
        if (nama === "fuad") { glean = 0.02; ghead = [0.05, yawDengar * 0.6, 0]; }
        if (nama === "sopir") { gr = [-0.15, 0.85 + Math.sin(t * 3) * 0.06, 0.2]; ghead = [0.25, 0.3, 0]; } // garuk kepala
        if (nama === "roy" && li === 17) { gr = [-0.34, 0.52, 0.46]; ghead = [0.28, -0.2, 0]; } // pegang HP dengar Dewi
        if (nama === "ibukos" && li === 28) { gl = [0.34, 0.52, 0.46]; gr = [-0.34, 0.52, 0.46]; } // pegang HP memotret
      }
      if (pose === "bisik" && !speaking) { const bob = Math.sin(t * 3.4 + x * 2.1);
        glean = 0.18 + bob * 0.05; ghead = [0.24, -0.45 + bob * 0.28, 0.12];
        gr = [-0.15, 0.54 + bob * 0.04, 0.42]; gl = [0.42, 0.08, 0.3]; gx += bob * 0.04; extra.alis = "curiga"; }
      Object.assign(extra, { head: ghead, l: gl, r: gr, lean: glean });
      place[nama] = [gx, gz, ry, pose];
      if (pose === "dudukmobil" || pose === "sopir") {
        // pantat tempel jok y1,06, kaki lantai mobil, gaun di atas jok
        const tangan: Partial<Pose> = pose === "sopir"
          ? { l: [0.3, 0.62, 0.62], r: [-0.3, 0.62, 0.62], head: [0.05, speaking ? Math.sin(t * 2) * 0.2 : 0, 0] }
          : { l: [0.3, 0.34, 0.45], r: [-0.3, 0.34, 0.45] };
        P0(a, gx, gz, ry, { p: [gx, 0.16, gz], hipY: 0.9, lf: [0.2, 0.1, 0.52], rf: [-0.2, 0.1, 0.52], ...extra, ...tangan }, t);
      } else if (pose === "jalan") jalan(a, gx, gz, ry, t, extra);
      else P0(a, gx, gz, ry, { hipY: ghip, lf: [0.17, 0.075, 0], rf: [-0.17, 0.075, 0], ...extra }, t);
      if (nama === "ratna" || nama === "dewi") {
        const gaun = nama === "ratna" ? gaunRatna : gaunDewi;
        gaun.visible = true;
        const duduk = pose === "dudukmobil";
        gaun.position.set(gx, duduk ? 0.55 : 0, gz);
        gaun.scale.set(duduk ? 0.85 : 1, duduk ? 0.55 : 1, duduk ? 0.85 : 1);
        gaun.rotation.y = ry;
      }
    }
    const show = (p: THREE.Object3D, x: number, y: number, z: number, rx = 0, ry2 = 0) => { p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, ry2, 0); };
    if (place.ratna) show(buketRatna, place.ratna[0] + Math.sin(place.ratna[2]) * 0.45, place.ratna[3] === "dudukmobil" ? 1.45 : 1.15, place.ratna[1] + Math.cos(place.ratna[2]) * 0.45);
    if (place.dewi) show(buketDewi, place.dewi[0] + Math.sin(place.dewi[2]) * 0.45, place.dewi[3] === "dudukmobil" ? 1.45 : 1.15, place.dewi[1] + Math.cos(place.dewi[2]) * 0.45);
    if (li >= 6 && li <= 8 && place.roy) show(catatan, place.roy[0] + 0.1, 1.45, place.roy[1] + 0.55, -0.25, -0.2);
    if (li === 17 && place.roy) show(hp, place.roy[0] - 0.18, 1.52, place.roy[1] + 0.5, -0.3, -0.3);
    if (li === 28 && place.ibukos) show(hp, place.ibukos[0] - 0.05, 1.52, place.ibukos[1] + 0.5, -0.3, -0.55);

    // kamera aktif dracin penuh ke pembicara; shot mobil lebar sebentar
    const spk = line.speaker === "ibuibu" ? "ibukos" : li === 17 ? "roy" : line.speaker; // suara Dewi dari HP Roy
    const shotMobil = t < 2.6 || (s === 2 && t < 40.2) || (s === 2 && t >= 49.5) || (t >= 63.3 && t < 64.8) || (diDewi && t >= 74.5) || (s === 4 && t < 78.2);
    const spRaw = shotMobil ? [carX, -1.4] : (place[spk] ?? place.fuad ?? [0, 0]);
    const firstOfScene = li === 0 || FU3_LINES[li - 1].scene !== s;
    const uKam = clamp((t - line.start) / Math.max(0.3, line.dur));
    const vh = shotMobil ? 5.6 : firstOfScene ? 4.9 - uKam * 0.7 : 3.8 - uKam * 0.85;
    const yaw = (spRaw[0] < -1 ? 0.3 : spRaw[0] > 2.5 ? -0.32 : spRaw[0] < 0.5 ? 0.22 : -0.22) + (uKam - 0.5) * 0.4 + Math.sin(t * 0.9) * 0.03;
    const lookT = new THREE.Vector3(spRaw[0] + Math.sin(t * 0.7) * 0.06, shotMobil ? 1.55 : 2.02 - 0.16 * vh + Math.sin(uKam * Math.PI) * 0.08, spRaw[1]);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(lookT.x + Math.sin(yaw) * jarak, lookT.y + 0.12, lookT.z + Math.cos(yaw) * jarak);
    if (vh < 4.8) {
      const dx = lookT.x - posT.x, dz = lookT.z - posT.z, len = Math.hypot(dx, dz) || 1;
      for (const a of all) { if (!a.c.root.visible || a.nama === spk) continue;
        const ax = a.c.root.position.x, az = a.c.root.position.z;
        const uu = ((ax - posT.x) * dx + (az - posT.z) * dz) / (len * len);
        const tegak = Math.abs((ax - posT.x) * dz - (az - posT.z) * dx) / len;
        if ((uu > 0.03 && uu < 0.92 && tegak < 1.18) || Math.hypot(ax - posT.x, az - posT.z) < 1.2) a.c.root.visible = false; }
    }
    const shotId = shotMobil ? -100 - s : li;
    if (shotMobil || camShot !== shotId || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0); camShot = shotId;
    } else {
      const dt = Math.max(0.001, t - camLastT);
      const springV = (cur: THREE.Vector3, vel: THREE.Vector3, tgt: THREE.Vector3, k: number, zeta: number) => {
        const c = 2 * zeta * Math.sqrt(k), h = dt / 3;
        for (let i = 0; i < 3; i++) { vel.addScaledVector(tgt.clone().sub(cur), k * h).addScaledVector(vel, -c * h); cur.addScaledVector(vel, h); } };
      springV(camPos, camVelP, posT, 26, 0.86); springV(camLook, camVelL, lookT, 38, 0.88);
    }
    camLastT = t; camera.position.copy(camPos); camera.lookAt(camLook);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: Wd, height: H } = c.canvas;
    c.clearRect(0, 0, Wd, H);
    const vg = c.createRadialGradient(Wd / 2, H * 0.42, H * 0.3, Wd / 2, H * 0.5, H * 0.8);
    vg.addColorStop(0, "rgba(255,244,220,0.05)"); vg.addColorStop(1, "rgba(60,50,40,0.12)");
    c.fillStyle = vg; c.fillRect(0, 0, Wd, H);
    // TANPA watermark overlay (nine 2027-01-02): nama Dunia Bloxe
    // hanya plang pilar gedung + stiker pintu mobil di dalam film.
    const li = lineOf(time), line = FU3_LINES[li];
    if (time < line.start - 0.05 || time > line.start + line.dur + 0.35) return;
    const words = line.text.split(" "); const size = 41;
    c.font = `800 ${size}px Arial, sans-serif`; c.textAlign = "left"; c.textBaseline = "middle";
    const maxW = Wd * 0.88, spaceW = c.measureText(" ").width;
    const lines: string[][] = [[]]; let lineW = 0;
    for (const w of words) { const ww = c.measureText(w).width;
      if (lineW + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lineW = 0; }
      lines[lines.length - 1].push(w); lineW += ww + spaceW; }
    const active = Math.floor(clamp((time - line.start) / line.dur) * words.length);
    const y0 = H - (lines.length * size * 1.3 + 56); let idx = 0;
    lines.forEach((ln, li2) => {
      const totalW = ln.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (ln.length - 1);
      let x = (Wd - totalW) / 2; const y = y0 + li2 * size * 1.3;
      for (const w of ln) { const ww = c.measureText(w).width;
        c.lineWidth = 8; c.lineJoin = "round"; c.strokeStyle = "rgba(0,0,0,.88)"; c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff"; c.fillText(w, x, y);
        x += ww + spaceW; idx++; }
    });
  };

  const sampel = FU3_LINES.map((l, i) => {
    const t = l.start + l.dur / 2; update(t);
    const spk = l.speaker === "ibuibu" ? "ibukos" : i === 17 ? "roy" : l.speaker;
    const sp = aktor[spk].c.root.position;
    const firstOfScene = i === 0 || FU3_LINES[i - 1].scene !== l.scene;
    return { t, shot: `line-${i}`, vh: firstOfScene ? 4.6 : 3.35,
      kamera: [camera.position.x, camera.position.y, camera.position.z] as [number, number, number],
      target: [sp.x, 1.6, sp.z] as [number, number, number], subjek: [spk],
      aktorTerlihat: all.filter((a) => a.c.root.visible).map((a) => ({ nama: a.nama, x: a.c.root.position.x, z: a.c.root.position.z })) };
  });
  validasiSorotKameraAntiTembus("FUAD Ep3", sampel);
  for (const sm of sampel) validasiJarakAmanAdegan(`sampel t=${sm.t.toFixed(1)}`, sm.aktorTerlihat, [], [
    { a: "fuad", b: "ratna", min: 1.12, alasan: "Ratna pegang lengan Fuad dinyatakan" },
    { a: "fuad", b: "dewi", min: 1.12, alasan: "Dewi pegang lengan Fuad dinyatakan" },
    { a: "ibukos", b: "burt", min: 1.12, alasan: "ibu-ibu kumpul bisik-bisik dinyatakan" },
    { a: "burt", b: "butini", min: 1.12, alasan: "ibu-ibu kumpul bisik-bisik dinyatakan" },
  ]);
  camShot = -1; camLastT = -1; update(0);
  return { scene, camera, duration: FU3_DUR, update, overlay, lines: FU3_LINES };
}
