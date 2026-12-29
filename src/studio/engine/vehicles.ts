import * as THREE from "three";
import { box, cyl, glow, mat, mesh, rnd, sky, sph, textPlane, tube } from "../original/util";
import { vehicleInfo, type VehicleKind } from "../catalog/vehicles";

/** where a character goes on/in a vehicle */
export interface Seat {
  p: [number, number, number];
  ry: number;
  s: number;
  sit: boolean;
}

export interface Vehicle {
  root: THREE.Group;
  seats: Seat[];
  /** rough overall length, used to frame the camera */
  length: number;
  update: (t: number, moving: boolean) => void;
}

const glass = new THREE.MeshStandardMaterial({ color: "#a8d8ff", transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.3, depthWrite: false });
const EAST = Math.PI / 2;
const seat = (x: number, y: number, z: number, s = 0.62, sit = true, ry = EAST - 0.5): Seat => ({ p: [x, y, z], ry, s, sit });

function extrude(pts: [number, number][], depth: number, m: THREE.Material, p: THREE.Object3D, z = 0) {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
  g.translate(0, 0, -depth / 2);
  return mesh(g, m, 0, 0, z, p);
}

function name(p: THREE.Object3D, text: string, w: number, x: number, y: number, z: number, color = "#fff") {
  const t = textPlane(text, w, w * 0.16, color, null, "bold 62px Arial, sans-serif");
  t.position.set(x, y, z);
  p.add(t);
}

export function makeVehicle(kind: VehicleKind, paint?: string): Vehicle {
  const root = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const spinY: THREE.Object3D[] = [];
  const spinX: THREE.Object3D[] = [];
  const blink: THREE.Mesh[] = [];
  let seats: Seat[] = [];
  let length = 5;
  const dark = mat("#1c1c22", 0.6), metal = mat("#a8b2c0", 0.3, undefined, 1, 0.7), white = mat("#f2f4f6", 0.45);
  const col = (d: string) => mat(paint ?? d, 0.3, undefined, 1, 0.25);
  const wood = mat("#8a5a2e", 0.75), wood2 = mat("#5a3418", 0.75);

  const wheel = (x: number, z: number, r: number, thin = false) => {
    const g = new THREE.Group();
    g.position.set(x, r, z);
    root.add(g);
    if (thin) {
      mesh(new THREE.TorusGeometry(r * 0.92, r * 0.08, 8, 30), dark, 0, 0, 0, g);
      for (let i = 0; i < 6; i++) box(r * 1.75, 0.018, 0.018, metal, 0, 0, 0, g).rotation.z = (i * Math.PI) / 6;
    } else {
      cyl(r, r, 0.3, dark, 0, 0, 0, g, 22).rotation.x = EAST;
      cyl(r * 0.5, r * 0.5, 0.33, metal, 0, 0, 0, g, 12).rotation.x = EAST;
      box(r * 0.9, r * 0.14, 0.35, dark, 0, 0, 0, g);
    }
    wheels.push(g);
  };
  const flasher = (x: number, y: number, color: string) => {
    const b = sph(0.14, mat(color, 0.2, color, 1.6), x, y, 0, root, 10);
    blink.push(b);
  };
  const railing = (x0: number, x1: number, y: number, z: number) => {
    box(x1 - x0, 0.05, 0.05, metal, (x0 + x1) / 2, y + 0.45, z, root);
    for (let x = x0; x <= x1 + 0.01; x += 0.7) box(0.04, 0.45, 0.04, metal, x, y + 0.22, z, root);
  };

  const car = (body: string, o: { sporty?: boolean; lights?: string[]; text?: string; stripe?: string } = {}) => {
    const m = col(body);
    extrude([[-2.2, 0.45], [2.2, 0.45], [2.3, 0.85], [1.9, 1.08], [1.0, 1.22], [-1.6, 1.22], [-2.2, 1.05]], 1.7, m, root);
    const roofY = o.sporty ? 1.85 : 2.05;
    extrude([[-1.25, roofY], [0.45, roofY], [0.45, roofY + 0.06], [-1.25, roofY + 0.06]], 1.6, m, root);
    [-0.82, 0.82].forEach((z) => {
      tube([[-1.55, 1.2, z], [-1.25, roofY, z]], 0.055, m, root, 2);
      tube([[1.05, 1.2, z], [0.45, roofY, z]], 0.055, m, root, 2);
      tube([[-0.35, 1.2, z], [-0.35, roofY, z]], 0.045, m, root, 2);
      const w = new THREE.Shape([[-1.55, 1.22], [1.02, 1.22], [0.45, roofY], [-1.25, roofY]].map(([x, y]) => new THREE.Vector2(x, y)));
      mesh(new THREE.ShapeGeometry(w), glass, 0, 0, z, root, false);
    });
    if (o.stripe) [-0.95, 0.95].forEach((z) => box(4.1, 0.16, 0.03, mat(o.stripe!), 0, 0.82, z, root));
    if (o.text) name(root, o.text, 1.9, 0, 0.82, 0.985, "#ffffff");
    box(0.08, 0.16, 1.3, mat("#fff6c0", 0.2, "#fff0a0", 1.2), 2.3, 0.82, 0, root);
    box(0.08, 0.14, 1.3, mat("#e02020", 0.3, "#a00000", 0.8), -2.28, 0.9, 0, root);
    [-1.45, 1.45].forEach((x) => [-0.9, 0.9].forEach((z) => wheel(x, z, o.sporty ? 0.47 : 0.45)));
    o.lights?.forEach((c, i) => flasher(-0.65 + i * 0.5, roofY + 0.2, c));
    seats = [seat(0.05, 0.18, 0.3, 0.63), seat(-0.95, 0.18, 0.3, 0.63), seat(0.05, 0.18, -0.35, 0.63), seat(-0.95, 0.18, -0.35, 0.63)];
    length = 4.8;
  };

  const ship = (hull: string, deck: THREE.Material, L: number) => {
    extrude([[-L / 2, 1.5], [L / 2 + 1.1, 1.5], [L / 2 - 0.3, -0.15], [-L / 2 + 0.3, -0.15]], 2.6, col(hull), root);
    box(L, 0.12, 2.75, deck, 0.1, 1.56, 0, root);
    box(L + 0.1, 0.2, 2.84, mat("#c02a2a"), 0, 0.15, 0, root);
    length = L + 2;
  };

  switch (kind) {
    case "mobil": car("#d8342a"); break;
    case "mobilMewah": car("#141418", { sporty: true, stripe: "#e0b848" }); break;
    case "mobilPolisi": car("#f4f4f4", { lights: ["#ff2020", "#2040ff"], text: "POLISI", stripe: "#1a2a7a" }); break;
    case "ambulans":
      car("#f6f6f6", { lights: ["#ff2020", "#ff2020"], text: "AMBULANS", stripe: "#e02a2a" });
      box(0.1, 0.45, 0.04, mat("#e02a2a"), -1.8, 1.0, 0.95, root); box(0.45, 0.1, 0.04, mat("#e02a2a"), -1.8, 1.0, 0.95, root);
      break;
    case "pemadam": {
      const m = col("#c81e18");
      box(3.4, 1.2, 1.8, m, -0.9, 1.15, 0, root); box(1.6, 0.7, 1.8, m, 1.75, 0.9, 0, root); box(1.55, 0.08, 1.8, m, 1.7, 2.35, 0, root);
      [1.0, 2.45].forEach((x) => [-0.85, 0.85].forEach((z) => box(0.09, 1.1, 0.09, m, x, 1.8, z, root)));
      box(1.4, 1.05, 0.03, glass, 1.72, 1.8, 0.88, root);
      [-0.35, 0.35].forEach((z) => box(4, 0.08, 0.08, metal, -0.5, 2.0, z, root)); for (let i = 0; i < 12; i++) box(0.06, 0.06, 0.75, metal, -2.3 + i * 0.33, 2.0, 0, root);
      name(root, "PEMADAM KEBAKARAN", 2.8, -0.9, 1.2, 0.93);
      [-1.9, -0.9, 1.8].forEach((x) => [-0.95, 0.95].forEach((z) => wheel(x, z, 0.5)));
      flasher(1.5, 2.55, "#ff2020"); flasher(2.0, 2.55, "#ffb020");
      seats = [seat(1.75, 0.55, 0.3), seat(1.3, 0.55, -0.3), seat(-1.6, 1.75, 0, 0.62, false), seat(-0.4, 1.75, 0, 0.62, false)]; length = 5.5;
      break;
    }
    case "bus": {
      const m = col("#f0a81e");
      box(6.4, 1.0, 2, m, 0, 0.95, 0, root); box(6.4, 0.3, 2, m, 0, 2.65, 0, root);
      for (let x = -3.15; x <= 3.2; x += 1.05) [-0.97, 0.97].forEach((z) => box(0.12, 1.1, 0.08, m, x, 1.97, z, root));
      [-0.99, 0.99].forEach((z) => box(6.3, 1.05, 0.02, glass, 0, 1.97, z, root));
      name(root, "BUS NUSANTARA", 2.6, 0, 1.0, 1.02, "#3a2000");
      [-2.1, 2.1].forEach((x) => [-1.0, 1.0].forEach((z) => wheel(x, z, 0.5)));
      seats = [2.6, 0.5, -0.55, -1.6, 1.55, -2.65].map((x) => seat(x, 0.6, 0.35)); length = 6.8;
      break;
    }
    case "truk": {
      const m = col("#2a7ac8");
      box(1.5, 0.75, 1.9, m, 2.1, 0.95, 0, root); box(1.5, 0.1, 1.9, m, 2.1, 2.35, 0, root);
      [1.4, 2.8].forEach((x) => [-0.9, 0.9].forEach((z) => box(0.1, 1.1, 0.1, m, x, 1.8, z, root)));
      box(1.4, 1.0, 0.03, glass, 2.1, 1.8, 0.93, root);
      box(4, 0.2, 2, dark, -0.8, 0.75, 0, root); [-0.95, 0.95].forEach((z) => box(4, 0.55, 0.1, m, -0.8, 1.1, z, root)); box(0.1, 0.55, 2, m, -2.75, 1.1, 0, root);
      [-2.2, -1.5, -0.6].forEach((x, i) => box(0.6, 0.6, 0.8, mat("#b07a3a"), x, 1.15, i % 2 ? -0.3 : 0.2, root));
      [-1.9, -0.7, 2.1].forEach((x) => [-0.95, 0.95].forEach((z) => wheel(x, z, 0.5)));
      seats = [seat(2.2, 0.55, 0.3), seat(1.8, 0.55, -0.3), seat(0.5, 0.85, 0.2, 0.65, false)]; length = 6.2;
      break;
    }
    case "tank": {
      const m = col("#5a6a34"), m2 = mat("#3a4424", 0.8);
      extrude([[-2.4, 0.55], [2.0, 0.55], [2.6, 0.95], [1.8, 1.35], [-2.4, 1.35]], 2.2, m, root);
      [-1.2, 1.2].forEach((z) => {
        extrude([[-2.5, 0.08], [2.3, 0.08], [2.75, 0.55], [2.35, 0.98], [-2.55, 0.98], [-2.8, 0.55]], 0.42, m2, root, z);
        for (let x = -2.1; x <= 2.2; x += 0.72) wheel(x, z * 1.2, 0.34);
      });
      cyl(0.95, 1.15, 0.65, m, -0.3, 1.68, 0, root, 24); cyl(0.13, 0.15, 2.9, m2, 1.95, 1.72, 0, root, 14).rotation.z = EAST; cyl(0.2, 0.2, 0.35, m2, 3.3, 1.72, 0, root, 14).rotation.z = EAST;
      cyl(0.45, 0.45, 0.15, m2, -0.6, 2.06, 0, root, 20); tube([[-1.1, 2, -0.5], [-1.5, 3.4, -0.5]], 0.015, dark, root, 2);
      sph(0.3, mat("#f4f4f4"), 0, 1.0, 1.42, root, 12).scale.z = 0.05;
      seats = [seat(-0.6, 0.85, 0, 0.65, false), seat(1.45, 0.35, 0.2, 0.6, false)]; length = 6.4;
      break;
    }
    case "motor": {
      const m = col("#1e50d0");
      wheel(-0.85, 0, 0.45); wheel(0.95, 0, 0.45);
      extrude([[-0.95, 0.7], [0.25, 0.55], [0.75, 0.75], [0.62, 1.1], [0.15, 1.12], [-0.1, 0.95], [-1.05, 0.98]], 0.34, m, root);
      box(0.85, 0.12, 0.34, dark, -0.55, 1.05, 0, root); tube([[0.95, 0.45, 0], [0.68, 1.35, 0]], 0.06, metal, root, 2); tube([[0.62, 1.38, -0.45], [0.68, 1.33, 0], [0.62, 1.38, 0.45]], 0.035, dark, root, 4);
      sph(0.15, mat("#fff6c0", 0.2, "#fff0a0", 1), 0.82, 1.18, 0, root, 10); tube([[0.1, 0.42, 0.2], [-1.15, 0.45, 0.25]], 0.07, metal, root, 2);
      seats = [seat(-0.15, 0.4, 0, 0.72, true, EAST), seat(-0.7, 0.45, 0, 0.66, true, EAST)]; length = 3;
      break;
    }
    case "sepeda": {
      const m = col("#1a9a6a");
      wheel(-0.8, 0, 0.52, true); wheel(0.85, 0, 0.52, true);
      [[[-0.8, 0.52], [-0.05, 0.45]], [[-0.05, 0.45], [-0.35, 1.15]], [[-0.35, 1.15], [-0.8, 0.52]], [[-0.3, 1.05], [0.6, 1.1]], [[-0.05, 0.45], [0.62, 1.05]], [[0.85, 0.52], [0.55, 1.35]]].forEach(([a, b]) => tube([[a[0], a[1], 0], [b[0], b[1], 0]], 0.035, m, root, 2));
      box(0.34, 0.08, 0.18, dark, -0.38, 1.22, 0, root); tube([[0.5, 1.4, -0.35], [0.55, 1.38, 0], [0.5, 1.4, 0.35]], 0.03, dark, root, 4);
      seats = [seat(-0.25, 0.55, 0, 0.72, true, EAST)]; length = 2.8;
      break;
    }
    case "becak": {
      const m = col("#d82a2a");
      wheel(-1.0, 0, 0.5, true); [-0.75, 0.75].forEach((z) => wheel(0.8, z, 0.5, true));
      box(1.2, 0.35, 1.3, m, 0.8, 0.8, 0, root); box(0.2, 0.9, 1.3, m, 0.25, 1.35, 0, root);
      box(1.3, 0.08, 1.45, mat("#f2c82a"), 0.65, 2.45, 0, root); [-0.65, 0.65].forEach((z) => box(0.05, 1.1, 0.05, metal, 0.2, 1.95, z, root));
      tube([[-1, 0.5, 0], [-0.55, 1.15, 0], [0.2, 0.9, 0]], 0.045, m, root, 6); tube([[-0.5, 1.3, -0.35], [-0.45, 1.3, 0.35]], 0.03, dark, root, 2);
      seats = [seat(-0.85, 0.45, 0, 0.68, true, EAST), seat(0.75, 0.4, 0.2, 0.62), seat(0.75, 0.4, -0.3, 0.62)]; length = 3.4;
      break;
    }
    case "kereta": {
      const m = col("#2a4a8a");
      box(2.8, 1.5, 1.9, mat("#e8722a", 0.4), 2.6, 1.55, 0, root); cyl(0.95, 0.95, 1.9, mat("#e8722a", 0.4), 4.0, 1.55, 0, root, 24).rotation.x = EAST; box(1.2, 0.6, 0.02, glass, 3.2, 1.9, 0.98, root);
      box(5.6, 0.9, 1.9, m, -1.9, 1.15, 0, root); box(5.6, 0.25, 1.9, m, -1.9, 2.65, 0, root);
      for (let x = -4.65; x <= 0.9; x += 1.1) box(0.14, 1.0, 1.9, m, x, 2.05, 0, root);
      [-0.96, 0.96].forEach((z) => box(5.5, 0.95, 0.02, glass, -1.9, 2.05, z, root));
      name(root, "KERETA NUSANTARA", 3, -1.9, 1.2, 0.97);
      for (let x = -4; x <= 3.6; x += 1.25) [-0.85, 0.85].forEach((z) => wheel(x, z, 0.38));
      seats = [-0.2, -1.3, -2.4, -3.5].map((x) => seat(x, 0.75, 0.3)).concat([seat(3.1, 0.85, 0.35)]); length = 10;
      break;
    }
    case "kapalPesiar": {
      ship("#1a2a5a", white, 9);
      [[6.2, 0.9, 2.1, -0.6], [4.8, 0.85, 1.9, -0.9]].forEach(([w, h, d, x], i) => {
        const y = 1.62 + i * 0.9 + h / 2;
        box(w, h, d, white, x, y, -0.25, root);
        for (let k = 0; k < Math.floor(w / 0.55); k++) box(0.32, 0.36, 0.04, mat("#7ac8f0", 0.1, "#2a6a9a", 0.6), x - w / 2 + 0.4 + k * 0.55, y + 0.05, -0.25 + d / 2 + 0.02, root);
      });
      [-2.3, -0.6].forEach((x) => { cyl(0.34, 0.42, 1.2, mat("#e0402a"), x, 4.0, -0.3, root, 18); cyl(0.36, 0.36, 0.2, dark, x, 4.65, -0.3, root, 18); });
      railing(-4.3, 5.2, 1.6, 1.3); name(root, "KM NUSANTARA JAYA", 3.6, 0.5, 0.85, 1.42);
      sph(0.01, dark, 0, 0, 0, root);
      seats = [seat(3.2, 1.62, 0.95, 0.66, false, 0.4), seat(4.2, 1.62, 0.85, 0.66, false, 0.2), seat(-3.6, 1.62, 1.0, 0.66, false, -0.2), seat(1.9, 1.62, 1.05, 0.66, false, 0)];
      break;
    }
    case "kapalFerry": {
      ship("#e8e8ea", mat("#4a6a8a"), 8);
      box(5, 1.3, 2, white, -1, 2.25, -0.3, root); for (let x = -3; x <= 1; x += 0.8) box(0.5, 0.55, 0.04, mat("#4ab0e8", 0.1, "#1a5a8a", 0.6), x, 2.4, 0.72, root);
      box(2.2, 0.85, 1.6, white, -1.4, 3.3, -0.3, root); box(2.0, 0.4, 0.04, mat("#20303a", 0.1), -1.4, 3.4, 0.52, root); cyl(0.3, 0.36, 0.9, mat("#2a6ab0"), -2.9, 3.35, -0.3, root, 16);
      railing(-3.9, 4.6, 1.6, 1.3); for (let x = -3; x <= 3; x += 2) mesh(new THREE.TorusGeometry(0.2, 0.07, 8, 20), mat("#f06a1a"), x, 1.0, 1.44, root);
      name(root, "KMP BAHARI", 2.6, 1.6, 0.6, 1.46, "#1a3a6a");
      seats = [seat(2.6, 1.62, 0.9, 0.66, false, 0.3), seat(3.7, 1.62, 0.7, 0.66, false, 0.2), seat(-0.5, 1.62, 1.0, 0.66, false, 0), seat(1.1, 1.62, 0.9, 0.66, false, 0)];
      break;
    }
    case "kapalPerang": {
      ship("#6a7480", mat("#4a525c"), 10);
      box(3.6, 0.9, 1.9, mat("#7a8490"), -0.8, 2.05, -0.2, root); box(2.2, 0.8, 1.5, mat("#8a949e"), -1.0, 2.9, -0.2, root); box(1.9, 0.3, 0.04, mat("#20303a", 0.1, "#103050", 0.6), -1.0, 3.0, 0.57, root);
      tube([[-1.4, 3.3, -0.2], [-1.4, 5.4, -0.2]], 0.06, metal, root, 2); box(1.5, 0.05, 0.05, metal, -1.4, 4.7, -0.2, root);
      { const radar = new THREE.Group(); radar.position.set(-1.4, 5.5, -0.2); root.add(radar); box(1.3, 0.3, 0.08, metal, 0, 0, 0, radar); spinY.push(radar); }
      [[3.0, 1], [-3.8, -1]].forEach(([x, d]) => { cyl(0.55, 0.65, 0.45, mat("#5a646e"), x, 1.85, 0, root, 18); [-0.18, 0.18].forEach((z) => cyl(0.07, 0.08, 1.7, dark, x + d * 1.0, 1.98, z, root, 10).rotation.z = EAST); });
      cyl(0.35, 0.45, 1.0, mat("#5a646e"), 0.8, 2.95, -0.3, root, 14);
      for (let i = 0; i < 4; i++) box(0.3, 0.5, 0.3, mat("#3a424c"), 0.2 + i * 0.4, 2.7, -0.7, root);
      railing(-4.8, 5.6, 1.6, 1.32); name(root, "KRI GARUDA 301", 3, 2.4, 0.8, 1.42);
      seats = [seat(1.8, 1.62, 0.95, 0.66, false, 0.3), seat(4.4, 1.62, 0.6, 0.66, false, 0.3), seat(-2.6, 1.62, 1.0, 0.66, false, 0), seat(0.6, 1.62, 1.05, 0.66, false, 0)];
      break;
    }
    case "perahu": {
      extrude([[-2.4, 0.8], [2.9, 0.95], [1.9, 0], [-1.8, 0]], 1.4, col("#2a8ac8"), root);
      box(4.6, 0.08, 1.5, wood, 0, 0.82, 0, root); box(4.7, 0.14, 1.56, mat("#f4f4f0"), 0.1, 0.55, 0, root);
      tube([[-0.3, 0.8, 0], [-0.3, 3.8, 0]], 0.06, wood2, root, 2);
      { const sail = new THREE.Shape([[0, 0], [1.9, 0.2], [0, 2.5]].map(([x, y]) => new THREE.Vector2(x, y))); const m = mat("#f8ecd0", 0.9).clone(); m.side = THREE.DoubleSide; mesh(new THREE.ShapeGeometry(sail), m, -0.25, 1.3, -0.1, root); }
      tube([[1.6, 0.9, 0.5], [2.2, 1.5, 0.9], [3.2, 1.6, 1.0]], 0.015, wood, root, 6);
      seats = [seat(1.2, 0.86, 0.3, 0.66, false, 0.3), seat(-1.4, 0.86, 0.25, 0.66, false, 0.1), seat(0.4, 0.86, 0.2, 0.62, false, 0)]; length = 5.6;
      break;
    }
    case "speedboat": {
      extrude([[-2.4, 0.85], [1.6, 0.85], [3.1, 0.72], [2.0, 0.05], [-2.2, 0.05]], 1.6, col("#e8eaf0"), root);
      box(4.0, 0.18, 1.72, mat("#e02a3a"), -0.3, 0.55, 0, root); extrude([[0.35, 0.9], [1.0, 0.9], [0.45, 1.45], [0.3, 1.45]], 1.4, glass, root);
      box(0.5, 0.9, 0.5, dark, -2.65, 0.6, 0, root); name(root, "ELANG LAUT", 1.8, -0.4, 0.56, 0.95);
      seats = [seat(-0.15, 0.3, 0.2, 0.66, true, EAST - 0.4), seat(-1.3, 0.3, 0.2, 0.66, true, EAST - 0.6)]; length = 5.8;
      break;
    }
    case "kapalBajakLaut": {
      ship("#6a3a1a", wood, 7.5);
      box(1.8, 0.9, 2.5, wood2, -3.2, 2.0, 0, root); for (let x = -3.8; x <= -2.6; x += 0.6) box(0.3, 0.34, 0.04, mat("#ffd080", 0.3, "#ffa030", 0.8), x, 2.0, 1.27, root);
      [-1.0, 1.8].forEach((x, i) => {
        tube([[x, 1.6, -0.4], [x, 6.4 - i * 0.7, -0.4]], 0.1, wood2, root, 2);
        [3.3, 5.0].forEach((y, k) => { const sw = 2.3 - k * 0.6; const g = new THREE.CylinderGeometry(sw * 0.8, sw * 0.8, 1.4 - k * 0.3, 20, 1, true, -0.55, 1.1); const m = mat("#f0e6c8", 0.95).clone(); m.side = THREE.DoubleSide; mesh(g, m, x, y - i * 0.45, -0.4 - sw * 0.6, root); box(sw, 0.07, 0.07, wood2, x, y + 0.7 - k * 0.15 - i * 0.45, -0.3, root); });
      });
      box(0.95, 0.6, 0.02, dark, -0.5, 6.15, -0.4, root); sph(0.14, white, -0.5, 6.18, -0.38, root, 8);
      tube([[3.6, 1.6, 0], [5.6, 2.6, 0]], 0.08, wood2, root, 2); for (let x = -1.8; x <= 2.4; x += 1.4) cyl(0.16, 0.16, 0.1, dark, x, 1.0, 1.42, root, 12).rotation.x = EAST;
      railing(-2.2, 4.0, 1.6, 1.3);
      seats = [seat(2.8, 1.62, 0.8, 0.66, false, 0.4), seat(0.4, 1.62, 0.95, 0.66, false, 0), seat(-3.1, 2.46, 0.6, 0.66, false, 0.2), seat(-1.9, 1.62, 1.0, 0.66, false, 0)];
      break;
    }
    case "pesawat": {
      const m = col("#f4f6f8").clone();
      m.side = THREE.DoubleSide;
      // fuselage with a cut-away cabin so passengers are visible from outside
      const tube_ = (x: number, len: number, start = 0, arc = Math.PI * 2) => {
        const t = mesh(new THREE.CylinderGeometry(1, 1, len, 40, 1, true, start, arc), m, x, 1.9, 0, root);
        t.rotation.z = EAST;
      };
      tube_(2.8, 0.8); tube_(-2.8, 0.8); tube_(0, 4.8, 0.85, Math.PI * 2 - 1.05);
      [-3.2, 3.2].forEach((x) => sph(1, m, x, 1.9, 0, root, 32));
      box(4.8, 0.08, 1.7, mat("#2a4a8a"), 0, 1.38, 0, root);
      for (let x = -2.4; x <= 2.45; x += 1.2) box(0.08, 1.0, 0.08, m, x, 2.2, 0.82, root);
      [-2.85, 2.75].forEach((x) => box(0.3, 0.36, 0.05, mat("#3a90d8", 0.1, "#1a4a80", 0.6), x, 2.15, 0.99, root));
      box(7.6, 0.12, 0.05, mat("#e02a2a"), 0, 1.6, 1.0, root); name(root, "NUSANTARA AIR", 3.4, -0.2, 1.3, 1.04, "#14306a");
      box(0.7, 0.42, 0.05, mat("#14202a", 0.1), 3.6, 2.3, 0.78, root);
      [-1, 1].forEach((k) => {
        const w = extrude([[-0.8, 0], [0.9, 0], [-0.6, 3.6], [-1.3, 3.6]], 0.1, mat("#d0d6de", 0.35), root);
        w.rotation.x = k * EAST; w.position.set(0, 1.5, k * 0.7);
        cyl(0.36, 0.42, 1.2, mat("#8a94a4", 0.3, undefined, 1, 0.6), 0.1, 1.05, k * 2.1, root, 20).rotation.z = EAST;
        box(1.0, 0.08, 1.6, mat("#d0d6de"), -3.7, 2.1, k * 1.0, root);
      });
      extrude([[-4.3, 2.4], [-3.0, 2.6], [-3.9, 4.6], [-4.5, 4.6]], 0.14, mat("#e02a2a", 0.3), root);
      [[2.6, 0], [-0.6, -0.55], [-0.6, 0.55]].forEach(([x, z]) => { box(0.1, 0.7, 0.1, metal, x, 0.75, z, root); wheel(x, z, 0.3); });
      seats = [1.8, 0.6, -0.6, -1.8].map((x) => seat(x, 1.42, 0.45, 0.55, true, 0.3)); length = 9.6;
      break;
    }
    case "jetTempur": {
      const m = col("#7a8694");
      const body = mesh(new THREE.CylinderGeometry(0.5, 0.65, 4.6, 20), m, -0.2, 1.5, 0, root);
      body.rotation.z = -EAST;
      mesh(new THREE.ConeGeometry(0.5, 1.8, 20), m, 3.0, 1.5, 0, root).rotation.z = -EAST;
      [-1, 1].forEach((k) => { const w = extrude([[-1.6, 0], [1.3, 0], [-1.2, 2.4], [-1.7, 2.4]], 0.08, m, root); w.rotation.x = k * EAST; w.position.set(0, 1.4, k * 0.45); });
      [-0.35, 0.35].forEach((z) => { const f = extrude([[-2.5, 1.9], [-1.3, 1.9], [-2.2, 3.2], [-2.7, 3.2]], 0.07, m, root, z); void f; });
      sph(0.62, glass, 0.9, 1.95, 0, root, 24).scale.set(1.8, 0.95, 0.75);
      const flame = glow("#ff8a30", 1.6, 0.9); flame.position.set(-2.8, 1.5, 0); root.add(flame);
      [[1.8, 0], [-1, -0.45], [-1, 0.45]].forEach(([x, z]) => { box(0.08, 0.6, 0.08, metal, x, 0.7, z, root); wheel(x, z, 0.26); });
      name(root, "TNI AU ★", 1.4, -0.8, 1.5, 0.64);
      seats = [seat(0.95, 1.18, 0, 0.56, true, EAST - 0.3)]; length = 6.6;
      break;
    }
    case "helikopter": {
      const m = col("#2a6a3a");
      box(2.4, 0.55, 1.5, m, 0.1, 1.0, 0, root); box(2.0, 0.25, 1.5, m, 0, 2.45, 0, root); box(0.9, 1.5, 1.5, m, -1.2, 1.75, 0, root);
      sph(0.95, glass, 1.15, 1.75, 0, root, 28).scale.set(0.95, 0.85, 0.8); [-0.72, 0.72].forEach((z) => box(0.1, 1.2, 0.1, m, 0.3, 1.85, z, root));
      tube([[-1.5, 1.9, 0], [-4.0, 2.15, 0]], 0.18, m, root, 4); box(0.5, 1.0, 0.08, m, -4.05, 2.5, 0, root);
      { const tr = new THREE.Group(); tr.position.set(-4.05, 2.4, 0.16); root.add(tr); box(1.1, 0.09, 0.03, dark, 0, 0, 0, tr); box(0.09, 1.1, 0.03, dark, 0, 0, 0, tr); spinX.push(tr); }
      cyl(0.1, 0.1, 0.55, metal, -0.1, 2.8, 0, root);
      { const rotor = new THREE.Group(); rotor.position.set(-0.1, 3.1, 0); root.add(rotor); box(6.6, 0.04, 0.24, dark, 0, 0, 0, rotor); box(0.24, 0.04, 6.6, dark, 0, 0, 0, rotor); spinY.push(rotor); }
      [-0.8, 0.8].forEach((z) => { tube([[-1.4, 0.15, z], [1.4, 0.15, z], [1.8, 0.35, z]], 0.06, metal, root, 6); [-0.7, 0.7].forEach((x) => tube([[x, 0.15, z], [x * 0.8, 0.8, z * 0.7]], 0.04, metal, root, 2)); });
      seats = [seat(0.95, 0.65, 0.1, 0.62, true, EAST - 0.6), seat(-0.15, 0.65, 0.3, 0.62, true, 0.2)]; length = 6.8;
      break;
    }
    case "balonUdara": {
      for (let i = 0; i < 12; i++) mesh(new THREE.SphereGeometry(2.3, 6, 20, (i * Math.PI) / 6, Math.PI / 6), mat(i % 2 ? "#f4d030" : paint ?? "#e03a4a", 0.7), 0, 5.6, 0, root);
      mesh(new THREE.CylinderGeometry(1.15, 0.45, 1.3, 24, 1, true), mat("#e03a4a"), 0, 3.3, 0, root);
      [-0.8, 0.8].forEach((x) => [-0.55, 0.55].forEach((z) => tube([[x, 1.0, z], [x * 0.55, 2.8, z * 0.55]], 0.015, dark, root, 2)));
      [-0.6, 0.6].forEach((z) => box(1.8, 0.95, 0.1, wood, 0, 0.55, z, root)); [-0.9, 0.9].forEach((x) => box(0.1, 0.95, 1.2, wood, x, 0.55, 0, root)); box(1.8, 0.08, 1.2, wood2, 0, 0.08, 0, root);
      const fire = glow("#ffa030", 1, 0.9); fire.position.set(0, 2.5, 0); root.add(fire);
      seats = [seat(0.35, 0.1, 0.15, 0.62, false, 0.2), seat(-0.4, 0.1, 0.1, 0.62, false, -0.2)]; length = 6;
      break;
    }
  }

  return {
    root,
    seats,
    length,
    update(t, moving) {
      if (moving) wheels.forEach((w) => (w.rotation.z = -t * 9));
      spinY.forEach((r) => (r.rotation.y = t * (kind === "helikopter" ? 22 : 2)));
      spinX.forEach((r) => (r.rotation.z = t * 25));
      blink.forEach((b, i) => (b.visible = Math.floor(t * 6 + i) % 2 === 0));
    },
  };
}

const skyFor = (mood: number) =>
  [
    sky("#2a6ac8", "#7ab4f0", "#d8ecff", "#ffffffcc", 90, 0, 7),
    sky("#33548f", "#7fa8d8", "#d6e6f5", "#eef4facc", 80, 120, 8),
    sky("#050a22", "#14204a", "#34407a", "#3a4a80aa", 50, 900, 9),
    sky("#0a1430", "#1c2c54", "#3a4e7e", "#46587eaa", 90, 700, 10),
  ][mood];

function lights(scene: THREE.Scene, mood: number) {
  scene.add(new THREE.HemisphereLight(["#bcd8ff", "#e8a8a0", "#6a80d0", "#6a8a80"][mood], ["#6a5a4a", "#4a3450", "#2a2040", "#1a1820"][mood], [1.2, 1.1, 1.7, 1.7][mood]));
  const sun = new THREE.DirectionalLight(["#fff2dc", "#dfeaff", "#a8c0ff", "#b8ccff"][mood], [2.1, 2.2, 1.8, 1.6][mood]);
  sun.position.set(6, 12, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60 });
  scene.add(sun);
}

/** endlessly scrolling road / sea / sky around a vehicle that stays in the middle */
export function buildTravel(kind: VehicleKind, mood: number) {
  const { medium } = vehicleInfo(kind);
  const scene = new THREE.Scene();
  lights(scene, mood);
  scene.add(skyFor(mood));
  const r = rnd(kind.length * 97 + mood + 3);
  const scroll: { o: THREE.Object3D; x: number; speed: number; span: number }[] = [];
  const add = (o: THREE.Object3D, x: number, speed: number, span = 60) => {
    scene.add(o);
    scroll.push({ o, x, speed, span });
  };
  const flat = (color: string, y: number, rough = 0.9) => {
    const g = mesh(new THREE.PlaneGeometry(400, 400), mat(color, rough), 0, y, 0, scene, false);
    g.rotation.x = -Math.PI / 2;
  };
  let baseY = 0;
  if (medium === "darat") {
    flat(mood === 3 ? "#26342a" : "#4a8a3e", -0.02);
    const road = mesh(new THREE.PlaneGeometry(400, 5.5), mat("#44464e"), 0, 0, 0, scene, false);
    road.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 24; i++) add(box(1.1, 0.02, 0.14, mat("#f4e8b0"), 0, 0.02, 2.2), i * 2.5, 9);
    for (let i = 0; i < 26; i++) {
      const g = new THREE.Group();
      g.position.z = -5.5 - r() * 14;
      if (i % 3) {
        cyl(0.15, 0.2, 1.4, mat("#5a3a22"), 0, 0.7, 0, g, 8);
        sph(0.8 + r() * 0.4, mat(i % 2 ? "#2f8a45" : "#3a9a3a", 0.95), 0, 1.9, 0, g, 10);
      } else {
        const h = 2 + r() * 4;
        box(2.2, h, 2, mat(["#d8a878", "#8aa8c8", "#e8d8b8"][i % 9 === 0 ? 0 : i % 2 ? 1 : 2]), 0, h / 2, 0, g);
        for (let y = 0.8; y < h - 0.4; y += 0.9) box(1.7, 0.4, 2.04, mat("#ffe8a0", 0.3, "#ffb040", mood > 1 ? 1 : 0.1), 0, y, 0, g);
      }
      add(g, i * 2.6, 6, 68);
    }
  } else if (medium === "air") {
    flat(["#1e86c0", "#8a5a7a", "#10305a", "#1e3a40"][mood], 0.02, 0.2);
    for (let i = 0; i < 90; i++) {
      const f = box(0.6 + r() * 1.4, 0.03, 0.1, mat("#e0f4ff", 0.4, "#5080a0", 0.4), 0, 0.06, -18 + r() * 26);
      add(f, r() * 60, 4 + r() * 2);
    }
    for (let i = 0; i < 3; i++) add(mesh(new THREE.ConeGeometry(5, 3 + r() * 3, 9), mat("#3a6a4a", 1), 0, 1, -40 - i * 4), i * 30, 0.8, 90);
    baseY = -0.1;
  } else {
    flat(mood === 3 ? "#1e2a24" : "#3a7a4a", -18);
    for (let i = 0; i < 34; i++) {
      const g = new THREE.Group();
      g.position.set(0, -6 - r() * 4, -22 + r() * 30);
      if (i % 2) g.position.set(0, -2 + r() * 10, -12 - r() * 20);
      for (let k = 0; k < 5; k++) sph(0.5 + r() * 0.7, mat(mood > 1 ? "#5a648a" : "#ffffff", 1, "#8090a0", 0.3), k * 0.6 - 1.2, r() * 0.4, r() * 0.5, g, 10).castShadow = false;
      add(g, r() * 60, 5 + r() * 4);
    }
    for (let i = 0; i < 20; i++) add(mesh(new THREE.ConeGeometry(2 + r() * 3, 3 + r() * 5, 8), mat("#4a6a5a", 1), 0, -16, -40 + r() * 40, undefined, false), r() * 90, 3, 90);
    baseY = 1.2;
  }
  const update = (t: number) => {
    scroll.forEach(({ o, x, speed, span }) => (o.position.x = ((((x - t * speed) % span) + span) % span) - span / 2));
  };
  update(0);
  return { scene, baseY, medium, update };
}

/** cabin / cockpit / bridge seen from inside, with the outside world visible through the windows */
export function buildCabin(kind: VehicleKind, mood: number) {
  const { medium } = vehicleInfo(kind);
  const scene = new THREE.Scene();
  lights(scene, mood);
  scene.add(skyFor(mood));
  const fill = new THREE.PointLight("#ffe8c8", mood > 1 ? 18 : 9, 20);
  fill.position.set(0, 4, 3);
  scene.add(fill);
  const root = new THREE.Group();
  scene.add(root);
  const seats: Seat[] = [];
  const updates: ((t: number) => void)[] = [];
  const dark = mat("#1a1c24", 0.6), metal = mat("#8a94a4", 0.35, undefined, 1, 0.6);
  const r = rnd(9);

  // outside world
  const out: THREE.Object3D[] = [];
  const outY = medium === "udara" ? -5 : medium === "air" ? -1.2 : -0.6;
  const g = mesh(new THREE.PlaneGeometry(300, 200), mat(medium === "air" ? "#1e86c0" : "#4a8a3e", medium === "air" ? 0.2 : 0.9), 0, outY, -108, scene, false);
  g.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 26; i++) {
    const o = medium === "udara" ? sph(0.7 + r(), mat("#fff", 1, "#8090a0", 0.3), 0, r() * 5 - 1, -10 - r() * 14, scene, 10)
      : medium === "air" ? box(1 + r() * 2, 0.05, 0.14, mat("#e0f4ff", 0.4, "#5080a0", 0.4), 0, outY + 0.05, -9 - r() * 20, scene)
      : mesh(new THREE.ConeGeometry(0.8, 2 + r() * 2, 8), mat("#2a6a38", 1), 0, outY + 1.2, -10 - r() * 14, scene);
    o.userData.x = r() * 50;
    out.push(o);
  }
  updates.push((t) => out.forEach((o) => (o.position.x = ((((o.userData.x - t * (medium === "air" ? 2 : 6)) % 50) + 50) % 50) - 25)));

  const shell = (wall: string, windows: "wide" | "row" | "port" | "slit", ceil = 4.4) => {
    const m = mat(wall, 0.7);
    box(12, 0.3, 11, mat(medium === "air" ? "#7a4a2a" : "#3a3e4a", 0.8), 0, -0.15, 0.5, root);
    [-6, 6].forEach((x) => box(0.3, ceil, 11, m, x, ceil / 2, 0.5, root));
    const lo = windows === "slit" ? 2.6 : windows === "wide" ? 1.5 : 1.8, hi = windows === "slit" ? 2.9 : windows === "wide" ? 3.8 : 3.1;
    box(12, lo, 0.25, m, 0, lo / 2, -3.6, root);
    box(12, ceil - hi, 0.25, m, 0, hi + (ceil - hi) / 2, -3.6, root);
    const n = windows === "wide" ? 3 : windows === "slit" ? 2 : 5;
    for (let i = 0; i <= n; i++) box(windows === "wide" ? 0.3 : windows === "slit" ? 2.4 : 1.0, hi - lo, 0.25, m, -6 + (12 / n) * i, (lo + hi) / 2, -3.6, root);
    if (windows === "port" || windows === "row")
      for (let i = 0; i < n; i++) {
        const t = mesh(new THREE.TorusGeometry(0.72, 0.13, 10, 28), windows === "port" ? mat("#c89838", 0.3, undefined, 1, 0.8) : mat("#e8ecf0"), -6 + (12 / n) * (i + 0.5), (lo + hi) / 2, -3.45, root);
        if (windows === "row") t.scale.set(0.95, 1.05, 1);
      }
    box(12, 0.18, 4, m, 0, ceil, -1.8, root);
    [-3, 0, 3].forEach((x) => box(1.6, 0.08, 0.3, mat("#fff8e0", 0.3, "#fff0c0", 1.3), x, ceil - 0.12, -1.6, root));
  };
  const chairAt = (x: number, z: number, color: string, ry = 0) => {
    const c = new THREE.Group();
    c.position.set(x, 0, z);
    c.rotation.y = ry;
    root.add(c);
    box(0.95, 0.22, 0.85, mat(color), 0, 0.55, 0, c);
    box(0.95, 1.2, 0.22, mat(color), 0, 1.2, -0.45, c);
    box(0.5, 0.3, 0.2, mat("#f4f4f0"), 0, 1.95, -0.42, c);
    box(0.4, 0.5, 0.4, dark, 0, 0.25, 0, c);
    [-0.53, 0.53].forEach((s) => box(0.1, 0.12, 0.75, dark, s, 0.9, 0, c));
  };
  const sit = (x: number, z: number, ry = 0, s = 0.92) => seats.push({ p: [x, 0.02, z + 0.05], ry, s, sit: true });
  const panel = (y: number, z: number, w: number) => {
    box(w, 0.6, 0.7, dark, 0, y, z, root);
    const screens: THREE.Mesh[] = [];
    for (let i = 0; i < Math.floor(w / 0.75); i++) {
      const c = ["#30e080", "#40b0ff", "#ffb030"][i % 3];
      screens.push(box(0.5, 0.32, 0.04, mat(c, 0.2, c, 0.8), -w / 2 + 0.45 + i * 0.75, y + 0.05, z + 0.37, root));
    }
    for (let i = 0; i < w * 6; i++) sph(0.035, mat(i % 3 ? "#e0e4e8" : "#ff4040", 0.3, i % 3 ? "#405060" : "#ff2020", 0.8), -w / 2 + 0.12 + i * 0.165, y - 0.22, z + 0.37, root, 6);
    updates.push((t) => screens.forEach((s, i) => (s.scale.y = 0.75 + Math.abs(Math.sin(t * 2 + i)) * 0.25)));
  };

  if (["mobil", "mobilMewah", "mobilPolisi", "ambulans", "pemadam", "truk", "motor", "sepeda", "becak", "balonUdara"].includes(kind)) {
    const luxe = kind === "mobilMewah";
    shell(luxe ? "#241a14" : "#2e323e", "wide", 4.1);
    panel(1.25, -2.9, 9);
    const wheelG = mesh(new THREE.TorusGeometry(0.55, 0.075, 10, 32), dark, -2.2, 1.45, -1.7, root);
    wheelG.rotation.x = -0.35;
    box(1.0, 0.07, 0.07, dark, -2.2, 1.45, -1.7, root);
    updates.push((t) => (wheelG.rotation.z = Math.sin(t * 1.3) * 0.25));
    [-2.2, 2.2].forEach((x) => { chairAt(x, -0.7, luxe ? "#8a1e2a" : "#4a3a30"); sit(x, -0.7); });
    [-3.4, 3.4].forEach((x) => { chairAt(x, 1.2, luxe ? "#8a1e2a" : "#4a3a30"); sit(x, 1.2, 0, 0.88); });
    box(0.5, 0.2, 0.1, metal, 0, 3.6, -3.3, root);
  } else if (kind === "pesawat" || kind === "bus" || kind === "kereta" || kind === "kapalPesiar" || kind === "kapalFerry") {
    const marine = medium === "air";
    shell(kind === "pesawat" ? "#e4e8ee" : marine ? "#efe4d0" : kind === "bus" ? "#d8b060" : "#3a5a7a", marine ? "port" : "row");
    const colr = kind === "pesawat" ? "#1e50a0" : marine ? "#1a7a8a" : "#a82a3a";
    for (const z of [-2.2, -0.2, 1.8]) for (const x of [-4.4, -2.8, 2.8, 4.4]) { chairAt(x, z, colr); }
    [[-2.8, 1.8], [2.8, 1.8], [-4.4, -0.2], [4.4, -0.2]].forEach(([x, z]) => sit(x, z, 0, 0.9));
    box(1.5, 0.02, 10, mat("#8a1e2a"), 0, 0.02, 0.5, root);
    seats.unshift({ p: [0, 0, -0.6], ry: 0, s: 0.95, sit: false });
    if (!marine) [-5.2, 5.2].forEach((x) => box(1.2, 0.6, 9, mat("#c8ccd4", 0.4), x, 3.9, 0, root));
    else mesh(new THREE.TorusGeometry(0.4, 0.12, 10, 24), mat("#f06a1a"), 0, 3.6, -3.4, root);
  } else if (kind === "kapalPerang" || kind === "speedboat") {
    shell("#5a6470", "wide");
    panel(1.3, -2.8, 10);
    const radar = new THREE.Group();
    radar.position.set(-4.2, 2.2, -2.3);
    root.add(radar);
    mesh(new THREE.CircleGeometry(0.65, 32), mat("#0a3a20", 0.3, "#0a5030", 0.8), 0, 0, 0, radar);
    const sweep = new THREE.Group();
    radar.add(sweep);
    box(0.6, 0.03, 0.02, mat("#60ff90", 0.2, "#40ff80", 1.5), 0.3, 0, 0.02, sweep);
    updates.push((t) => (sweep.rotation.z = -t * 3));
    const helm = mesh(new THREE.TorusGeometry(0.6, 0.07, 10, 32), mat("#c89838", 0.3, undefined, 1, 0.8), 0, 1.7, -1.9, root);
    for (let i = 0; i < 4; i++) box(1.5, 0.05, 0.05, mat("#8a5a2a"), 0, 0, 0, helm).rotation.z = (i * Math.PI) / 4;
    updates.push((t) => (helm.rotation.z = Math.sin(t) * 0.5));
    chairAt(3.6, -0.6, "#26344a"); sit(3.6, -0.6);
    seats.unshift({ p: [0, 0, -1.2], ry: 0, s: 0.95, sit: false });
    seats.push({ p: [-2.4, 0, -0.4], ry: 0.4, s: 0.95, sit: false }, { p: [2.0, 0, 0.6], ry: -0.4, s: 0.95, sit: false });
  } else if (kind === "perahu" || kind === "kapalBajakLaut") {
    shell("#6a4222", "port");
    for (let y = 0.3; y < 4.4; y += 0.45) box(12, 0.03, 0.02, mat("#3a2210"), 0, y > 1.7 && y < 3.2 ? 1.7 : y, -3.45, root);
    box(2.6, 0.1, 1.4, mat("#8a5a2e"), 0, 1.0, -1.6, root); box(2.0, 0.02, 1.0, mat("#e8d4a0"), 0, 1.07, -1.6, root); [-1.1, 1.1].forEach((x) => box(0.12, 1, 0.12, mat("#5a3418"), x, 0.5, -1.6, root));
    [-4.8, -4.0, 4.6].forEach((x) => { cyl(0.42, 0.42, 1.0, mat("#96602c"), x, 0.5, -2.4, root, 14); });
    const lamp = glow("#ffb040", 2, 0.6); lamp.position.set(2.8, 3.3, -2.6); root.add(lamp);
    seats.push({ p: [-2.2, 0, -1.2], ry: 0.4, s: 0.95, sit: false }, { p: [2.2, 0, -1.2], ry: -0.4, s: 0.95, sit: false }, { p: [3.8, 0, 0.2], ry: -0.5, s: 0.95, sit: false }, { p: [-3.8, 0, 0.2], ry: 0.5, s: 0.95, sit: false });
  } else if (kind === "tank") {
    shell("#4a5434", "slit", 3.6);
    for (let i = 0; i < 12; i++) { cyl(0.14, 0.14, 0.9, mat("#c8a040", 0.3, undefined, 1, 0.8), -5.4 + (i % 6) * 0.36, 0.45 + Math.floor(i / 6) * 0.95, -3.0, root, 12); }
    panel(1.5, -3.0, 4);
    cyl(0.14, 0.14, 1.4, metal, 1.8, 3.0, -1.8, root); box(0.5, 0.3, 0.4, dark, 1.8, 2.3, -1.7, root);
    cyl(0.3, 0.3, 3, dark, 4.6, 2.2, -1, root, 16).rotation.x = EAST;
    [-2.4, 2.4].forEach((x) => { chairAt(x, -0.8, "#3a3424"); sit(x, -0.8); });
  } else {
    // jet / helicopter cockpit
    shell("#2a2e3a", "wide", 4.2);
    panel(1.35, -2.8, 8); panel(3.95, -2.6, 5);
    const stick = cyl(0.06, 0.06, 0.9, dark, 0, 1.0, -1.2, root);
    sph(0.13, mat("#c82020"), 0, 0.45, 0, stick, 10);
    updates.push((t) => (stick.rotation.z = Math.sin(t * 2) * 0.18));
    [-2, 2].forEach((x) => { chairAt(x, -0.7, "#32382a"); sit(x, -0.7); });
  }
  return { scene, seats, update: (t: number) => updates.forEach((u) => u(t)) };
}
