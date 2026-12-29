import * as THREE from "three";
import { box, canvasTex, cyl, glow, mat, mesh, sph, textPlane, tube } from "../original/util";

export const group = (p: THREE.Object3D, x = 0, y = 0, z = 0, ry = 0) => {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  p.add(g);
  return g;
};

export function label(p: THREE.Object3D, text: string, w: number, h: number, x: number, y: number, z: number, color = "#fff", bg = "#1c2a4a") {
  const m = textPlane(text, w, h, color, bg, `bold ${Math.round(Math.min(110, (512 * h) / w * 0.6))}px Arial, sans-serif`);
  m.position.set(x, y, z);
  m.userData.keep = true;
  p.add(m);
  return m;
}

const wood = () => mat("#a8713a", 0.7);
const darkWood = () => mat("#5c3a20", 0.7);
const metal = () => mat("#9aa4b4", 0.35, undefined, 1, 0.7);
const black = () => mat("#1a1a20", 0.6);
const white = () => mat("#f4f2ec", 0.8);
const gold = () => mat("#e0b848", 0.3, undefined, 1, 0.8);

export function table(p: THREE.Object3D, x: number, z: number, w = 1.6, d = 0.8, h = 0.95, top: THREE.Material = wood(), ry = 0) {
  const g = group(p, x, 0, z, ry);
  box(w, 0.09, d, top, 0, h, 0, g);
  [-1, 1].forEach((a) => [-1, 1].forEach((b) => box(0.08, h, 0.08, darkWood(), a * (w / 2 - 0.08), h / 2, b * (d / 2 - 0.08), g)));
  return g;
}

/** chair facing +z when ry = 0 */
export function chair(p: THREE.Object3D, x: number, z: number, ry = 0, color = "#7a4a24") {
  const g = group(p, x, 0, z, ry);
  const m = mat(color, 0.7);
  box(0.55, 0.08, 0.52, m, 0, 0.55, 0, g);
  box(0.55, 0.62, 0.08, m, 0, 0.95, -0.24, g);
  [-1, 1].forEach((a) => [-1, 1].forEach((b) => box(0.06, 0.53, 0.06, darkWood(), a * 0.22, 0.27, b * 0.2, g)));
  return g;
}

export function sofa(p: THREE.Object3D, x: number, z: number, color: string, ry = 0, w = 2.6) {
  const g = group(p, x, 0, z, ry);
  const m = mat(color, 0.85);
  box(w, 0.42, 0.9, m, 0, 0.36, 0, g);
  box(w, 0.75, 0.25, m, 0, 0.88, -0.35, g);
  [-1, 1].forEach((s) => box(0.25, 0.68, 0.9, m, (s * w) / 2, 0.55, 0, g));
  for (let i = 0; i < 3; i++) box(0.55, 0.4, 0.14, gold(), -w / 3 + (i * w) / 3, 0.82, -0.18, g).rotation.x = -0.15;
}

export function bed(p: THREE.Object3D, x: number, z: number, color: string, ry = 0) {
  const g = group(p, x, 0, z, ry);
  box(1.6, 0.45, 2.6, darkWood(), 0, 0.25, 0, g);
  box(1.5, 0.22, 2.5, white(), 0, 0.57, 0, g);
  box(1.54, 0.12, 1.6, mat(color), 0, 0.68, 0.45, g);
  box(1.0, 0.18, 0.45, white(), 0, 0.76, -0.95, g);
  box(1.7, 1.1, 0.12, darkWood(), 0, 0.8, -1.35, g);
}

export function shelf(p: THREE.Object3D, x: number, z: number, w = 2, rows = 4, ry = 0, goods = ["#c0392b", "#2980b9", "#27ae60", "#f39c12", "#8e44ad"]) {
  const g = group(p, x, 0, z, ry);
  box(w, rows * 0.62, 0.08, darkWood(), 0, rows * 0.31, -0.22, g);
  [-1, 1].forEach((s) => box(0.08, rows * 0.62, 0.45, darkWood(), (s * w) / 2, rows * 0.31, 0, g));
  for (let r = 0; r < rows; r++) {
    box(w, 0.05, 0.45, wood(), 0, r * 0.62 + 0.08, 0, g);
    let xx = -w / 2 + 0.16;
    let i = r * 3;
    while (xx < w / 2 - 0.12) {
      const hh = 0.24 + ((i * 7) % 5) * 0.045;
      box(0.13, hh, 0.22, mat(goods[i % goods.length]), xx, r * 0.62 + 0.11 + hh / 2, 0, g);
      xx += 0.18;
      i++;
    }
  }
}

export function counter(p: THREE.Object3D, x: number, z: number, w: number, color: string, sign?: string, ry = 0) {
  const g = group(p, x, 0, z, ry);
  box(w, 1.05, 0.7, mat(color), 0, 0.53, 0, g);
  box(w + 0.15, 0.09, 0.85, wood(), 0, 1.1, 0, g);
  if (sign) label(g, sign, Math.min(w * 0.8, 2.4), 0.4, 0, 0.6, 0.37);
}

export function computer(p: THREE.Object3D, x: number, y: number, z: number, ry = 0) {
  const g = group(p, x, y, z, ry);
  box(0.62, 0.4, 0.04, black(), 0, 0.34, 0, g);
  box(0.56, 0.34, 0.045, mat("#3aa0e8", 0.3, "#1a60b0", 0.7), 0, 0.34, 0, g);
  cyl(0.03, 0.03, 0.14, metal(), 0, 0.08, 0, g);
  box(0.24, 0.03, 0.18, metal(), 0, 0.02, 0, g);
  box(0.5, 0.025, 0.18, black(), 0, 0.02, 0.32, g);
}

export function blackboard(p: THREE.Object3D, x: number, y: number, z: number, text: string, white_ = false) {
  box(5.2, 2.0, 0.08, darkWood(), x, y, z, p);
  const t = canvasTex(1024, 384, (c, W, H) => {
    c.fillStyle = white_ ? "#f4f6f8" : "#1f4a36";
    c.fillRect(0, 0, W, H);
    c.fillStyle = white_ ? "#1a3a8a" : "#eef4ea";
    c.textAlign = "center";
    c.font = "bold 76px 'Comic Sans MS', cursive";
    c.fillText(text, W / 2, 100, W - 40);
    c.font = "56px 'Comic Sans MS', cursive";
    c.fillText("7 × 8 = 56     12 + 29 = 41", W / 2, 210);
    c.fillText("Jujur • Disiplin • Berani Bermimpi", W / 2, 310, W - 60);
  });
  const m = mesh(new THREE.PlaneGeometry(5.0, 1.82), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), x, y, z + 0.05, p, false);
  m.userData.keep = true;
}

export function plant(p: THREE.Object3D, x: number, z: number, s = 1) {
  cyl(0.22 * s, 0.16 * s, 0.4 * s, mat("#b05a30"), x, 0.2 * s, z, p, 10);
  for (let i = 0; i < 7; i++) sph(0.19 * s, mat(i % 2 ? "#2e7a3a" : "#3f9a48", 0.9), x + Math.sin(i * 2.4) * 0.16 * s, (0.6 + (i % 3) * 0.17) * s, z + Math.cos(i * 2.4) * 0.16 * s, p, 8);
}

export function tree(p: THREE.Object3D, x: number, z: number, s = 1, leaf = "#2f8a45") {
  cyl(0.14 * s, 0.22 * s, 1.5 * s, mat("#5a3a22"), x, 0.75 * s, z, p, 8);
  [[0, 2.1, 0, 0.85], [-0.55, 1.8, 0.1, 0.55], [0.55, 1.85, -0.1, 0.6], [0, 2.7, 0, 0.55]].forEach(([a, b, c, r]) =>
    sph(r * s, mat(leaf, 0.95), x + a * s, b * s, z + c * s, p, 10),
  );
}

export function deadTree(p: THREE.Object3D, x: number, z: number, s = 1) {
  const m = mat("#2a2026", 1);
  tube([[x, 0, z], [x + 0.1 * s, 1.4 * s, z], [x - 0.1 * s, 2.8 * s, z]], 0.12 * s, m, p);
  tube([[x, 1.5 * s, z], [x + 0.8 * s, 2.2 * s, z], [x + 1.0 * s, 2.9 * s, z + 0.1]], 0.05 * s, m, p);
  tube([[x, 2.0 * s, z], [x - 0.7 * s, 2.5 * s, z], [x - 1.2 * s, 2.5 * s, z + 0.1]], 0.04 * s, m, p);
}

export function palm(p: THREE.Object3D, x: number, z: number, s = 1) {
  tube([[x, 0, z], [x + 0.25 * s, 1.6 * s, z], [x + 0.1 * s, 3.2 * s, z]], 0.13 * s, mat("#8a6a40"), p);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283;
    tube([[x + 0.1 * s, 3.2 * s, z], [x + (0.1 + Math.cos(a) * 0.8) * s, 3.45 * s, z + Math.sin(a) * 0.8 * s], [x + (0.1 + Math.cos(a) * 1.5) * s, 2.8 * s, z + Math.sin(a) * 1.5 * s]], 0.09 * s, mat("#2e8a3a"), p);
  }
  [-0.15, 0.2].forEach((d) => sph(0.14 * s, mat("#6a4a20"), x + d * s, 3.05 * s, z + 0.1, p, 8));
}

export function streetLamp(p: THREE.Object3D, x: number, z: number, lit: boolean, classic = false) {
  cyl(0.06, 0.09, 3.6, classic ? black() : metal(), x, 1.8, z, p, 8);
  sph(0.18, mat("#fff4c8", 0.3, "#ffdc80", lit ? 2.2 : 0.2), x, 3.72, z, p, 12);
  if (classic) mesh(new THREE.ConeGeometry(0.28, 0.22, 6), black(), x, 3.98, z, p);
  if (lit) {
    const g = glow("#ffd880", 2.2, 0.55);
    g.position.set(x, 3.72, z);
    p.add(g);
  }
}

export function umbrellaStand(p: THREE.Object3D, x: number, z: number, a: string, b: string) {
  cyl(0.04, 0.04, 2.4, metal(), x, 1.2, z, p, 8);
  for (let i = 0; i < 8; i++) {
    const m = mat(i % 2 ? a : b, 0.7).clone();
    m.side = THREE.DoubleSide;
    mesh(new THREE.ConeGeometry(1.15, 0.45, 3, 1, true, (i * Math.PI) / 4, Math.PI / 4), m, x, 2.45, z, p);
  }
}

function wheel(p: THREE.Object3D, x: number, y: number, z: number, r: number) {
  const t = mesh(new THREE.TorusGeometry(r, r * 0.16, 8, 24), black(), x, y, z, p);
  void t;
  cyl(r * 0.18, r * 0.18, 0.1, metal(), x, y, z, p, 10).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) box(r * 1.8, 0.02, 0.02, metal(), x, y, z, p).rotation.z = (i * Math.PI) / 4;
}

/** pushcart used for ice, meatball soup and other street food */
export function cart(p: THREE.Object3D, x: number, z: number, kind: "es" | "bakso" | "makanan", ry = 0) {
  const g = group(p, x, 0, z, ry);
  const color = kind === "es" ? "#2a9ad8" : kind === "bakso" ? "#c8332a" : "#2e8a52";
  box(2.0, 0.65, 0.9, mat(color), 0, 0.85, 0, g);
  box(2.15, 0.08, 1.0, wood(), 0, 1.21, 0, g);
  label(g, kind === "es" ? "ES SEGAR" : kind === "bakso" ? "BAKSO URAT" : "JAJANAN", 1.6, 0.38, 0, 0.86, 0.46, "#fff8d8", color);
  wheel(g, -0.65, 0.4, 0.5, 0.36);
  wheel(g, 0.65, 0.4, 0.5, 0.36);
  [-0.95, 0.95].forEach((s) => box(0.06, 1.3, 0.06, darkWood(), s, 1.9, -0.35, g));
  box(2.3, 0.1, 1.1, mat(kind === "es" ? "#f4f8ff" : "#f2c82a"), 0, 2.58, -0.1, g);
  for (let i = 0; i < 9; i++) box(0.22, 0.2, 0.05, mat(i % 2 ? color : "#f8f4e8"), -0.96 + i * 0.24, 2.45, 0.46, g);
  tube([[-1.05, 1.0, -0.2], [-1.45, 1.15, -0.2], [-1.45, 1.15, 0.2], [-1.05, 1.0, 0.2]], 0.035, metal(), g);
  if (kind === "es") {
    ["#ff5a8a", "#ffb020", "#4ad060", "#9a50e0"].forEach((c, i) => {
      cyl(0.13, 0.13, 0.4, mat(c, 0.15, c, 0.25), -0.7 + i * 0.34, 1.46, -0.15, g);
      cyl(0.14, 0.14, 0.05, metal(), -0.7 + i * 0.34, 1.68, -0.15, g);
      cyl(0.07, 0.05, 0.18, mat(c, 0.2), -0.7 + i * 0.34, 1.34, 0.25, g);
    });
    box(0.45, 0.25, 0.4, mat("#cfeeff", 0.1), 0.72, 1.38, 0, g);
  } else if (kind === "bakso") {
    [-0.55, 0.15].forEach((s) => {
      cyl(0.29, 0.27, 0.4, metal(), s, 1.45, -0.1, g, 20);
      cyl(0.27, 0.27, 0.02, mat("#c89040", 0.2), s, 1.655, -0.1, g, 20);
      for (let i = 0; i < 6; i++) sph(0.07, mat("#9a7a66", 0.8), s + Math.sin(i * 1.05) * 0.15, 1.66, -0.1 + Math.cos(i * 1.05) * 0.15, g, 8);
    });
    for (let i = 0; i < 4; i++) cyl(0.13, 0.08, 0.1, white(), 0.55 + (i % 2) * 0.26, 1.3 + Math.floor(i / 2) * 0.1, 0.1, g);
  } else {
    for (let i = 0; i < 10; i++) sph(0.11, mat(["#e8a02a", "#c85a2a", "#e8d060"][i % 3]), -0.8 + i * 0.18, 1.36, (i % 2) * 0.2 - 0.1, g, 8);
  }
  return g;
}

export function tire(p: THREE.Object3D, x: number, y: number, z: number, flat = true) {
  const t = mesh(new THREE.TorusGeometry(0.34, 0.13, 10, 24), black(), x, y, z, p);
  if (flat) t.rotation.x = Math.PI / 2;
}

export function toolWall(p: THREE.Object3D, x: number, y: number, z: number) {
  box(3.4, 1.7, 0.06, mat("#c89048"), x, y, z, p);
  for (let i = 0; i < 9; i++) {
    const xx = x - 1.45 + i * 0.36;
    box(0.06, 0.55, 0.04, metal(), xx, y + 0.25, z + 0.06, p);
    mesh(new THREE.TorusGeometry(0.08, 0.03, 6, 14, 4.6), metal(), xx, y + 0.56, z + 0.06, p);
    box(0.08, 0.3, 0.05, mat(i % 2 ? "#d02a2a" : "#2a2a30"), xx, y - 0.42, z + 0.06, p);
    box(0.2, 0.09, 0.07, metal(), xx, y - 0.24, z + 0.06, p);
  }
}

export function machine(p: THREE.Object3D, x: number, z: number, s = 1) {
  const g = group(p, x, 0, z);
  g.scale.setScalar(s);
  box(1.6, 1.3, 1.0, mat("#3a7a8a", 0.5), 0, 0.65, 0, g);
  cyl(0.35, 0.35, 0.8, metal(), -0.3, 1.7, 0, g);
  cyl(0.1, 0.1, 1.4, metal(), 0.5, 1.9, 0, g);
  for (let i = 0; i < 4; i++) sph(0.06, mat(["#e03030", "#30d060", "#f0c020", "#3080f0"][i], 0.3, ["#e03030", "#30d060", "#f0c020", "#3080f0"][i], 1), -0.5 + i * 0.22, 1.05, 0.52, g, 8);
  const gear = mesh(new THREE.TorusGeometry(0.25, 0.09, 6, 10), mat("#f0b020", 0.4), 0.45, 0.6, 0.53, g);
  void gear;
}

export function crate(p: THREE.Object3D, x: number, y: number, z: number, s = 0.7, color = "#b07a3a") {
  box(s, s, s, mat(color), x, y + s / 2, z, p);
  box(s * 1.04, 0.07, s * 1.04, darkWood(), x, y + s * 0.82, z, p);
  box(s * 1.04, 0.07, s * 1.04, darkWood(), x, y + s * 0.18, z, p);
}

export function container(p: THREE.Object3D, x: number, y: number, z: number, color: string, ry = 0) {
  const g = group(p, x, y, z, ry);
  box(3.2, 1.35, 1.35, mat(color, 0.6), 0, 0.68, 0, g);
  for (let i = 0; i < 12; i++) box(0.07, 1.25, 1.4, mat(color, 0.4), -1.45 + i * 0.26, 0.68, 0, g);
}

export function produce(p: THREE.Object3D, x: number, z: number, color: string) {
  table(p, x, z, 1.7, 0.9, 0.8);
  box(1.6, 0.14, 0.8, darkWood(), x, 0.9, z, p);
  for (let i = 0; i < 28; i++) sph(0.11, mat(color, 0.6), x - 0.66 + (i % 7) * 0.22, 1.02 + (i > 20 ? 0.14 : 0), z - 0.27 + Math.floor((i % 21) / 7) * 0.26, p, 8);
}

export function bars(p: THREE.Object3D, x: number, z: number, w: number, h = 3.4) {
  for (let i = 0; i <= w / 0.28; i++) cyl(0.035, 0.035, h, metal(), x - w / 2 + i * 0.28, h / 2, z, p, 6);
  [0.15, h * 0.55, h - 0.1].forEach((y) => box(w, 0.1, 0.1, metal(), x, y, z, p));
}

export function chandelier(p: THREE.Object3D, x: number, y: number, z: number) {
  cyl(0.02, 0.02, 0.9, gold(), x, y + 0.5, z, p, 4);
  const t = mesh(new THREE.TorusGeometry(0.6, 0.035, 8, 32), gold(), x, y, z, p);
  t.rotation.x = Math.PI / 2;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.283;
    cyl(0.025, 0.025, 0.16, white(), x + Math.cos(a) * 0.6, y + 0.1, z + Math.sin(a) * 0.6, p, 6);
    sph(0.05, mat("#fff0b0", 0.2, "#ffd060", 2), x + Math.cos(a) * 0.6, y + 0.23, z + Math.sin(a) * 0.6, p, 6);
    sph(0.04, mat("#dff0ff", 0.05, "#90b0e0", 0.5), x + Math.cos(a) * 0.45, y - 0.2, z + Math.sin(a) * 0.45, p, 6);
  }
  const g = glow("#ffd080", 3, 0.35);
  g.position.set(x, y, z);
  p.add(g);
}

export function cobweb(p: THREE.Object3D, x: number, y: number, z: number, s = 1, ry = 0) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * (Math.PI / 2);
    pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * s, -Math.sin(a) * s, 0));
  }
  for (let r = 0.25; r <= 1; r += 0.25)
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * (Math.PI / 2), b = ((i + 1) / 5) * (Math.PI / 2);
      pts.push(new THREE.Vector3(Math.cos(a) * s * r, -Math.sin(a) * s * r, 0), new THREE.Vector3(Math.cos(b) * s * r, -Math.sin(b) * s * r, 0));
    }
  const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#d8d8e8", transparent: true, opacity: 0.55 }));
  l.position.set(x, y, z);
  l.rotation.y = ry;
  p.add(l);
}

export function trophy(p: THREE.Object3D, x: number, y: number, z: number) {
  cyl(0.12, 0.14, 0.1, darkWood(), x, y + 0.05, z, p);
  cyl(0.025, 0.025, 0.14, gold(), x, y + 0.17, z, p);
  cyl(0.15, 0.05, 0.22, gold(), x, y + 0.34, z, p);
}
