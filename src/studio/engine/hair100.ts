// Katalog 100 model rambut keren yang benar-benar bisa dipakai aktor.
// Tiap model = geometri 3D berbeda (bukan hanya nama): bentuk atas, panjang,
// volume, poni, sisi, dan aksesori berbeda-beda, warna + aksen bisa diganti.
// Pakai: addHair100(actor, nomor 1..100, "#warna", "#aksen"?)
// Aktor dibuat dengan hairStyle 5 (botak) dulu supaya tidak dobel.
// Wajah tetap bersih: tanpa jerawat, tanpa gigi tonggos (aturan user).
import * as THREE from "three";
import { box, cyl, mat, mesh, sph, tube } from "../original/util";
import type { StudioActor } from "./character";

export type HairTop =
  | "buzz" | "cap" | "spike" | "mohawk" | "pompadour" | "quiff" | "curtain"
  | "undercut" | "curls" | "afro" | "dread" | "bun" | "topknot" | "ponytail"
  | "twintail" | "spacebuns" | "bob" | "long" | "wavy" | "braid" | "hijab"
  | "bowl" | "mullet" | "sidepart";

export interface HairModel {
  id: number; // 1..100
  name: string;
  gender: "cowok" | "cewek" | "unisex";
  top: HairTop;
  len: number; // panjang belakang 0..1.3
  vol: number; // volume 0.8..1.35
  fringe: number; // poni -1..1 (miring) / 0 rata
  asym: number; // asimetri 0..1
  accent: boolean; // ada streak aksen warna kedua
}

type Row = [string, HairModel["gender"], HairTop, number, number, number, number, boolean];
const R = (name: string, gender: Row[1], top: HairTop, len = 0.3, vol = 1, fringe = 0, asym = 0, accent = false): Row =>
  [name, gender, top, len, vol, fringe, asym, accent];

const ROWS: Row[] = [
  // 1-20 cowok pendek & rapi
  R("Buzz Cut Militer", "cowok", "buzz", 0.05, 0.92),
  R("Crew Cut Klasik", "cowok", "cap", 0.12, 0.98),
  R("Ivy League Rapi", "cowok", "sidepart", 0.15, 1, 0.3),
  R("Side Part Gentleman", "cowok", "sidepart", 0.2, 1.05, 0.6),
  R("Slick Back Klimis", "cowok", "cap", 0.35, 1.02),
  R("Undercut Fade Fringe", "cowok", "undercut", 0.15, 1.05, 0.5, 0.4),
  R("Undercut Quiff Tinggi", "cowok", "quiff", 0.15, 1.15, 0, 0.3),
  R("Pompadour Klasik", "cowok", "pompadour", 0.2, 1.2),
  R("Pompadour Modern Fade", "cowok", "pompadour", 0.12, 1.1, 0, 0.2, true),
  R("Quiff Berantakan Keren", "cowok", "quiff", 0.18, 1.12, 0.4, 0.5),
  R("Spike Anime Runcing", "cowok", "spike", 0.15, 1.1),
  R("Spike Pendek Santai", "cowok", "spike", 0.1, 0.95),
  R("Faux Hawk Tipis", "cowok", "mohawk", 0.15, 0.95),
  R("Mohawk Punk Tinggi", "cowok", "mohawk", 0.2, 1.25, 0, 0, true),
  R("Curtain Belah Tengah", "cowok", "curtain", 0.35, 1.05),
  R("Curtain Korea Lembut", "cowok", "curtain", 0.45, 1.1, 0.2),
  R("Bowl Cut Jamur", "cowok", "bowl", 0.3, 1.08),
  R("French Crop Poni Rata", "cowok", "undercut", 0.1, 1, 0, 0),
  R("Textured Crop Acak", "cowok", "spike", 0.12, 1.02, 0.6, 0.6),
  R("Caesar Cut Pendek", "cowok", "cap", 0.1, 1, 0.1),
  // 21-40 cowok medium, curly, panjang
  R("Keriting Pendek Rapi", "cowok", "curls", 0.15, 1.05),
  R("Keriting Tebal Mengembang", "cowok", "curls", 0.25, 1.25),
  R("Afro Bulat Klasik", "cowok", "afro", 0.2, 1.2),
  R("Afro Besar Retro", "cowok", "afro", 0.25, 1.35),
  R("Dreadlock Pendek", "cowok", "dread", 0.45, 1.05),
  R("Dreadlock Panjang", "cowok", "dread", 0.9, 1.1),
  R("Man Bun Atas", "cowok", "bun", 0.4, 1.05),
  R("Top Knot Samurai", "cowok", "topknot", 0.3, 1),
  R("Mullet Modern", "cowok", "mullet", 0.65, 1.05, 0.3),
  R("Mullet Retro Panjang", "cowok", "mullet", 0.95, 1.1, 0.5),
  R("Gondrong Lurus Bahu", "cowok", "long", 0.85, 1.05),
  R("Gondrong Bergelombang", "cowok", "wavy", 0.95, 1.12),
  R("Wavy Medium Santai", "cowok", "wavy", 0.5, 1.08, 0.4),
  R("Shaggy Acak Medium", "cowok", "wavy", 0.55, 1.15, 0.7, 0.5),
  R("Side Swept Poni Miring", "cowok", "sidepart", 0.3, 1.08, 1, 0.6),
  R("Asymmetric Undercut", "cowok", "undercut", 0.25, 1.08, 0.8, 1, true),
  R("Two Block Korea", "cowok", "cap", 0.3, 1.12, 0.2),
  R("Comma Hair Korea", "cowok", "curtain", 0.3, 1.05, 0.8, 0.7),
  R("Spike Two Tone", "cowok", "spike", 0.18, 1.12, 0, 0.3, true),
  R("Quiff Two Tone", "cowok", "quiff", 0.15, 1.15, 0, 0.4, true),
  // 41-60 cewek pendek & medium
  R("Pixie Cut Manis", "cewek", "cap", 0.18, 1, 0.5, 0.3),
  R("Pixie Asimetris", "cewek", "undercut", 0.2, 1.05, 0.9, 1),
  R("Bob Pendek Rata", "cewek", "bob", 0.45, 1.08),
  R("Bob Panjang Sebahu", "cewek", "bob", 0.7, 1.1),
  R("Bob Keriting Mengembang", "cewek", "curls", 0.55, 1.2),
  R("Bob Asimetris Miring", "cewek", "bob", 0.6, 1.1, 0.6, 0.8),
  R("Poni Rata Klasik", "cewek", "long", 0.8, 1.08, 0),
  R("Poni Miring Manis", "cewek", "long", 0.85, 1.08, 1, 0.4),
  R("Curtain Bangs Cewek", "cewek", "curtain", 0.75, 1.12),
  R("Layer Medium Berlapis", "cewek", "wavy", 0.75, 1.15, 0.3),
  R("Shaggy Wolf Cut", "cewek", "wavy", 0.8, 1.2, 0.6, 0.5),
  R("Keriting Medium Ceria", "cewek", "curls", 0.6, 1.22),
  R("Afro Cewek Bulat", "cewek", "afro", 0.3, 1.28),
  R("Cepol Atas Santai", "cewek", "bun", 0.35, 1.05),
  R("Cepol Rendah Anggun", "cewek", "bun", 0.5, 1),
  R("Space Buns Dua Cepol", "cewek", "spacebuns", 0.35, 1.1, 0.2),
  R("Ekor Kuda Tinggi", "cewek", "ponytail", 0.85, 1.08),
  R("Ekor Kuda Rendah", "cewek", "ponytail", 0.95, 1.02),
  R("Kuncir Dua Ceria", "cewek", "twintail", 0.8, 1.1),
  R("Kuncir Samping Manis", "cewek", "ponytail", 0.85, 1.05, 0.5, 0.8),
  // 61-80 cewek panjang, kepang, hijab
  R("Lurus Panjang Berkilau", "cewek", "long", 1.15, 1.1),
  R("Lurus Sebahu Rapi", "cewek", "long", 0.75, 1.05, 0.3),
  R("Bergelombang Panjang", "cewek", "wavy", 1.15, 1.18),
  R("Keriting Panjang Mengembang", "cewek", "curls", 1.0, 1.28),
  R("Kepang Satu Belakang", "cewek", "braid", 0.95, 1.05),
  R("Kepang Dua Kanan Kiri", "cewek", "braid", 0.85, 1.08, 0, 0.5),
  R("Kepang Samping Anggun", "cewek", "braid", 0.9, 1.05, 0.4, 1),
  R("Hime Cut Jepang", "cewek", "long", 1.05, 1.12, 0),
  R("Twin Tail Panjang Anime", "cewek", "twintail", 1.15, 1.15, 0.2),
  R("Ponytail Keriting", "cewek", "ponytail", 0.9, 1.2),
  R("Bun Kepang Elegan", "cewek", "bun", 0.45, 1.12, 0.2),
  R("Half Up Half Down", "cewek", "long", 1.0, 1.12, 0.3),
  R("Hijab Segi Empat Rapi", "cewek", "hijab", 0.4, 1.08),
  R("Hijab Panjang Anggun", "cewek", "hijab", 0.8, 1.12),
  R("Hijab Syari Lebar", "cewek", "hijab", 1.15, 1.18),
  R("Hijab Pastel Lembut", "cewek", "hijab", 0.65, 1.1, 0, 0, true),
  R("Dreadlock Cewek Panjang", "cewek", "dread", 1.0, 1.12),
  R("Mullet Cewek Keren", "cewek", "mullet", 0.8, 1.12, 0.7, 0.6),
  R("Undercut Cewek Berani", "cewek", "undercut", 0.55, 1.1, 0.8, 1, true),
  R("Bob Two Tone", "cewek", "bob", 0.6, 1.12, 0.3, 0.3, true),
  // 81-100 unisex keren & warna aksen
  R("Spike Mohawk Mini", "unisex", "mohawk", 0.18, 1.05, 0.3),
  R("Curtain Two Tone", "unisex", "curtain", 0.5, 1.1, 0.2, 0.2, true),
  R("Curly Fringe Santai", "unisex", "curls", 0.35, 1.15, 0.4),
  R("Wavy Undercut", "unisex", "undercut", 0.4, 1.12, 0.6, 0.5),
  R("Bowl Two Tone", "unisex", "bowl", 0.35, 1.1, 0, 0, true),
  R("Man Bun Keriting", "unisex", "bun", 0.5, 1.18),
  R("Top Knot Keriting", "unisex", "topknot", 0.4, 1.15),
  R("Ponytail Tinggi Sporty", "unisex", "ponytail", 0.75, 1.05),
  R("Braid Mohawk", "unisex", "mohawk", 0.7, 1.1, 0, 0, true),
  R("Afro Puff Dua", "unisex", "spacebuns", 0.3, 1.25),
  R("Shaggy Two Tone", "unisex", "wavy", 0.65, 1.18, 0.8, 0.6, true),
  R("Quiff Keriting", "unisex", "quiff", 0.25, 1.2, 0.3),
  R("Pompadour Keriting", "unisex", "pompadour", 0.25, 1.25),
  R("Side Part Keriting", "unisex", "sidepart", 0.3, 1.15, 0.7),
  R("Long Layer Two Tone", "unisex", "long", 1.05, 1.15, 0.4, 0.2, true),
  R("Bob Keriting Two Tone", "unisex", "curls", 0.65, 1.25, 0.3, 0.2, true),
  R("Buzz Line Design", "unisex", "buzz", 0.06, 0.95, 0, 0.6, true),
  R("Undercut Line Art", "unisex", "undercut", 0.2, 1.05, 0.4, 0.8, true),
  R("Spike Pelangi Aksen", "unisex", "spike", 0.22, 1.18, 0.2, 0.4, true),
  R("Mahkota Kepang", "unisex", "braid", 0.6, 1.15, 0.2),
];

export const HAIR100: HairModel[] = ROWS.map(([name, gender, top, len, vol, fringe, asym, accent], i) => ({
  id: i + 1, name, gender, top, len, vol, fringe, asym, accent,
}));

export const hairModel = (id: number) => HAIR100[Math.max(1, Math.min(100, Math.round(id))) - 1];

const R_HEAD = 0.4;

/** Build hair model `id` (1..100) on the actor head. Colour + accent changeable. */
export function addHair100(actor: StudioActor, id: number, color = "#17110f", accentColor = "#2e9a6a") {
  const m = hairModel(id);
  const head = actor.head;
  const g = new THREE.Group();
  head.add(g);
  const hair = mat(color, 0.62);
  const acc = mat(accentColor, 0.55);
  const tie = mat("#e6b04a", 0.5);
  const v = m.vol;
  let seed = m.id * 7919;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const cap = (theta = 1.28, tilt = -0.48, s = 1.06, material = hair) => {
    const c = mesh(new THREE.SphereGeometry(R_HEAD * s * v, 28, 14, 0, Math.PI * 2, 0, theta), material, 0, 0.01, 0, g);
    c.rotation.x = tilt;
    return c;
  };
  const ball = (x: number, y: number, z: number, s: number, material = hair) => sph(s, material, x, y, z, g, 12);
  const back = (len: number, rb = 1.12, material = hair) => {
    if (len < 0.08) return;
    const mm = material.clone();
    mm.side = THREE.DoubleSide;
    mesh(new THREE.CylinderGeometry(R_HEAD * 1.06 * v, R_HEAD * rb * v, len, 24, 1, true, Math.PI * 0.52, Math.PI * 0.96), mm, 0, -len / 2 + 0.06, -0.02, g);
  };
  const fringe = (slant: number, n = 7, len = 0.15, material = hair) => {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - 0.5;
      const c = mesh(new THREE.CapsuleGeometry(0.048, len + slant * u * 0.22, 4, 8), material,
        u * 0.58 * v, 0.28 - slant * u * 0.1, Math.cos(u * 1.55) * R_HEAD * 0.97, g);
      c.rotation.set(-0.32, 0, slant * 0.55);
    }
  };
  const spikes = (n: number, len: number, material = hair, mohawk = false) => {
    for (let i = 0; i < n; i++) {
      const th = mohawk ? 0.25 + rnd() * 0.5 : rnd() * 1.05;
      const ph = mohawk ? (i / n - 0.5) * 2.4 : rnd() * Math.PI * 2;
      const d = new THREE.Vector3(
        mohawk ? (rnd() - 0.5) * 0.16 : Math.sin(th) * Math.sin(ph),
        Math.cos(th),
        mohawk ? -Math.sin(ph) * 0.95 : Math.sin(th) * Math.cos(ph),
      ).applyAxisAngle(new THREE.Vector3(1, 0, 0), -0.4).normalize();
      const c = mesh(new THREE.ConeGeometry(0.07 * v, len * v, 7), i % 5 === 0 && m.accent ? acc : material,
        d.x * R_HEAD * 1.05 * v, d.y * R_HEAD * 1.05 * v, d.z * R_HEAD * 1.05 * v, g);
      c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    }
  };
  const curls = (n: number, s: number, spread = 1.04, backLen = 0) => {
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / n) * (1.45 + backLen);
      const rad = Math.sqrt(Math.max(0, 1 - Math.min(1, y * y)));
      const a = i * 2.399;
      const x = Math.sin(a) * rad, z = Math.cos(a) * rad;
      if (z > 0.55 && y < 0.6) continue;
      ball(x * R_HEAD * spread * v, y * R_HEAD * spread * v, z * R_HEAD * spread * v,
        s * v, i % 7 === 0 && m.accent ? acc : hair);
    }
  };
  const chain = (pts: [number, number, number][], n: number, s0: number, s1: number, material = hair) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), p = curve.getPoint(u);
      ball(p.x, p.y, p.z, s0 + (s1 - s0) * u, material);
    }
  };
  const braidAt = (x: number, z: number, len: number) => {
    for (let i = 0; i < 10; i++)
      ball(x + (i % 2 ? 0.035 : -0.035), -0.1 - i * (len / 10), z, 0.095 - i * 0.005, i % 4 === 0 && m.accent ? acc : hair);
    sph(0.05, tie, x, -0.12 - len, z, g, 8);
  };
  const streak = () => {
    if (!m.accent) return;
    const s = ball(0.2 * v, 0.34 * v, 0.24, 0.13, acc);
    s.scale.set(0.7, 0.5, 1.5);
    s.rotation.set(-0.5, 0.3, -0.4);
  };

  switch (m.top) {
    case "buzz": cap(1.32, -0.42, 1.015); if (m.accent) tube([[0.3, 0.28, 0.18], [0.38, 0.05, 0.1], [0.36, -0.2, -0.05]], 0.018, acc, g, 8); break;
    case "cap": cap(); fringe(m.fringe, 7, 0.1); back(m.len * 0.7); streak(); break;
    case "sidepart": {
      cap(1.3, -0.55, 1.07);
      const sweep = ball(0.1, 0.36 * v, 0.16, 0.24);
      sweep.scale.set(1.45, 0.55, 1.05); sweep.rotation.z = -0.28 - m.fringe * 0.2;
      fringe(m.fringe, 6, 0.12); back(m.len * 0.7); streak();
      break;
    }
    case "undercut": {
      cap(1.18, -0.5, 1.09);
      const topBlob = ball(m.asym * 0.1, 0.4 * v, 0.08, 0.27);
      topBlob.scale.set(1.25, 0.62, 1.3); topBlob.rotation.z = -m.asym * 0.35;
      fringe(m.fringe, 7, 0.16);
      // faded sides: thin darker band low on the skull
      const fade = mesh(new THREE.CylinderGeometry(R_HEAD * 1.02, R_HEAD * 1.0, 0.22, 28, 1, true, Math.PI * 0.15, Math.PI * 1.7),
        mat(color, 0.9).clone(), 0, -0.08, 0, g);
      (fade.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
      back(m.len * 0.9); streak();
      break;
    }
    case "spike": cap(1.22); spikes(34, 0.26); fringe(m.fringe, 5, 0.12); back(m.len * 0.6); break;
    case "mohawk": cap(1.3, -0.45, 1.0); spikes(22, 0.34, hair, true); back(m.len); break;
    case "pompadour": {
      cap(1.25, -0.55, 1.06);
      const p = ball(0, 0.42 * v, 0.14, 0.3);
      p.scale.set(1.05, 0.78, 1.35); p.rotation.x = -0.35;
      const p2 = ball(0, 0.34 * v, -0.14, 0.26);
      p2.scale.set(1.1, 0.65, 1.2);
      back(m.len * 0.7); streak();
      break;
    }
    case "quiff": {
      cap(1.22, -0.5, 1.06);
      const q = ball(0.03, 0.44 * v, 0.22, 0.24);
      q.scale.set(1.1, 0.85, 1.1); q.rotation.set(-0.55, 0, -m.asym * 0.3);
      fringe(m.fringe, 5, 0.1); back(m.len * 0.7); streak();
      break;
    }
    case "curtain": {
      cap(1.32, -0.5, 1.08);
      [-1, 1].forEach((k) => {
        const c = ball(k * 0.2 * v, 0.3 * v, 0.3, 0.19);
        c.scale.set(0.95, 1.25, 0.8); c.rotation.z = k * 0.35;
        chain([[k * 0.4, 0.08, 0.12], [k * 0.45, -0.25, 0.08], [k * 0.4, -0.25 - m.len * 0.5, 0.1]], 6, 0.11, 0.08);
      });
      back(m.len); streak();
      break;
    }
    case "bowl": cap(1.5, -0.28, 1.13); fringe(0, 9, 0.09); back(0.32); streak(); break;
    case "mullet": cap(1.25); spikes(16, 0.16); fringe(m.fringe, 6, 0.13); back(m.len, 1.18); break;
    case "curls": cap(1.25); curls(85, 0.085, 1.06, m.len * 0.55); fringe(m.fringe, 5, 0.1); back(m.len * 0.8); break;
    case "afro": cap(1.2); curls(120, 0.13, 1.22 * v, 0.1); break;
    case "dread": {
      cap(1.28);
      for (let i = 0; i < 26; i++) {
        const a = Math.PI * 0.35 + (i / 26) * Math.PI * 1.3;
        const x = Math.sin(a), z = Math.cos(a);
        tube([[x * 0.2, 0.4, z * 0.2], [x * 0.48 * v, 0.12, z * 0.48 * v],
          [x * (0.5 + rnd() * 0.08) * v, -0.15 - m.len * (0.6 + rnd() * 0.5), z * 0.5 * v]],
          0.04, i % 6 === 0 && m.accent ? acc : hair, g, 8);
      }
      break;
    }
    case "bun": {
      cap(1.32); fringe(m.fringe, 6, 0.1); back(m.len * 0.8);
      ball(0, 0.55 * v, -0.1, 0.19 * v);
      const t = mesh(new THREE.TorusGeometry(0.12, 0.032, 8, 20), tie, 0, 0.44 * v, -0.08, g);
      t.rotation.x = Math.PI / 2;
      streak();
      break;
    }
    case "topknot": {
      cap(1.3, -0.5, 1.03); back(m.len * 0.7);
      ball(0, 0.52 * v, -0.16, 0.14 * v);
      const spike = mesh(new THREE.ConeGeometry(0.07, 0.3, 8), hair, 0, 0.68 * v, -0.3, g);
      spike.rotation.x = -0.95;
      sph(0.06, mat("#b02020", 0.5), 0, 0.47 * v, -0.14, g, 8);
      break;
    }
    case "ponytail": {
      cap(1.32); fringe(m.fringe, 6, 0.11);
      const sx = m.asym * 0.34;
      chain([[sx, 0.34, -0.34], [sx * 1.4, 0.45, -0.58], [sx * 1.3, 0.02, -0.66], [sx, -m.len * 0.75, -0.56]], 15, 0.15, 0.05);
      sph(0.08, tie, sx, 0.36, -0.38, g, 8);
      back(m.len * 0.35); streak();
      break;
    }
    case "twintail": {
      cap(1.32); fringe(m.fringe, 7, 0.11);
      [-1, 1].forEach((k) => {
        chain([[k * 0.38, 0.18, -0.1], [k * 0.6, 0.02, -0.06], [k * 0.56, -m.len * 0.6, 0], [k * 0.48, -m.len * 0.95, 0.04]], 14, 0.14, 0.05);
        sph(0.07, tie, k * 0.42, 0.16, -0.08, g, 8);
      });
      back(m.len * 0.4);
      break;
    }
    case "spacebuns": {
      cap(1.32); fringe(m.fringe, 7, 0.1); back(m.len * 0.7);
      [-1, 1].forEach((k) => {
        ball(k * 0.36 * v, 0.44 * v, -0.04, 0.18 * v, m.accent && k > 0 ? acc : hair);
        sph(0.05, tie, k * 0.32, 0.32, 0.05, g, 8);
      });
      break;
    }
    case "bob": {
      cap(1.38); fringe(m.fringe, 7, 0.11); back(m.len, 1.16);
      [-1, 1].forEach((k) => {
        const side = box(0.14, m.len * 0.95, 0.16, hair, k * 0.41 * v, -m.len * 0.32, 0.14, g);
        side.rotation.z = k * m.asym * 0.12;
      });
      streak();
      break;
    }
    case "long": {
      cap(1.34); fringe(m.fringe, 7, 0.12); back(m.len, 1.18);
      [-1, 1].forEach((k) =>
        chain([[k * 0.4, 0.05, 0.1], [k * 0.46, -m.len * 0.45, 0.06], [k * 0.42, -m.len * 0.85, 0.1]], 8, 0.11, 0.07));
      streak();
      break;
    }
    case "wavy": {
      cap(1.32); fringe(m.fringe, 6, 0.12); back(m.len, 1.2);
      [-1, 0, 1].forEach((k) =>
        chain([[k * 0.34, 0.05, k ? 0.05 : -0.42], [k * 0.47, -m.len * 0.35, k ? -0.05 : -0.5],
          [k * 0.36, -m.len * 0.65, k ? 0.05 : -0.42], [k * 0.46, -m.len * 0.95, k ? -0.02 : -0.48]], 13, 0.12, 0.07));
      streak();
      break;
    }
    case "braid": {
      cap(1.34); fringe(m.fringe, 6, 0.11); back(m.len * 0.45);
      if (m.asym > 0.75) braidAt(0.34, -0.18, m.len);
      else if (m.asym > 0.3) { braidAt(-0.4, -0.06, m.len * 0.9); braidAt(0.4, -0.06, m.len * 0.9); }
      else braidAt(0, -0.42, m.len);
      if (m.id === 100) { // mahkota kepang: braid ring on top
        const ring = mesh(new THREE.TorusGeometry(0.34, 0.075, 10, 32), hair, 0, 0.34, 0, g);
        ring.rotation.x = Math.PI / 2 - 0.25;
      }
      break;
    }
    case "hijab": {
      const cloth = mat(color, 0.85).clone();
      cloth.side = THREE.DoubleSide;
      mesh(new THREE.SphereGeometry(R_HEAD * 1.14 * v, 32, 20, Math.PI * 0.5 + 1.0, Math.PI * 2 - 2.0), cloth, 0, 0.01, -0.01, g);
      mesh(new THREE.SphereGeometry(R_HEAD * 1.15 * v, 32, 10, 0, Math.PI * 2, 0, 0.95), cloth, 0, 0.01, -0.01, g).rotation.x = -0.12;
      const chin = mesh(new THREE.TorusGeometry(R_HEAD * 0.9, 0.075, 10, 32), m.accent ? acc : cloth, 0, -0.03, R_HEAD * 0.6, g);
      chin.scale.y = 1.08;
      mesh(new THREE.CylinderGeometry(R_HEAD * 0.84, R_HEAD * (1.2 + m.len * 0.45), m.len, 28, 1, true), cloth, 0, -0.3 - m.len / 2, -0.04, g);
      sph(0.035, tie, 0, -0.4, R_HEAD * 0.94, g, 8);
      break;
    }
  }
  return g;
}
