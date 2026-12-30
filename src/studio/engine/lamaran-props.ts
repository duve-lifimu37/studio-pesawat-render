import * as THREE from "three";
import { glowingTex, labelTex } from "./lamaran-textures";
import { ball, mesh, std } from "./lamaran-character";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type PropName = "ring" | "lapis" | "cake" | "glowing" | "phone" | "mic" | "helmet" | "helmetBlue" | "bloom";

export const rbox = (w: number, h: number, d: number, r: number, mat: THREE.Material, pos?: [number, number, number]) => {
  const m = mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat, pos);
  return m;
};

const gold = () => new THREE.MeshStandardMaterial({ color: "#e8b23e", roughness: 0.28, metalness: 0.55 });

export function glowingSet() {
  const g = new THREE.Group();
  const side = std("#d9aee0", 0.45);
  const front = std("#ffffff", 0.45, glowingTex());
  for (const x of [-0.14, 0.14]) {
    const m = mesh(new THREE.BoxGeometry(0.26, 0.38, 0.14), side, [x, 0.22, 0]);
    (m as THREE.Mesh).material = [side, side, side, side, front, side];
    g.add(m);
    g.add(mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 20), std("#c0345a"), [x * 0.4, 0.45, 0], [1.2, 0.75, 1]));
  }
  g.add(rbox(0.66, 0.07, 0.34, 0.025, gold()));
  return g;
}

export function makeProp(name: PropName): THREE.Object3D {
  const g = new THREE.Group();
  if (name === "ring") {
    g.add(rbox(0.22, 0.13, 0.14, 0.02, std("#8e1b33", 0.4)));
    g.add(mesh(new THREE.BoxGeometry(0.225, 0.012, 0.145), gold(), [0, 0.02, 0]));
  } else if (name === "lapis") {
    g.add(rbox(0.6, 0.22, 0.28, 0.02, std("#1c5a3a", 0.45)));
    const label = mesh(new THREE.PlaneGeometry(0.46, 0.17), std("#fff", 0.5, labelTex(256, 96, "#1c5a3a", "#f3d68a", ["LAPIS", "HARAPAN"], 34)), [0, 0, 0.142]);
    g.add(label);
    g.add(rbox(0.68, 0.05, 0.34, 0.02, gold(), [0, -0.13, 0]));
    for (const x of [-0.07, 0.07]) g.add(mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 20), gold(), [x, 0.16, 0]));
  } else if (name === "cake") {
    g.add(rbox(0.48, 0.1, 0.24, 0.02, std("#c3405a", 0.45), [0, -0.02, 0]));
    g.add(rbox(0.38, 0.09, 0.2, 0.02, std("#f6d9c6", 0.45), [0, 0.07, 0]));
    g.add(rbox(0.58, 0.05, 0.3, 0.02, gold(), [0, -0.09, 0]));
    for (const x of [-0.06, 0.06]) g.add(mesh(new THREE.TorusGeometry(0.055, 0.018, 8, 20), gold(), [x, 0.16, 0]));
  } else if (name === "glowing") {
    const s = glowingSet();
    s.position.y = -0.06;
    g.add(s);
  } else if (name === "phone") {
    g.add(rbox(0.19, 0.36, 0.035, 0.016, std("#17161c", 0.25)));
    for (const y of [0.13, 0.07]) g.add(ball(0.022, std("#9aa4b0", 0.15), [-0.05, y, -0.022], [1, 1, 0.4]));
    for (const y of [0.13, 0.07]) g.add(ball(0.022, std("#9aa4b0", 0.15), [0.05, y, 0.022], [1, 1, 0.3]));
  } else if (name === "mic") {
    g.add(mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.24, 14), std("#2b2b30", 0.35), [0, 0, 0]));
    g.add(ball(0.055, new THREE.MeshStandardMaterial({ color: "#c9ced6", roughness: 0.35, metalness: 0.7 }), [0, 0.15, 0]));
  } else if (name === "bloom") {
    const w = std("#fffdf4", 0.5);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      g.add(ball(0.045, w, [Math.cos(a) * 0.055, Math.sin(a) * 0.055, 0], [1.2, 0.75, 0.35], [0, 0, a]));
    }
    g.add(ball(0.028, std("#e9b73a"), [0, 0, 0.018]));
  } else if (name === "helmetBlue") {
    const blue = new THREE.MeshStandardMaterial({ color: "#5b86a8", roughness: 0.12, metalness: 0.15, side: THREE.DoubleSide });
    g.add(mesh(new THREE.SphereGeometry(0.29, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), blue));
  } else if (name === "helmet") {
    const red = new THREE.MeshStandardMaterial({ color: "#d81f26", roughness: 0.12, metalness: 0.15, side: THREE.DoubleSide });
    g.add(mesh(new THREE.SphereGeometry(0.33, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), red));
    g.add(mesh(new THREE.PlaneGeometry(0.34, 0.17), std("#fff", 0.3, labelTex(256, 128, "#d81f26", "#ffffff", ["PANTANG", "MUNDUR"], 48)), [0, 0.07, 0.335]));
    const strap = std("#17151a", 0.6);
    g.add(mesh(new THREE.TorusGeometry(0.22, 0.018, 8, 24, Math.PI), strap, [0, -0.08, 0.14], [1, 1, 1], [Math.PI, 0, 0]));
  }
  return g;
}
