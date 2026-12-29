import * as THREE from "three";
import { bake, box, canvasTex, cyl, glow, mat, mesh, rnd, sky, sph, texMat, tube } from "../original/util";
import { placeLabel, placeNumber, type PlaceSpec, type PlaceType } from "../catalog/places";
import * as P from "./props";
import { makeVehicle } from "./vehicles";

export interface Stage {
  scene: THREE.Scene;
  spec: PlaceSpec;
  /** school desks: where seated people go (they face -z) */
  seats: [number, number][];
  /** where the hero works */
  work: [number, number];
  update: (t: number) => void;
}

// wall, trim, roof, accent
const PALETTES: [string, string, string, string][][] = [
  [["#e8eef4", "#2e3a4e", "#46546a", "#2a8ad0"], ["#d8e4e8", "#1e4a5a", "#2a5a6a", "#7a9ab0"]],
  [["#efe0c0", "#8a6a48", "#6e5a4c", "#546a7a"], ["#e4cfae", "#6a5238", "#5a6a78", "#2a4a7a"]],
  [["#f8f4ea", "#7d94a8", "#4a5a72", "#8aa4b8"], ["#f4ecdc", "#7d94a8", "#1e3a5a", "#8aa4b8"]],
  [["#b8a58e", "#5a3218", "#6a5a4e", "#8aa48a"], ["#e8d4a8", "#6a3a1a", "#5e5248", "#2a7a4a"]],
  [["#d8d6d0", "#3a3a3e", "#5a5a60", "#c8884a"], ["#f0eee8", "#54585e", "#2e3034", "#6a9a7a"]],
];

interface Ctx {
  s: THREE.Group; // static geometry (merged afterwards)
  scene: THREE.Scene;
  spec: PlaceSpec;
  r: () => number;
  wall: string;
  trim: string;
  roof: string;
  accent: string;
  night: boolean;
  spooky: boolean;
  seats: [number, number][];
  work: [number, number];
  updates: ((t: number) => void)[];
}

function floorMesh(c: Ctx, tex: THREE.Texture | string, w = 300, d = 300, x = 0, z = 0, y = 0) {
  const m = typeof tex === "string" ? mat(tex, 0.95) : texMat(tex, 0.85);
  const g = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z, c.scene, false);
  g.rotation.x = -Math.PI / 2;
  return g;
}

const tiles = (a: string, b: string, repeat: number, lines = false) =>
  canvasTex(256, 256, (g) => {
    g.fillStyle = a;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = b;
    g.fillRect(0, 0, 128, 128);
    g.fillRect(128, 128, 128, 128);
    if (lines) {
      g.strokeStyle = "rgba(0,0,0,.18)";
      g.lineWidth = 3;
      for (let i = 0; i <= 256; i += 128) {
        g.strokeRect(i, 0, 128, 128);
        g.strokeRect(i, 128, 128, 128);
      }
    }
  }, [repeat, repeat]);

const speckle = (bg: string, cols: string[], repeat: number) =>
  canvasTex(512, 512, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 512);
    const r = rnd(31);
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = cols[i % cols.length];
      g.fillRect(r() * 512, r() * 512, r() * 6 + 2, r() * 4 + 2);
    }
  }, [repeat, repeat]);

function windowMat(c: Ctx) {
  return c.night || c.spooky
    ? mat("#ffd890", 0.4, "#ffb060", c.spooky ? 0.6 : 0.9)
    : mat("#8ac4ec", 0.1, "#1a4a70", 0.35, 0.4);
}

/** architectural facade whose look depends on the chosen style */
function building(c: Ctx, x: number, z: number, w: number, floors: number, sign = "", o: { d?: number; wall?: string; door?: boolean } = {}) {
  const g = P.group(c.s, x, 0, z);
  const st = c.spec.style;
  const wall = mat(o.wall ?? c.wall, st === 2 ? 0.45 : 0.85), trim = mat(c.trim, 0.6), roof = mat(c.roof, 0.7);
  const fh = 1.7, d = o.d ?? 3, h = floors * fh + 0.3, win = windowMat(c);
  box(w, h, d, wall, 0, h / 2, 0, g);
  const n = Math.max(2, Math.floor(w / (st === 4 ? 2 : 1.35)));
  for (let f = 0; f < floors; f++) {
    const yy = f * fh;
    for (let i = 0; i < n; i++) {
      const xx = -w / 2 + (w / n) * (i + 0.5);
      if (f === 0 && o.door !== false && i === Math.floor(n / 2)) continue;
      const ww = (w / n) * (st === 0 ? 0.92 : st === 4 ? 0.8 : 0.55);
      box(ww, fh * 0.6, 0.06, win, xx, yy + fh * 0.55, d / 2, g);
      if (st !== 0) {
        box(ww + 0.12, 0.09, 0.16, trim, xx, yy + fh * 0.22, d / 2, g);
        box(0.05, fh * 0.6, 0.09, trim, xx, yy + fh * 0.55, d / 2, g);
        box(ww + 0.12, 0.09, 0.12, trim, xx, yy + fh * 0.87, d / 2, g);
      } else box(0.04, fh * 0.6, 0.09, trim, xx, yy + fh * 0.55, d / 2, g);
    }
    box(w + 0.16, 0.09, d + 0.16, trim, 0, yy + fh, 0, g);
  }
  if (o.door !== false) {
    const xx = -w / 2 + (w / n) * (Math.floor(n / 2) + 0.5);
    box(1.15, 1.55, 0.1, trim, xx, 0.78, d / 2, g);
    box(0.92, 1.42, 0.12, mat(c.spooky ? "#140e0c" : c.accent, 0.5), xx, 0.72, d / 2 + 0.01, g);
    sph(0.05, mat("#f0d060", 0.3), xx + 0.28, 0.72, d / 2 + 0.1, g, 8);
    box(1.8, 0.12, 0.7, trim, xx, 0.06, d / 2 + 0.35, g);
  }
  if (st === 1 || st === 2) {
    // columns + pediment
    const col = mat(st === 2 ? c.trim : "#f4ead4", st === 2 ? 0.3 : 0.7);
    const cn = Math.max(3, Math.round(w / 2.2));
    for (let i = 0; i <= cn; i++) {
      const xx = -w / 2 + 0.2 + ((w - 0.4) / cn) * i;
      cyl(0.11, 0.14, h - 0.2, col, xx, h / 2, d / 2 + 0.45, g, 12);
      box(0.36, 0.14, 0.36, col, xx, h - 0.05, d / 2 + 0.45, g);
    }
    box(w + 0.4, 0.3, d + 1.1, col, 0, h + 0.15, 0.3, g);
    if (st === 1) {
      const t = mesh(new THREE.CylinderGeometry(1, 1, 0.5, 3), roof, 0, h + 0.3 + 0.5, d / 2 + 0.3, g);
      t.rotation.x = -Math.PI / 2;
      t.scale.set(w * 0.4, 1, 1);
    } else {
      sph(Math.min(1.6, w * 0.2), mat("#8aa4b8", 0.25, "#6a4a00", 0.25, 0.8), 0, h + 0.3, 0, g, 24);
      cyl(0.05, 0.05, 1.2, mat("#8aa4b8", 0.3), 0, h + 0.3 + Math.min(1.6, w * 0.2) + 0.4, 0, g, 8);
    }
  } else if (st === 3) {
    // tiered Nusantara roof
    const tier = (yy: number, k: number, hh: number) => {
      const m = mesh(new THREE.CylinderGeometry(0.28, 0.72, hh, 4, 1), roof, 0, yy + hh / 2, 0, g);
      m.rotation.y = Math.PI / 4;
      m.scale.set(w * k, 1, (d + 0.8) * k);
    };
    tier(h, 1.12, 0.8);
    tier(h + 0.75, 0.6, 0.9);
    box(w * 0.25, 0.12, 0.2, mat(c.accent), 0, h + 1.72, 0, g);
    for (let i = 0; i <= 4; i++) box(0.16, 1.7, 0.16, trim, -w / 2 + (w / 4) * i, 0.85, d / 2 + 0.6, g);
    box(w + 0.3, 0.12, 1.0, roof, 0, 1.75, d / 2 + 0.4, g);
  } else {
    box(w + 0.3, 0.22, d + 0.3, roof, 0, h + 0.11, 0, g);
    if (st === 4) box(w * 0.07, h * 0.98, 0.14, mat(c.accent, 0.8), -w * 0.47, h / 2, d / 2 + 0.05, g);
    else for (let i = 0; i < 3; i++) box(0.5, 0.35, 0.5, mat("#8a94a4", 0.4), -w / 4 + (i * w) / 4, h + 0.4, 0, g);
  }
  if (sign) {
    const sw = Math.min(w * 0.8, 6);
    P.label(g, sign, sw, sw * 0.14, 0, Math.min(h - 0.2, fh * 1.02), d / 2 + (st === 1 || st === 2 ? 0.7 : st === 3 ? 0.95 : 0.14), "#fff6d8", c.accent);
  }
  if (c.spooky) {
    P.cobweb(g, -w / 2, h, d / 2 + 0.7, 1.2);
    for (let i = 0; i < 6; i++) box(0.5, 0.07, 0.04, mat("#2a1c14"), (c.r() - 0.5) * w * 0.8, 0.5 + c.r() * h * 0.8, d / 2 + 0.12, g).rotation.z = (c.r() - 0.5) * 1.4;
  }
  return g;
}

function skyline(c: Ctx, z: number, n = 14, hMax = 9) {
  const win = windowMat(c);
  for (let i = 0; i < n; i++) {
    const x = -34 + (68 / n) * i + c.r() * 2;
    const h = 3 + c.r() * hMax, w = 2.4 + c.r() * 2;
    box(w, h, 2.5, mat(["#6a7a94", "#8a8a9a", "#a8988a", "#5a6a80"][i % 4], 0.9), x, h / 2, z - c.r() * 6, c.s);
    for (let y = 1; y < h - 0.5; y += 1) box(w * 0.82, 0.38, 2.55, win, x, y, c.s.children[c.s.children.length - 1].position.z + 0.01, c.s);
  }
}

function mountains(c: Ctx, z: number) {
  for (let i = 0; i < 8; i++) {
    const h = 8 + c.r() * 10;
    const m = mesh(new THREE.ConeGeometry(h * 0.85, h, 9), mat(c.spooky ? "#2a3430" : i % 2 ? "#4a7a5a" : "#5a8a78", 1), -56 + i * 16 + c.r() * 6, h / 2 - 1, z - c.r() * 10, c.s, false);
    void m;
  }
}

function water(c: Ctx, z: number, d: number, y = 0.02) {
  floorMesh(c, mat(c.spooky ? "#1e3a40" : c.night ? "#10305a" : "#1e86c0", 0.2).color.getStyle(), 300, d, 0, z - d / 2, y);
  const foam: THREE.Mesh[] = [];
  for (let i = 0; i < 40; i++) {
    const f = box(1.2 + c.r(), 0.02, 0.1, mat("#d8f0ff", 0.4, "#406080", 0.4), (c.r() - 0.5) * 50, y + 0.03, z - c.r() * d * 0.7, c.scene);
    f.castShadow = false;
    foam.push(f);
  }
  c.updates.push((t) => foam.forEach((f, i) => { f.position.x += Math.sin(t * 1.3 + i) * 0.004; f.scale.x = 0.7 + Math.sin(t * 2 + i * 1.7) * 0.3; }));
}

function road(c: Ctx, z = -4, w = 3.4) {
  floorMesh(c, c.spooky ? "#26242a" : "#44464e", 300, w, 0, z, 0.012);
  for (let i = -20; i <= 20; i++) box(0.9, 0.01, 0.1, mat("#f4e8b0"), i * 2, 0.02, z, c.s);
  box(120, 0.1, 0.2, mat("#c8c4bc"), 0, 0.05, z + w / 2 + 0.1, c.s);
}

const lamps = (c: Ctx, z = -1.8) => [-7, 7].forEach((x) => P.streetLamp(c.s, x, z, c.night || c.spooky, c.spec.style === 1 || c.spec.style === 2));

// ---------- exteriors ----------
function exterior(c: Ctx, type: PlaceType) {
  const s = c.s;
  const grass = speckle(c.spooky ? "#2e3a2a" : "#4a8a3e", c.spooky ? ["#22301e", "#3a4632"] : ["#3f7a34", "#5aa048", "#6ab04e"], 40);
  const paving = tiles("#b8b0a4", "#aaa296", 90, true);
  const green = () => [-9.5, 9.5].forEach((x) => (c.spooky ? P.deadTree(s, x, -6, 1.3) : P.tree(s, x, -6, 1.2)));
  const urban = () => { floorMesh(c, paving); road(c); skyline(c, -18); lamps(c); };
  c.work = [1.6, 0];
  switch (type) {
    case "rumah":
      floorMesh(c, grass); building(c, 0, -8, 6.4, 1, "", {}); building(c, -10, -10, 4.5, 1); building(c, 10, -10, 4.5, 2);
      for (let x = -7; x <= 7; x += 0.55) if (Math.abs(x) > 1.4) box(0.12, 0.8, 0.08, mat("#f4f0e8"), x, 0.4, -4, s);
      box(1.6, 0.02, 5, mat("#c8bca8"), 0, 0.015, -4, s); green(); mountains(c, -45);
      break;
    case "rumahMewah":
      floorMesh(c, grass); building(c, 0, -10, 13, 2, ""); building(c, -9, -9, 4, 1); building(c, 9, -9, 4, 1);
      floorMesh(c, "#d8ccb8", 3.4, 10, 0, -3, 0.015);
      cyl(1.5, 1.7, 0.45, mat("#e8e4dc"), -5, 0.22, -3, s, 28); cyl(1.35, 1.35, 0.05, mat("#40b0e0", 0.1, "#1060a0", 0.4), -5, 0.47, -3, s, 28); cyl(0.15, 0.25, 1.4, mat("#e8e4dc"), -5, 0.9, -3, s);
      { const car = makeVehicle("mobilMewah"); car.root.position.set(4.8, 0, -3.4); car.root.rotation.y = -0.5; c.scene.add(car.root); }
      [-7.5, 7.5, -3, 3].forEach((x) => P.palm(s, x, -6.5, 1.1)); mountains(c, -50);
      break;
    case "ruko":
      urban(); ["TOKO MAJU JAYA", "APOTEK SEHAT", "WARUNG BERKAH", "FOTOKOPI"].forEach((n, i) => building(c, -9 + i * 6, -8.5, 5.6, 2 + (i % 2), n, { wall: [c.wall, "#e8b878", "#b8d8c8", c.wall][i] }));
      P.crate(s, -5.4, 0, -6.2); P.plant(s, 5.4, -6.2);
      break;
    case "gedung":
      urban(); building(c, 0, -10, 10, 5, "MENARA NUSANTARA"); building(c, -10, -11, 5, 4); building(c, 10, -11, 5, 6);
      P.plant(s, -3.4, -6.5, 1.3); P.plant(s, 3.4, -6.5, 1.3);
      break;
    case "sekolah": case "kepsek":
      floorMesh(c, grass); floorMesh(c, "#c8b89c", 14, 8, 0, -2, 0.012);
      building(c, 0, -9.5, 14, 2, type === "kepsek" ? "KANTOR KEPALA SEKOLAH" : "SDN HARAPAN BANGSA");
      cyl(0.05, 0.05, 4.4, mat("#c8ccd4", 0.3), -5.2, 2.2, -5, s, 8); box(1.2, 0.36, 0.04, mat("#d8202a"), -4.58, 4.2, -5, s); box(1.2, 0.36, 0.04, mat("#f8f8f8"), -4.58, 3.84, -5, s);
      green(); mountains(c, -45);
      break;
    case "polisi":
      urban(); building(c, 0, -9, 11, 2, "KANTOR POLISI"); { const v = makeVehicle("mobilPolisi"); v.root.position.set(5.5, 0, -5.2); c.scene.add(v.root); c.updates.push((t) => v.update(t, false)); }
      sph(0.25, mat("#2060ff", 0.2, "#2060ff", 1.5), 0, 4.2, -7.4, s);
      break;
    case "penjara":
      floorMesh(c, "#8a8478"); building(c, 0, -10, 13, 2, "LEMBAGA PEMASYARAKATAN", { wall: "#8a8a86" });
      for (let x = -12; x <= 12; x += 0.4) cyl(0.03, 0.03, 2.4, mat("#4a4e56", 0.4), x, 1.2, -5.5, s, 5);
      box(24, 0.12, 0.12, mat("#4a4e56"), 0, 2.35, -5.5, s);
      [-11, 11].forEach((x) => { box(1.6, 5, 1.6, mat("#7a766e"), x, 2.5, -8, s); box(2.2, 1.1, 2.2, mat("#4a4a50"), x, 5.5, -8, s); });
      break;
    case "rumahSakit":
      urban(); building(c, 0, -9.5, 12, 3, "RUMAH SAKIT SEHAT SENTOSA", { wall: "#f0f4f4" });
      box(0.4, 1.3, 0.1, mat("#e0202a", 0.5, "#a00010", 0.6), 0, 4.4, -7.3, s); box(1.3, 0.4, 0.1, mat("#e0202a", 0.5, "#a00010", 0.6), 0, 4.4, -7.3, s);
      { const v = makeVehicle("ambulans"); v.root.position.set(-5.4, 0, -5.2); c.scene.add(v.root); c.updates.push((t) => v.update(t, false)); }
      break;
    case "bengkel":
      urban(); building(c, 0, -9, 10, 1, "BENGKEL BERKAH MOTOR", { door: false });
      box(6, 2.1, 0.2, mat("#1c1a1e"), 0, 1.05, -7.45, s); P.toolWall(s, 0, 1.3, -7.3);
      [0, 1, 2].forEach((i) => P.tire(s, -4.2, 0.14 + i * 0.26, -5.6)); P.tire(s, -3.3, 0.14, -5.2);
      { const v = makeVehicle("motor"); v.root.position.set(3.4, 0, -0.6); v.root.rotation.y = -0.4; c.scene.add(v.root); }
      P.crate(s, 4.6, 0, -5.6, 0.8, "#c83a2a"); c.work = [2.4, 0.2];
      break;
    case "pasar":
      floorMesh(c, speckle("#9a8a70", ["#8a7a60", "#aa9a80", "#6a7a40"], 40)); building(c, -8, -11, 7, 2, "PASAR RAKYAT"); building(c, 1, -11, 8, 1); building(c, 10, -11, 7, 2);
      [["#d8332a", "#f4f0e0", "#e8402a"], ["#2a8a5a", "#f4f0e0", "#5aa030"], ["#e8a020", "#f4f0e0", "#f0a020"], ["#2a6ac0", "#f4f0e0", "#8a3a9a"]].forEach(([a, b, f], i) => {
        const x = [-6.6, -2.4, 2.4, 6.6][i];
        P.umbrellaStand(s, x, -4.8, a, b); P.produce(s, x, -3.8, f); P.crate(s, x + 1.1, 0, -4.6);
      });
      c.work = [2.4, -1.6];
      break;
    case "kota":
      urban(); [-10, -3.5, 3.5, 10].forEach((x, i) => building(c, x, -9.5 - (i % 2), 5.6, 2 + ((i + c.spec.style) % 3), ["HOTEL", "KAFE KOTA", "PERPUSTAKAAN", "SWALAYAN"][i], { wall: i % 2 ? "#c8a890" : undefined }));
      P.tree(s, -6.8, -6.2, 0.9); P.tree(s, 6.8, -6.2, 0.9); box(1.6, 0.1, 0.5, mat("#8a5a2a"), -4.6, 0.55, -1.8, s); box(1.6, 0.5, 0.08, mat("#8a5a2a"), -4.6, 0.95, -2.04, s);
      break;
    case "restoran":
      urban(); building(c, 0, -9, 10, 2, "RESTORAN SELERA");
      [-4.5, 4.5].forEach((x) => { P.umbrellaStand(s, x, -5.6, c.accent, "#f8f4e8"); P.table(s, x, -5.6, 1.1, 1.1); P.chair(s, x - 0.9, -5.6, Math.PI / 2); P.chair(s, x + 0.9, -5.6, -Math.PI / 2); });
      break;
    case "bank":
      urban(); building(c, 0, -9.5, 11, 3, "BANK NUSANTARA"); for (let i = 0; i < 3; i++) box(5 - i * 0.6, 0.16, 1.6 - i * 0.4, mat("#d8d4cc"), 0, 0.08 + i * 0.16, -7.4 - i * 0.1, s);
      break;
    case "istana":
      floorMesh(c, tiles("#d8ccb0", "#c8b898", 80, true));
      building(c, 0, -13, 14, 3, ""); [-9.5, 9.5].forEach((x) => { cyl(1.6, 1.8, 9, mat(c.wall), x, 4.5, -12, s, 20); mesh(new THREE.ConeGeometry(2.1, 2.8, 20), mat(c.roof), x, 10.4, -12, s); });
      floorMesh(c, "#a81e2a", 2.6, 14, 0, -3, 0.015); [-3, 3].forEach((x) => [-7, -3].forEach((z) => { cyl(0.07, 0.07, 3, mat("#8aa4b8", 0.3), x, 1.5, z, s, 8); box(0.7, 1.2, 0.04, mat(c.accent), x + 0.4, 2.3, z, s); }));
      mountains(c, -55);
      break;
    case "pabrik":
      urban(); building(c, -3, -10, 11, 2, "PABRIK MAKMUR");
      [4.5, 6.5, 8.5].forEach((x, i) => { cyl(0.5, 0.65, 8 + i, mat("#9a5a48"), x, 4 + i / 2, -11, s, 14); });
      P.container(s, 6.5, 0, -6.4, "#c8442a"); P.container(s, 6.8, 1.35, -6.4, "#2a6ab0"); P.machine(s, -7, -5.4);
      { const puffs = Array.from({ length: 12 }, (_, i) => { const g = glow("#c8c8d0", 2, 0.4); (g.material as THREE.SpriteMaterial).blending = THREE.NormalBlending; c.scene.add(g); return [g, i] as const; });
        c.updates.push((t) => puffs.forEach(([g, i]) => { const q = (t * 0.2 + i / 4) % 1; const k = i % 3; g.position.set(4.5 + k * 2 + q * 2, 8 + k / 2 + q * 4, -11); g.scale.setScalar(1 + q * 2.5); (g.material as THREE.SpriteMaterial).opacity = 0.5 * (1 - q); })); }
      break;
    case "pelabuhan":
      floorMesh(c, tiles("#8a8a88", "#80807e", 80, true), 300, 160, 0, 74); water(c, -6, 140, 0.03);
      box(60, 0.5, 0.6, mat("#5a5048"), 0, 0.1, -6, s);
      { const v = makeVehicle("kapalPesiar"); v.root.position.set(4, 0, -13); c.scene.add(v.root); c.updates.push((t) => { v.update(t, false); v.root.position.y = Math.sin(t * 1.2) * 0.06; }); }
      P.container(s, -8, 0, -4.4, "#c8442a"); P.container(s, -8, 1.35, -4.4, "#2a8a5a"); P.crate(s, 7, 0, -4.6); P.crate(s, 7.8, 0, -4.4);
      box(0.4, 9, 0.4, mat("#f0b020"), -12, 4.5, -8, s); box(7, 0.4, 0.4, mat("#f0b020"), -9.5, 9, -8, s); cyl(0.02, 0.02, 4, mat("#222"), -6.4, 7, -8, s);
      [-4, -1, 2].forEach((x) => cyl(0.14, 0.18, 0.5, mat("#2a2a30"), x, 0.25, -5.3, s));
      break;
    case "bandara":
      floorMesh(c, "#6a6e76"); for (let i = -12; i <= 12; i++) box(1.6, 0.01, 0.18, mat("#f4f4f4"), i * 3, 0.02, -7, s);
      { const v = makeVehicle(c.r() > 0.5 ? "pesawat" : "jetTempur"); v.root.position.set(1, 0, -9); v.root.rotation.y = 0.35; c.scene.add(v.root); }
      building(c, -12, -15, 7, 2, "TERMINAL"); box(1.6, 8, 1.6, mat(c.wall), 12, 4, -15, s); box(3, 1.4, 3, windowMat(c), 12, 8.7, -15, s); box(3.4, 0.3, 3.4, mat(c.roof), 12, 9.6, -15, s);
      mountains(c, -55);
      break;
    case "pantai":
      floorMesh(c, speckle("#e8d09a", ["#d8c088", "#f4e0b0"], 50), 300, 160, 0, 73); water(c, -7, 150, 0.03);
      [-8, -5.5, 6, 9].forEach((x, i) => P.palm(s, x, -5 - (i % 2), 1.1));
      P.umbrellaStand(s, 5, -2.8, c.accent, "#f8f4e8"); box(1.4, 0.04, 0.8, mat("#e84a7a"), 5, 0.03, -2.2, s);
      { const v = makeVehicle("perahu"); v.root.position.set(-5, 0, -12); c.scene.add(v.root); c.updates.push((t) => { v.root.position.y = Math.sin(t * 1.5) * 0.08; v.root.rotation.z = Math.sin(t) * 0.04; }); }
      break;
    case "sawah": {
      floorMesh(c, speckle("#a88a5a", ["#987a4a", "#b89a6a"], 40));
      const paddy = mat(c.spooky ? "#4a5a2a" : "#7ac030", 0.9);
      for (let x = -18; x <= 18; x += 0.55) for (let z = -16; z <= -4.5; z += 0.8) mesh(new THREE.ConeGeometry(0.14, 0.45 + c.r() * 0.2, 4), paddy, x + c.r() * 0.2, 0.22, z, s, false);
      const hut = P.group(s, -5.5, 0, -3.4);
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => cyl(0.07, 0.07, 1.9, mat("#6a4a26"), a, 0.95, b * 0.7, hut)));
      box(2.3, 0.1, 1.7, mat("#9a6a36"), 0, 0.55, 0, hut); mesh(new THREE.ConeGeometry(1.9, 0.9, 4), mat("#a87838"), 0, 2.35, 0, hut).rotation.y = Math.PI / 4;
      P.palm(s, 7, -5, 1.1); P.palm(s, 9.5, -8, 1.3); building(c, 10, -15, 5, 1); mountains(c, -40);
      break;
    }
    case "hutan":
      floorMesh(c, speckle(c.spooky ? "#222a1c" : "#4a6a32", ["#3a5226", "#5a7a3a", "#6a5232"], 40)); floorMesh(c, "#8a6a48", 2.6, 16, 0, -4, 0.012);
      for (let i = 0; i < 46; i++) { const x = (c.r() - 0.5) * 34, z = -4.5 - c.r() * 16; if (Math.abs(x) < 1.8) continue; if (c.spooky && i % 3 === 0) P.deadTree(s, x, z, 1 + c.r() * 0.5); else P.tree(s, x, z, 0.9 + c.r() * 0.7, ["#2a6a34", "#3a8a3e", "#1e5a32"][i % 3]); }
      for (let i = 0; i < 12; i++) sph(0.2 + c.r() * 0.35, mat("#7a7a76", 1), (c.r() - 0.5) * 16, 0.1, -3 - c.r() * 3, s, 8);
      break;
    case "stadion":
      floorMesh(c, tiles("#3a9a3e", "#348c38", 45)); box(24, 0.01, 0.1, mat("#fff"), 0, 0.02, -2.4, s);
      for (let row = 0; row < 6; row++) {
        box(40, 0.6, 1, mat(row % 2 ? "#9aa0ac" : "#7a808c"), 0, 0.3 + row * 0.6, -9 - row, s);
        for (let i = 0; i < 80; i++) sph(0.2, mat(["#e04030", "#f0c020", "#3070e0", "#f4f4f4", "#30a050"][Math.floor(c.r() * 5)]), -19.5 + i * 0.5, 0.9 + row * 0.6, -9 - row, s, 6);
      }
      [-1, 1].forEach((k) => { cyl(0.07, 0.07, 1.9, mat("#fff"), k * 2.4, 0.95, -6, s); box(0.6, 9, 0.6, mat("#8a909c"), k * 14, 4.5, -12, s); box(2.2, 1, 0.4, mat("#fff8d0", 0.3, "#fff0a0", c.night ? 2 : 0.3), k * 14, 9.4, -12, s); });
      box(4.9, 0.14, 0.14, mat("#fff"), 0, 1.9, -6, s);
      break;
    case "studio":
      floorMesh(c, "#2a2630"); box(12, 0.35, 4, mat("#6a3a22"), 0, 0.17, -5.4, s); box(13, 6, 0.3, mat("#2a1a40"), 0, 3, -8, s);
      for (let i = 0; i < 24; i++) cyl(0.26, 0.26, 4.8, mat(i % 2 ? "#a81e2a" : "#8a1420", 0.9), (i < 12 ? -6.3 + i * 0.3 : 3 + (i - 12) * 0.3), 2.7, -6.9 + (i % 2) * 0.2, s, 10);
      P.label(s, "PANGGUNG UTAMA", 5.4, 0.8, 0, 4.6, -7.8, "#ffe070", "#3a1a5a");
      [-4, 0, 4].forEach((x, i) => { const g = glow(["#ff50a0", "#50c0ff", "#ffd050"][i], 3.4, 0.45); c.scene.add(g); c.updates.push((t) => g.position.set(x + Math.sin(t * 1.4 + i * 2) * 1.6, 4.6, -5)); });
      for (const x of [-5.4, 5.4]) { box(0.9, 1.4, 0.7, mat("#141418"), x, 0.9, -4.2, s); cyl(0.27, 0.27, 0.1, mat("#3a3a44"), x, 1.0, -3.82, s).rotation.x = Math.PI / 2; }
      break;
    case "lab":
      urban(); building(c, 0, -9.5, 11, 2, "PUSAT RISET & LABORATORIUM", { wall: "#e8f0f4" }); sph(1.4, mat("#a8d8e8", 0.1, "#2a6a8a", 0.4, 0.5), 3.6, 3.9, -10, s, 24); cyl(0.04, 0.04, 2, mat("#888"), -3, 4.8, -9.5, s);
      break;
    case "angker":
      floorMesh(c, speckle("#2a2a22", ["#1e1e16", "#3a362a"], 40)); building(c, 0, -9, 9, 2, "", { wall: "#4a4450" }); mesh(new THREE.ConeGeometry(1.3, 2.6, 4), mat("#1e1824"), -3, 5, -9, s); mesh(new THREE.ConeGeometry(1.0, 2.0, 4), mat("#1e1824"), 3.2, 4.8, -9, s);
      [-7.5, -5.5, 6, 8.5].forEach((x, i) => P.deadTree(s, x, -5.5 - (i % 2) * 2, 1.2));
      for (let i = 0; i < 9; i++) { const x = (i < 5 ? -7 + i : 2 + (i - 5) * 1.3), z = -3.4 - (i % 2); box(0.45, 0.7, 0.14, mat("#7a7a80"), x, 0.35, z, s).rotation.z = (c.r() - 0.5) * 0.3; cyl(0.225, 0.225, 0.14, mat("#7a7a80"), x, 0.7, z, s).rotation.x = Math.PI / 2; }
      { const moon = sph(2.2, mat("#f4f0d8", 1, "#e8e0b0", 0.8), 14, 18, -60, c.scene, 24); moon.castShadow = false; moon.material = new THREE.MeshBasicMaterial({ color: "#f4f0d0", fog: false }); }
      break;
  }
}

// ---------- interiors ----------
function interior(c: Ctx, type: PlaceType) {
  const s = c.s;
  const st = c.spec.style;
  const luxe = st === 2 || type === "rumahMewah" || type === "istana";
  const floor =
    type === "penjara" || type === "bengkel" || type === "pabrik" ? speckle("#7a7670", ["#6a665e", "#8a8680"], 6)
    : luxe ? tiles("#f4eee0", "#d8c8a0", 9, true)
    : st === 3 || type === "sawah" ? tiles("#8a5a30", "#7a4c26", 12, true)
    : tiles("#d8d4cc", "#c4bcb0", 11, true);
  floorMesh(c, "#2a2620", 300, 300, 0, 0, -0.02);
  floorMesh(c, floor, 16, 16, 0, -0.5);
  const wallC =
    type === "penjara" ? "#6a6a66" : type === "rumahSakit" || type === "lab" ? "#d8ecec" : type === "angker" ? "#4a404a"
    : type === "studio" ? "#2e2440" : type === "hutan" ? "#4a3e32" : type === "sawah" ? "#a87a48" : c.wall;
  const wall = mat(wallC, 0.9), trim = mat(c.trim, 0.6);
  box(16.4, 10, 0.3, wall, 0, 5, -8.1, s);
  [-1, 1].forEach((k) => box(0.3, 10, 15.8, wall, k * 8.1, 5, -0.3, s));
  // fourth wall: only visible from inside (single sided plane)
  const fourth = mesh(new THREE.PlaneGeometry(16, 10), mat(wallC, 0.9), 0, 5, 7.5, s, false);
  fourth.rotation.y = Math.PI;
  box(16, 0.25, 0.1, trim, 0, 0.12, -7.9, s);
  box(16, 0.18, 0.14, trim, 0, 5.2, -7.9, s);
  [-1, 1].forEach((k) => box(0.1, 0.25, 15.8, trim, k * 7.9, 0.12, -0.3, s));
  if (st === 1 || st === 2) [-7.6, -4.2, 4.2, 7.6].forEach((x) => { cyl(0.2, 0.24, 5.2, mat(st === 2 ? "#e0c068" : "#f0e4cc", 0.4), x, 2.6, -7.6, s, 14); box(0.6, 0.18, 0.6, trim, x, 5.2, -7.6, s); });
  if (st === 3) for (let x = -7; x <= 7; x += 2) box(0.14, 5.2, 0.12, mat("#5a3218"), x, 2.6, -7.9, s);
  const homely: PlaceType[] = ["rumah", "rumahMewah", "istana", "bank", "restoran", "gedung", "kepsek", "kota", "ruko"];
  if (luxe && homely.includes(type)) { P.chandelier(s, -3.4, 4.4, -3); P.chandelier(s, 3.4, 4.4, -3); floorMesh(c, "#4a5a72", 4, 7, 0, -2.5, 0.01); }
  const windows = (xs: number[], y = 2.8) => xs.forEach((x) => {
    const sky_ = c.night || c.spooky ? mat("#1a2a5a", 0.3, "#0a1440", 0.8) : mat("#a8dcff", 0.3, "#60b0f0", 0.6);
    box(2.0, 2.0, 0.08, trim, x, y, -7.94, s); box(1.8, 1.8, 0.09, sky_, x, y, -7.93, s);
    box(0.07, 1.8, 0.12, trim, x, y, -7.92, s); box(1.8, 0.07, 0.12, trim, x, y, -7.92, s);
    [-1.2, 1.2].forEach((d) => box(0.35, 2.4, 0.14, mat(c.accent, 0.9), x + d, y, -7.85, s));
  });
  const sign = (t: string, y = 4.4) => P.label(s, t, 5, 0.6, 0, y, -7.9, "#fff6d8", c.accent);
  const painting = (x: number, y = 2.9) => { box(1.3, 1, 0.08, mat("#8aa4b8", 0.3), x, y, -7.9, s); box(1.1, 0.8, 0.09, mat("#4a90c0"), x, y, -7.89, s); mesh(new THREE.ConeGeometry(0.35, 0.45, 4), mat("#3a7a4a"), x - 0.15, y - 0.17, -7.84, s); sph(0.1, mat("#f8d040"), x + 0.3, y + 0.18, -7.84, s, 8); };
  c.work = [2.6, -1.4];

  switch (type) {
    case "rumah":
      windows([-4.5, 4.5]); painting(0); P.sofa(s, -3.6, -5.8, c.accent); P.table(s, -3.6, -3.9, 1.3, 0.7, 0.5); P.shelf(s, 6.4, -7.4, 2); P.plant(s, -7.1, -6.8, 1.3);
      P.table(s, 4.6, -3, 1.8, 1.1); P.chair(s, 4.6, -4, 0); P.chair(s, 6, -3, -Math.PI / 2); cyl(0.2, 0.14, 0.16, mat("#fff"), 4.6, 1.08, -3, s);
      break;
    case "rumahMewah":
      windows([-5.8, 5.8], 3); painting(0, 3.3); P.sofa(s, -4, -5.6, c.accent, 0.25, 3); P.sofa(s, 4, -5.6, c.accent, -0.25, 3); P.table(s, 0, -5.4, 1.8, 0.9, 0.5, mat("#f4f0e8", 0.2));
      P.plant(s, -7.2, -6.8, 1.8); P.plant(s, 7.2, -6.8, 1.8); P.trophy(s, 0, 0.55, -5.4);
      for (let i = 0; i < 12; i++) { box(2, 0.22, 0.45, mat("#f4eee0"), -6.9, 0.11 + i * 0.22, 1 - i * 0.45, s); }
      break;
    case "ruko":
      sign("TOKO SERBA ADA"); P.shelf(s, -5.6, -7.4, 3); P.shelf(s, -2.2, -7.4, 3); P.shelf(s, 2.2, -7.4, 3); P.shelf(s, 5.6, -7.4, 3);
      P.counter(s, 3.8, -2.6, 2.8, c.accent, "KASIR"); P.computer(s, 4.6, 1.14, -2.6); P.crate(s, -6.4, 0, -3); P.crate(s, -5.6, 0, -2.6, 0.6);
      break;
    case "gedung":
      windows([-5.4, -2, 2, 5.4], 2.6); sign("PT NUSANTARA MAJU");
      [-5, 5].forEach((x) => { P.table(s, x, -4.6, 2.2, 1); P.computer(s, x, 1.0, -4.7); P.chair(s, x, -5.6, 0, "#26263a"); });
      P.table(s, 0, -5.6, 3.6, 1.3); [-1.2, 0, 1.2].forEach((x) => P.chair(s, x, -6.7, 0, "#26263a")); P.plant(s, -7.3, -6.8, 1.5);
      break;
    case "sekolah": {
      P.blackboard(s, 0, 2.7, -7.85, "Pelajaran Hari Ini", st === 0 || st === 4);
      P.table(s, -4.4, -5.6, 2.0, 0.9); P.chair(s, -4.4, -6.6, 0); for (let i = 0; i < 4; i++) box(0.5, 0.07, 0.36, mat(["#c0392b", "#2980b9", "#27ae60", "#f39c12"][i]), -4.9, 1.04 + i * 0.075, -5.6, s);
      sph(0.22, mat("#2a7ac8"), -3.8, 1.22, -5.6, s);
      for (let row = 0; row < 3; row++) for (const x of [-4.8, -1.7, 1.7, 4.8]) {
        const z = -2.6 + row * 2.1;
        P.table(s, x, z - 0.6, 1.25, 0.65, 0.85); P.chair(s, x, z + 0.1, Math.PI, c.spec.style === 0 ? "#2a6ab0" : "#7a4a24");
        box(0.34, 0.03, 0.26, mat("#f8f8f4"), x - 0.2, 0.92, z - 0.55, s);
        c.seats.push([x, z]);
      }
      painting(-6); painting(6); cyl(0.4, 0.4, 0.06, mat("#fff"), 4, 4.4, -7.9, s, 24).rotation.x = Math.PI / 2; box(0.04, 0.26, 0.04, mat("#111"), 4, 4.5, -7.84, s);
      c.work = [1.6, -5.6];
      break;
    }
    case "kepsek":
      windows([-4.6, 4.6]); sign("RUANG KEPALA SEKOLAH"); P.table(s, 0, -5.2, 2.8, 1.2, 0.95, mat("#5a2e18", 0.4)); P.chair(s, 0, -6.4, 0, "#3a1a1a"); P.computer(s, 0.8, 1.0, -5.3); P.label(s, "KEPALA SEKOLAH", 1.2, 0.24, -0.4, 0.62, -4.55);
      P.shelf(s, -6.6, -7.4, 2); P.shelf(s, 6.6, -7.4, 2); P.trophy(s, -0.9, 1, -5.1); P.chair(s, -1.3, -3.6, Math.PI); P.chair(s, 1.3, -3.6, Math.PI);
      break;
    case "polisi":
      sign("POLRES — SIAGA 24 JAM"); windows([-5.4, 5.4]); P.counter(s, -4, -4, 3.4, "#3a4a6a", "PELAYANAN"); P.computer(s, -4.4, 1.14, -4);
      P.table(s, 4.2, -4.4, 2.2, 1.1); P.chair(s, 4.2, -5.5, 0); P.chair(s, 4.2, -3.2, Math.PI);
      box(3, 1.8, 0.06, mat("#c89858"), 0, 2.6, -7.9, s); for (let i = 0; i < 6; i++) box(0.55, 0.65, 0.07, mat("#f4f0e4"), -1 + (i % 3), 3 - Math.floor(i / 3) * 0.8, -7.86, s); tube([[-1, 3, -7.8], [0, 2.2, -7.8], [1, 3, -7.8]], 0.012, mat("#d02020"), s);
      break;
    case "penjara":
      for (let i = 0; i < 8; i++) for (let j = 0; j < 14; j++) box(1.02, 0.34, 0.04, mat((i + j) % 3 ? "#6e6c66" : "#62605a", 1), -7 + i * 2 + (j % 2) * 0.5, 0.2 + j * 0.4, -7.92, s);
      box(0.3, 3.4, 4, wall, -3.2, 1.7, -6, s); box(0.3, 3.4, 4, wall, 3.2, 1.7, -6, s);
      P.bars(s, -5.6, -4, 4.4); P.bars(s, 5.6, -4, 4.4); P.bed(s, -5.8, -6.4, "#5a6a5a", Math.PI / 2); P.bed(s, 5.8, -6.4, "#5a6a5a", -Math.PI / 2);
      box(1.2, 0.8, 0.1, mat("#a8d0f0", 0.3, "#4080b0", 0.6), 0, 3.6, -7.86, s);
      for (let x = -0.45; x <= 0.45; x += 0.22) cyl(0.025, 0.025, 0.85, mat("#333"), x, 3.6, -7.78, s, 6);
      break;
    case "rumahSakit":
      windows([-4.6, 4.6]); sign("RUANG PERAWATAN"); P.bed(s, -4.4, -5.4, "#48a8c8"); P.bed(s, 4.4, -5.4, "#48a8c8");
      [-2.9, 2.9].forEach((x) => { cyl(0.03, 0.03, 2.2, mat("#c8ccd4", 0.3), x, 1.1, -6.2, s); box(0.22, 0.34, 0.1, mat("#d8f0ff", 0.1), x, 2.1, -6.2, s); });
      P.computer(s, -6.6, 1.5, -6.8); box(0.7, 1.45, 0.6, mat("#e8ecf0"), -6.6, 0.73, -6.8, s); P.plant(s, 7.2, -6.8);
      box(0.2, 0.7, 0.05, mat("#e0202a"), 0, 3, -7.9, s); box(0.7, 0.2, 0.05, mat("#e0202a"), 0, 3, -7.9, s);
      break;
    case "bengkel": {
      sign("BENGKEL — SERVIS & GANTI OLI"); P.toolWall(s, -3, 2.4, -7.85); P.toolWall(s, 3, 2.4, -7.85);
      [0, 1, 2, 3].forEach((i) => P.tire(s, -6.8, 0.14 + i * 0.26, -5.8)); P.machine(s, 6.2, -6.2);
      P.table(s, -3.6, -6.2, 2.4, 0.9, 0.9, mat("#6a6e78", 0.4)); P.crate(s, -6.6, 0, -3, 0.7, "#c83a2a");
      const car = makeVehicle("mobil"); car.root.position.set(-4.4, 0.55, -3.4); car.root.rotation.y = 0.3; car.root.scale.setScalar(0.85); c.scene.add(car.root);
      [-5.6, -3.2].forEach((x) => box(0.2, 0.9, 1.6, mat("#e8a020"), x, 0.45, -3.4, s));
      const bike = makeVehicle("motor"); bike.root.position.set(4.6, 0, -2.4); bike.root.rotation.y = -0.25; c.scene.add(bike.root);
      break;
    }
    case "pasar":
      sign("PASAR RAKYAT — BLOK A"); [-5.6, -1.9, 1.9, 5.6].forEach((x, i) => { P.produce(s, x, -5.6, ["#e8402a", "#5aa030", "#f0a020", "#8a3a9a"][i]); P.shelf(s, x, -7.5, 2.6, 3); P.label(s, ["CABAI", "SAYUR", "BUAH", "BUMBU"][i], 1.2, 0.32, x, 2.45, -7.2); });
      for (let x = -6; x <= 6; x += 3) box(0.16, 0.16, 15, mat("#5a5a62"), x, 5.3, -0.4, s);
      break;
    case "kota": case "bank":
      windows([-5.4, 5.4], 2.6); sign(type === "bank" ? "BANK NUSANTARA" : "LOBI UTAMA");
      P.counter(s, 0, -5.6, 6, type === "bank" ? "#1e4a7a" : c.accent, type === "bank" ? "TELLER" : "RESEPSIONIS"); [-1.8, 0, 1.8].forEach((x) => P.computer(s, x, 1.14, -5.6, Math.PI));
      if (type === "bank") { cyl(1.1, 1.1, 0.3, mat("#8a92a0", 0.25, undefined, 1, 0.8), -6, 2.2, -7.8, s, 28).rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 24), mat("#8aa4b8", 0.3), -6, 2.2, -7.6, s); for (let i = 0; i < 18; i++) box(0.3, 0.14, 0.18, mat("#f0c438", 0.25, "#6a4a00", 0.3, 0.8), 5.6 + (i % 4) * 0.34, 0.07 + Math.floor(i / 4) * 0.15, -6.6, s); }
      else { P.sofa(s, -5.4, -3.2, c.accent, Math.PI / 2); P.plant(s, 6.8, -6, 1.6); }
      break;
    case "restoran":
      sign("DAPUR & RUANG MAKAN"); windows([-5.6, 5.6]);
      box(7, 1.0, 0.9, mat("#c8ccd4", 0.3), 0, 0.5, -6.8, s); [-2.4, -0.8, 0.8, 2.4].forEach((x) => { cyl(0.3, 0.26, 0.32, mat("#8a909c", 0.3), x, 1.18, -6.8, s); sph(0.05, mat("#ff8020", 0.3, "#ff5000", 2), x, 1.02, -6.34, s, 8); }); box(7.2, 0.5, 1.0, mat("#a8b0bc", 0.3), 0, 3.3, -7.4, s);
      [-5.2, 5.2].forEach((x) => [-3.6, -0.6].forEach((z) => { P.table(s, x, z, 1.3, 1.3, 0.9, mat("#f4f0e8")); P.chair(s, x - 1.05, z, Math.PI / 2); P.chair(s, x + 1.05, z, -Math.PI / 2); cyl(0.22, 0.14, 0.14, mat("#fff"), x, 1.0, z, s); }));
      break;
    case "istana":
      [-5.4, -3, 3, 5.4].forEach((x) => { box(1.1, 3, 0.08, mat(c.accent), x, 3, -7.85, s); sph(0.22, mat("#8aa4b8", 0.3), x, 3.2, -7.8, s, 10); });
      floorMesh(c, "#a81e2a", 2.4, 12, 0, -1.5, 0.02);
      for (let i = 0; i < 3; i++) box(5 - i * 0.9, 0.24, 2.6 - i * 0.5, mat("#d8ccb0"), 0, 0.12 + i * 0.24, -6.6 - i * 0.2, s);
      { const gold = mat("#8aa4b8", 0.25, "#6a4a00", 0.25, 0.8); box(1.2, 0.3, 0.9, gold, 0, 1.05, -7, s); box(1.3, 2.2, 0.25, gold, 0, 2.1, -7.45, s); box(0.9, 1.5, 0.05, mat("#a81e2a"), 0, 2.2, -7.3, s); sph(0.2, gold, 0, 3.35, -7.45, s); [-1, 1].forEach((k) => box(0.2, 0.55, 0.9, gold, k * 0.68, 1.35, -7, s)); }
      c.work = [2.8, -3];
      break;
    case "pabrik":
      sign("LINI PRODUKSI 1"); [-5.4, 0, 5.4].forEach((x) => P.machine(s, x, -6.4, 1.3));
      box(12, 0.2, 1, mat("#3a3a42"), 0, 0.9, -3.8, s); for (let x = -5.6; x <= 5.6; x += 1.6) { box(0.1, 0.8, 0.8, mat("#8a909c"), x, 0.4, -3.8, s); }
      { const boxes = Array.from({ length: 8 }, () => box(0.5, 0.45, 0.6, mat("#c8964a"), 0, 1.24, -3.8, c.scene)); c.updates.push((t) => boxes.forEach((b, i) => (b.position.x = ((t * 0.9 + i * 1.5) % 12) - 6))); }
      break;
    case "pelabuhan": case "bandara":
      sign(type === "bandara" ? "TERMINAL KEBERANGKATAN" : "TERMINAL PENUMPANG");
      box(12, 3, 0.06, c.night ? mat("#1a2a5a", 0.3, "#0a1440", 0.8) : mat("#a8dcff", 0.2, "#60b0f0", 0.6), 0, 2.4, -7.92, s);
      for (let x = -6; x <= 6; x += 2) box(0.1, 3, 0.12, trim, x, 2.4, -7.86, s);
      { const v = makeVehicle(type === "bandara" ? "pesawat" : "kapalFerry"); v.root.position.set(-1, 1.5, -7.7); v.root.scale.setScalar(0.26); v.root.scale.z = 0.02; c.scene.add(v.root); }
      for (const x of [-5.6, -4.5, -3.4, 3.4, 4.5, 5.6]) P.chair(s, x, -4.6, 0, c.accent);
      for (let i = 0; i < 5; i++) box(0.55, 0.7, 0.3, mat(["#c83a2a", "#2a6ab0", "#3a8a4a", "#e8a020", "#5a3a7a"][i]), -6.4 + i * 0.7, 0.35, -2.6, s);
      break;
    case "pantai": case "sawah": case "hutan":
      if (type === "hutan") { for (let i = 0; i < 30; i++) mesh(new THREE.DodecahedronGeometry(0.8 + c.r()), mat("#5a4c3e", 1), -8 + c.r() * 16, c.r() * 4.5, -8, s); for (let i = 0; i < 14; i++) mesh(new THREE.ConeGeometry(0.25, 1 + c.r(), 6), mat("#6a5a4a"), -7 + i, 5.3, -6 - c.r(), s).rotation.x = Math.PI; }
      else { windows([-4, 4]); for (let x = -7.6; x <= 7.6; x += 0.8) box(0.08, 6, 0.06, mat("#7a5228"), x, 3, -7.93, s); }
      if (type === "pantai") { sign("SAUNG PANTAI"); mesh(new THREE.TorusGeometry(0.45, 0.13, 10, 24), mat("#f05a2a"), 0, 2.8, -7.8, s); }
      P.table(s, -4.6, -5, 1.8, 1, 0.55); P.chair(s, -6, -5, Math.PI / 2); P.crate(s, 5.6, 0, -5.6, 1); P.crate(s, 6.6, 0, -5, 0.8);
      { const g = glow("#ffa040", 2.6, 0.5); g.position.set(-4.6, 1, -5); c.scene.add(g); c.updates.push((t) => g.scale.setScalar(2.4 + Math.sin(t * 9) * 0.3)); sph(0.14, mat("#ffb040", 0.3, "#ff7000", 2), -4.6, 0.75, -5, s); }
      break;
    case "stadion":
      sign("RUANG GANTI PEMAIN"); for (let x = -6.6; x <= 6.6; x += 1.2) { box(1.1, 2.6, 0.5, mat(c.accent, 0.5), x, 1.3, -7.6, s); box(0.06, 0.3, 0.06, mat("#e8e8e8"), x + 0.3, 1.4, -7.32, s); }
      [-4.5, 4.5].forEach((x) => box(3.6, 0.14, 0.6, mat("#a8713a"), x, 0.55, -4.8, s)); P.trophy(s, 6.6, 2.62, -7.5); P.trophy(s, -6.6, 2.62, -7.5);
      break;
    case "studio": {
      sign("STUDIO 1 — SHOOTING"); box(8, 4, 0.1, mat("#28a850", 1), 0, 2, -7.85, s);
      [-4.8, 4.8].forEach((x) => { cyl(0.05, 0.05, 2.6, mat("#222"), x, 1.3, -4, s); box(0.9, 0.7, 0.3, mat("#1a1a20"), x, 2.8, -4, s); box(0.75, 0.55, 0.05, mat("#fff8e0", 0.3, "#fff0c0", 1.6), x, 2.8, -3.83, s); });
      box(0.6, 0.45, 0.9, mat("#1a1a20"), 6, 1.6, -2, s); cyl(0.16, 0.2, 0.3, mat("#333"), 6, 1.6, -2.55, s).rotation.x = Math.PI / 2; cyl(0.04, 0.04, 1.4, mat("#555"), 6, 0.7, -2, s);
      P.chair(s, -5.8, -2.2, 0.5, "#a81e2a");
      break;
    }
    case "lab":
      sign("LABORATORIUM RISET"); windows([-5.6, 5.6]);
      [-3.6, 3.6].forEach((x) => { P.table(s, x, -5.4, 3, 1, 0.95, mat("#e8ecf0", 0.3)); for (let i = 0; i < 5; i++) { const col = ["#30e080", "#ff5090", "#40b0ff", "#ffd030", "#b060ff"][i]; mesh(new THREE.ConeGeometry(0.14, 0.34, 12), mat(col, 0.1, col, 0.6), x - 1.1 + i * 0.5, 1.17, -5.4, s); cyl(0.04, 0.04, 0.18, mat("#dff", 0.1), x - 1.1 + i * 0.5, 1.4, -5.4, s); } });
      P.computer(s, 0, 2, -7.6); P.machine(s, 0, -6.6);
      break;
    case "angker":
      painting(-4); painting(4); P.cobweb(s, -7.9, 5.3, -7.8, 2.2); P.cobweb(s, 7.9, 5.3, -7.8, 2.2, Math.PI); P.shelf(s, 6.4, -7.4, 2, 4, 0, ["#3a2a2a", "#2a2a3a"]); P.sofa(s, -4.6, -5.6, "#3a2030", 0.2);
      P.table(s, 4, -4, 1.6, 0.9, 0.8, mat("#2a1a14")); [3.5, 4.5].forEach((x) => { cyl(0.04, 0.04, 0.3, mat("#e8e0c8"), x, 1.0, -4, s); const g = glow("#ff9020", 0.9, 0.8); g.position.set(x, 1.25, -4); c.scene.add(g); c.updates.push((t) => g.scale.setScalar(0.8 + Math.sin(t * 13 + x) * 0.2)); });
      break;
  }
  if (c.spooky && type !== "angker") { P.cobweb(s, -7.9, 5.3, -7.8, 1.8); P.cobweb(s, 7.9, 5.3, -7.8, 1.8, Math.PI); }
}

export function buildPlace(spec: PlaceSpec): Stage {
  const { mood, inside } = spec;
  const night = mood === 2, spooky = mood === 3;
  const scene = new THREE.Scene();
  const n = placeNumber(spec);
  const r = rnd(n * 11 + 5);
  const pal = PALETTES[spec.style][Math.floor((n - 1) / 40) % 2];
  const L = [
    { sun: "#fff2dc", si: 2.1, hs: "#bcd8ff", hg: "#7a6a52", hi: 1.15, sky: ["#2a6ac8", "#7ab4f0", "#d8ecff", "#ffffffcc"], stars: 0 },
    { sun: "#dfeaff", si: 1.9, hs: "#bcd4f5", hg: "#5a6a72", hi: 1.1, sky: ["#33548f", "#7fa8d8", "#d6e6f5", "#eef4facc"], stars: 120 },
    { sun: "#cfe0ff", si: 2.35, hs: "#b9cdf5", hg: "#6a5a72", hi: 2.05, sky: ["#24477e", "#46689f", "#8fb0d4", "#a8c2deaa"], stars: 500 }, // malam biru lembut tapi TERANG enak ditonton
    { sun: "#cfe0ff", si: 2.1, hs: "#b0c4ee", hg: "#5a6072", hi: 1.9, sky: ["#2a4472", "#46608e", "#7d9cc0", "#93aecbaa"], stars: 500 },
  ][mood];
  const indoorBoost = inside && (night || spooky) ? 1.35 : 1;
  scene.add(new THREE.HemisphereLight(L.hs, L.hg, L.hi * indoorBoost));
  const sun = new THREE.DirectionalLight(L.sun, L.si);
  if (inside) sun.position.set(3, 10, 6);
  else sun.position.set(mood === 1 ? -12 : 7, mood === 1 ? 6 : 12, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60 });
  scene.add(sun);
  if (inside && (night || spooky)) {
    const lamp = new THREE.PointLight("#ffdcb0", 28, 22);
    lamp.position.set(0, 4.5, -2);
    scene.add(lamp);
  }
  if (night || spooky) { // lampu pengisi lembut dari arah kamera: wajah & latar terbaca jelas, tidak gelap
    const fill = new THREE.DirectionalLight("#dfeaff", 0.85);
    fill.position.set(-4, 7, 14);
    scene.add(fill);
    scene.add(new THREE.AmbientLight("#aFC4e8", 0.35));
  }
  scene.add(sky(L.sky[0], L.sky[1], L.sky[2], L.sky[3], spooky ? 110 : 55, L.stars, (n % 17) + 1));
  if (spooky) scene.fog = new THREE.Fog("#2c3e5e", inside ? 14 : 12, inside ? 40 : 46);

  const s = new THREE.Group();
  scene.add(s);
  const c: Ctx = {
    s, scene, spec, r,
    wall: spooky ? new THREE.Color(pal[0]).multiplyScalar(0.55).getStyle() : pal[0],
    trim: pal[1], roof: pal[2], accent: pal[3], night, spooky,
    seats: [], work: [1.6, 0], updates: [],
  };
  if (inside) interior(c, spec.type);
  else exterior(c, spec.type);
  bake(s);

  if (spooky) {
    const wisps = Array.from({ length: 16 }, (_, i) => {
      const g = glow(i % 2 ? "#bcd4ff" : "#ffe2b8", 0.45 + r() * 0.5, 0.55);
      scene.add(g);
      return [g, (r() - 0.5) * 14, 0.4 + r() * 3, -2 - r() * 5] as const;
    });
    c.updates.push((t) => wisps.forEach(([g, x, y, z], i) => g.position.set(x + Math.sin(t * 0.7 + i) * 0.8, y + Math.sin(t * 1.3 + i * 2) * 0.3, z)));
  }
  scene.userData.label = placeLabel(spec.type);
  return { scene, spec, seats: c.seats, work: c.work, update: (t) => c.updates.forEach((u) => u(t)) };
}

/** release GPU memory of a throw-away scene (shared materials stay cached) */
export function disposeScene(o: THREE.Object3D) {
  o.traverse((n) => {
    const m = n as THREE.Mesh;
    m.geometry?.dispose();
    const material = m.material as THREE.MeshStandardMaterial | undefined;
    if (material && !Array.isArray(material) && material.map && !(n as THREE.Sprite).isSprite) {
      material.map.dispose();
      material.dispose();
    }
    const light = n as THREE.DirectionalLight;
    if (light.isDirectionalLight) light.shadow.dispose();
  });
}
