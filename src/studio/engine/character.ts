import * as THREE from "three";
import type { Actor, Face, Kind } from "../original/character";
import { box, cyl, mat, mesh, rnd, sph, tube } from "../original/util";
import { HAIR_COLORS, SKINS, type Look, type Tool, type Hat } from "../catalog/looks";

export interface StudioActor extends Actor {
  elbows: THREE.Group[];
  knees: THREE.Group[];
  look: Look;
}

type V3 = [number, number, number];
const R = 0.4; // head radius
const UP = new THREE.Vector3(0, 1, 0);

const capsule = (r: number, len: number, m: THREE.Material, x: number, y: number, z: number, p: THREE.Object3D) =>
  mesh(new THREE.CapsuleGeometry(r, len, 4, 10), m, x, y, z, p);

// ---------- hair ----------
function addHair(head: THREE.Group, style: number, colorHex: string) {
  const hair = mat(colorHex, 0.7);
  const tie = mat("#e6b04a", 0.5);
  const r = rnd(style * 31 + 3);
  const cap = (theta = 1.25, tilt = -0.5, s = 1.05) => {
    const c = mesh(new THREE.SphereGeometry(R * s, 28, 14, 0, Math.PI * 2, 0, theta), hair, 0, 0, 0, head);
    c.rotation.x = tilt;
    return c;
  };
  const ball = (x: number, y: number, z: number, s: number) => sph(s, hair, x, y, z, head, 10);
  /** hair falling behind the head: an open half cylinder */
  const back = (len: number, rb = R * 1.1) => {
    const m = hair.clone();
    m.side = THREE.DoubleSide;
    mesh(new THREE.CylinderGeometry(R * 1.05, rb, len, 24, 1, true, Math.PI * 0.55, Math.PI * 0.9), m, 0, -len / 2 + 0.05, -0.02, head);
  };
  const fringe = (slant = 0, n = 7, len = 0.14) => {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - 0.5;
      const c = capsule(0.045, len + slant * u * 0.25, hair, u * 0.56, 0.27 - slant * u * 0.08, Math.cos(u * 1.6) * R * 0.95, head);
      c.rotation.set(-0.35, 0, slant * 0.6);
    }
  };
  const spikes = (n: number, len: number, maxTheta = 1.15) => {
    for (let i = 0; i < n; i++) {
      const th = r() * maxTheta, ph = r() * 6.28;
      const d = new THREE.Vector3(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)).applyAxisAngle(new THREE.Vector3(1, 0, 0), -0.45);
      const c = mesh(new THREE.ConeGeometry(0.07, len, 6), hair, d.x * R * 1.04, d.y * R * 1.04, d.z * R * 1.04, head);
      c.quaternion.setFromUnitVectors(UP, d.clone().add(new THREE.Vector3(r() - 0.5, -0.3, 0.3)).normalize());
    }
  };
  const curls = (n: number, s: number, spread = R * 1.02, minY = 0) => {
    for (let i = 0; i < n; i++) {
      // fibonacci points on the upper/back part of the head
      const y = 1 - (i / n) * 1.5, rad = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.399;
      const x = Math.sin(a) * rad, z = Math.cos(a) * rad;
      if (z > 0.55 && y < 0.62) continue;
      if (y < minY) continue;
      ball(x * spread, y * spread, z * spread, s);
    }
  };
  const chain = (pts: V3[], n: number, s0: number, s1: number) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), p = c.getPoint(u);
      ball(p.x, p.y, p.z, s0 + (s1 - s0) * u);
    }
  };
  const braid = (x: number, z: number, len: number) => {
    for (let i = 0; i < 9; i++) ball(x + (i % 2 ? 0.03 : -0.03), -0.12 - i * (len / 9), z, 0.095 - i * 0.005);
    ball(x, -0.14 - len, z, 0.04);
    sph(0.05, tie, x, -0.09 - len, z, head, 8);
  };

  switch (style) {
    case 0: cap(); spikes(14, 0.1, 0.7); break;
    case 1: cap(); { const s = ball(0.13, 0.33, 0.17, 0.2); s.scale.set(1.5, 0.6, 1); s.rotation.z = -0.3; } break;
    case 2: cap(); [-1, 1].forEach((k) => { const s = ball(k * 0.19, 0.3, 0.2, 0.18); s.scale.set(1.1, 0.65, 1); s.rotation.z = -k * 0.5; }); break;
    case 3: cap(1.3, -0.75, 1.07); { const s = ball(0, 0.3, -0.12, 0.32); s.scale.set(1.1, 0.7, 1.15); } break;
    case 4: cap(1.15, -0.45, 1.015); break;
    case 5: break; // botak
    case 6: cap(); spikes(60, 0.24); break;
    case 7: for (let i = 0; i < 11; i++) { const a = -0.6 + i * 0.25; const c = mesh(new THREE.ConeGeometry(0.075, 0.28, 6), hair, 0, Math.cos(a) * R * 1.12, -Math.sin(a) * R * 1.12, head); c.rotation.x = -a; } cap(1.0, -0.4, 1.01); break;
    case 8: cap(); curls(90, 0.075); break;
    case 9: curls(150, 0.14, R * 1.28, -0.3); cap(1.2); break;
    case 10: cap(); { const a = ball(0, 0.4, 0.2, 0.24); a.scale.set(1.2, 0.85, 1); ball(0, 0.47, 0.3, 0.13); } break;
    case 11: { const c = cap(1.2, -0.45, 1.01); c.material = mat(colorHex, 1); const s = ball(0.04, 0.37, 0.05, 0.26); s.scale.set(1.15, 0.65, 1.3); } break;
    case 12: cap(); fringe(0, 8); back(0.35); break;
    case 13: cap(); fringe(1, 7); back(0.3); break;
    case 14: cap(1.35); fringe(0, 7, 0.1); back(0.45, R * 1.2); [-1, 1].forEach((k) => chain([[k * 0.38, 0.1, 0.1], [k * 0.43, -0.2, 0.08], [k * 0.33, -0.34, 0.14]], 5, 0.11, 0.08)); break;
    case 15: cap(); curls(100, 0.095, R * 1.12, -0.6); [-1, 1].forEach((k) => chain([[k * 0.4, 0, 0.1], [k * 0.45, -0.32, 0.05]], 4, 0.12, 0.11)); break;
    case 16: cap(1.3); back(0.7); [-1, 1].forEach((k) => capsule(0.07, 0.45, hair, k * 0.4, -0.2, 0.05, head)); break;
    case 17: cap(1.3); back(1.15, R * 1.2); [-1, 1].forEach((k) => capsule(0.07, 0.8, hair, k * 0.41, -0.35, 0.02, head)); break;
    case 18: cap(1.3); back(0.85); [-1, 0, 1].forEach((k) => chain([[k * 0.36, 0, k ? -0.05 : -0.42], [k * 0.47, -0.3, k ? -0.12 : -0.5], [k * 0.36, -0.55, k ? -0.05 : -0.42], [k * 0.46, -0.85, k ? -0.12 : -0.5]], 13, 0.13, 0.08)); break;
    case 19: cap(1.3); curls(80, 0.11, R * 1.1); for (let i = 0; i < 70; i++) { const a = Math.PI * 0.45 + r() * Math.PI * 1.1; ball(Math.sin(a) * (0.4 + r() * 0.14), -r() * 0.8, Math.cos(a) * 0.42, 0.11); } break;
    case 20: cap(1.3); fringe(1, 6); chain([[0, 0.3, -0.36], [0, 0.42, -0.6], [0, 0.05, -0.68], [0, -0.45, -0.58]], 14, 0.15, 0.05); sph(0.08, tie, 0, 0.32, -0.4, head, 8); break;
    case 21: cap(1.35); fringe(0.6, 6); chain([[0, -0.18, -0.38], [0, -0.5, -0.46], [0, -0.85, -0.38]], 10, 0.15, 0.05); sph(0.08, tie, 0, -0.17, -0.4, head, 8); break;
    case 22: cap(1.3); fringe(-1, 6); chain([[0.36, 0.2, -0.12], [0.58, 0.05, -0.05], [0.54, -0.4, 0.05], [0.45, -0.65, 0.1]], 13, 0.14, 0.05); sph(0.08, tie, 0.4, 0.19, -0.1, head, 8); break;
    case 23: cap(1.3); fringe(0, 7); [-1, 1].forEach((k) => { chain([[k * 0.38, 0.12, -0.1], [k * 0.56, -0.05, -0.08], [k * 0.52, -0.55, -0.04]], 10, 0.14, 0.05); sph(0.07, tie, k * 0.41, 0.1, -0.1, head, 8); }); break;
    case 24: cap(1.3); fringe(0.8, 6); braid(0.28, -0.32, 0.75); break;
    case 25: cap(1.3); fringe(0, 7); braid(-0.4, -0.06, 0.65); braid(0.4, -0.06, 0.65); break;
    case 26: cap(); fringe(0.7, 6); ball(0, 0.53, -0.06, 0.19); { const t = mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 20), tie, 0, 0.42, -0.05, head); t.rotation.x = Math.PI / 2; } break;
    case 27: cap(); fringe(0, 7); [-1, 1].forEach((k) => { ball(k * 0.34, 0.4, -0.04, 0.17); sph(0.05, tie, k * 0.3, 0.3, 0.06, head, 8); }); break;
    case 28: cap(1.35); fringe(-0.7, 6); ball(0, -0.22, -0.44, 0.22); break;
    case 29: cap(1.2); for (let i = 0; i < 30; i++) { const a = Math.PI * 0.4 + (i / 30) * Math.PI * 1.2, x = Math.sin(a), z = Math.cos(a); tube([[x * 0.22, 0.38, z * 0.22], [x * 0.47, 0.12, z * 0.47], [x * (0.48 + r() * 0.08), -0.25 - r() * 0.35, z * 0.48]], 0.038, hair, head, 8); } break;
    case 30: cap(); spikes(45, 0.3, 1.5); fringe(1, 5, 0.2); break;
    case 31: cap(1.2); spikes(16, 0.18, 0.8); back(0.6, R * 0.9); break;
    case 32: cap(1.45, -0.3, 1.12); fringe(0, 9, 0.1); break;
    case 33: cap(1.35); back(0.55, R * 1.15); [-1, 1].forEach((k) => chain([[k * 0.2, 0.38, 0.2], [k * 0.42, 0.1, 0.15], [k * 0.42, -0.35, 0.05]], 8, 0.1, 0.08)); break;
    case 34: cap(1.2); ball(0, 0.48, -0.14, 0.13); sph(0.06, mat("#b02020"), 0, 0.43, -0.12, head, 8); { const c = mesh(new THREE.ConeGeometry(0.07, 0.3, 8), hair, 0, 0.62, -0.26, head); c.rotation.x = -0.9; } break;
    case 35: cap(1.15, -0.35, 1.06); fringe(1, 9, 0.09); spikes(10, 0.12, 0.6); break;
    case 36: cap(1.3); fringe(0, 9, 0.13); back(1.0); [-1, 1].forEach((k) => box(0.13, 0.42, 0.14, hair, k * 0.39, -0.12, 0.16, head)); break;
    case 37: case 38: case 39: {
      // hijab: hood around the face plus a drape whose length depends on the style
      const cloth = mat(colorHex, 0.85).clone();
      cloth.side = THREE.DoubleSide;
      const hood = mesh(new THREE.SphereGeometry(R * 1.13, 32, 20, Math.PI * 0.5 + 1.0, Math.PI * 2 - 2.0), cloth, 0, 0.01, -0.01, head);
      void hood;
      mesh(new THREE.SphereGeometry(R * 1.14, 32, 10, 0, Math.PI * 2, 0, 0.95), cloth, 0, 0.01, -0.01, head).rotation.x = -0.12;
      const chin = mesh(new THREE.TorusGeometry(R * 0.88, 0.075, 10, 32), cloth, 0, -0.03, R * 0.6, head);
      chin.scale.y = 1.08;
      const len = style === 37 ? 0.34 : style === 38 ? 0.65 : 1.05;
      mesh(new THREE.CylinderGeometry(R * 0.82, R * (1.2 + len * 0.45), len, 28, 1, true), cloth, 0, -0.3 - len / 2, -0.04, head);
      if (style === 37) { const tip = mesh(new THREE.ConeGeometry(0.16, 0.34, 4), cloth, 0.05, -0.55, 0.42, head); tip.rotation.x = Math.PI - 0.2; }
      sph(0.035, tie, 0, -0.4, R * 0.92, head, 8);
      break;
    }
  }
}

// ---------- hats ----------
function addHat(head: THREE.Group, hat: Hat, top: string) {
  const g = new THREE.Group();
  head.add(g);
  const dome = (color: string, s = 1.14, theta = 1.25, rough = 0.6) => {
    const d = mesh(new THREE.SphereGeometry(R * s, 28, 12, 0, Math.PI * 2, 0, theta), mat(color, rough), 0, 0.03, 0, g);
    d.rotation.x = -0.2;
    return d;
  };
  const disc = (color: string, r: number, h: number, y: number, z = 0, rt = r) => cyl(rt, r, h, mat(color, 0.6), 0, y, z, g, 28);
  const visor = (color: string) => {
    const v = disc(color, 0.27, 0.035, 0.27, 0.36);
    v.scale.z = 0.7;
    v.rotation.x = 0.1;
  };
  switch (hat) {
    case "polisi": disc("#1c2440", 0.4, 0.16, 0.36, 0, 0.47); disc("#1c2440", 0.47, 0.06, 0.47); disc("#d8b040", 0.41, 0.04, 0.3); visor("#101018"); sph(0.05, mat("#e8c040", 0.3, undefined, 1, 0.8), 0, 0.39, 0.43, g, 8); break;
    case "baret": { const b = disc("#8a1a1a", 0.43, 0.12, 0.37); b.rotation.z = 0.2; sph(0.06, mat("#e8c040", 0.3), 0.18, 0.4, 0.34, g, 8); } break;
    case "proyek": dome("#f2c01a"); disc("#f2c01a", 0.52, 0.04, 0.22); box(0.08, 0.08, 0.7, mat("#f2c01a"), 0, 0.49, -0.04, g); break;
    case "koki": disc("#fafaf6", 0.34, 0.3, 0.48); [-0.2, 0, 0.2].forEach((x) => sph(0.21, mat("#fafaf6"), x, 0.68 + (x ? 0 : 0.06), 0, g, 14)); break;
    case "perawat": box(0.46, 0.18, 0.2, mat("#fafaf8"), 0, 0.43, 0.12, g); box(0.12, 0.035, 0.02, mat("#d81e2a"), 0, 0.44, 0.23, g); box(0.035, 0.12, 0.02, mat("#d81e2a"), 0, 0.44, 0.23, g); break;
    case "peci": disc("#141216", 0.35, 0.24, 0.42, -0.02, 0.33); break;
    case "caping": mesh(new THREE.ConeGeometry(0.85, 0.36, 28), mat("#d0a850", 0.9), 0, 0.5, 0, g); break;
    case "koboi": disc("#8a5428", 0.72, 0.05, 0.32); disc("#8a5428", 0.4, 0.34, 0.5, 0, 0.3); disc("#3d2210", 0.41, 0.07, 0.37); break;
    case "pemadam": dome("#c81e1a", 1.17, 1.3, 0.35); disc("#c81e1a", 0.55, 0.05, 0.16, -0.08); box(0.14, 0.2, 0.05, mat("#f2c01a"), 0, 0.33, 0.44, g); break;
    case "pilot": disc("#f4f4f0", 0.4, 0.14, 0.38, 0, 0.45); disc("#18243c", 0.41, 0.07, 0.3); visor("#101018"); box(0.2, 0.05, 0.02, mat("#e8c040", 0.3), 0, 0.4, 0.44, g); break;
    case "astronot": {
      const glass = new THREE.MeshStandardMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.4 });
      mesh(new THREE.SphereGeometry(0.6, 28, 20), glass, 0, 0, 0.02, g, false);
      const ring = mesh(new THREE.TorusGeometry(0.34, 0.08, 10, 28), mat("#dfe2ea", 0.4), 0, -0.47, 0, g);
      ring.rotation.x = Math.PI / 2;
      break;
    }
    case "bisbol": dome(top, 1.13, 1.1); visor(top); sph(0.035, mat("#fff"), 0, 0.49, -0.1, g, 8); break;
    case "pelaut": disc("#f4f4f0", 0.36, 0.17, 0.43, 0, 0.42); disc("#1e2e6a", 0.37, 0.05, 0.34); break;
    case "toga": dome("#17151c", 1.1, 0.9); box(0.75, 0.05, 0.75, mat("#17151c"), 0, 0.48, 0, g); tube([[0, 0.52, 0], [0.34, 0.52, 0.3], [0.38, 0.2, 0.33]], 0.015, mat("#f2c01a"), g); break;
    case "mahkota": { const gold = mat("#f2c438", 0.25, "#7a5a00", 0.3, 0.8); cyl(0.3, 0.3, 0.14, gold, 0, 0.44, 0, g, 20); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; mesh(new THREE.ConeGeometry(0.06, 0.18, 8), gold, Math.sin(a) * 0.27, 0.59, Math.cos(a) * 0.27, g); sph(0.035, mat(i % 2 ? "#d01e3a" : "#1e60d0", 0.2), Math.sin(a) * 0.31, 0.45, Math.cos(a) * 0.31, g, 8); } } break;
    case "balap": dome(top, 1.2, 1.45, 0.25); { const v = mesh(new THREE.TorusGeometry(R * 1.17, 0.05, 8, 40), mat("#e8efe8", 0.3), 0, 0.17, -0.05, g); v.rotation.x = Math.PI / 2 - 0.2; } break;
    case "blangkon": dome("#4a2a14", 1.11, 1.15, 0.9); sph(0.12, mat("#4a2a14"), 0, 0.02, -0.47, g, 10); { const b = mesh(new THREE.TorusGeometry(R * 1.04, 0.05, 8, 40), mat("#c89838"), 0, 0.25, -0.03, g); b.rotation.x = Math.PI / 2 - 0.2; } break;
    case "sorban": for (let i = 0; i < 3; i++) { const t = mesh(new THREE.TorusGeometry(0.33 - i * 0.07, 0.1, 10, 28), mat("#f4f0e4"), 0, 0.3 + i * 0.1, -0.02, g); t.rotation.x = Math.PI / 2 - 0.1 + (i % 2) * 0.12; } break;
    case "ninja": dome("#111118", 1.12, 1.35); { const m = mesh(new THREE.CylinderGeometry(R * 1.04, R * 0.9, 0.24, 28, 1, true), mat("#111118"), 0, -0.22, 0, g); m.material = (mat("#111118") as THREE.MeshStandardMaterial).clone(); (m.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide; } break;
    case "penyihir": disc("#24144a", 0.68, 0.04, 0.32); mesh(new THREE.ConeGeometry(0.38, 0.8, 24), mat("#24144a"), 0, 0.72, -0.02, g); disc("#f2c01a", 0.37, 0.06, 0.38); break;
    case "jerami": disc("#d9b566", 0.66, 0.05, 0.33); disc("#d9b566", 0.38, 0.24, 0.45, 0, 0.32); disc("#b0302a", 0.39, 0.06, 0.37); break;
  }
}

// ---------- hand-held objects ----------
export function makeTool(tool: Tool) {
  const g = new THREE.Group();
  const metal = mat("#b8c0cc", 0.3, undefined, 1, 0.7), wood = mat("#8a5a2a"), black = mat("#18181c", 0.5), white = mat("#f4f4f0");
  switch (tool) {
    case "stetoskop": { const t = mesh(new THREE.TorusGeometry(0.07, 0.014, 6, 20), black, 0, 0, 0, g); void t; sph(0.05, metal, 0, -0.1, 0, g, 10); } break;
    case "buku": box(0.24, 0.3, 0.07, mat("#b0302a"), 0, 0, 0.05, g); box(0.22, 0.28, 0.072, white, 0.02, 0, 0.05, g); break;
    case "kapur": box(0.04, 0.16, 0.04, white, 0, 0.04, 0.03, g); break;
    case "tongkat": cyl(0.025, 0.03, 0.8, black, 0, -0.15, 0.03, g); break;
    case "borgol": [-0.07, 0.07].forEach((x) => mesh(new THREE.TorusGeometry(0.065, 0.014, 6, 20), metal, x, -0.05, 0.03, g)); break;
    case "palu": cyl(0.022, 0.022, 0.4, wood, 0, 0.08, 0.03, g); box(0.2, 0.09, 0.09, metal, 0, 0.3, 0.03, g); break;
    case "kunci": box(0.05, 0.36, 0.03, metal, 0, 0.08, 0.04, g); mesh(new THREE.TorusGeometry(0.065, 0.025, 6, 16, 4.6), metal, 0, 0.3, 0.04, g); break;
    case "sapu": cyl(0.022, 0.022, 1.3, wood, 0, -0.15, 0.05, g); mesh(new THREE.ConeGeometry(0.17, 0.35, 10), mat("#c8a040"), 0, -0.82, 0.05, g); break;
    case "spatula": cyl(0.018, 0.018, 0.32, wood, 0, 0.06, 0.06, g); box(0.13, 0.15, 0.015, metal, 0, 0.28, 0.06, g); break;
    case "kamera": box(0.28, 0.18, 0.12, black, 0, 0.02, 0.1, g); cyl(0.065, 0.065, 0.1, metal, 0, 0.02, 0.2, g).rotation.x = Math.PI / 2; break;
    case "mikrofon": cyl(0.025, 0.035, 0.2, black, 0, 0.06, 0.05, g); sph(0.065, metal, 0, 0.2, 0.05, g, 10); break;
    case "laptop": box(0.36, 0.02, 0.26, metal, 0, 0, 0.14, g); { const s = box(0.36, 0.25, 0.02, black, 0, 0.12, 0.27, g); s.rotation.x = 0.2; } break;
    case "gitar": { const b = sph(0.2, wood, -0.2, -0.05, 0.14, g, 16); b.scale.z = 0.35; const n = box(0.55, 0.05, 0.04, mat("#3a2210"), 0.16, 0.08, 0.14, g); n.rotation.z = 0.35; sph(0.06, black, -0.2, -0.05, 0.2, g, 10).scale.z = 0.2; } break;
    case "bola": sph(0.16, white, 0, -0.04, 0.1, g, 16); for (let i = 0; i < 6; i++) sph(0.045, black, Math.sin(i * 1.05) * 0.14, -0.04 + Math.cos(i * 1.05) * 0.14, 0.14, g, 6); break;
    case "pancing": tube([[0, -0.2, 0], [0.2, 0.5, 0.2], [0.5, 1.0, 0.45]], 0.015, wood, g); cyl(0.004, 0.004, 0.9, white, 0.5, 0.55, 0.45, g, 4); break;
    case "cangkul": cyl(0.025, 0.025, 1.1, wood, 0, 0.0, 0.05, g); box(0.26, 0.2, 0.04, metal, 0, 0.56, 0.12, g).rotation.x = 0.7; break;
    case "koper": box(0.42, 0.3, 0.13, mat("#4a2a14"), 0, -0.22, 0, g); box(0.16, 0.05, 0.05, black, 0, -0.05, 0, g); break;
    case "selang": tube([[0, 0, 0], [0.05, 0, 0.3], [0, -0.5, 0.2], [-0.3, -0.7, 0]], 0.04, mat("#c8a838"), g); cyl(0.03, 0.06, 0.2, metal, 0, 0, 0.12, g).rotation.x = Math.PI / 2; break;
    case "gunting": [-1, 1].forEach((s) => { const b = box(0.03, 0.24, 0.015, metal, 0, 0.08, 0.05, g); b.rotation.z = s * 0.3; mesh(new THREE.TorusGeometry(0.04, 0.012, 6, 14), black, s * 0.05, -0.07, 0.05, g); }); break;
    case "kuas": cyl(0.015, 0.015, 0.36, wood, 0, 0.08, 0.05, g); sph(0.04, mat("#e0302a"), 0, 0.28, 0.05, g, 8).scale.y = 1.8; break;
    case "suntik": cyl(0.035, 0.035, 0.2, mat("#cfe8ff", 0.1), 0, 0.04, 0.05, g); cyl(0.004, 0.004, 0.14, metal, 0, 0.2, 0.05, g, 4); break;
    case "nampan": cyl(0.27, 0.27, 0.025, metal, 0, 0.03, 0.14, g); [-0.1, 0.1].forEach((x) => { cyl(0.065, 0.05, 0.14, mat(x < 0 ? "#e8702a" : "#7a3a1a", 0.3), x, 0.11, 0.14, g); }); break;
    case "teropong": [-0.05, 0.05].forEach((x) => cyl(0.045, 0.055, 0.2, black, x, 0.03, 0.1, g).rotation.x = Math.PI / 2); break;
    case "senter": cyl(0.05, 0.035, 0.24, black, 0, 0, 0.12, g).rotation.x = Math.PI / 2; sph(0.04, mat("#fff6c0", 0.2, "#ffe870", 2), 0, 0, 0.25, g, 8); break;
    case "uang": for (let i = 0; i < 4; i++) box(0.22, 0.012, 0.12, mat(i % 2 ? "#c83a4a" : "#3a7ad0"), i * 0.012, i * 0.016, 0.08, g).rotation.y = i * 0.12; break;
    case "kantong": sph(0.19, mat("#8a6a3a", 0.95), 0, -0.16, 0.02, g, 14); cyl(0.06, 0.1, 0.1, mat("#8a6a3a"), 0, 0.02, 0.02, g); break;
    case "peta": box(0.4, 0.28, 0.01, mat("#e8d4a0"), 0, 0.05, 0.12, g); tube([[-0.12, -0.02, 0.13], [0, 0.1, 0.13], [0.12, 0.05, 0.13]], 0.008, mat("#c02020"), g, 8); break;
    case "pedang": box(0.06, 0.75, 0.02, metal, 0, 0.46, 0.04, g); box(0.24, 0.05, 0.05, mat("#c8a030"), 0, 0.08, 0.04, g); cyl(0.028, 0.028, 0.16, black, 0, -0.02, 0.04, g); break;
    case "tablet": box(0.26, 0.34, 0.025, black, 0, 0.04, 0.1, g); box(0.22, 0.29, 0.027, mat("#4ab0f0", 0.2, "#1a6ac0", 0.6), 0, 0.04, 0.1, g); break;
  }
  return g;
}

export function makeStudioActor(look: Look): StudioActor {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const parts: Record<string, THREE.Object3D> = {};
  const skin = mat(SKINS[look.skin % SKINS.length][1], 0.62);
  const top = mat(look.top, 0.72);
  const bot = mat(look.bottom, 0.78);
  const dark = mat("#1a120e", 0.5);
  const white = mat("#ffffff", 0.35, "#666666", 0.35);
  const gold = mat("#e8c040", 0.3, undefined, 1, 0.7);
  const o = look.outfit;
  const female = look.gender === "wanita";
  const skirted = o === "dress" || o === "gamis" || (female && o === "seragam");
  const bare = o === "olahraga";

  // ---------- legs ----------
  const knees: THREE.Group[] = [];
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group();
    hip.position.set(s * 0.14, 1.0, 0);
    body.add(hip);
    capsule(0.1, 0.32, o === "gamis" ? mat(look.bottom) : bot, 0, -0.23, 0, hip);
    const knee = new THREE.Group();
    knee.position.y = -0.46;
    hip.add(knee);
    knees.push(knee);
    capsule(0.085, 0.3, bare ? skin : bot, 0, -0.2, 0, knee);
    const boots = o === "zirah" || o === "astronot" || look.hat === "pemadam";
    const shoe = sph(0.12, mat(o === "astronot" ? "#c8ccd6" : o === "olahraga" ? "#f4f4f0" : "#221814", 0.4), 0, -0.45, 0.06, knee, 14);
    shoe.scale.set(0.95, boots ? 0.95 : 0.65, 1.45);
    return hip;
  });

  // ---------- torso ----------
  const lathe = (pts: [number, number][], m: THREE.Material, parent: THREE.Object3D = body) => {
    const t = mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 24), m, 0, 0, 0, parent);
    t.scale.z = 0.74;
    return t;
  };
  const w = female ? 0.9 : 1;
  lathe([[0, 0.93], [0.27 * w, 0.95], [0.27 * w, 1.1], [0.24 * w, 1.24], [0.31 * w, 1.46], [0.32 * w, 1.6], [0.22, 1.7], [0.09, 1.74], [0, 1.74]], top);
  cyl(0.265 * w, 0.27 * w, 0.14, bot, 0, 1.0, 0, body, 24).scale.z = 0.76;
  cyl(0.095, 0.1, 0.14, skin, 0, 1.76, 0, body, 12);
  const front = (ww: number, h: number, m: THREE.Material, y: number, x = 0, z = 0.235) => box(ww, h, 0.025, m, x, y, z, body);
  const buttons = (m: THREE.Material, x = 0) => {
    for (let i = 0; i < 4; i++) sph(0.022, m, x, 1.56 - i * 0.13, 0.245 - (i > 1 ? 0.035 : 0), body, 8);
  };
  const skirt = (y0: number, rb: number) => {
    const s = mesh(new THREE.CylinderGeometry(0.26, rb, 1.12 - y0, 28, 1, true), (o === "gamis" || o === "jubah" ? top : bot).clone(), 0, (1.12 + y0) / 2, 0, body);
    (s.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
    s.scale.z = 0.82;
  };
  if (o === "dress") skirt(0.45, 0.52);
  else if (o === "gamis") skirt(0.12, 0.46);
  else if (skirted) skirt(0.55, 0.36);

  if (o === "kemeja" || o === "seragam") {
    [-1, 1].forEach((s) => {
      const c = front(0.13, 0.07, white, 1.66, s * 0.08, 0.215);
      c.rotation.set(-0.35, 0, -s * 0.5);
    });
    buttons(o === "seragam" ? gold : white);
    cyl(0.275 * w, 0.275 * w, 0.06, dark, 0, 1.06, 0, body, 24).scale.z = 0.78;
    if (o === "seragam") {
      [-1, 1].forEach((s) => {
        box(0.2, 0.04, 0.14, mat(look.bottom), s * 0.25, 1.69, 0, body);
        front(0.12, 0.1, mat(look.top, 0.9), 1.44, s * 0.15, 0.24);
      });
      sph(0.035, gold, -0.15, 1.52, 0.26, body, 8);
      if (look.gender === "anak") front(0.07, 0.22, bot, 1.52, 0, 0.255);
    }
  } else if (o === "jas") {
    front(0.17, 0.4, white, 1.51, 0, 0.228);
    front(0.06, 0.32, mat("#a81e2a"), 1.47, 0, 0.247);
    [-1, 1].forEach((s) => (front(0.08, 0.4, mat(look.top, 0.5), 1.49, s * 0.11, 0.25).rotation.z = -s * 0.22));
    buttons(dark, 0.0);
  } else if (o === "kaos") {
    const n = mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 24), mat(look.bottom), 0, 1.73, 0, body);
    n.rotation.x = Math.PI / 2;
  } else if (o === "jubah") {
    skirt(0.35, 0.44);
    front(0.14, 0.62, white, 1.4, 0, 0.228);
    [-1, 1].forEach((s) => front(0.1, 0.75, top, 1.32, s * 0.14, 0.245));
  } else if (o === "overall") {
    front(0.32, 0.3, bot, 1.3, 0, 0.235);
    [-1, 1].forEach((s) => (front(0.06, 0.34, bot, 1.57, s * 0.13, 0.23).rotation.x = -0.2));
    buttons(gold);
  } else if (o === "rompi") {
    const v = mat(look.top, 0.6, look.top, 0.12);
    [-1, 1].forEach((s) => front(0.17, 0.52, v, 1.38, s * 0.16, 0.245));
    front(0.52, 0.05, mat("#e8efe8", 0.3, "#aaaaaa", 0.6), 1.3, 0, 0.262);
    front(0.12, 0.5, white, 1.42, 0, 0.228);
  } else if (o === "apron") {
    front(0.34, 0.34, white, 1.34, 0, 0.245);
    box(0.46, 0.55, 0.03, white, 0, 0.9, 0.27, body);
    front(0.5, 0.05, mat(look.bottom), 1.17, 0, 0.27);
  } else if (o === "zirah") {
    const steel = mat(look.top, 0.25, undefined, 1, 0.75);
    lathe([[0.29, 1.08], [0.34, 1.42], [0.35, 1.6], [0.2, 1.71]], steel).scale.z = 0.8;
    [-1, 1].forEach((s) => sph(0.15, steel, s * 0.36, 1.64, 0, body, 14));
    sph(0.07, gold, 0, 1.45, 0.29, body, 10);
    box(0.4, 0.4, 0.04, bot, 0, 0.86, 0.22, body);
  } else if (o === "astronot") {
    lathe([[0, 0.92], [0.33, 0.98], [0.33, 1.2], [0.38, 1.5], [0.33, 1.68], [0.1, 1.76]], top);
    front(0.28, 0.2, mat("#8a909c", 0.4), 1.4, 0, 0.29);
    ["#e0302a", "#30c060", "#3080e0"].forEach((c, i) => sph(0.025, mat(c, 0.3, c, 0.8), -0.07 + i * 0.07, 1.4, 0.31, body, 8));
    box(0.46, 0.6, 0.24, mat("#c8ccd6"), 0, 1.42, -0.32, body);
  } else if (o === "olahraga") {
    front(0.2, 0.2, white, 1.44, 0, 0.245);
    front(0.1, 0.12, top, 1.44, 0, 0.258);
    [-1, 1].forEach((s) => box(0.03, 0.55, 0.05, white, s * 0.3 * w, 1.34, 0.02, body));
  }

  // ---------- arms ----------
  const elbows: THREE.Group[] = [];
  const longSleeve = ["jas", "jubah", "gamis", "astronot", "seragam", "overall", "zirah"].includes(o) || look.hairStyle >= 37;
  const sleeve = o === "rompi" || o === "apron" ? mat(look.bottom, 0.8) : top;
  const arms = [-1, 1].map((s) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.37 * w, 1.6, 0);
    body.add(shoulder);
    capsule(0.085, 0.22, sleeve, s * 0.02, -0.17, 0, shoulder);
    const elbow = new THREE.Group();
    elbow.position.set(s * 0.03, -0.34, 0);
    shoulder.add(elbow);
    elbows.push(elbow);
    capsule(0.07, 0.22, longSleeve ? sleeve : skin, 0, -0.15, 0, elbow);
    sph(0.085, o === "astronot" ? mat("#c8ccd6") : skin, 0, -0.36, 0, elbow, 12);
    return shoulder;
  });
  if (look.tool !== "none") {
    const t = makeTool(look.tool);
    t.position.set(0, -0.38, 0.04);
    elbows[1].add(t);
    parts.tool = t;
    elbows[1].rotation.x = -0.7;
  }

  // ---------- head ----------
  const head = new THREE.Group();
  head.position.y = 2.12;
  body.add(head);
  sph(R, skin, 0, 0, 0, head, 36);
  [-1, 1].forEach((s) => sph(0.08, skin, s * (R - 0.01), -0.03, 0, head, 12).scale.set(0.6, 1, 0.8));
  sph(0.045, skin, 0, -0.06, R + 0.005, head, 10);
  [-1, 1].forEach((s) => {
    const b = sph(0.055, mat("#e88a80", 0.9), s * 0.22, -0.11, R * 0.86, head, 8);
    b.scale.set(1, 0.6, 0.3);
  });

  const faces = {} as Record<Face, THREE.Group>;
  const fg = (n: Face) => {
    const g = new THREE.Group();
    head.add(g);
    faces[n] = g;
    return g;
  };
  const iris = mat(["#3a1e10", "#1a1210", "#2a4a2a", "#1a2a5a"][look.skin % 4], 0.25);
  const line = (g: THREE.Group, pts: V3[], r = 0.013, m: THREE.Material = dark) => tube(pts, r, m, g, 10);
  const eyes = (g: THREE.Group, s = 1) => {
    [-1, 1].forEach((k) => {
      const e = sph(0.085 * s, white, k * 0.14, 0.04, R - 0.035, g, 16);
      e.scale.set(1, 1.15, 0.5);
      sph(0.048, iris, k * 0.135, 0.035, R + 0.004, g, 12).scale.z = 0.4;
      sph(0.016, white, k * 0.118, 0.058, R + 0.022, g, 6);
      if (female) line(g, [[k * 0.07, 0.13, R], [k * 0.16, 0.145, R - 0.01], [k * 0.24, 0.11, R - 0.06]], 0.012);
    });
  };
  const brows = (g: THREE.Group, inner: number, outer: number) =>
    [-1, 1].forEach((k) => line(g, [[k * 0.06, inner, R - 0.01], [k * 0.23, outer, R - 0.05]], 0.016));
  const lips = mat(female ? "#c23a4a" : "#7a3228", 0.5);
  const smile = (g: THREE.Group) => line(g, [[-0.08, -0.165, R - 0.025], [0, -0.2, R - 0.022], [0.08, -0.165, R - 0.025]], 0.016, lips);
  const mouth = (g: THREE.Group, sx: number, sy: number) => {
    const m = sph(0.072, mat("#4a0f0c"), 0, -0.19, R - 0.04, g, 14);
    m.scale.set(sx, sy, 0.45);
  };
  eyes(fg("normal")); brows(faces.normal, 0.19, 0.185); smile(faces.normal);
  eyes(fg("talk")); brows(faces.talk, 0.2, 0.19); mouth(faces.talk, 1, 0.7);
  eyes(fg("wow"), 1.15); brows(faces.wow, 0.25, 0.22); mouth(faces.wow, 0.75, 1.1);
  const happy = fg("happy");
  [-1, 1].forEach((k) => line(happy, [[k * 0.07, 0.02, R], [k * 0.14, 0.08, R + 0.005], [k * 0.21, 0.02, R - 0.025]], 0.018));
  brows(happy, 0.19, 0.18); mouth(happy, 1.3, 0.75);
  const squint = fg("squint");
  [-1, 1].forEach((k) => line(squint, [[k * 0.22, 0.09, R - 0.03], [k * 0.08, 0.03, R + 0.008], [k * 0.22, -0.02, R - 0.03]], 0.018));
  brows(squint, 0.19, 0.14); smile(squint);
  eyes(fg("angry")); brows(faces.angry, 0.11, 0.21);
  line(faces.angry, [[-0.08, -0.2, R - 0.03], [0, -0.17, R - 0.015], [0.08, -0.2, R - 0.03]], 0.016, lips);

  const hairHex = HAIR_COLORS[look.hairColor % HAIR_COLORS.length][1];
  const hairGroup = new THREE.Group();
  head.add(hairGroup);
  const covered = ["astronot", "ninja"].includes(look.hat);
  if (!covered) {
    // tall styles would poke through a hat, so fall back to a low one
    const tall = [6, 7, 9, 10, 26, 27, 34];
    addHair(hairGroup, look.hat !== "none" && tall.includes(look.hairStyle) ? 0 : look.hairStyle, hairHex);
  }
  if (look.hat !== "none" && look.hairStyle < 37) addHat(head, look.hat, look.top);
  if (look.hat !== "none" && look.hairStyle >= 37 && ["polisi", "perawat", "proyek", "bisbol", "toga", "pilot"].includes(look.hat)) {
    const holder = new THREE.Group();
    holder.position.y = 0.06;
    head.add(holder);
    addHat(holder, look.hat, look.top);
  }

  const group = (name: string, p: THREE.Object3D) => {
    const g = new THREE.Group();
    p.add(g);
    parts[name] = g;
    return g;
  };
  const glasses = group("glasses", head);
  [-1, 1].forEach((s) => mesh(new THREE.TorusGeometry(0.1, 0.014, 8, 24), dark, s * 0.14, 0.04, R + 0.035, glasses));
  box(0.08, 0.015, 0.015, dark, 0, 0.05, R + 0.04, glasses);
  const mus = group("mustache", head);
  [-1, 1].forEach((s) => tube([[0, -0.11, R + 0.01], [s * 0.1, -0.14, R], [s * 0.2, -0.11, R - 0.05]], 0.03, mat(hairHex), mus));
  glasses.visible = look.glasses;
  mus.visible = look.mustache;
  // parts that the original story toggles; present (possibly empty) so swapped models stay compatible
  ["goggB", "hat", "scarf", "bare", "jacket", "gogg", "goggH"].forEach((n) => group(n, n === "goggH" ? head : body));

  const face = (f: Face) => {
    (Object.keys(faces) as Face[]).forEach((k) => (faces[k].visible = k === f));
  };
  face("normal");
  if (look.gender === "anak") head.scale.setScalar(1.12);
  return { root, body, head, arms, legs, elbows, knees, parts, face, look };
}

/** factory for the original story: swap the listed roles with new models, keep the others untouched */
export function castFactory(casting: Partial<Record<Kind, Look>>, original: (k: Kind) => Actor) {
  return (kind: Kind): Actor => {
    const look = casting[kind];
    if (!look) return original(kind);
    const a = makeStudioActor(look);
    if (kind === "boy") {
      // these accessories are switched on by the story script itself
      a.parts.glasses.visible = false;
      a.parts.mustache.visible = false;
    }
    return a;
  };
}
