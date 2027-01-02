// FUAD Ep.2 "Itu Pacarku" 95 detik, 5 klip x 19 detik, komedi kafe.
// Cerita nine: cowok tembak cewek ditolak sudah punya cowok, pamer
// kaya, Fuad muncul "Kamu lama sekali", "Itu pacarku", pingsan dua
// kali, kabur "Untung gue lari. Apes dah gue."
import * as THREE from "three";
import { box, clamp, cyl, mat, mesh, sph, textPlane } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { makePerwiraFuad } from "./karakter-pejabat-perwira";
import { validasiJarakAmanAdegan, validasiSorotKameraAntiTembus } from "./jarak-aman";

export interface Fu2Line { start: number; dur: number; speaker: string; scene: number; text: string }
export const FU2_LINES: Fu2Line[] = [
  { start: 0.3, dur: 3.246, speaker: "dimas", scene: 0, text: "Nadia, sejak pertama lihat kamu, aku tidak bisa tidur." },
  { start: 3.826, dur: 2.361, speaker: "nadia", scene: 0, text: "Dimas, bangun dulu. Orang-orang lihat." },
  { start: 6.467, dur: 2.3, speaker: "dimas", scene: 0, text: "Jadilah pacarku. Malam ini juga jawab, ya?" },
  { start: 9.046, dur: 2.3, speaker: "nadia", scene: 0, text: "Maaf, Dimas. Aku sudah punya cowok." },
  { start: 11.626, dur: 2.452, speaker: "dimas", scene: 0, text: "Punya cowok? Siapa? Lebih hebat dari aku?" },
  { start: 14.358, dur: 1.537, speaker: "ibukos", scene: 0, text: "Nah, mulai. Dengar, Bu." },
  { start: 16.175, dur: 2.3, speaker: "burt", scene: 0, text: "Cowoknya siapa, ya? Penasaran saya." },
  { start: 19.2, dur: 4.742, speaker: "dimas", scene: 1, text: "Aku kaya, Nadia. Mobilku tiga. Rumahku dua. Jamku ini, lihat, mahal." },
  { start: 24.222, dur: 2.513, speaker: "nadia", scene: 1, text: "Dimas, bukan soal kaya. Aku sudah punya cowok." },
  { start: 27.015, dur: 4.558, speaker: "dimas", scene: 1, text: "Aku bisa belikan kafe ini. Aku ganteng, aku pintar, aku terkenal. Kurang apa lagi?" },
  { start: 31.853, dur: 1.384, speaker: "pelayan", scene: 1, text: "Pamernya lengkap sekali." },
  { start: 33.517, dur: 2.116, speaker: "ibukos", scene: 1, text: "Kalau cowoknya datang, seru ini." },
  { start: 35.914, dur: 1.567, speaker: "nadia", scene: 1, text: "Dia sebentar lagi datang." },
  { start: 37.761, dur: 2.178, speaker: "dimas", scene: 1, text: "Datang saja. Biar dia lihat siapa aku." },
  { start: 40.8, dur: 1.414, speaker: "nadia", scene: 2, text: "Kamu lama sekali." },
  { start: 42.494, dur: 2.239, speaker: "fuad", scene: 2, text: "Siap. Maaf. Jalanan macet." },
  { start: 45.013, dur: 1.109, speaker: "dimas", scene: 2, text: "Itu siapa?" },
  { start: 47.002, dur: 1.201, speaker: "nadia", scene: 2, text: "Itu pacarku." },
  { start: 49.283, dur: 1.048, speaker: "ibuibu", scene: 2, text: "PLEIBOI!" },
  { start: 50.611, dur: 1.72, speaker: "fuad", scene: 2, text: "Siap. Saya pacarnya." },
  { start: 52.611, dur: 1.231, speaker: "dimas", scene: 2, text: "Pacar... kamu?" },
  { start: 58.4, dur: 1.659, speaker: "pelayan", scene: 3, text: "Pak! Pak Dimas pingsan!" },
  { start: 60.339, dur: 1.781, speaker: "ibukos", scene: 3, text: "Baru lihat Fuad sudah pingsan." },
  { start: 63.799, dur: 1.353, speaker: "dimas", scene: 3, text: "Itu... pacarmu?" },
  { start: 65.433, dur: 1.75, speaker: "nadia", scene: 3, text: "Iya. Itu pacarku." },
  { start: 67.463, dur: 1.14, speaker: "fuad", scene: 3, text: "Siap. Benar." },
  { start: 70.482, dur: 2.178, speaker: "burt", scene: 3, text: "Dua kali pingsan, Bu. Dua kali." },
  { start: 76.4, dur: 1.659, speaker: "dimas", scene: 4, text: "Sudah, sudah. Aku pulang saja." },
  { start: 80.939, dur: 2.086, speaker: "dimas", scene: 4, text: "Untung gue lari. Apes dah gue." },
  { start: 83.305, dur: 2.391, speaker: "nadia", scene: 4, text: "Makasih, Fuad. Maaf, kupakai namamu." },
  { start: 85.976, dur: 2.147, speaker: "fuad", scene: 4, text: "Siap. Kok gue lagi yang jadi pacar?" },
  { start: 88.403, dur: 2.116, speaker: "ibukos", scene: 4, text: "Tuh kan. Fuad pacaran di kafe." },
  { start: 90.799, dur: 1.14, speaker: "fuad", scene: 4, text: "Besok gue jelaskan." },
];
export const FU2_BEATS = FU2_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "fuad-ep2" }));
export const FU2_DUR = 95.0;
const lineOf = (t: number) => { let li = 0; FU2_LINES.forEach((l, i) => { if (t >= l.start) li = i; }); return li; };

export function createLamaranFuad2() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#f2e4d4");
  scene.fog = new THREE.Fog("#f2e4d4", 40, 105);
  scene.add(new THREE.HemisphereLight("#fff6e8", "#a88a72", 1.45));
  const sun = new THREE.DirectionalLight("#ffedd2", 1.65);
  sun.position.set(8, 15, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 0.5, far: 80 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#ffe8d8", 0.8); fill.position.set(-9, 8, 14); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 300);

  // ---------- SET KAFE romantis terang ----------
  const kafe = new THREE.Group(); scene.add(kafe);
  {
    const g = mesh(new THREE.PlaneGeometry(80, 55), mat("#c8a888", 0.9), 0, -0.05, 0, kafe, false); g.rotation.x = -Math.PI / 2;
    box(30, 0.08, 9, mat("#e8d8c0", 0.9), 0, 0.0, -0.4, kafe); // lantai kafe
    box(24, 6.2, 0.45, mat("#f6e8d4", 0.9), 0, 3.1, -4.3, kafe); // dinding belakang
    const sign = textPlane("KOPI SENJA", 3.4, 0.72, "#ffffff", "#6a4a38", "bold 64px Arial, sans-serif");
    sign.position.set(-1.2, 4.85, -4.02); kafe.add(sign);
    // jendela besar terang
    [-7.2, -3.9, 2.2].forEach((x) => { box(2.5, 3.0, 0.14, mat("#fdf6ec", 0.7), x, 2.9, -4.04, kafe); box(2.25, 2.75, 0.16, mat("#b8d8ea", 0.3), x, 2.9, -4.02, kafe); });
    // pintu kafe kanan belakang (Fuad masuk, Dimas kabur) terbuka lebar
    box(1.6, 3.1, 0.16, mat("#8a6242", 0.8), 6.4, 1.55, -4.02, kafe);
    box(1.34, 2.85, 0.18, mat("#cfe4f2", 0.35), 6.4, 1.45, -4.0, kafe);
    const daun = box(1.15, 2.7, 0.09, mat("#9a7448", 0.8), 7.55, 1.35, -3.72, kafe); daun.rotation.y = -0.35;
    sph(0.07, mat("#c8a85a", 0.35), 7.05, 1.3, -3.55, kafe);
    // meja Nadia + kursi + bunga + cangkir (rendah, tidak menghadang wajah)
    cyl(0.72, 0.72, 0.09, mat("#fdf6ec", 0.7), -0.85, 0.78, -1.05, kafe, 24);
    cyl(0.07, 0.09, 0.78, mat("#8a6242", 0.8), -0.85, 0.39, -1.05, kafe, 10);
    box(0.62, 0.1, 0.62, mat("#b98a5e", 0.85), -0.3, 0.5, -1.55, kafe); // kursi Nadia dudukan 0,55
    box(0.62, 0.85, 0.1, mat("#b98a5e", 0.85), -0.3, 0.95, -1.88, kafe);
    cyl(0.11, 0.09, 0.16, mat("#ffffff", 0.6), -1.15, 0.91, -0.85, kafe, 14);
    cyl(0.11, 0.09, 0.16, mat("#f2c8d8", 0.6), -0.55, 0.91, -1.25, kafe, 14);
    // sofa empuk kiri untuk pingsan
    box(2.5, 0.55, 1.05, mat("#a8c8b8", 0.9), -2.95, 0.42, -1.65, kafe);
    box(2.5, 0.95, 0.32, mat("#94b8a4", 0.9), -2.95, 0.95, -2.12, kafe);
    box(0.32, 0.75, 1.05, mat("#94b8a4", 0.9), -4.32, 0.62, -1.65, kafe);
    box(0.32, 0.75, 1.05, mat("#94b8a4", 0.9), -1.58, 0.62, -1.65, kafe);
    // meja ibu-ibu kanan + counter kiri jauh
    cyl(0.85, 0.85, 0.09, mat("#fdf6ec", 0.7), 4.15, 0.78, -1.75, kafe, 24);
    cyl(0.07, 0.09, 0.78, mat("#8a6242", 0.8), 4.15, 0.39, -1.75, kafe, 10);
    box(3.2, 1.05, 0.9, mat("#8a6242", 0.85), -7.6, 0.53, -2.6, kafe);
    box(3.4, 0.12, 1.05, mat("#fdf6ec", 0.7), -7.6, 1.12, -2.6, kafe);
    [-5.5, -1.2, 3.2].forEach((x) => { cyl(0.03, 0.03, 1.1, mat("#6a5638", 0.7), x, 5.0, -1.6, kafe, 8); sph(0.24, mat("#f6e8b8", 0.4, "#f6d878", 0.85), x, 4.35, -1.6, kafe); });
    [[-6.2, -3.4], [8.3, -3.2]].forEach(([x, z]) => { cyl(0.34, 0.42, 0.55, mat("#b98a5e", 0.9), x, 0.28, z, kafe, 14); sph(0.62, mat("#7ab88a", 0.9), x, 1.15, z, kafe); });
  }
  // properti
  const buket = new THREE.Group(); scene.add(buket);
  cyl(0.05, 0.16, 0.55, mat("#7ab88a", 0.85), 0, -0.28, 0, buket, 10);
  ["#f28ab0", "#f6c8d8", "#e88ab0", "#fdf0f4", "#f2a8c0"].forEach((w, i) => sph(0.17, mat(w, 0.85), Math.cos(i * 1.26) * 0.24, 0.12 + (i % 2) * 0.14, Math.sin(i * 1.26) * 0.24, buket));
  const dompet = box(0.42, 0.3, 0.08, mat("#5a4632", 0.7), 0, -5, 0, scene);
  const kunciMobil = new THREE.Group(); scene.add(kunciMobil);
  mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 18), mat("#c8a85a", 0.35), 0, 0, 0, kunciMobil);
  box(0.16, 0.24, 0.06, mat("#2e2e36", 0.5), 0, -0.22, 0, kunciMobil);
  const hp = box(0.3, 0.55, 0.06, mat("#2e2e36", 0.4), 0, -5, 0, scene);
  const props = [buket, dompet, kunciMobil, hp];

  // ---------- CAST anti-kembar ----------
  const castAnti = pilihCastAntiKembar([
    { nama: "nadia", id: 47, motif: 13, outfit: "navy" },
    { nama: "dimas", id: 21, motif: 35, outfit: "navy" },
    { nama: "ibukos", id: 138, motif: 64, outfit: "mustard" },
    { nama: "burt", id: 168, motif: 41, outfit: "kebayaM" },
    { nama: "butini", id: 103, motif: 48, outfit: "kebayaM" },
    { nama: "pelayan", id: 91, motif: 18, outfit: "brown" },
  ]);
  const hairFix: Record<string, string> = { nadia: "long", dimas: "fringe", ibukos: "hijab", burt: "hijabSegi", butini: "sanggul", pelayan: "buzz" };
  castAnti.forEach((ca) => { (ca.spec as any).hairStyle = hairFix[ca.nama]; });
  const CEWEK = new Set(["nadia", "ibukos", "burt", "butini"]);
  castAnti.forEach((ca) => { if (CEWEK.has(ca.nama)) { ca.spec.female = true; ca.spec.mustache = false; ca.spec.peci = false; } });
  validasiCastAntiKembar(castAnti);
  interface Aktor { c: Character; motif: number; nama: string }
  const aktor: Record<string, Aktor> = {};
  castAnti.forEach((ca) => { const c = new Character(ca.spec); scene.add(c.root); aktor[ca.nama] = { c, motif: ca.motif!, nama: ca.nama }; });
  const fuadC = makePerwiraFuad(); scene.add(fuadC.root); aktor.fuad = { c: fuadC, motif: 0, nama: "fuad" };
  const all = Object.values(aktor);
  const LAYER: Record<string, Pose["layer"]> = { nadia: "cardigan", dimas: "jas" };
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
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, cepat = 1, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.2 * cepat);
    P0(a, x, z, ry, { p: [x, Math.abs(Math.cos(t * 5.2 * cepat)) * 0.06, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.16, s * 0.38], rf: [-0.18, 0.08 + Math.max(0, -s) * 0.16, -s * 0.38],
      l: [0.44, 0, -s * 0.3], r: [-0.44, 0, s * 0.3], lean: 0.1, ...extra }, t);
  };

  type Place = [number, number, number, string];
  const IBU: Record<string, Place> = { ibukos: [2.75, -0.75, -0.5, "bisik"], burt: [4.2, -1.0, -0.6, "bisik"], butini: [5.6, -0.75, -0.7, "bisik"] };
  const PLACE: Record<number, Record<string, Place>> = {
    0: { nadia: [-0.3, -1.05, 0.25, "duduk"], dimas: [-1.9, -0.4, 0.45, "lutut"], pelayan: [3.6, -2.7, -0.4, "diri"], ...IBU },
    1: { nadia: [-0.3, -1.05, 0.25, "duduk"], dimas: [-1.9, -0.4, 0.45, "diri"], pelayan: [3.6, -2.7, -0.4, "diri"], ...IBU },
    2: { nadia: [0.05, -0.5, 0.3, "diri"], dimas: [-1.9, -0.4, 0.45, "diri"], fuad: [1.3, -0.75, -0.25, "diri"], pelayan: [3.6, -2.7, -0.4, "diri"], ...IBU },
    3: { nadia: [0.05, -0.5, 0.3, "diri"], dimas: [-2.95, -1.5, 0.35, "sofa"], fuad: [1.3, -0.75, -0.25, "diri"], pelayan: [-4.35, -0.55, 0.55, "diri"], ...IBU },
    4: { nadia: [0.05, -0.5, 0.3, "diri"], dimas: [-2.95, -1.5, 0.35, "sofa"], fuad: [1.3, -0.75, -0.25, "diri"], pelayan: [-4.35, -0.55, 0.55, "diri"], ...IBU },
  };
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShot = -1, camLastT = -1;

  const update = (t: number) => {
    const li = lineOf(t), line = FU2_LINES[li], s = line.scene;
    all.forEach((a) => { a.c.root.visible = false; });
    props.forEach((p) => { p.visible = false; });
    setKacamataAtas(li >= 18 && li <= 30);
    const place = { ...PLACE[s] };
    // Fuad masuk pintu kanan 38,9-40,8 jalan tegap ke Nadia
    if (t >= 38.9 && t < 40.8) { const u = clamp((t - 38.9) / 1.9), e = u * u * (3 - 2 * u);
      place.fuad = [6.0 + (1.3 - 6.0) * e, -2.6 + (-0.75 + 2.6) * e, -1.15 + 0.9 * e, "jalan"]; }
    if (li >= 14 && li <= 20 && t < 40.8) place.nadia = [0.05, -0.5, 0.3, "diri"];
    // Dimas pingsan: jatuh ke sofa 53,9-55,2; bangun duduk 62,2-63,8;
    // pingsan lagi 68,6-69,9; bangun berdiri 73,5-76,4; kabur lari 78,1-80,9
    const pingsan1 = t >= 53.9 && t < 62.2, bangun1 = t >= 62.2 && t < 68.6;
    const pingsan2 = t >= 68.6 && t < 73.5, bangun2 = t >= 73.5;
    if (s >= 2 && t >= 53.9 && t < 55.2) { const u = clamp((t - 53.9) / 1.3), e = u * u * (3 - 2 * u);
      place.dimas = [-1.9 + (-2.95 + 1.9) * e, -0.4 + (-1.5 + 0.4) * e, 0.4, "jatuh"]; }
    else if (pingsan1 || pingsan2) place.dimas = [-2.95, -1.5, 0.35, "pingsan"];
    else if (bangun1) place.dimas = [-2.95, -1.35, 0.35, "sofa"];
    else if (bangun2 && t < 78.1) place.dimas = [-2.7, -0.85, 0.5, "diri"];
    else if (t >= 78.1 && t < 80.94) { const u = clamp((t - 78.1) / 2.84), e = u * u * (3 - 2 * u);
      place.dimas = [-2.7 + (6.2 + 2.7) * e, 0.95 - 3.45 * e * e, 1.25, "lari"]; }
    else if (t >= 80.94 && li === 28) place.dimas = [6.2, -2.5, 0.5, "diri"];
    else if (li > 28) delete place.dimas;

    for (const [nama, [x, z, ry, pose]] of Object.entries(place)) {
      const a = aktor[nama];
      const speaking = line.speaker === nama || (line.speaker === "ibuibu" && ["ibukos", "burt", "butini"].includes(nama));
      const u = clamp((t - line.start) / Math.max(0.3, line.dur));
      const masuk = clamp((t - line.start) / 0.35), ease = masuk * masuk * (3 - 2 * masuk);
      const denyut = Math.sin(t * 7.5 + x * 1.7), denyut2 = Math.sin(t * 7.5 + x * 1.7 + Math.PI);
      const napas = Math.sin(t * 1.9 + x * 2.3 + z), goyang = Math.sin(t * 0.9 + x * 1.3) * 0.05;
      const spkNama = line.speaker === "ibuibu" ? "ibukos" : line.speaker;
      const spPos = place[spkNama] ?? [x, z, ry, pose];
      const yawDengar = Math.max(-0.65, Math.min(0.65, Math.atan2(spPos[0] - x, spPos[1] - z) - ry));
      let gx = x + goyang, gz = z, glean = 0.03 + napas * 0.02;
      let ghead: [number, number, number] = [0.03 + napas * 0.03, yawDengar * 0.75 + Math.sin(t * 0.8 + x) * 0.06, Math.sin(t * 1.1 + z) * 0.05];
      let gl: [number, number, number] = [0.44, -0.02 + napas * 0.04, 0.1];
      let gr: [number, number, number] = [-0.44, -0.02 - napas * 0.04, 0.1];
      let ghip = 0.9 + Math.abs(Math.sin(t * 1.9 + x)) * 0.012;
      const extra: Partial<Pose> = { talk: speaking ? 1 : 0, mouth: speaking ? "open" : "smile" };
      if (speaking && pose !== "pingsan") {
        const maju = 0.22 * ease; gx += Math.sin(ry) * maju; gz += Math.cos(ry) * maju;
        glean = 0.13 + denyut * 0.045;
        ghead = [0.06 + Math.sin(t * 7.5 + x) * 0.07, Math.sin(t * 2.2 + x) * 0.16, Math.sin(t * 3.1 + z) * 0.07];
        gl = [0.4, 0.42 * (0.55 + 0.45 * Math.max(0, denyut)), 0.42];
        gr = [-0.4, 0.42 * (0.55 + 0.45 * Math.max(0, denyut2)), 0.42];
        ghip = 0.9 + Math.abs(Math.sin(t * 7.5 + x)) * 0.02;
        if (nama === "dimas" && (li === 7 || li === 9)) { // pamer sombong dada busung tangan lebar
          glean = -0.06; ghead = [-0.18, Math.sin(t * 1.6) * 0.2, 0];
          gl = [0.62, 0.55 + denyut * 0.12, 0.35]; gr = [-0.62, 0.55 + denyut2 * 0.12, 0.35];
          extra.ekspresi = "sombong";
        }
        if (nama === "dimas" && (li === 0 || li === 2)) { gl = [0.3, 0.42, 0.5]; gr = [-0.3, 0.42, 0.5]; extra.ekspresi = "tekad"; }
        if (nama === "nadia" && (li === 3 || li === 8)) { ghead = [0.08, Math.sin(t * 6) * 0.28, 0]; } // geleng menolak
        if (nama === "nadia" && li === 17) { gl = [0.58, 0.34, 0.36]; extra.ekspresi = "tekad"; } // pegang lengan Fuad
        if (nama === "nadia" && li === 29) extra.ekspresi = "maluMerona";
        if (nama === "fuad") { if (u > 0.55) { gl = [0.16, 0.42, 0.4]; gr = [-0.16, 0.42, 0.4]; } extra.ekspresi = li === 30 ? "kaget" : "tekad"; }
        if (line.speaker === "ibuibu") { gl = [0.48, 0.78, 0.3]; gr = [-0.48, 0.78, 0.3];
          ghip = 0.9 + Math.abs(Math.sin(t * 10 + x)) * 0.07; extra.ekspresi = "kaget"; }
        if (nama === "dimas" && li === 28) { ghead = [0.2, 0.3, 0.08]; extra.ekspresi = "kaget"; }
      } else if (pose !== "pingsan") {
        if ([4, 13, 16, 17, 18, 20].includes(li)) { const mundur = Math.sin(masuk * Math.PI) * 0.2;
          gx -= Math.sin(ry) * mundur; gz -= Math.cos(ry) * mundur; ghead = [-0.12, yawDengar * 0.8, 0]; extra.ekspresi = "kaget"; }
        if (nama === "nadia" && li >= 14 && li <= 28) gl = [0.58, 0.34 + napas * 0.03, 0.36]; // pegang lengan Fuad
        if (nama === "fuad") { glean = 0.02; ghead = [0.05, yawDengar * 0.6, 0]; }
        if (nama === "pelayan" && (pingsan1 || pingsan2)) { gr = [-0.2, 0.72 + Math.sin(t * 9) * 0.18, 0.45]; glean = 0.2; } // mengipas Dimas
      }
      if (pose === "bisik" && !speaking) { const bob = Math.sin(t * 3.4 + x * 2.1);
        glean = 0.18 + bob * 0.05; ghead = [0.24, -0.45 + bob * 0.28, 0.12];
        gr = [-0.15, 0.54 + bob * 0.04, 0.42]; gl = [0.42, 0.08, 0.3]; gx += bob * 0.04; extra.alis = "curiga"; }
      Object.assign(extra, { head: ghead, l: gl, r: gr, lean: glean });
      place[nama] = [gx, gz, ry, pose];
      if (pose === "pingsan" || pose === "jatuh") {
        const uJ = pose === "jatuh" ? clamp((t - 53.9) / 1.3) : 1;
        a.c.root.visible = true;
        a.c.pose({ p: [gx, 0.68 * uJ, gz], ry, rz: 1.28 * uJ, hipY: 0.9, mouth: "flat", ekspresi: "tidur", head: [0.3, 0, 0], l: [0.34, 0.1, 0.3], r: [-0.34, 0.1, 0.3] }, t);
        continue;
      }
      if (pose === "duduk" || pose === "sofa") {
        P0(a, gx, gz, ry, { hipY: 0.58, lf: [0.2, 0.075, 0.46], rf: [-0.2, 0.075, 0.46], ...extra }, t);
      } else if (pose === "lutut") {
        P0(a, gx, gz, ry, { hipY: 0.54, lf: [0.2, 0.075, 0.44], rf: [-0.2, 0.06, -0.3], ...extra }, t);
      } else if (pose === "jalan") jalan(a, gx, gz, ry, t, 1, extra);
      else if (pose === "lari") jalan(a, gx, gz, ry, t, 1.9, { ...extra, lean: 0.22 });
      else P0(a, gx, gz, ry, { hipY: ghip, lf: [0.17, 0.075, 0], rf: [-0.17, 0.075, 0], ...extra }, t);
    }
    const show = (p: THREE.Object3D, x: number, y: number, z: number, rx = 0, rz = 0) => { p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, 0, rz); };
    if (li <= 2) show(buket, -2.5, 0.8, 0.05); // di tangan Dimas berlutut, samping wajah
    else if (li <= 20) show(buket, -0.85, 0.95, -1.05); // di meja
    if (li === 7) { show(dompet, -1.35, 1.0, 0.15, -0.4); show(kunciMobil, -2.45, 1.05, 0.1); }
    if (li >= 31) show(hp, 3.15, 1.35, -0.2, -0.35); // Ibu Kos memotret

    // kamera aktif dracin penuh ke pembicara, ganti hanya baris berikut
    const spk = line.speaker === "ibuibu" ? "ibukos" : line.speaker;
    const firstOfScene = li === 0 || FU2_LINES[li - 1].scene !== s;
    const masukFuad = t >= 38.9 && t < 40.8, pingsanShot = t >= 53.9 && t < 58.4, lariShot = t >= 78.1 && t < 80.94;
    const spRaw = masukFuad ? (place.fuad ?? [1.3, -0.75]) : (pingsanShot || lariShot) ? (place.dimas ?? [-2.95, -1.5]) : (place[spk] ?? place.nadia);
    const sp = pingsanShot ? [spRaw[0] - 0.95, spRaw[1]] : spRaw;
    const wide = firstOfScene || masukFuad || pingsanShot || li === 32;
    const uKam = clamp((t - line.start) / Math.max(0.3, line.dur));
    const vh = pingsanShot ? 5.7 : wide ? 5.0 - uKam * 0.8 : 3.8 - uKam * 0.85;
    const yaw = (sp[0] < -3 ? 0.34 : sp[0] > 3 ? -0.34 : sp[0] < 0 ? 0.24 : -0.24) + (uKam - 0.5) * 0.42 + Math.sin(t * 0.9) * 0.03;
    const lookT = new THREE.Vector3(sp[0] + Math.sin(t * 0.7) * 0.06, (pingsanShot ? 1.05 : 2.05 - 0.16 * vh) + Math.sin(uKam * Math.PI) * 0.08, sp[1]);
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
    if (masukFuad || pingsanShot || lariShot || camShot !== li || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0); camShot = li;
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
    vg.addColorStop(0, "rgba(255,244,220,0.06)"); vg.addColorStop(1, "rgba(90,50,30,0.14)");
    c.fillStyle = vg; c.fillRect(0, 0, Wd, H);
    c.save(); c.font = "800 32px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(8,20,45,0.85)"; c.shadowBlur = 6; c.shadowOffsetY = 2;
    c.lineJoin = "round"; c.lineWidth = 5; c.strokeStyle = "rgba(8,20,45,0.55)";
    c.strokeText("Dunia Bloxe", Wd / 2, H / 2);
    c.fillStyle = "rgba(255,255,255,0.62)"; c.fillText("Dunia Bloxe", Wd / 2, H / 2); c.restore();
    const li = lineOf(time), line = FU2_LINES[li];
    if (time > line.start + line.dur + 0.35) return;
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

  const sampel = FU2_LINES.map((l, i) => {
    const t = l.start + l.dur / 2; update(t);
    const spk = l.speaker === "ibuibu" ? "ibukos" : l.speaker;
    const sp = aktor[spk].c.root.position;
    const firstOfScene = i === 0 || FU2_LINES[i - 1].scene !== l.scene;
    return { t, shot: `line-${i}`, vh: firstOfScene || i === 32 ? 4.6 : 3.35,
      kamera: [camera.position.x, camera.position.y, camera.position.z] as [number, number, number],
      target: [sp.x, 1.6, sp.z] as [number, number, number], subjek: [spk],
      aktorTerlihat: all.filter((a) => a.c.root.visible).map((a) => ({ nama: a.nama, x: a.c.root.position.x, z: a.c.root.position.z })) };
  });
  validasiSorotKameraAntiTembus("FUAD Ep2", sampel);
  for (const sm of sampel) validasiJarakAmanAdegan(`sampel t=${sm.t.toFixed(1)}`, sm.aktorTerlihat, [], [
    { a: "nadia", b: "fuad", min: 1.12, alasan: "Nadia pegang lengan Fuad dinyatakan" },
    { a: "ibukos", b: "burt", min: 1.12, alasan: "ibu-ibu kumpul bisik-bisik dinyatakan" },
    { a: "burt", b: "butini", min: 1.12, alasan: "ibu-ibu kumpul bisik-bisik dinyatakan" },
  ]);
  camShot = -1; camLastT = -1; update(0);
  return { scene, camera, duration: FU2_DUR, update, overlay, lines: FU2_LINES };
}
