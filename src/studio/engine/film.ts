import * as THREE from "three";
import { box, canvasTex, clamp, cyl, glow, lerp, mat, smooth, sph, texMat } from "../original/util";
import { DEFAULT_FRIEND, DEFAULT_HERO, DEFAULT_VILLAIN, randomLook, type Look } from "../catalog/looks";
import { placeNumber, type PlaceType } from "../catalog/places";
import { PROFESSIONS, professionByName, professionLook, wear } from "../catalog/professions";
import { buildBeats, FILM_SECONDS, heroProfession, ideaFromNumber, ideaNumber, SCENE_SECONDS, type Beat } from "../catalog/stories";
import type { VehicleKind } from "../catalog/vehicles";
import { makeStudioActor, type StudioActor } from "./character";
import * as P from "./props";
import { buildPlace, disposeScene, type Stage } from "./sets";
import { buildCabin, buildTravel, makeVehicle, type Vehicle } from "./vehicles";

export interface FilmSpec {
  idea: number;
  hero: Look;
  friend: Look;
  villain: Look;
  /** architecture style 0-4; undefined = chosen by the idea */
  style?: number;
  vehicle?: VehicleKind;
}

export const DEFAULT_FILM: FilmSpec = { idea: ideaNumber(0, professionByName("Tukang Bakso").id, 0), hero: DEFAULT_HERO, friend: DEFAULT_FRIEND, villain: DEFAULT_VILLAIN };

// ---------- poses (shared with the preview viewers) ----------
export const scaleOf = (a: StudioActor) => (a.look.gender === "anak" ? 0.76 : 1);

export function place(a: StudioActor, x: number, z: number, ry = 0, y = 0, s = 1) {
  a.root.visible = true;
  a.root.position.set(x, y, z);
  a.root.rotation.set(0, ry, 0);
  a.root.scale.setScalar(s * scaleOf(a));
  return a;
}
export function rest(a: StudioActor, t: number, i = 0) {
  // Gerakan alami film: bernapas, bergoyang halus, kepala menoleh natural.
  a.root.visible = false;
  const br = Math.sin(t * 1.9 + i * 1.7);
  a.body.position.set(Math.sin(t * 0.8 + i) * 0.015, br * 0.022, 0);
  a.body.rotation.set(br * 0.012, Math.sin(t * 0.6 + i * 2) * 0.04, Math.sin(t * 0.9 + i) * 0.025);
  a.head.rotation.set(Math.sin(t * 1.1 + i) * 0.045, Math.sin(t * 0.55 + i * 2.3) * 0.16, Math.sin(t * 1.3 + i) * 0.04);
  a.arms.forEach((m, k) => m.rotation.set(Math.sin(t * 1.9 + i + k * 2.1) * 0.06, 0, (k ? 1 : -1) * 0.1 + Math.sin(t * 1.6 + i + k) * 0.045));
  a.elbows.forEach((m, k) => m.rotation.set((k === 1 && a.look.tool !== "none" ? -0.7 : -0.16) + Math.sin(t * 1.9 + i + k) * 0.05, 0, 0));
  a.legs.forEach((m, k) => m.rotation.set(Math.sin(t * 0.8 + i + k * Math.PI) * 0.02, 0, (k ? 1 : -1) * 0.02));
  a.knees.forEach((m) => m.rotation.set(0.03 + Math.max(0, br) * 0.02, 0, 0));
  a.face((t * 0.31 + i * 0.37) % 1 > 0.965 ? "happy" : "normal");
}
export function walk(a: StudioActor, t: number, speed = 7, amp = 0.5) {
  // Jalan luwes: tekukan lutut halus, ayunan lengan berlawanan,
  // goyangan pinggul, anggukan kepala, easing sinusoidal lembut.
  const p = t * speed;
  a.legs.forEach((l, i) => (l.rotation.x = Math.sin(p + i * Math.PI) * amp));
  a.knees.forEach((l, i) => (l.rotation.x = Math.pow(Math.max(0, -Math.cos(p + i * Math.PI)), 1.4) * amp * 1.6));
  a.arms.forEach((m, i) => { m.rotation.x = -Math.sin(p + i * Math.PI) * amp * 0.85; m.rotation.z = (i ? 1 : -1) * 0.08; });
  a.elbows.forEach((m, i) => (m.rotation.x = -0.35 - Math.max(0, Math.sin(p + i * Math.PI)) * 0.35));
  a.body.position.y += Math.abs(Math.cos(p)) * 0.055 * amp * 2;
  a.body.position.x = Math.sin(p) * 0.03;
  a.body.rotation.set(0.04 + Math.sin(p * 2) * 0.015, Math.sin(p) * 0.07, Math.sin(p) * 0.05);
  a.head.rotation.set(Math.sin(p * 2) * 0.03, Math.sin(p * 0.5) * 0.06, Math.sin(p) * 0.03);
}

export function sit(a: StudioActor, drop = 0.36, t = 0) {
  // Duduk tetap hidup: bernapas, bergoyang, kepala bergerak, kaki mengetuk.
  const br = Math.sin(t * 1.9);
  a.body.position.y = -drop + br * 0.018;
  a.body.rotation.set(br * 0.015, Math.sin(t * 0.7) * 0.05, Math.sin(t * 1.1) * 0.03);
  a.head.rotation.set(Math.sin(t * 1.2) * 0.05, Math.sin(t * 0.6) * 0.18, Math.sin(t * 1.4) * 0.04);
  a.legs.forEach((l, i) => l.rotation.set(-1.5 + Math.sin(t * 2.2 + i * Math.PI) * 0.04, (i ? 1 : -1) * 0.08, 0));
  a.knees.forEach((l, i) => (l.rotation.x = 1.5 + Math.max(0, Math.sin(t * 3.1 + i * Math.PI)) * 0.12));
  a.arms.forEach((m, i) => m.rotation.set(-0.55 + Math.sin(t * 2.4 + i * 2) * 0.12, 0, (i ? 1 : -1) * 0.12));
  a.elbows.forEach((m, i) => (m.rotation.x = -0.7 + Math.sin(t * 2.8 + i * 1.6) * 0.14));
}
export function cheer(a: StudioActor, t: number, phase = 0) {
  a.arms[0].rotation.set(0, 0, -2.5 - Math.sin(t * 8 + phase) * 0.25);
  a.arms[1].rotation.set(0, 0, 2.5 + Math.sin(t * 8 + phase) * 0.25);
  a.body.position.y = Math.abs(Math.sin(t * 6 + phase)) * 0.16;
  a.face("happy");
}
export function clap(a: StudioActor, t: number, phase = 0) {
  const c = Math.abs(Math.sin(t * 9 + phase));
  a.arms.forEach((m, i) => m.rotation.set(-1.1, 0, (i ? -1 : 1) * (0.1 + c * 0.3)));
  a.elbows.forEach((m) => (m.rotation.x = -0.7));
  a.face("happy");
}
export function point(a: StudioActor, t: number) {
  a.arms[1].rotation.set(-1.45 + Math.sin(t * 7) * 0.08, 0, 0);
  a.elbows[1].rotation.x = 0;
}
export function talk(a: StudioActor, t: number) {
  // Gestur bicara dua tangan berlapis seperti presenter, kepala hidup.
  a.face(Math.sin(t * 11) + Math.sin(t * 5.3) > 0.2 ? "talk" : "normal");
  a.arms[0].rotation.set(-0.55 - Math.sin(t * 2.7) * 0.32, 0, -0.18 - Math.sin(t * 1.9) * 0.1);
  a.elbows[0].rotation.x = -0.85 - Math.sin(t * 3.9) * 0.3;
  a.arms[1].rotation.set(-0.45 - Math.sin(t * 2.7 + 2.4) * 0.28, 0, 0.18 + Math.cos(t * 2.2) * 0.1);
  a.elbows[1].rotation.x = -0.8 - Math.cos(t * 3.4) * 0.28;
  a.head.rotation.set(Math.sin(t * 3.1) * 0.05, Math.sin(t * 1.7) * 0.12, Math.sin(t * 2.3) * 0.04);
  a.body.position.y += Math.sin(t * 3.4) * 0.012;
  a.body.rotation.z = Math.sin(t * 1.8) * 0.03;
}
export function mourn(a: StudioActor, t: number) {
  a.head.rotation.x = 0.42 + Math.sin(t * 1.6) * 0.04; a.body.position.y += Math.sin(t * 1.6) * 0.015; a.arms.forEach((m,i)=>m.rotation.x=-0.25+Math.sin(t*1.6+i)*0.05);
  a.head.rotation.z = Math.sin(t * 1.5) * 0.06;
  a.face("squint");
}
export function hammer(a: StudioActor, t: number) {
  a.arms[1].rotation.set(-0.9 - Math.max(0, Math.sin(t * 6)) * 0.6, 0, 0);
  a.elbows[1].rotation.x = -0.8 + Math.sin(t * 6) * 0.5;
  a.arms[0].rotation.set(-0.6, 0, 0.1);
  a.elbows[0].rotation.x = -0.8;
}

type V3 = [number, number, number];
const ry = (fromX: number, fromZ: number, toX: number, toZ: number) => Math.atan2(toX - fromX, toZ - fromZ);

export function createFilm(renderer: THREE.WebGLRenderer, spec: FilmSpec) {
  const idea = ideaFromNumber(spec.idea);
  const job = heroProfession(idea);
  const names = { hero: spec.hero.name, friend: spec.friend.name, villain: spec.villain.name };
  const beats: Beat[] = buildBeats(idea, names, spec.style, spec.vehicle);
  if (idea.plot === 26) {
    // Latar GANTI-GANTI banyak tempat (aturan user): tiap beat potongan kamera
    // langsung menangkap momen baru yang sudah terjadi di tempat lain,
    // BUKAN tokoh berjalan menuju tempat lain.
    const places: [PlaceType, number, boolean][] = [
      ["kota", 0, false],    // 1 pos satpam / gerbang roboh
      ["ruko", 3, true],     // 2 interior warung Bu Sari
      ["rumah", 3, false],   // 3 lorong rumah warga
      ["sawah", 3, false],   // 4 taman/sawah kecil kampung, kunci hilang
      ["rumah", 0, false],   // 5 pagar rumah Pak RT, warga beri tangga
      ["hutan", 3, false],   // 6 taman pepohonan kampung, senter mati
      ["bengkel", 4, false], // 7 bengkel kecil, perbaiki engsel/rantai
      ["rumah", 1, true],    // 8 interior pos/rumah, titik sedih
      ["gedung", 1, false],  // 9 balai warga, papan 3 langkah
      ["kota", 2, false],    // 10 kembali gerbang pos, berhasil
      ["stadion", 0, false], // 11 lapangan kecil, penutup kelompok
    ];
    beats.forEach((b, i) => { const [type, style, inside] = places[i]; b.place = { type, style, mood: 2, inside }; });
  }
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 900);
  renderer.shadowMap.enabled = true;

  // ---------- cast ----------
  const cast = new THREE.Group();
  const make = (l: Look) => {
    const a = makeStudioActor(l);
    cast.add(a.root);
    return a;
  };
  const heroBase: Look = { ...spec.hero };
  const hero = make(job.name.startsWith("Murid") ? { ...wear(heroBase, job), gender: "anak" } : wear(heroBase, job));
  const kidStory = hero.look.gender === "anak";
  const friend = make(kidStory ? { ...spec.friend, gender: "anak", outfit: "seragam", top: "#f4f4f0", bottom: "#b8202a" } : spec.friend);
  const villain = make(kidStory ? { ...spec.villain, gender: "anak", outfit: "seragam", top: "#f4f4f0", bottom: "#b8202a", hat: "none", tool: "none", mustache: false } : spec.villain);
  const police = [make(professionLook(professionByName("Polisi"))), make(professionLook(PROFESSIONS[1]))];
  const crowd = Array.from({ length: 8 }, (_, i) => make(randomLook(idea.number * 31 + i)));
  const pupils = Array.from({ length: 11 }, (_, i) => {
    const l = randomLook(idea.number * 57 + i, "anak");
    return make({ ...l, outfit: "seragam", top: "#f4f4f0", bottom: "#b8202a" });
  });
  const teacher = make(professionLook(professionByName("Guru SD")));
  const all = [hero, friend, villain, ...police, ...crowd, ...pupils, teacher];

  // ---------- dynamic props ----------
  const props = new THREE.Group();
  cast.add(props);
  const cartKind = /Es/.test(job.name) ? "es" : /Bakso/.test(job.name) ? "bakso" : "makanan";
  const cart = P.cart(props, 0, 0, cartKind);
  const stall = new THREE.Group();
  props.add(stall);
  P.table(stall, 0, 0, 2.2, 0.9, 0.95);
  P.computer(stall, -0.5, 0.99, 0, Math.PI);
  P.crate(stall, 0.55, 0.99, 0, 0.35);
  const bike = makeVehicle(idea.vehicle === "sepeda" ? "sepeda" : "motor");
  props.add(bike.root);
  const loot = new THREE.Group();
  props.add(loot);
  box(0.8, 0.5, 0.35, mat("#6a3a1a"), 0, 0.3, 0, loot);
  box(0.82, 0.07, 0.37, mat("#e8b840", 0.3, "#7a5a00", 0.5, 0.8), 0, 0.45, 0, loot);
  const lootGlow = glow("#ffd860", 1.8, 0.7);
  lootGlow.position.y = 0.5;
  loot.add(lootGlow);
  const gift = new THREE.Group();
  props.add(gift);
  box(0.36, 0.3, 0.3, mat("#e03a5a"), 0, 0, 0, gift);
  box(0.38, 0.07, 0.32, mat("#f8d850"), 0, 0.02, 0, gift);
  box(0.07, 0.32, 0.32, mat("#f8d850"), 0, 0, 0, gift);
  const stool = new THREE.Group();
  props.add(stool);
  box(0.7, 0.55, 0.6, mat("#8a5a2a"), 0, 0.275, 0, stool);
  const lights = ["#ff2030", "#2050ff"].map((c) => {
    const g = glow(c, 3, 0.8);
    props.add(g);
    return g;
  });


  // ----- properti Satpam Patroli (plot 26) -----
  const gate = new THREE.Group();
  props.add(gate);
  const gateMat = mat("#3a5a7a", 0.5, undefined, 1, 0.6);
  box(0.14, 2.6, 0.14, gateMat, -1.7, 1.3, 0, gate);
  box(0.14, 2.6, 0.14, gateMat, 1.7, 1.3, 0, gate);
  const gateLeaf = new THREE.Group();
  gateLeaf.position.set(-1.7, 0, 0);
  gate.add(gateLeaf);
  for (let n = 0; n < 7; n++) box(0.07, 2.2, 0.07, gateMat, 0.3 + n * 0.48, 1.15, 0, gateLeaf);
  box(3.4, 0.1, 0.09, gateMat, 1.7, 2.25, 0, gateLeaf);
  box(3.4, 0.1, 0.09, gateMat, 1.7, 0.25, 0, gateLeaf);
  box(3.4, 0.08, 0.08, gateMat, 1.7, 1.25, 0, gateLeaf);
  const lampGlow = glow("#ffe9b0", 2.6, 0.75);
  lampGlow.position.set(0, 3.1, 0.3);
  gate.add(lampGlow);
  box(0.09, 3.1, 0.09, gateMat, 0, 1.55, 0.3, gate);
  sph(0.16, mat("#fff2c8", 0.3, "#ffdf8a", 2.2), 0, 3.15, 0.3, gate, 12);
  const flash = new THREE.Group();
  props.add(flash);
  const flashBody = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.42, 12), mat("#c8a028", 0.4, undefined, 1, 0.7));
  flashBody.rotation.z = Math.PI / 2;
  flash.add(flashBody);
  const flashGlow = glow("#fff0b8", 1.5, 0.85);
  flashGlow.position.set(0.35, 0, 0);
  flash.add(flashGlow);
  const boardTex = canvasTex(512, 640, (c, W, H) => {
    c.fillStyle = "#f4ecd8"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#6a4a2a"; c.lineWidth = 18; c.strokeRect(9, 9, W - 18, H - 18);
    c.fillStyle = "#24304a"; c.textAlign = "center";
    c.font = "900 64px Arial, sans-serif";
    c.fillText("3 LANGKAH", W / 2, 110);
    c.font = "800 72px Arial, sans-serif";
    c.fillText("1. PERIKSA", W / 2, 250);
    c.fillText("2. KUNCI", W / 2, 380);
    c.fillText("3. CATAT", W / 2, 510);
  });
  const board = new THREE.Group();
  props.add(board);
  const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), texMat(boardTex));
  boardFace.position.y = 1.55;
  board.add(boardFace);
  box(1.6, 2.0, 0.08, mat("#6a4a2a"), 0, 1.55, -0.05, board);
  box(0.1, 0.7, 0.1, mat("#6a4a2a"), -0.6, 0.3, -0.05, board);
  box(0.1, 0.7, 0.1, mat("#6a4a2a"), 0.6, 0.3, -0.05, board);
  const plane = new THREE.Group();
  props.add(plane);
  const wing = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.62, 4), mat("#ffffff", 0.9));
  wing.rotation.x = Math.PI / 2; wing.scale.set(1.6, 1, 0.35);
  plane.add(wing);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 10, 48),
    new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, opacity: 0.8 }));
  ring.rotation.x = Math.PI / 2;
  props.add(ring);

  // ----- barang dipegang PAS di tangan (aturan user: dilarang melayang) -----
  // Semua prop tangan menempel di genggaman (elbow->tangan) dan mengikuti
  // gerakan tangan aktornya; tidak ada prop terpisah mengambang di samping.
  const handProp = (a: StudioActor, side: number, build: (g: THREE.Group) => void) => {
    const g = new THREE.Group();
    build(g);
    g.position.set(0, -0.38, 0.05); // persis di bola tangan
    g.visible = false;
    a.elbows[side].add(g);
    return g;
  };
  const makeCup = (g: THREE.Group) => {
    cyl(0.09, 0.07, 0.13, mat("#f4f4f0", 0.35), 0, 0.02, 0.06, g);
    cyl(0.082, 0.082, 0.015, mat("#7a3a1a", 0.25), 0, 0.085, 0.06, g); // permukaan teh
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 18), mat("#d83a4a", 0.4));
    h.position.set(0.1, 0.02, 0.06); g.add(h);
    cyl(0.12, 0.09, 0.02, mat("#d83a4a", 0.4), 0, -0.05, 0.06, g); // tatakan di telapak
  };
  const friendCup = handProp(friend, 1, makeCup);
  const heroCup = handProp(hero, 0, makeCup);
  const keyProp = handProp(hero, 0, (g) => {
    const gold = mat("#e8b840", 0.3, "#7a5a00", 0.4, 0.8);
    const ringK = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 8, 20), gold);
    ringK.position.set(0, 0.1, 0.06); g.add(ringK);
    box(0.035, 0.22, 0.03, gold, 0, -0.06, 0.06, g);
    box(0.09, 0.035, 0.03, gold, 0.04, -0.15, 0.06, g);
  });
  const wrenchProp = handProp(hero, 1, (g) => {
    const metal = mat("#b8c0cc", 0.3, undefined, 1, 0.7);
    cyl(0.025, 0.03, 0.42, metal, 0, 0.08, 0.05, g);
    const headW = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.03, 8, 18, 4.4), metal);
    headW.position.set(0, 0.33, 0.05); headW.rotation.z = 0.8; g.add(headW);
  });
  // cahaya senter menempel di ujung senter yang dipegang tangan Dodi
  const handGlow = glow("#fff0b8", 1.35, 0.85);
  handGlow.position.set(0, 0, 0.34);
  hero.parts.tool?.add(handGlow);
  // tangga bersandar di pagar (kaki di tanah, ujung menyandar), bukan melayang
  const ladder = new THREE.Group();
  props.add(ladder);
  [-0.26, 0.26].forEach((x) => box(0.07, 2.7, 0.07, mat("#9a6a36", 0.8), x, 1.35, 0, ladder));
  for (let n = 0; n < 6; n++) cyl(0.03, 0.03, 0.52, mat("#b8843e", 0.8), 0, 0.35 + n * 0.42, 0, ladder).rotation.z = Math.PI / 2;
  // rantai pengaman terpasang melingkari daun gerbang
  const chain = new THREE.Group();
  gateLeaf.add(chain);
  for (let n = 0; n < 9; n++) {
    const link = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 14), mat("#8a94a4", 0.35, undefined, 1, 0.7));
    link.position.set(2.75 + Math.cos(n / 8 * Math.PI * 2) * 0.34, 1.15 + Math.sin(n / 8 * Math.PI * 2) * 0.3, 0.1);
    link.rotation.y = n * 0.7;
    chain.add(link);
  }
  chain.visible = false;
  // kotak alat di tanah bengkel
  const toolbox = new THREE.Group();
  props.add(toolbox);
  box(0.62, 0.3, 0.34, mat("#c83a2a", 0.5), 0, 0.15, 0, toolbox);
  box(0.4, 0.06, 0.08, mat("#7a2018", 0.5), 0, 0.36, 0, toolbox);

  // confetti / rain / sparks
  const N = 260;
  const base = Array.from({ length: N * 3 }, (_, i) => (Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1).map(Math.abs);
  const confetti = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.11, 0.07), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N);
  const cc = ["#ff3a5a", "#ffd030", "#30c8ff", "#60e070", "#c070ff"];
  for (let i = 0; i < N; i++) confetti.setColorAt(i, new THREE.Color(cc[i % cc.length]));
  confetti.frustumCulled = false;
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.32, 0.012), new THREE.MeshBasicMaterial({ color: "#a8c0ff", transparent: true, opacity: 0.5 }), N);
  rain.frustumCulled = false;
  const sparks = Array.from({ length: 10 }, () => {
    const s = sph(0.035, mat("#ffd060", 0.3, "#ffa000", 3), 0, 0, 0, props, 6);
    s.castShadow = false;
    return s;
  });
  props.add(confetti, rain);
  const dummy = new THREE.Object3D();
  const fall = (im: THREE.InstancedMesh, t: number, speed: number, spin: boolean) => {
    im.visible = true;
    for (let i = 0; i < N; i++) {
      const y = 6 - ((base[i * 3 + 1] * 6 + t * speed * (0.7 + base[i * 3] * 0.6)) % 6);
      dummy.position.set((base[i * 3] - 0.5) * 14, y, (base[i * 3 + 2] - 0.5) * 10);
      dummy.rotation.set(spin ? t * 3 + i : 0, spin ? i : 0, spin ? t * 2 + i * 2 : 0);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  };

  // ---------- scene cache ----------
  const stages = new Map<number, Stage>();
  const travels = new Map<string, ReturnType<typeof buildTravel> & { v: Vehicle }>();
  const cabins = new Map<string, ReturnType<typeof buildCabin>>();
  const stageFor = (b: Beat) => {
    const n = placeNumber(b.place);
    let s = stages.get(n);
    if (!s) stages.set(n, (s = buildPlace(b.place)));
    return s;
  };

  // ---------- camera ----------
  let portrait = false;
  /** frame a w x h area around `c`, independent of the output aspect ratio */
  let camT = 0;
  const frame = (c: V3, w: number, h: number, az = 0, el = 0.12, fov = 36) => {
    az += Math.sin(camT * 0.35) * 0.035; el += Math.sin(camT * 0.27 + 1) * 0.012; // kamera mengalir sinematik
    camera.fov = fov;
    const tan = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    const ww = portrait ? w * 0.66 : w;
    let d = Math.max(h / (2 * tan), ww / (2 * tan * camera.aspect));
    // Pola kamera referensi: push-in pelan 12% per beat dialog/emosi,
    // pull-back di beat pembuka dan penutup, orbit halus 15-30 derajat.
    const beatT = (camT % 8) / 8, ease = beatT * beatT * (3 - 2 * beatT);
    if (camT < 8 || camT >= 80) d *= 0.88 + ease * 0.24;
    else d *= 1.06 - ease * 0.12;
    camera.position.set(c[0] + Math.sin(az) * Math.cos(el) * d, Math.max(0.35, c[1] + Math.sin(el) * d), c[2] + Math.cos(az) * Math.cos(el) * d);
    camera.lookAt(...c);
    camera.updateProjectionMatrix();
    return d;
  };

  const showProp = (o: THREE.Object3D, x: number, y: number, z: number, rotY = 0) => {
    o.visible = true;
    o.position.set(x, y, z);
    o.rotation.set(0, rotY, 0);
  };

  const beatIndex = (t: number) => Math.min(beats.length - 1, Math.floor(t / SCENE_SECONDS));

  function render(time: number) {
    const t = clamp(time, 0, FILM_SECONDS - 0.001);
    const i = beatIndex(t);
    const b = beats[i];
    const u = t - i * SCENE_SECONDS;
    const k = smooth(u / SCENE_SECONDS);
    const cut = u >= 3.2; // shot kedua: potongan keras tiap ~3,2 detik
    const kc = smooth((u - 3.2) / 3.6);
    camT = t;
    const talking = u > 1.6 && u < 6.8;
    portrait = camera.aspect < 1;

    all.forEach((a, n) => rest(a, t, n));
    props.children.forEach((c) => (c.visible = false));
    sparks.forEach((s) => (s.visible = false));
    const speaker = () => {
      if (!talking) return;
      if (b.speaker === "h") talk(hero, t);
      else if (b.speaker === "f") talk(friend, t);
      else if (b.speaker === "v") talk(villain, t);
      else if (b.speaker === "c") crowd.concat(pupils).forEach((a, n) => a.root.visible && a.face(Math.sin(t * 14 + n) > 0 ? "talk" : "happy"));
    };
    const speakerActor = b.speaker === "f" ? friend : b.speaker === "v" ? villain : hero;
    const closeUp = (a: StudioActor, az: number) => {
      const p = a.root.position;
      return frame([p.x, p.y + 1.85 * a.root.scale.y, p.z], 2.35, 1.65, az, 0.06); // close-up rapat ala dracin
    };

    // ----- vehicle shots -----
    if (b.action === "drive" || b.action === "cabin") {
      const key = b.vehicle + b.place.mood;
      const riders = [hero, friend, ...(b.speaker === "v" ? [villain] : []), crowd[0], crowd[1]];
      let scene: THREE.Scene;
      let dist = 10;
      if (b.action === "drive") {
        let tr = travels.get(key);
        if (!tr) {
          const world = buildTravel(b.vehicle, b.place.mood);
          const v = makeVehicle(b.vehicle);
          world.scene.add(v.root);
          travels.set(key, (tr = { ...world, v }));
        }
        scene = tr.scene;
        tr.update(t);
        tr.v.update(t, true);
        const bob = tr.medium === "air" ? Math.sin(t * 1.8) * 0.08 : tr.medium === "udara" ? Math.sin(t * 1.2) * 0.25 : Math.sin(t * 14) * 0.012;
        const x = lerp(-1.2, 0.8, k);
        tr.v.root.position.set(x, tr.baseY + bob, 0);
        tr.v.root.rotation.set(tr.medium === "air" ? Math.sin(t * 1.3) * 0.02 : 0, 0, tr.medium !== "darat" ? Math.sin(t * 1.5) * 0.02 : 0);
        scene.add(cast);
        const seats = tr.v.seats;
        riders.slice(0, seats.length).forEach((a, n) => {
          const s = seats[n];
          place(a, x + s.p[0], s.p[2], s.ry, tr!.baseY + bob + s.p[1], s.s);
          if (s.sit) sit(a, 0.36, t);
          if (n > 0 && !s.sit && b.vehicle.startsWith("kapal")) a.arms[1].rotation.z = 2.3 + Math.sin(t * 5 + n) * 0.3;
        });
        speaker();
        const L = tr.v.length;
        if (!cut) dist = frame([x, tr.baseY + 1.8, 0], L * 1.35, 5.5, lerp(0.55, 0.15, smooth(u / 4.2)), lerp(0.26, 0.14, k), 36);
        else {
          const focus = riders[0].root.position;
          dist = frame([focus.x, focus.y + 1.1, focus.z], 4.6, 3, lerp(-0.2, 0.3, kc), 0.12);
        }
      } else {
        let cb = cabins.get(key);
        if (!cb) cabins.set(key, (cb = buildCabin(b.vehicle, b.place.mood)));
        scene = cb.scene;
        cb.update(t);
        scene.add(cast);
        riders.slice(0, cb.seats.length).forEach((a, n) => {
          const s = cb!.seats[n];
          place(a, s.p[0], s.p[2], s.ry, s.p[1], s.s);
          if (s.sit) sit(a, 0.36, t);
          a.head.rotation.y += Math.sin(t * 0.8 + n) * 0.25;
        });
        speaker();
        if (!cut) dist = frame([0, 1.7, -0.8], 10, 4.2, lerp(-0.14, 0.14, k), 0.12, 42);
        else {
          const who = riders.indexOf(speakerActor);
          dist = closeUp(riders[who < 0 || who >= cb.seats.length ? 0 : who], lerp(0.3, 0.05, kc));
        }
      }
      if (scene.fog) Object.assign(scene.fog, { near: dist, far: dist + 40 });
      renderer.render(scene, camera);
      return;
    }

    // ----- location shots -----
    const stage = stageFor(b);
    const scene = stage.scene;
    stage.update(t);
    scene.add(cast);
    const classroom = stage.spec.type === "sekolah" && stage.spec.inside;
    const [wx, wz] = stage.work;
    let target: V3 = [0, 1.4, 0];
    let wide: [number, number] = [8, 4.4];
    let az = lerp(-0.22, 0.12, k);
    let el = 0.16;
    let focus = speakerActor;

    const sitPupils = (skip: number[] = []) => {
      const free = stage.seats.map((s, n) => [s, n] as const).filter(([, n]) => !skip.includes(n));
      pupils.forEach((p, n) => {
        const s = free[n];
        if (!s) return;
        place(p, s[0][0], s[0][1] + 0.12, Math.PI);
        sit(p, 0.3, t);
        p.head.rotation.y = Math.sin(t * 0.8 + n * 2) * 0.2;
        if (n % 4 === 1 && Math.sin(t * 0.9 + n) > 0.6) p.arms[1].rotation.set(0, 0, 2.7);
      });
    };
    const onlookers = (count: number, z = -2.6, spread = 1.35) =>
      crowd.slice(0, count).map((c, n) => {
        const x = (n - (count - 1) / 2) * spread;
        place(c, x, z - (n % 2) * 0.8, ry(x, z, 0, 0.5));
        return c;
      });


    // ----- Satpam Patroli (plot 26): staging per beat -----
    // Latar ganti-ganti banyak tempat gaya DRACIN: potongan cepat, tiap beat
    // langsung momen baru di tempat lain (bukan jalan kaki antar tempat),
    // framing vertikal rapat, close-up reaksi, push-in dialog penting.
    // Aktor fokus berganti-ganti; semua barang dipegang pas di tangan;
    // jalan manusia normal searah arah jalan.
    if (idea.plot === 26) {
      const gz = -2.2;
      const gateBeats = [0, 2, 4, 6, 9];
      if (gateBeats.includes(i)) showProp(gate, 0, 0, gz);
      gateLeaf.rotation.x = 0;
      (lampGlow.material as THREE.SpriteMaterial).opacity = 0.8;
      chain.visible = i >= 6 && gateBeats.includes(i);
      [friendCup, heroCup, keyProp, wrenchProp].forEach((g) => (g.visible = false));
      if (hero.parts.tool) hero.parts.tool.visible = true; // senter di genggaman tangan
      (handGlow.material as THREE.SpriteMaterial).opacity = 0.85;
      // Patroli jalan NORMAL manusia: kepala, badan, kaki searah arah jalan,
      // tiap kaki melangkah ke depan bergantian, lutut menekuk, lengan
      // berlawanan. DILARANG hadap depan kaki menyamping kiri/kanan.
      const patrol = (from: number, to: number, z = 0.4) => {
        const x = lerp(from, to, smooth(u / 7));
        const dir = Math.sign(to - from) || 1;
        place(hero, x, z, dir > 0 ? Math.PI / 2 : -Math.PI / 2);
        walk(hero, t, 6.8, 0.5);
        hero.arms[1].rotation.set(-0.95 + Math.sin(t * 2.1) * 0.1, 0, 0.12); // tangan senter ke depan, senter menempel di genggaman
        hero.elbows[1].rotation.x = -0.35;
        hero.head.rotation.y = Math.sin(t * 0.9) * 0.3; // menoleh memeriksa, badan tetap searah jalan
        return x;
      };
      const warga = (count: number, z = -0.6) => onlookers(count, z, 1.5);
      // aktor reaksi untuk close-up bergantian (aktor ganti-ganti tiap shot)
      const reactors: StudioActor[] = [friend, hero, friend, friend, villain, friend, villain, friend, hero, hero, friend];
      switch (i) {
        case 0: { // POS SATPAM: hook gerbang roboh, senter jatuh menggelinding, debu
          const fallK = smooth(u / 1.1);
          gateLeaf.rotation.x = -fallK * 1.25 + Math.sin(Math.max(0, u - 1.1) * 9) * Math.exp(-Math.max(0, u - 1.1) * 2.2) * 0.08;
          place(hero, -0.6, 0.6, 0.3);
          hero.face("wow");
          hero.body.position.y += Math.exp(-u * 3) * 0.22;
          hero.arms.forEach((m, n) => (m.rotation.z = (n ? 1 : -1) * (0.9 + Math.sin(t * 10) * 0.15)));
          if (hero.parts.tool) hero.parts.tool.visible = false; // senter terlepas saat kaget (momen jatuh)
          const roll = smooth(u / 3);
          showProp(flash, lerp(-0.1, 0.85, roll), 0.12, 1.1);
          flash.rotation.set(0, 0, -roll * 9);
          (flashGlow.material as THREE.SpriteMaterial).opacity = 0.9;
          sparks.forEach((sp, n) => {
            const q = clamp(u / 2.2);
            sp.visible = u < 2.6;
            sp.scale.setScalar(2.2 + q * 3);
            sp.position.set(Math.cos(n * 2.4) * (0.5 + q * 1.8), 0.25 + q * 0.8, gz + 0.6 + Math.sin(n * 2.4) * q);
          });
          target = u < 3 ? [-0.6, 1.7, 0.6] : [0, 1.6, -0.6];
          wide = u < 3 ? [3.0, 2.3] : [8.5, 4.6];
          az = lerp(-0.15, 0.25, k); el = lerp(0.05, 0.24, k);
          focus = hero;
          break;
        }
        case 1: { // INTERIOR WARUNG Bu Sari: teh dipegang pas di tangan, lalu diserahkan
          showProp(stool, -1.2, 0, 0.35);
          place(hero, -1.2, 0.5, 0.7);
          sit(hero, 0.3, t);
          if (u < 1.4) { // Dodi memungut senternya lagi, sesudah itu di genggaman
            if (hero.parts.tool) hero.parts.tool.visible = false;
            showProp(flash, -0.55, 0.12, 1.05);
            flash.rotation.set(0, 0.6, 0);
            hero.body.rotation.x = 0.45 * Math.sin(clamp(u / 1.4) * Math.PI);
            hero.arms[1].rotation.set(-1.15, 0, 0.1);
          }
          const x = lerp(4.2, 0.9, smooth(u / 3));
          place(friend, x, 0.5, u < 3 ? -Math.PI / 2 : -0.85);
          if (u < 3) walk(friend, t); // jalan normal hadap arah jalan
          friend.arms[1].rotation.set(-0.85, 0, 0.15); // tangan memegang cangkir pas
          friend.elbows[1].rotation.x = -0.55;
          if (u < 4.6) friendCup.visible = true;
          else { heroCup.visible = true; hero.arms[0].rotation.set(-0.85, 0, -0.15); hero.elbows[0].rotation.x = -0.6; hero.face("happy"); }
          place(crowd[1], 2.9, -0.7, -0.5); clap(crowd[1], t, 1);
          target = [0, 1.45, 0.2]; wide = [5.4, 3.3]; az = lerp(-0.3, 0.2, k);
          focus = friend;
          break;
        }
        case 2: { // LORONG RUMAH WARGA: Pak RT rencana, Dodi patroli jalan normal
          gateLeaf.rotation.x = -1.25;
          place(villain, 1.6, 0.3, -0.85); point(villain, t);
          patrol(-3.0, -0.1, -0.7);
          place(friend, -3.4, 0.5, 0.8);
          place(crowd[2], 3.3, -0.5, -0.6);
          target = [0, 1.5, -0.2]; wide = [7.2, 4.0]; az = lerp(0.35, -0.2, k);
          focus = villain;
          break;
        }
        case 3: { // TAMAN/SAWAH KAMPUNG: kunci hilang, patroli menyusuri jalan setapak
          patrol(-2.8, 1.6, 0.5);
          hero.face(u > 4 ? "wow" : "normal");
          hero.head.rotation.x = 0.3; // menunduk mencari, badan searah jalan
          place(friend, 2.9, -0.4, -0.7); friend.face("wow");
          warga(3, -1.4);
          target = [0, 1.4, -0.2]; wide = [7.6, 4.1]; az = lerp(-0.4, 0.3, k);
          focus = hero;
          break;
        }
        case 4: { // PAGAR RUMAH PAK RT: terkunci, warga memegang tangga bersandar pagar
          gateLeaf.rotation.x = -0.12 + Math.sin(t * 14) * 0.02 * (u < 2 ? 1 : 0);
          patrol(2.2, -0.6, 0.7);
          showProp(ladder, 1.55, 0, -1.15);
          ladder.rotation.x = -0.3; // ujung atas menyandar gerbang, kaki di tanah
          place(crowd[0], 2.45, -0.35, -0.75);
          crowd[0].arms[1].rotation.set(-1.05, 0, 0.35); // tangan memegang rel tangga
          crowd[0].elbows[1].rotation.x = -0.25;
          place(friend, 3.7, 0.5, -0.7);
          place(villain, -3.1, -0.3, 0.8);
          target = [0.4, 1.45, -0.2]; wide = [7.6, 4.1]; az = lerp(0.3, -0.3, k);
          focus = crowd[0];
          break;
        }
        case 5: { // TAMAN PEPOHONAN: senter di tangan berkedip lalu mati
          patrol(-2.6, 1.8, 0.5);
          const flick = u < 3 ? (Math.sin(t * 22) > 0 ? 0.9 : 0.08) : 0.03;
          (handGlow.material as THREE.SpriteMaterial).opacity = flick;
          hero.face(u > 3.2 ? "wow" : "normal");
          place(friend, 3.0, -0.5, -0.7); friend.face("wow");
          place(villain, -3.4, -0.6, 0.7);
          warga(2, -1.6);
          target = [0, 1.4, -0.2]; wide = [7.6, 4.1]; az = lerp(-0.35, 0.35, k);
          focus = hero;
          break;
        }
        case 6: { // BENGKEL KECIL: kunci pas di genggaman, rantai terpasang di gerbang
          gateLeaf.rotation.x = lerp(-0.9, -0.05, smooth(u / 6));
          place(hero, -1.9, -1.1, 0.55);
          if (hero.parts.tool) hero.parts.tool.visible = false; // senter disimpan, ganti kunci pas
          wrenchProp.visible = true;
          hammer(hero, t);
          hero.head.rotation.x = 0.25;
          showProp(toolbox, -1.15, 0, -0.55, 0.4);
          place(friend, 1.5, -0.4, -0.7); friend.face("happy");
          place(villain, 2.8, -1.0, -0.9);
          place(crowd[0], -3.4, -0.2, 0.8); clap(crowd[0], t, 2);
          sparks.slice(0, 6).forEach((sp, n) => {
            const q = (t * 1.8 + n / 6) % 1;
            sp.visible = true; sp.scale.setScalar(1);
            sp.position.set(-1.7 + Math.cos(n * 2.3) * q * 0.5, 1.1 + q * 0.5 - q * q, gz + 0.35);
          });
          target = [-0.6, 1.35, -0.9]; wide = [6.0, 3.6]; az = lerp(0.45, -0.1, k); el = 0.2;
          focus = hero;
          break;
        }
        case 7: { // INTERIOR POS/RUMAH: titik sedih, Bu Sari menemani
          (handGlow.material as THREE.SpriteMaterial).opacity = 0.3;
          showProp(stool, -0.4, 0, 0.35);
          place(hero, -0.4, 0.5, 0.35);
          sit(hero, 0.3, t); mourn(hero, t);
          place(friend, 1.2, 0.4, -0.8);
          friend.arms[0].rotation.set(-0.7, 0, -0.5); // tangan menenangkan ke arah Dodi
          friend.face("squint");
          place(villain, 3.0, -0.8, -0.6);
          target = [0.1, 1.3, 0.2]; wide = [lerp(6.0, 3.8, k), 3.1]; az = lerp(0.45, -0.1, k);
          focus = hero;
          break;
        }
        case 8: { // BALAI WARGA: mentor papan 3 langkah (insert)
          showProp(board, -1.7, 0, -1.3, 0.25);
          place(villain, 0.1, -0.8, -0.4); point(villain, t);
          place(hero, 1.7, 0.1, -0.8);
          hero.head.rotation.x = Math.sin(t * 2.2) * 0.12;
          place(friend, 3.0, -0.5, -0.7); clap(friend, t, 1);
          warga(3, -2.0);
          target = u < 2 ? [-1.3, 1.6, -1.1] : [0, 1.5, -0.5];
          wide = u < 2 ? [3.2, 2.7] : [6.8, 3.9];
          az = lerp(0.2, -0.25, k);
          focus = villain;
          break;
        }
        case 9: { // KEMBALI GERBANG POS: berhasil, kunci dipegang pas di tangan terangkat
          gateLeaf.rotation.x = 0;
          (lampGlow.material as THREE.SpriteMaterial).opacity = 1;
          place(hero, 0, 0.5, 0.1); hero.face("happy");
          keyProp.visible = true;
          hero.arms[0].rotation.set(0, 0, -2.45 + Math.sin(t * 7) * 0.15); // tangan kunci terangkat
          hero.elbows[0].rotation.x = -0.15;
          if (u > 2) hero.body.position.y += Math.abs(Math.sin(t * 6)) * 0.13;
          [friend, villain].forEach((a, n) => { place(a, n ? 1.9 : -1.9, 0.2, n ? -0.5 : 0.5); clap(a, t, n); });
          crowd.slice(0, 5).forEach((c, n) => {
            place(c, -3.4 + n * 1.7, -0.9 - (n % 2) * 0.5, Math.sin(n) * 0.25);
            if (n % 2) cheer(c, t, n); else clap(c, t, n);
          });
          fall(confetti, t, 1.2, true);
          target = [0, 1.6, -0.4]; wide = [lerp(6.4, 9.2, k), 4.4]; az = lerp(-0.35, 0.3, k); el = 0.18;
          focus = crowd[0];
          break;
        }
        default: { // LAPANGAN KECIL: penutup kelompok hangat, cincin cahaya, pesawat kertas
          const line = [hero, friend, villain, crowd[0], crowd[1], crowd[2]];
          const xs = [0, -1.3, 1.3, -2.6, 2.6, -3.9];
          line.forEach((a, n) => {
            place(a, xs[n], 0.3 - Math.abs(xs[n]) * 0.18, -xs[n] * 0.05);
            a.face("happy");
            if (u > 2 && n > 0) a.arms[n % 2].rotation.set(0, 0, (n % 2 ? 1 : -1) * (2.4 + Math.sin(t * 7 + n) * 0.3));
          });
          hero.arms[0].rotation.set(0, 0, -2.4 + Math.sin(t * 7) * 0.25); // melambai, senter tetap di tangan satunya
          const rq = (u % 4) / 4;
          showProp(ring, 0, 0.25, 0.2);
          ring.scale.setScalar(0.6 + rq * 3.4);
          (ring.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - rq);
          const px = lerp(-5, 5.5, smooth(u / 7));
          showProp(plane, px, 3.1 + Math.sin(u * 1.8) * 0.35, -0.8);
          plane.rotation.set(Math.sin(u * 2) * 0.25, Math.PI / 2, Math.sin(u * 2.6) * 0.4);
          fall(confetti, t, 0.7, true);
          target = [0, 1.55 + k * 0.5, -0.3];
          wide = [lerp(5.2, 10.5, smooth((u - 2) / 5)), lerp(3.4, 5.8, smooth((u - 2) / 5))];
          az = lerp(0.15, 0, k); el = lerp(0.06, 0.24, k);
          focus = hero;
          break;
        }
      }
      speaker();
      if (b.speaker === "c" && talking) talk(crowd[0], t);
      // Kamera DRACIN: potongan cepat tiap ±2 detik dalam beat —
      // shot 0 wide tempat baru, shot 1 close-up rapat pembicara (push-in),
      // shot 2 close-up reaksi aktor lain, shot 3 medium sudut berlawanan.
      const shot = Math.min(3, Math.floor(u / 2));
      let dist: number;
      const reactor = reactors[i];
      if (shot === 1 && focus.root.visible && i !== 0) {
        dist = closeUp(focus, clamp(focus.root.rotation.y * 0.45, -0.55, 0.55) + lerp(-0.1, 0.1, kc));
      } else if (shot === 2 && reactor.root.visible && reactor !== focus && ![9, 10].includes(i)) {
        dist = closeUp(reactor, clamp(reactor.root.rotation.y * 0.45, -0.55, 0.55) + lerp(0.1, -0.1, kc));
      } else if (shot === 3 && ![0, 10].includes(i)) {
        dist = frame(target, wide[0] * 0.78, wide[1] * 0.9, -az * 0.9, el + 0.05);
      } else {
        dist = frame(target, wide[0], wide[1], az, el);
      }
      if (scene.fog) Object.assign(scene.fog, { near: dist + 1, far: dist + 34 });
      renderer.render(scene, camera);
      return;
    }


    switch (b.action) {
      case "establish": {
        const x = lerp(-6, -0.8, smooth(u / 6));
        place(hero, x, 0.6, u < 6 ? Math.PI / 2 : 0);
        if (u < 6) walk(hero, t);
        crowd.slice(0, 4).forEach((c, n) => {
          const dir = n % 2 ? 1 : -1;
          const cx = ((((n * 4 + t * dir * 0.9) % 18) + 18) % 18) - 9;
          place(c, cx, -1.6 + (n % 3) * 0.5, (dir * Math.PI) / 2);
          walk(c, t + n, 5.5, 0.4);
        });
        if (classroom) sitPupils();
        target = [0, lerp(2.8, 2, k), -3];
        wide = [lerp(17, 11, k), lerp(9, 6.4, k)];
        el = lerp(0.34, 0.1, k);
        az = lerp(-0.45, 0.05, k);
        focus = hero;
        break;
      }
      case "arrive": {
        const q = smooth(u / 4.5);
        const tx = classroom ? 0 : -0.4, tz = classroom ? -5.4 : 0;
        const x = lerp(-6.5, tx, q), z = lerp(classroom ? -5.4 : 2, tz, q);
        place(hero, x, z, q < 0.98 ? ry(-6.5, classroom ? -5.4 : 2, tx, tz) : 0);
        if (q < 0.98) walk(hero, t);
        else hero.arms[0].rotation.z = -2.3 - Math.sin(t * 7) * 0.3;
        place(friend, tx + 2, tz + (classroom ? 0.3 : -0.3), ry(tx + 2, tz, tx, tz));
        if (classroom) sitPupils();
        else onlookers(3, -3);
        target = [tx, 1.4, tz];
        wide = [9, 4.6];
        break;
      }
      case "talk": {
        const z = classroom ? -4.6 : 0.2;
        place(hero, -1.15, z, 1.0);
        place(friend, 1.15, z, -1.0);
        if (b.speaker === "c") onlookers(4);
        if (b.speaker === "v") place(villain, 2.3, z - 0.7, -1.1);
        if (b.speaker === "h") friend.head.rotation.x = Math.sin(t * 3) * 0.08;
        target = [0, 1.55, z];
        wide = [5.6, 3.3];
        az = lerp(-0.25, 0.2, k);
        break;
      }
      case "work": {
        const behindCart = ["es", "bakso", "makanan"].includes(cartKind) && /Penjual|Tukang Bakso|Peracik/.test(job.name);
        if (behindCart && !stage.spec.inside) {
          showProp(cart, wx - 0.4, 0, wz + 0.5);
          place(hero, wx - 0.4, wz - 0.4, 0);
        } else {
          showProp(stall, wx - 0.2, 0, wz + 0.7);
          place(hero, wx - 0.2, wz - 0.1, 0);
        }
        hammer(hero, t);
        hero.face("happy");
        hero.head.rotation.x = 0.15 + Math.sin(t * 2) * 0.08;
        place(friend, wx - 2.6, wz + 0.4, ry(wx - 2.6, wz, wx, wz));
        if (b.speaker === "f") point(friend, t);
        if (classroom) sitPupils();
        sparks.slice(0, 6).forEach((s, n) => {
          const q = (t * 1.5 + n / 6) % 1;
          s.visible = true;
          s.position.set(wx - 0.2 + Math.cos(n * 2.3) * q * 0.8, 1.15 + q * 0.7 - q * q, wz + 0.7 + Math.sin(n * 2.3) * q * 0.4);
        });
        target = [wx - 0.9, 1.35, wz];
        wide = [6, 3.6];
        az = lerp(0.45, -0.1, k);
        break;
      }
      case "teach": {
        const bz = classroom ? -6.2 : -1.5;
        const x = -1.2 + Math.sin(t * 0.7) * 1.2;
        place(hero, x, bz, 0.15);
        hero.arms[0].rotation.set(0, 0, -2.0 - Math.sin(t * 3) * 0.3);
        if (classroom) sitPupils();
        else
          crowd.slice(0, 6).forEach((c, n) => {
            place(c, -3.5 + n * 1.4, 1.2 + (n % 2) * 0.7, Math.PI);
          });
        target = [0, 1.5, classroom ? -3 : -0.4];
        wide = [11, 5.4];
        el = 0.3;
        az = lerp(0.3, -0.2, k);
        focus = hero;
        break;
      }
      case "study": {
        place(teacher, -0.6, classroom ? -6.2 : -2, 0.2);
        teacher.arms[0].rotation.z = -2 - Math.sin(t * 2.5) * 0.3;
        if (classroom) {
          const spots = [6, 5, 7];
          [hero, friend, villain].forEach((a, n) => {
            const s = stage.seats[spots[n]];
            place(a, s[0], s[1] + 0.12, Math.PI);
            sit(a, 0.3, t);
          });
          sitPupils(spots);
          hero.arms[1].rotation.set(0, 0, u > 3 ? 2.7 : 0.1);
          hero.face("happy");
          target = [-0.4, 1.3, -2.6];
          wide = [10, 5];
          el = 0.3;
        } else {
          [hero, friend, villain].forEach((a, n) => place(a, -1.4 + n * 1.4, 0.6, Math.PI));
          target = [0, 1.4, 0];
          wide = [6, 3.8];
        }
        az = lerp(-0.35, 0.15, k);
        break;
      }
      case "sell": {
        const cx = classroom ? 0 : -1.2;
        showProp(cart, cx, 0, 0.3, 0);
        place(hero, cx, -0.6, 0.35);
        hero.face("happy");
        point(hero, t);
        hero.arms[1].rotation.x = -0.9 - Math.sin(t * 3) * 0.35;
        const buyers = stage.spec.type === "sekolah" ? pupils : crowd;
        buyers.slice(0, 4).forEach((c, n) => {
          const goal = cx + 1.9 + n * 1.05;
          const q = smooth((u - n * 0.4) / 3);
          const x = lerp(goal + 6, goal, q);
          place(c, x, 0.7 + (n % 2) * 0.3, -Math.PI / 2 + (q > 0.98 ? 0.45 : 0));
          if (q < 0.98) walk(c, t + n, 6, 0.4);
          else if (n === 0) {
            point(c, t);
            c.face("happy");
          }
        });
        target = [cx + 1.3, 1.5, 0.2];
        wide = [7.6, 3.8];
        break;
      }
      case "repair": {
        showProp(bike.root, 0.2, 0, 0.2, 0.15);
        bike.update(t, false);
        place(hero, -0.3, -0.7, 0.3);
        sit(hero, 0.45, t);
        hammer(hero, t);
        hero.head.rotation.x = 0.3;
        place(friend, 2.4, 0.4, -1.1);
        place(crowd[0], -2.6, 0.4, 1.1);
        if (b.speaker === "c") talk(crowd[0], t);
        if (u > 5.5) hero.face("happy");
        sparks.forEach((s, n) => {
          const q = (t * 2 + n / 10) % 1;
          s.visible = Math.sin(t * 6) > -0.3;
          s.position.set(0.1 + Math.cos(n * 1.9) * q, 0.9 + q * 0.6 - q * q * 1.3, 0.5 + Math.sin(n * 1.9) * q * 0.5);
        });
        target = [0, 1.2, 0];
        wide = [6, 3.4];
        focus = b.speaker === "c" ? crowd[0] : speakerActor;
        break;
      }
      case "accuse": {
        place(hero, 0, classroom ? -4.6 : 0.6, 0);
        hero.face(u < 3 ? "wow" : "squint");
        hero.head.rotation.y = Math.sin(t * 4) * 0.45;
        hero.arms.forEach((m, n) => (m.rotation.z = (n ? 1 : -1) * 0.7));
        const hz = classroom ? -4.6 : 0.6;
        [...crowd.slice(0, 5)].forEach((c, n) => {
          const a = -2.1 + n * 1.05;
          const x = Math.sin(a) * 3.1, z = hz - Math.cos(a) * 2.2;
          const who = classroom ? pupils[n] : c;
          place(who, x, z, ry(x, z, 0, hz));
          point(who, t + n);
          who.face("angry");
        });
        place(villain, 3.6, hz + 0.8, -1.2);
        villain.face("happy");
        if (!stage.spec.inside) fall(rain, t, 9, false);
        target = [0, 1.4, hz - 0.5];
        wide = [lerp(10, 7, k), 4.6];
        az = lerp(-0.4, 0.3, k);
        focus = hero;
        break;
      }
      case "sad": {
        const z = classroom ? -4.6 : 0.5;
        showProp(stool, 0, 0, z - 0.15);
        place(hero, 0, z, 0.2);
        sit(hero, 0.3, t);
        mourn(hero, t);
        hero.arms.forEach((m, n) => m.rotation.set(-0.9, 0, (n ? -1 : 1) * 0.15));
        if (!stage.spec.inside) fall(rain, t, 8, false);
        target = [0, 1.3, z];
        wide = [lerp(7, 4, k), 3.2];
        az = lerp(0.5, -0.15, k);
        focus = hero;
        break;
      }
      case "help": {
        const z = classroom ? -4.6 : 0.4;
        const q = smooth(u / 3);
        place(hero, -0.8, z, 0.9);
        const x = lerp(5.5, 0.8, q);
        place(friend, x, z, q < 0.98 ? -Math.PI / 2 : -0.9);
        if (q < 0.98) {
          walk(friend, t);
          mourn(hero, t);
        } else {
          point(friend, 0);
          friend.arms[1].rotation.x = -1.2;
          friend.face("happy");
          if (u > 4.5) {
            point(hero, 0);
            hero.arms[1].rotation.x = -1.1;
            hero.face("happy");
          } else hero.face("wow");
        }
        showProp(gift, lerp(x - 0.5, -0.1, smooth((u - 4) / 1.5)), 1.3, z + 0.35);
        if (classroom) sitPupils();
        target = [0, 1.45, z];
        wide = [6, 3.5];
        break;
      }
      case "praise": {
        const z = classroom ? -4.6 : 0.3;
        place(hero, 0, z, 0);
        hero.face("happy");
        if (u > 3) cheer(hero, t);
        const fans = classroom ? pupils : crowd;
        fans.slice(0, 7).forEach((c, n) => {
          const a = -2.2 + n * 0.73;
          const x = Math.sin(a) * 3.6, zz = z - Math.cos(a) * 2.4;
          place(c, x, zz, ry(x, zz, 0, z) * 0.6);
          if (n % 2) clap(c, t, n);
          else cheer(c, t, n);
        });
        place(friend, -1.7, z + 0.5, 0.5);
        clap(friend, t);
        fall(confetti, t, 1.4, true);
        target = [0, 1.6, z - 0.4];
        wide = [lerp(7, 10, k), 4.4];
        az = lerp(0.35, -0.25, k);
        el = 0.2;
        focus = hero;
        break;
      }
      case "crime": {
        showProp(loot, 0.6, 0, -0.4);
        const sneak = smooth(u / 3.2), run = smooth((u - 4.6) / 2.6);
        const x = u < 4.6 ? lerp(-5.5, -0.2, sneak) : lerp(-0.2, 7, run);
        place(villain, x, -0.4, u < 4.6 ? Math.PI / 2 - (sneak > 0.98 ? 0.8 : 0) : Math.PI / 2);
        villain.body.rotation.x = u < 4.6 ? 0.28 : 0.15;
        villain.face("angry");
        if (u < 3.2) {
          walk(villain, t, 4, 0.35);
          villain.head.rotation.y = Math.sin(t * 3) * 0.8;
        } else if (u < 4.6) {
          point(villain, t);
          villain.arms[1].rotation.x = -1.0;
          villain.face("happy");
        } else {
          walk(villain, t, 11, 0.8);
          showProp(loot, x - 0.3, 0.9, -0.1);
        }
        target = [u < 4.6 ? 0 : lerp(0, 3, run), 1.3, -0.4];
        wide = [6.4, 3.6];
        az = 0.15;
        focus = villain;
        break;
      }
      case "chase": {
        const x = -7 + u * 1.7;
        place(villain, x + 3.1, 0.2, Math.PI / 2);
        walk(villain, t, 12, 0.85);
        villain.body.rotation.x = 0.2;
        villain.head.rotation.y = Math.sin(t * 2) > 0.4 ? -1.2 : 0;
        villain.face("wow");
        place(hero, x, 0.5, Math.PI / 2);
        walk(hero, t + 0.3, 12, 0.85);
        hero.body.rotation.x = 0.2;
        hero.face("angry");
        place(friend, x - 1.8, -0.4, Math.PI / 2);
        walk(friend, t + 0.7, 11, 0.75);
        onlookers(5, -3.2, 2.6).forEach((c) => c.face("wow"));
        target = [x + 1.3, 1.3, 0.2];
        wide = [7.5, 4];
        az = cut ? lerp(0.9, 0.6, kc) : lerp(-0.2, 0.1, k);
        el = 0.12;
        break;
      }
      case "arrest": {
        const z = classroom ? -4.6 : 0.3;
        place(villain, 0.2, z, -0.15);
        villain.arms.forEach((m, n) => m.rotation.set(0.65, 0, (n ? -1 : 1) * 0.1));
        mourn(villain, t);
        const officer = police[0];
        place(officer, lerp(4.5, 1.35, smooth(u / 2.2)), z - 0.2, -0.8);
        if (u < 2.2) walk(officer, t);
        else {
          point(officer, 0);
          officer.arms[1].rotation.x = -0.8;
        }
        place(police[1], 3.1, z - 1.2, -0.5);
        place(hero, -1.7, z + 0.2, 0.7);
        if (u > 2.5) point(hero, t);
        hero.face(u > 5 ? "happy" : "angry");
        onlookers(4, -3.2, 1.6);
        lights.forEach((l, n) => {
          l.visible = Math.floor(t * 5 + n) % 2 === 0;
          l.position.set(n ? 4.5 : -4.5, 2.6, -2.5);
        });
        target = [0.2, 1.5, z];
        wide = [6.6, 3.8];
        focus = b.speaker === "v" ? villain : b.speaker === "h" ? hero : officer;
        break;
      }
      case "investigate": {
        const x = -2.5 + smooth(u / 5) * 2.6;
        place(hero, x, 0.2, u < 5 ? 1.2 : 0.4);
        if (u < 5) walk(hero, t, 3.5, 0.3);
        hero.body.rotation.x = 0.22;
        hero.arms[1].rotation.set(-1.1, Math.sin(t * 2) * 0.4, 0);
        hero.head.rotation.y = Math.sin(t * 1.7) * 0.5;
        place(friend, x - 1.5, -0.6, 1.0);
        friend.face(u > 5 ? "wow" : "normal");
        if (b.speaker === "f") point(friend, t);
        showProp(loot, 2.2, -0.25, 0.3, 0.4);
        const beam = sparks[0];
        beam.visible = true;
        beam.scale.setScalar(2 + Math.sin(t * 8) * 0.6);
        beam.position.set(x + 1.2 + Math.sin(t * 2) * 0.5, 0.06, 0.5);
        target = [x + 0.6, 1.2, 0];
        wide = [6, 3.6];
        az = lerp(-0.5, 0.2, k);
        break;
      }
      case "discover": {
        const z = classroom ? -4.6 : 0.2;
        showProp(loot, 0.3, 0, z + 0.3);
        place(hero, -0.9, z, 0.8);
        place(friend, 1.6, z - 0.2, -0.8);
        if (u > 1.2) {
          hero.face("wow");
          friend.face("wow");
          hero.arms.forEach((m, n) => (m.rotation.z = (n ? 1 : -1) * 0.9));
          point(friend, t);
        } else hero.head.rotation.x = 0.3;
        sparks.forEach((s, n) => {
          const q = (t * 0.7 + n / 10) % 1;
          s.visible = u > 1.2;
          s.position.set(0.3 + Math.cos(n * 2.1 + t) * 0.6, 0.5 + q * 1.6, z + 0.3 + Math.sin(n * 2.1 + t) * 0.4);
        });
        if (b.speaker === "c") onlookers(3);
        if (classroom) sitPupils();
        target = [0.2, 1.3, z];
        wide = [lerp(7, 4.6, k), 3.4];
        break;
      }
      case "confront": {
        const z = classroom ? -4.6 : 0.3;
        const q = smooth(u / 5);
        place(hero, lerp(-3, -1.1, q), z, Math.PI / 2 - 0.35);
        place(villain, lerp(3, 1.1, q), z, -Math.PI / 2 + 0.35);
        hero.face("angry");
        villain.face("angry");
        if (u < 5) {
          walk(hero, t, 3.5, 0.25);
          walk(villain, t + 1, 3.5, 0.25);
        }
        if (b.speaker === "v") point(villain, t);
        else point(hero, t);
        if (classroom) sitPupils();
        else onlookers(5, -3.4, 1.7).forEach((c) => c.face("wow"));
        target = [0, 1.45, z];
        wide = [lerp(8, 5, k), 3.2];
        el = 0.02;
        az = lerp(0.35, -0.3, k);
        break;
      }
      case "apologize": {
        const z = classroom ? -4.6 : 0.3;
        place(hero, -0.85, z, 0.9);
        place(villain, 0.85, z, -0.9);
        const bow = Math.sin(clamp((u - 0.6) / 3) * Math.PI) * 0.55;
        const apologiser = b.speaker === "h" ? hero : villain;
        const other = apologiser === hero ? villain : hero;
        apologiser.body.rotation.x = bow;
        apologiser.face("squint");
        if (u > 4) {
          [hero, villain].forEach((a) => {
            point(a, 0);
            a.arms[1].rotation.x = -1.15;
            a.face("happy");
          });
        } else other.face("normal");
        if (classroom) sitPupils();
        else {
          place(friend, -2.6, z - 0.4, 0.6);
          if (u > 4) clap(friend, t);
        }
        target = [0, 1.45, z];
        wide = [5.6, 3.4];
        focus = apologiser;
        break;
      }
      case "celebrate": {
        const z = classroom ? -4.6 : 0;
        [hero, friend, villain].forEach((a, n) => {
          place(a, [0, -1.6, 1.6][n], z + 0.4, 0);
          cheer(a, t, n * 2);
        });
        crowd.slice(0, 6).forEach((c, n) => {
          place(c, -4 + n * 1.6, z - 1.6 - (n % 2) * 0.6, Math.sin(n) * 0.3);
          if (n % 3) cheer(c, t, n);
          else clap(c, t, n);
        });
        fall(confetti, t, 1.6, true);
        lights.forEach((l, n) => {
          const q = (t * 0.6 + n * 0.5) % 1;
          l.visible = true;
          l.position.set(n ? 4 : -4, 3 + q * 2.5, -4);
          l.scale.setScalar(0.5 + q * 4);
          (l.material as THREE.SpriteMaterial).opacity = 1 - q;
        });
        target = [0, 1.7, z - 0.4];
        wide = [lerp(8, 11, k), 4.6];
        az = lerp(-0.4, 0.35, k);
        el = 0.2;
        focus = hero;
        break;
      }
      case "ending": {
        const z = classroom ? -4.6 : 0.3;
        const line = [hero, friend, villain, police[0], teacher, crowd[0], crowd[1]];
        const xs = [0, -1.3, 1.3, -2.6, 2.6, -3.9, 3.9];
        line.forEach((a, n) => {
          place(a, xs[n], z - Math.abs(xs[n]) * 0.2, -xs[n] * 0.05);
          a.face("happy");
          if (u > 2) a.arms[n % 2].rotation.set(0, 0, (n % 2 ? 1 : -1) * (2.4 + Math.sin(t * 7 + n) * 0.3));
        });
        fall(confetti, t, 0.8, true);
        target = [0, 1.5 + k * 0.6, z - 0.5];
        wide = [lerp(5, 12, smooth((u - 3) / 5)), lerp(3.4, 6.5, smooth((u - 3) / 5))];
        az = lerp(0.1, 0, k);
        el = lerp(0.06, 0.26, k);
        focus = hero;
        break;
      }
    }

    speaker();
    let dist: number;
    const closeCut = cut && u < 6.8 && !["chase", "establish", "ending", "celebrate", "teach"].includes(b.action) && focus.root.visible;
    if (closeCut) dist = closeUp(focus, clamp(-focus.root.rotation.y * -0.45, -0.55, 0.55) + lerp(-0.08, 0.08, kc));
    else dist = frame(target, wide[0], wide[1], az, el);
    if (scene.fog) Object.assign(scene.fog, { near: dist + 1, far: dist + 34 });
    renderer.render(scene, camera);
  }

  function overlay(c: CanvasRenderingContext2D, time: number) {
    // Full film tepi ke tepi: TANPA bar hitam, TANPA judul pembuka,
    // TANPA tulisan keterangan adegan. Satu-satunya teks overlay adalah
    // subtitle dialog karaoke (kata aktif kuning).
    const t = clamp(time, 0, FILM_SECONDS);
    const { width: W, height: H } = c.canvas;
    const i = beatIndex(Math.min(t, FILM_SECONDS - 0.001));
    const b = beats[i];
    const u = t - i * SCENE_SECONDS;
    const S = Math.min(W, H) / 720;
    c.clearRect(0, 0, W, H);
    if (!b.line || u < 1.6 || u > 7.4) return;
    const words = b.line.split(" ");
    const size = 40;
    const font = `800 ${Math.round(size * S)}px Arial, sans-serif`;
    c.font = font;
    c.textAlign = "left";
    c.textBaseline = "middle";
    // bungkus kata ke baris
    const maxW = W * 0.88;
    const lines: string[][] = [[]];
    let lineW = 0;
    const spaceW = c.measureText(" ").width;
    for (const w of words) {
      const ww = c.measureText(w).width;
      if (lineW + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lineW = 0; }
      lines[lines.length - 1].push(w);
      lineW += ww + spaceW;
    }
    const active = Math.floor(clamp((u - 1.6) / 4.6) * words.length);
    const y0 = H - (lines.length * size * 1.3 + 54) * S;
    let idx = 0;
    lines.forEach((line, li) => {
      const totalW = line.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (line.length - 1);
      let x = (W - totalW) / 2;
      const y = y0 + li * size * 1.3 * S;
      for (const w of line) {
        const ww = c.measureText(w).width;
        c.lineWidth = 8 * S;
        c.lineJoin = "round";
        c.strokeStyle = "rgba(0,0,0,.88)";
        c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff";
        c.fillText(w, x, y);
        x += ww + spaceW;
        idx++;
      }
    });
  }

  const setSize = (w: number, h: number) => {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  return {
    render,
    overlay,
    setSize,
    beats,
    idea,
    job,
    names,
    dispose() {
      stages.forEach((s) => disposeScene(s.scene));
      travels.forEach((s) => disposeScene(s.scene));
      cabins.forEach((s) => disposeScene(s.scene));
      disposeScene(cast);
    },
  };
}
export type Film = ReturnType<typeof createFilm>;
