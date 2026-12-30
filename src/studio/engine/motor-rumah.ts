// Karakter naik motor + latar rumah, versi ORISINAL terinspirasi gaya referensi
// user (acara.mp4, dianalisis 2026-12-30): chibi kepala besar, motor bebek/
// skuter retro BIRU jok panjang, helm terbuka, rumah krem atap genteng,
// pagar hijau, pohon bulat-bulat, siang terang. Bukan salinan aset referensi.
//
// Aturan user yang mengikat: tangan memegang setang PAS (IK dua tulang, tidak
// melayang), kaki menekuk di pijakan, roda berputar sesuai jarak tempuh,
// badan+motor miring halus, terang enak ditonton, tanpa merah/kuning jenuh
// (genteng dibuat cokelat tanah lembut), full film tanpa tulisan adegan,
// tanpa musik latar.
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, sky, smooth, sph, texMat, tube } from "../original/util";
import { Character as LamaranCharacter } from "./lamaran-character";
import { addHair100 } from "./hair100";

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export interface Scooter {
  root: THREE.Group;
  wheels: THREE.Group[];
  grips: [THREE.Vector3, THREE.Vector3]; // [camera-side (+z), far-side]
  grabRails: [THREE.Vector3, THREE.Vector3]; // pegangan penumpang di sisi jok belakang
  floorboards: [THREE.Vector3, THREE.Vector3];
  pegs: [THREE.Vector3, THREE.Vector3];
  driverSeat: THREE.Vector3;
  passengerSeat: THREE.Vector3;
  kickstand: THREE.Group;
  exhaustTip: THREE.Vector3;
  update: (distance: number, speed: number, t: number) => void;
}

function extrude(pts: [number, number][], depth: number, m: THREE.Material, p: THREE.Object3D) {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  g.translate(0, 0, -depth / 2);
  return mesh(g, m, 0, 0, 0, p);
}

/** Retro underbone scooter (motor bebek) in teal + cream, original design.
 * Ukuran disesuaikan karakter chibi yang duduk (perbaikan user 2026-12-30):
 * panjang total ~2,35 satuan (bukan ~3,0 seperti versi pertama yang
 * kepanjangan), wheelbase 1,74, jok bertingkat pendek, setang dekat badan
 * supaya lengan tidak tertarik, pijakan/footpeg sejajar lutut menekuk wajar.
 * Semua titik kontak diberi jarak aman kecil: duduk DI ATAS jok, tangan di
 * atas grip, kaki di atas pijakan — tidak ada bagian yang menembus. */
export function makeScooter(paint = "#2563c9"): Scooter { // motor BIRU (user 2026-12-30)
  const root = new THREE.Group();
  const body = mat(paint, 0.32, undefined, 1, 0.15);
  const cream = mat("#f2ead8", 0.4);
  const dark = mat("#22242a", 0.55);
  const chrome = mat("#c8d2dc", 0.25, undefined, 1, 0.8);
  const wheels: THREE.Group[] = [];
  const WHEEL_R = 0.36;

  const wheel = (x: number) => {
    const g = new THREE.Group();
    g.position.set(x, WHEEL_R, 0);
    root.add(g);
    mesh(new THREE.TorusGeometry(0.285, 0.075, 12, 36), dark, 0, 0, 0, g);
    cyl(0.09, 0.09, 0.11, chrome, 0, 0, 0, g, 16).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) {
      const sp = box(0.53, 0.04, 0.04, chrome, 0, 0, 0, g);
      sp.rotation.z = (i * Math.PI) / 5;
    }
    wheels.push(g);
    return g;
  };
  wheel(-0.82);
  wheel(0.88);

  // rear body, ramping supaya betis penumpang tidak menembus panel samping
  extrude([[-1.08, 0.48], [-1.04, 0.86], [-0.55, 0.94], [0.08, 0.9], [0.34, 0.66], [0.34, 0.38], [-0.32, 0.32], [-0.92, 0.36]], 0.34, body, root);
  [-0.165, 0.165].forEach((z) => {
    const panel = sph(0.32, body, -0.66, 0.66, z, root, 18);
    panel.scale.set(1.25, 0.78, 0.22); // permukaan luar z=±0.235, di dalam garis betis
    const stripe = box(0.68, 0.06, 0.025, cream, -0.66, 0.6, z * 1.32, root);
    stripe.rotation.z = 0.08;
  });
  // jok panjang bertingkat: pengemudi duduk di tengah jok (tidak terlalu
  // maju ke setang), penumpang duduk penuh di belakang. Top pengemudi
  // y=0.98, top penumpang y=1.06.
  box(1.15, 0.13, 0.42, dark, -0.22, 0.915, 0, root);
  box(0.5, 0.15, 0.4, dark, -0.58, 0.985, 0, root);
  const seatNose = sph(0.2, dark, 0.34, 0.92, 0, root, 16);
  seatNose.scale.set(0.85, 0.38, 0.95);
  // rear rack + taillight, di belakang jok penumpang (tidak menembus badan)
  box(0.26, 0.035, 0.34, chrome, -1.02, 0.95, 0, root);
  box(0.07, 0.13, 0.18, mat("#c23a30", 0.3, "#7a1408", 0.7), -1.1, 0.8, 0, root);
  // pegangan penumpang (grab rail) di sisi jok belakang
  const grabRails: [THREE.Vector3, THREE.Vector3] = [V3(-0.8, 1.14, 0.3), V3(-0.8, 1.14, -0.3)];
  grabRails.forEach((gr) => {
    tube([[gr.x + 0.16, 0.96, gr.z * 0.72], [gr.x + 0.1, gr.y, gr.z], [gr.x - 0.14, gr.y, gr.z], [gr.x - 0.2, 0.96, gr.z * 0.72]], 0.026, chrome, root, 10);
  });

  // floorboards + centre tunnel ramping (paha pengemudi bebas di sisinya)
  box(0.52, 0.06, 0.56, dark, 0.36, 0.4, 0, root);
  extrude([[0.14, 0.36], [0.62, 0.36], [0.58, 0.68], [0.24, 0.76]], 0.24, body, root);

  // cream leg shield, lebih pendek/ramping dari versi pertama
  extrude([[0.52, 0.32], [0.82, 0.44], [0.8, 1.05], [0.66, 1.2], [0.52, 0.98]], 0.38, cream, root);
  const shieldTrim = box(0.045, 0.6, 0.09, body, 0.8, 0.8, 0, root);
  shieldTrim.rotation.z = -0.1;
  // fender mengikuti roda dengan celah, tidak menembus ban
  const fender = mesh(new THREE.TorusGeometry(0.42, 0.06, 10, 24, Math.PI * 0.85), body, 0.88, WHEEL_R, 0, root);
  fender.rotation.z = Math.PI * 0.08;
  fender.scale.z = 1.5;
  const rearFender = mesh(new THREE.TorusGeometry(0.42, 0.055, 10, 24, Math.PI * 0.7), body, -0.82, WHEEL_R, 0, root);
  rearFender.rotation.z = Math.PI * 0.45;
  rearFender.scale.z = 1.4;

  // steering column, handlebar dekat badan, grips, mirrors, round headlamp
  tube([[0.88, WHEEL_R, 0], [0.52, 1.2, 0]], 0.05, chrome, root, 4);
  tube([[0.3, 1.3, -0.32], [0.38, 1.33, -0.13], [0.41, 1.32, 0], [0.38, 1.33, 0.13], [0.3, 1.3, 0.32]], 0.03, chrome, root, 16);
  const grips: [THREE.Vector3, THREE.Vector3] = [V3(0.33, 1.31, 0.31), V3(0.33, 1.31, -0.31)];
  grips.forEach((g) => {
    const grip = cyl(0.042, 0.042, 0.15, dark, g.x, g.y, g.z, root, 12);
    grip.rotation.x = Math.PI / 2;
  });
  [-1, 1].forEach((s) => {
    // tangkai spion menjauh dari wajah/lengan pengemudi
    tube([[0.38, 1.33, s * 0.16], [0.3, 1.54, s * 0.36]], 0.016, chrome, root, 4);
    const mir = sph(0.075, chrome, 0.28, 1.58, s * 0.38, root, 14);
    mir.scale.set(0.45, 1, 1.25);
    sph(0.032, mat("#e8a13a", 0.3, "#a85e08", 0.8), 0.8, 1.04, s * 0.24, root, 8); // indicators
  });
  const lampShell = cyl(0.13, 0.15, 0.14, body, 0.7, 1.18, 0, root, 20);
  lampShell.rotation.z = Math.PI / 2 - 0.25;
  const lampGlass = sph(0.11, mat("#fff3cf", 0.15, "#ffe9a8", 1.1), 0.77, 1.2, 0, root, 16);
  lampGlass.scale.x = 0.45;

  // engine, exhaust rendah di bawah garis kaki, foot pegs, kickstand
  box(0.48, 0.3, 0.34, mat("#3a3f47", 0.5, undefined, 1, 0.4), -0.18, 0.38, 0, root);
  tube([[0.02, 0.3, 0.2], [-0.55, 0.27, 0.25], [-0.95, 0.32, 0.27]], 0.05, chrome, root, 10);
  const muffler = cyl(0.08, 0.095, 0.44, chrome, -0.92, 0.34, 0.27, root, 16);
  muffler.rotation.z = Math.PI / 2 - 0.08;
  // target telapak kaki penumpang; permukaan atas peg y=0.52, sepatu menempel di atasnya
  const pegs: [THREE.Vector3, THREE.Vector3] = [V3(-0.34, 0.6, 0.36), V3(-0.34, 0.6, -0.36)];
  pegs.forEach((p) => {
    const peg = cyl(0.035, 0.035, 0.18, dark, p.x, 0.525, p.z * 0.94, root, 10);
    peg.rotation.x = Math.PI / 2;
  });
  const kickstand = new THREE.Group();
  kickstand.position.set(-0.28, 0.36, 0.2);
  root.add(kickstand);
  tube([[0, 0, 0], [-0.12, -0.34, 0.16]], 0.026, dark, kickstand, 2);
  kickstand.rotation.x = -1.15; // folded while riding

  return {
    root, wheels, grips, grabRails, pegs, kickstand,
    // target telapak kaki pengemudi di atas floorboard (atas board y=0.43)
    floorboards: [V3(0.3, 0.52, 0.26), V3(0.3, 0.52, -0.26)],
    // posisi root karakter lamaran: pengemudi duduk di tengah jok TIDAK
    // terlalu maju (keluhan user), penumpang penuh di jok belakang;
    // pantat tepat di atas permukaan jok, tidak tenggelam/tembus
    driverSeat: V3(-0.04, 0.535, 0),
    passengerSeat: V3(-0.7, 0.638, 0),
    exhaustTip: V3(-1.16, 0.36, 0.27),
    update(distance, speed, t) {
      wheels.forEach((w) => (w.rotation.z = -distance / WHEEL_R));
      const vib = clamp(speed, 0, 1) * 0.005;
      root.position.y = Math.sin(t * 43) * vib; // halus getaran mesin
      root.rotation.x = Math.sin(t * 1.7) * 0.01 * clamp(speed, 0, 1); // miring halus
    },
  };
}

/** Open-face helmet (no text/logo) that sits on the actor head. */
export function makeHelmet(actor: { head: THREE.Group }, color: string) {
  const g = new THREE.Group();
  actor.head.add(g);
  const shell = mat(color, 0.22, undefined, 1, 0.1);
  const dome = mesh(new THREE.SphereGeometry(0.46, 32, 18, 0, Math.PI * 2, 0, 1.5), shell, 0, 0.07, -0.01, g);
  dome.rotation.x = -0.16;
  const rim = mesh(new THREE.TorusGeometry(0.45, 0.028, 10, 36), mat("#f2ead8", 0.4), 0, 0.07, -0.01, g);
  rim.rotation.x = Math.PI / 2 - 0.16;
  rim.position.y = -0.01;
  const peak = box(0.34, 0.03, 0.2, shell, 0, 0.2, 0.46, g);
  peak.rotation.x = 0.22;
  [-1, 1].forEach((s) => tube([[s * 0.4, -0.05, 0.05], [s * 0.34, -0.34, 0.12], [0, -0.44, 0.16]], 0.02, mat("#2a2c33", 0.6), g, 6));
  return g;
}

const roofTex = () =>
  canvasTex(256, 256, (c, W, H) => {
    c.fillStyle = "#a96a52"; // genteng cokelat tanah lembut, bukan merah jenuh
    c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) {
      c.fillStyle = y % 64 ? "#9d5f49" : "#b4765c";
      c.fillRect(0, y, W, 30);
      c.strokeStyle = "rgba(70,35,20,.45)";
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, y + 31); c.lineTo(W, y + 31); c.stroke();
      for (let x = (y % 64 ? 16 : 0); x < W; x += 32) {
        c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 31); c.stroke();
      }
    }
  }, [5, 2]);

const yardTex = () =>
  canvasTex(256, 256, (c, W, H) => {
    c.fillStyle = "#e6d9bd";
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(120,95,60,.5)";
    c.lineWidth = 3;
    for (let i = 0; i <= W; i += 64) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke();
    }
  }, [6, 3]);

export function bubbleTree(scale = 1, seed = 0) {
  const g = new THREE.Group();
  cyl(0.13 * scale, 0.19 * scale, 1.7 * scale, mat("#6a4630", 0.9), 0, 0.85 * scale, 0, g, 10);
  const greens = ["#3f9e4d", "#57b25e", "#2f8a45", "#6cbf6a"];
  const blobs: [number, number, number, number][] = [
    [0, 2.5, 0, 0.95], [-0.75, 2.15, 0.15, 0.7], [0.75, 2.2, -0.1, 0.72],
    [-0.4, 2.95, -0.2, 0.66], [0.45, 3.0, 0.15, 0.62], [0, 2.1, 0.55, 0.6], [0.1, 3.35, 0, 0.55],
  ];
  blobs.forEach(([x, y, z, r], i) =>
    sph(r * scale, mat(greens[(i + seed) % greens.length], 0.95), x * scale, y * scale, z * scale, g, 16));
  return g;
}

/**
 * House background like the reference, original build: cream walls, soft
 * terracotta tile roof, porch, white-framed windows, green metal gate/fence,
 * cream pillars, tiled yard, bubble trees. Front faces +Z; gate at x=gateX.
 */
export function makeRumah(o: { wall?: string; door?: string; gateX?: number; seed?: number } = {}) {
  const g = new THREE.Group();
  const wall = mat(o.wall ?? "#f0e3c8", 0.85);
  const trim = mat("#fbf7ec", 0.7);
  const green = mat("#1e7a5c", 0.5, undefined, 1, 0.3);
  const gateX = o.gateX ?? 0;

  // main house body + gable
  box(7.4, 3.1, 3.4, wall, 0, 1.55, -1.2, g);
  [-3.68, 3.68].forEach((x) => {
    const gable = extrude([[-1.7, 3.1], [1.7, 3.1], [0, 4.35]], 0.12, wall, g);
    gable.rotation.y = Math.PI / 2;
    gable.position.set(x, 0, -1.2);
  });
  // tiled roof slopes
  const roofM = texMat(roofTex(), 0.85);
  [-1, 1].forEach((s) => {
    const slope = box(8.1, 0.14, 2.75, roofM, 0, 3.78, -1.2 + s * 1.02, g);
    slope.rotation.x = s * 0.62;
  });
  box(8.15, 0.16, 0.34, mat("#8a5340", 0.85), 0, 4.42, -1.2, g); // ridge
  box(7.7, 0.18, 0.24, trim, 0, 3.08, 0.62, g); // eaves trim

  // porch: flat canopy on slim pillars
  box(4.6, 0.12, 1.5, mat("#cbb490", 0.8), -0.6, 2.62, 1.05, g);
  [-2.7, 1.5].forEach((x) => cyl(0.09, 0.11, 2.6, trim, x, 1.3, 1.65, g, 12));

  // door + windows with white frames and blue glass
  const doorM = mat(o.door ?? "#7a4a30", 0.6);
  box(1.06, 2.15, 0.1, trim, -0.6, 1.08, 0.52, g);
  box(0.92, 2.0, 0.12, doorM, -0.6, 1.0, 0.55, g);
  box(0.62, 0.7, 0.05, mat("#9fd0e8", 0.15, "#3a6a8a", 0.35, 0.4), -0.6, 1.55, 0.62, g);
  sph(0.045, mat("#d8b040", 0.3, undefined, 1, 0.8), -0.28, 1.0, 0.64, g, 8);
  const win = (x: number, y: number, w = 1.25, h = 1.35) => {
    box(w + 0.14, h + 0.14, 0.09, trim, x, y, 0.52, g);
    box(w, h, 0.11, mat("#a8d4ec", 0.12, "#3a6a8a", 0.4, 0.4), x, y, 0.54, g);
    box(0.05, h, 0.13, trim, x, y, 0.55, g);
    box(w, 0.05, 0.13, trim, x, y, 0.55, g);
    box(w + 0.3, 0.09, 0.22, trim, x, y - h / 2 - 0.1, 0.58, g);
  };
  win(-2.55, 1.75);
  win(1.65, 1.75);
  win(3.0, 1.75, 0.95, 1.15);
  // wall lamp beside door
  box(0.16, 0.26, 0.16, mat("#2e3238", 0.5), 0.25, 2.15, 0.62, g);
  sph(0.07, mat("#ffe9b0", 0.3, "#ffca60", 1.2), 0.25, 2.15, 0.68, g, 10);

  // tiled yard + step
  const yard = mesh(new THREE.PlaneGeometry(8.6, 3.4), texMat(yardTex(), 0.9), 0, 0.02, 2.2, g, false);
  yard.rotation.x = -Math.PI / 2;
  box(1.7, 0.14, 0.7, trim, -0.6, 0.07, 0.95, g);

  // low cream fence wall + green bars, gate opening at gateX
  const fenceZ = 3.85;
  const wallSeg = (x0: number, x1: number) => {
    const w = x1 - x0;
    if (w <= 0.05) return;
    box(w, 0.62, 0.18, wall, (x0 + x1) / 2, 0.31, fenceZ, g);
    box(w, 0.09, 0.26, trim, (x0 + x1) / 2, 0.66, fenceZ, g);
    for (let x = x0 + 0.18; x < x1 - 0.05; x += 0.34) box(0.045, 0.85, 0.045, green, x, 1.1, fenceZ, g);
    box(w, 0.06, 0.06, green, (x0 + x1) / 2, 1.52, fenceZ, g);
  };
  wallSeg(-4.3, gateX - 1.15);
  wallSeg(gateX + 1.15, 4.3);
  [-1.15, 1.15].forEach((dx) => {
    box(0.34, 1.75, 0.34, wall, gateX + dx, 0.87, fenceZ, g);
    box(0.46, 0.14, 0.46, mat("#a96a52", 0.8), gateX + dx, 1.82, fenceZ, g);
    sph(0.11, trim, gateX + dx, 2.0, fenceZ, g, 10);
  });
  // gate leaves, one swung open inward
  const leaf = (hingeX: number, dir: number, open: number) => {
    const lg = new THREE.Group();
    lg.position.set(hingeX, 0, fenceZ);
    lg.rotation.y = open;
    g.add(lg);
    for (let i = 0; i <= 5; i++) box(0.045, 1.45, 0.045, green, dir * (0.12 + i * 0.19), 0.78, 0, lg);
    [0.18, 0.82, 1.46].forEach((y) => box(1.05, 0.06, 0.06, green, dir * 0.55, y, 0, lg));
  };
  leaf(gateX - 1.0, 1, -0.85);
  leaf(gateX + 1.0, -1, 0.12);

  // bubble trees + bushes + flowers
  const t1 = bubbleTree(1.15, o.seed ?? 0);
  t1.position.set(-4.9, 0, 2.6);
  g.add(t1);
  const t2 = bubbleTree(0.95, (o.seed ?? 0) + 2);
  t2.position.set(4.8, 0, 2.2);
  g.add(t2);
  [-3.4, 2.6, 3.6].forEach((x, i) => {
    sph(0.42, mat(i % 2 ? "#57b25e" : "#3f9e4d", 0.95), x, 0.34, 0.95, g, 12).scale.y = 0.75;
    for (let k = 0; k < 5; k++)
      sph(0.055, mat(["#f2a7c3", "#ffffff", "#f6c453"][k % 3], 0.7), x - 0.3 + k * 0.15, 0.55 + (k % 2) * 0.12, 1.28, g, 8);
  });
  return g;
}

export interface MotorTest {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  duration: number;
  update: (t: number) => void;
}

/** 16s proof clip: ride past houses dracin-style, stop at the gate. */
export function createMotorTest(): MotorTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 70, 0, 7));
  scene.add(new THREE.HemisphereLight("#cfe6ff", "#7a6a52", 1.35));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.4);
  sun.position.set(7, 13, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 0.5, far: 60 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.55);
  fill.position.set(-6, 5, 10);
  scene.add(fill);

  // ground, grass, road, sidewalk
  const grass = mesh(new THREE.PlaneGeometry(160, 60), mat("#69b45e", 0.95), 0, -0.03, -8, scene, false);
  grass.rotation.x = -Math.PI / 2;
  const road = mesh(new THREE.PlaneGeometry(160, 7.5), mat("#565a63", 0.9), 0, 0, 1.6, scene, false);
  road.rotation.x = -Math.PI / 2;
  for (let x = -40; x < 40; x += 2.4) box(1.15, 0.02, 0.15, mat("#f4ecd2", 0.8), x, 0.015, 0.4, scene);
  const walk = mesh(new THREE.PlaneGeometry(160, 1.5), mat("#e2d5b8", 0.92), 0, 0.012, -2.15, scene, false);
  walk.rotation.x = -Math.PI / 2;
  box(160, 0.09, 0.18, mat("#cfc0a0", 0.9), 0, 0.045, -1.42, scene);

  // row of houses the rider passes; final house gate at x=0.6
  const wallCols = ["#f0e3c8", "#e8f0e2", "#f6e8d8", "#eef0e4", "#f0e3c8"];
  [-27, -18, -9, 0.6, 10].forEach((x, i) => {
    const h = makeRumah({ wall: wallCols[i], gateX: i === 3 ? 0 : (i % 2 ? 1.6 : -1.6), seed: i });
    h.position.set(x, 0, -6.4);
    scene.add(h);
  });
  [-22.5, -13.5, -4.5, 5.5].forEach((x, i) => {
    const tr = bubbleTree(1.25, i + 1);
    tr.position.set(x, 0, -3.4);
    scene.add(tr);
  });
  // soft clouds
  for (let i = 0; i < 7; i++) {
    const cl = new THREE.Group();
    cl.position.set(-26 + i * 9, 12.5 + (i % 3), -30 - (i % 2) * 6);
    scene.add(cl);
    for (let k = 0; k < 5; k++) sph(1 + (k % 3) * 0.45, mat("#ffffff", 1), k * 1.15 - 2.2, (k % 2) * 0.35, 0, cl, 12).castShadow = false;
  }

  const scooter = makeScooter();
  scene.add(scooter.root);

  // Karakter dari SKILL LAMARAN (sudah bagus kata user): basis karakter
  // lamaran, HANYA model rambut (katalog hair100) + skin yang diganti,
  // beda tiap aktor. Wajah bersih tanpa jerawat/tonggos (freckles mati).
  const driver = new LamaranCharacter({
    skin: "#c98052", hair: "#17110f", hairStyle: "none", outfit: "plaid",
  });
  const passenger = new LamaranCharacter({
    skin: "#eaa878", hair: "#35200f", hairStyle: "none", outfit: "green",
  });
  // hair100 dibuat untuk kepala r=0,4; kepala lamaran r=0,47 -> skala grup
  const hairOn = (c: LamaranCharacter, id: number, color: string) => {
    const before = c.headGroup.children.length;
    addHair100({ head: c.headGroup } as never, id, color);
    const g = c.headGroup.children[before];
    g.scale.setScalar(0.47 / 0.4);
    g.position.y = -0.015;
  };
  hairOn(driver, 1, "#17110f"); // #1 Buzz Cut di bawah helm, tidak tembus helm
  hairOn(passenger, 8, "#35200f"); // #8 Pompadour Klasik
  const DS = 0.78, PS = 0.74;
  driver.root.scale.setScalar(DS);
  passenger.root.scale.setScalar(PS);
  scooter.root.add(driver.root, passenger.root);

  // exhaust puffs
  const puffs: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const m = new THREE.MeshStandardMaterial({ color: "#eef2f4", transparent: true, opacity: 0.35, roughness: 1 });
    const p = mesh(new THREE.SphereGeometry(0.09, 10, 8), m, 0, -10, 0, scene, false);
    puffs.push(p);
  }

  const camera = new THREE.PerspectiveCamera(42, 720 / 1280, 0.1, 300);
  const START_X = -15.5, STOP_X = 0.6, RIDE_START = 2.1, RIDE_END = 12.8;
  const rideX = (t: number) => lerp(START_X, STOP_X, smooth(clamp((t - RIDE_START) / (RIDE_END - RIDE_START))));
  const rideSpeed = (t: number) => {
    const e = 0.05;
    return Math.abs(rideX(Math.min(RIDE_END, t + e)) - rideX(Math.max(RIDE_START, t - e))) / (2 * e);
  };

  // Titik scooter -> target pose karakter lamaran.
  // Karakter menghadap +X (ry=PI/2): lokal +z = depan, lokal +x = sisi jauh.
  const HIP = 0.62; // hipY duduk
  const toLocal = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number) => {
    const d = pt.clone().sub(rootPos);
    return V3(-d.z / scale, d.y / scale, d.x / scale);
  };
  const handTarget = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number, lean: number, hipY: number) => {
    const l = toLocal(pt, rootPos, scale);
    l.y -= hipY;
    const c = Math.cos(-lean), sn = Math.sin(-lean);
    return [l.x, l.y * c - l.z * sn, l.y * sn + l.z * c] as [number, number, number];
  };
  const footTarget = (pt: THREE.Vector3, rootPos: THREE.Vector3, scale: number) => {
    const l = toLocal(pt, rootPos, scale);
    return [l.x, l.y, l.z] as [number, number, number];
  };

  const update = (t: number) => {
    const x = rideX(t);
    const speed = rideSpeed(t);
    const stopped = smooth(clamp((t - 12.2) / 1.1));
    scooter.root.position.x = x;
    scooter.root.position.z = 0.4;
    scooter.root.rotation.y = Math.sin(clamp(t / RIDE_END) * Math.PI) * 0.02;
    scooter.update(x - START_X, clamp(speed / 1.6, 0, 1), t);
    // standar: turun saat naik/turun penumpang + berhenti, naik saat jalan
    const standDown = t < 2.1 ? 1 : stopped;
    scooter.kickstand.rotation.x = lerp(-1.15, 0, standDown);
    scooter.root.rotation.x += standDown * 0.03; // miring ke standar, ban tidak tembus jalan

    // CARA BERMOTOR YANG BAIK (aturan skill lamaran): pengemudi duduk di
    // tengah jok tidak terlalu maju, badan tegak santai (lean kecil),
    // dua tangan menggenggam grip siku menekuk, pandangan ke depan,
    // kaki di floorboard lutut menekuk. Dilarang tembus/melayang.
    const lean = 0.07 + clamp(speed / 1.6, 0, 1) * 0.02;
    const dPos = scooter.driverSeat;
    const handOnGrip = scooter.grips.map((g) => V3(g.x - 0.01, g.y + 0.07, g.z)) as [THREE.Vector3, THREE.Vector3];
    driver.pose({
      p: [dPos.x, dPos.y + Math.sin(t * 2.2) * 0.006, dPos.z],
      ry: Math.PI / 2, hipY: HIP, lean,
      // l = sisi jauh (-z), r = sisi kamera (+z)
      l: handTarget(handOnGrip[1], dPos, DS, lean, HIP),
      r: handTarget(handOnGrip[0], dPos, DS, lean, HIP),
      lf: footTarget(scooter.floorboards[1], dPos, DS),
      rf: footTarget(scooter.floorboards[0], dPos, DS),
      head: [0.02, stopped * 0.5 + Math.sin(t * 0.9) * 0.04, 0],
      mouth: t > 13 ? "grin" : "smile",
      helmet: "blue", // helm biru pas, rambut buzz tidak tembus
    }, t);

    // Penumpang: naik motor (0-1,8 dtk) -> duduk penuh pegang grab rail ->
    // turun setelah berhenti (13,4-15 dtk) -> melambai. Naik/turun lewat
    // sisi kamera dengan kaki berpijak peg, tanpa menembus jok/badan.
    const mount = smooth(clamp(t / 1.8));
    const dismount = smooth(clamp((t - 13.4) / 1.6));
    const onBike = mount * (1 - dismount);
    const groundPos = V3(-0.98, 0, 0.92);
    const seatPos = scooter.passengerSeat;
    const pPos = groundPos.clone().lerp(seatPos, onBike);
    pPos.y += Math.sin(onBike * Math.PI) * 0.16; // angkat badan melewati jok
    const pHip = lerp(0.9, HIP, onBike);
    const pLean = 0.03 * onBike;
    const holdRail = scooter.grabRails.map((g) => V3(g.x, g.y + 0.06, g.z)) as [THREE.Vector3, THREE.Vector3];
    const wave = smooth(clamp((t - 15.1) / 0.5));
    const waveHand = V3(pPos.x + 0.15, 2.05 + Math.sin(t * 7) * 0.07, pPos.z + 0.42);
    const handCam = V3(pPos.x + 0.05, 0.78, pPos.z + 0.36).lerp(holdRail[0], onBike).lerp(waveHand, wave);
    const handFar = V3(pPos.x + 0.05, 0.78, pPos.z - 0.36).lerp(holdRail[1], onBike);
    const footCam = V3(-0.9, 0.075, 1.08).lerp(scooter.pegs[0], onBike);
    const footFar = V3(-1.06, 0.075, 0.76).lerp(scooter.pegs[1], onBike);
    passenger.pose({
      p: [pPos.x, pPos.y + Math.sin(t * 2.5 + 1.3) * 0.006 * onBike, pPos.z],
      ry: Math.PI / 2, hipY: pHip, lean: pLean,
      l: handTarget(handFar, pPos, PS, pLean, pHip),
      r: handTarget(handCam, pPos, PS, pLean, pHip),
      lf: footTarget(footFar, pPos, PS),
      rf: footTarget(footCam, pPos, PS),
      head: [Math.sin(t * 2.4 + 1) * 0.02, (1 - onBike) * 0.35 + Math.sin(t * 1.1 + 2) * 0.05, 0],
      mouth: t > 6 ? "grin" : "smile",
    }, t);

    // exhaust puffs trail behind when moving
    puffs.forEach((p, i) => {
      const age = ((t * 2.2 + i / puffs.length) % 1);
      const on = speed > 0.12;
      p.visible = on;
      if (!on) return;
      p.position.set(
        x + scooter.exhaustTip.x - age * (1.2 + speed),
        scooter.exhaustTip.y + age * 0.55,
        0.4 + scooter.exhaustTip.z + Math.sin(i * 7 + t * 3) * 0.05 * age,
      );
      p.scale.setScalar(0.5 + age * 1.7);
      (p.material as THREE.MeshStandardMaterial).opacity = 0.32 * (1 - age);
    });

    // dracin cuts: close-up -> side tracking -> rear 3/4 -> front tracking -> stop push-in
    const focus = V3(x, 1.15, 0.4);
    let cam: THREE.Vector3, look = focus.clone();
    if (t < 4.2) {
      const k = smooth(t / 4.2);
      cam = V3(x + lerp(3.1, 2.4, k), lerp(2.05, 1.85, k), lerp(4.3, 3.6, k));
      look = V3(x + 0.15, 1.55, 0.4);
    } else if (t < 7.6) {
      cam = V3(x + 0.15, 1.6, 7.0);
      look = V3(x - 0.1, 1.2, 0.4);
    } else if (t < 10.2) {
      const k = smooth((t - 7.6) / 2.6);
      cam = V3(x + lerp(-4.0, -3.2, k), lerp(2.4, 2.05, k), lerp(5.2, 4.5, k));
      look = V3(x + 0.3, 1.3, 0.4);
    } else if (t < 12.8) {
      cam = V3(x + 4.2, 1.75, 4.8);
      look = V3(x - 0.2, 1.25, 0.4);
    } else {
      const k = smooth((t - 12.8) / 3.2);
      cam = V3(x + lerp(3.6, 2.9, k), lerp(2.1, 1.9, k), lerp(6.8, 5.9, k));
      look = V3(x - 0.15, 1.3, 0.2);
    }
    camera.position.copy(cam);
    camera.lookAt(look);
    sun.position.set(x + 7, 13, 9);
    sun.target.position.set(x, 0, 0);
    sun.target.updateMatrixWorld();
  };
  update(0);
  return { scene, camera, duration: 16, update };
}
