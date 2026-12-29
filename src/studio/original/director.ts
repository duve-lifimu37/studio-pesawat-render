import * as THREE from "three";
import { Actor, Face, H, Kind, makeActor, makeUmbrella } from "./character";
import { makeBike, makeDrone, makePlane } from "./props";
import { barrel, SETS, SetDef, SetName, stallProps } from "./sets";
import { clamp, glow, lerp, mat, mesh, rnd, smooth, sph, box } from "./util";

export const DURATION = 58.88;
export const W = 720;
export const HGT = 1280;
const ASPECT = W / HGT;

type V3 = [number, number, number];

/** `factory` is only used to swap character models; by default the original models are built. */
export function createDirector(renderer: THREE.WebGLRenderer, factory: (k: Kind) => Actor = makeActor) {
  const sets = {} as Record<SetName, SetDef>;
  const getSet = (n: SetName) => (sets[n] ??= SETS[n]());
  const camera = new THREE.PerspectiveCamera(40, ASPECT, 0.1, 900);

  // ---------- actor pool ----------
  const stage = new THREE.Group(); // everything dynamic lives here
  const make = (k: Kind) => {
    const a = factory(k);
    stage.add(a.root);
    return a;
  };
  const A = {
    boy: make("boy"),
    girl: make("girl"),
    old: make("oldman"),
    kid: make("kid"),
    ojek: make("ojek"),
    granny: make("granny"),
    butler: make("butler"),
    lady: make("lady"),
    boater: make("boater"),
    cowboy: make("cowboy"),
    door: make("girl"),
  };
  const plane = makePlane();
  const drones = [makeDrone(), makeDrone(), makeDrone()];
  const umbrella = makeUmbrella();
  const umbrella2 = makeUmbrella();
  const bike = makeBike();
  const stall = stallProps();
  const barrels = new THREE.Group();
  barrel(barrels, 0, 0, 0);
  barrel(barrels, 0.6, 0, -0.5, 0.95);
  stage.add(plane.root, ...drones, bike, stall, barrels);

  // held goggles
  const held = new THREE.Group();
  [-1, 1].forEach((s) => {
    sph(0.12, mat("#3f8fe0", 0.2, "#1a5ab0", 0.4), s * 0.13, 0, 0, held, 14).scale.z = 0.5;
  });
  box(0.04, 0.5, 0.04, mat("#14274f"), 0, -0.25, 0, held);
  held.position.set(-0.6, 0.66, 0.15);
  held.rotation.z = -0.5;
  A.boy.body.add(held);

  // orange glowing stick
  const stick = new THREE.Group();
  const sm = mesh(new THREE.CapsuleGeometry(0.11, 0.9, 4, 12), mat("#e89030", 0.4, "#c86010", 0.8), 0, 0, 0, stick);
  sm.rotation.z = Math.PI / 2;
  box(0.55, 0.05, 0.05, mat("#fff", 0.3, "#fff", 1), 0.15, 0.04, 0.11, stick);
  stage.add(stick);

  // ---------- effects ----------
  const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 6);
  const tracers = Array.from({ length: 14 }, () => {
    const m = new THREE.Mesh(unitCyl, new THREE.MeshBasicMaterial({ color: "#fff1c8", transparent: true, opacity: 0.9, toneMapped: false }));
    stage.add(m);
    return m;
  });
  const UP = new THREE.Vector3(0, 1, 0);
  let tracerN = 0;
  const tracer = (a: THREE.Vector3, b: THREE.Vector3, r: number, color = "#fff1c8") => {
    const m = tracers[tracerN++];
    if (!m) return;
    m.visible = true;
    m.position.copy(a).add(b).multiplyScalar(0.5);
    const d = b.clone().sub(a);
    m.scale.set(r, d.length(), r);
    m.quaternion.setFromUnitVectors(UP, d.normalize());
    (m.material as THREE.MeshBasicMaterial).color.set(color);
  };
  const glows = Array.from({ length: 30 }, () => {
    const g = glow("#ffffff", 1, 1);
    stage.add(g);
    return g;
  });
  let glowN = 0;
  const puff = (p: V3, size: number, color: string, opacity: number, additive = true) => {
    const g = glows[glowN++];
    if (!g) return;
    g.visible = true;
    g.position.set(...p);
    g.scale.setScalar(size);
    const m = g.material as THREE.SpriteMaterial;
    m.color.set(color);
    m.opacity = opacity;
    m.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
  };
  const rings = Array.from({ length: 6 }, () => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 64), new THREE.MeshBasicMaterial({ color: "#d8f4ff", transparent: true, opacity: 0.8 }));
    m.rotation.x = Math.PI / 2;
    stage.add(m);
    return m;
  });

  const debris = Array.from({ length: 16 }, (_, i) => {
    const m = mesh(new THREE.BoxGeometry(0.28, 0.18, 0.04), mat(["#d8c8a0", "#4a6ab0", "#8a4a20", "#e8e0d0"][i % 4]), 0, 0, 0, stage);
    return m;
  });

  // particles
  const pts = (n: number, color: string, size: number, seed: number) => {
    const r = rnd(seed);
    const base = Float32Array.from({ length: n * 3 }, () => r());
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.85, depthWrite: false }));
    p.frustumCulled = false;
    stage.add(p);
    return {
      p,
      set(fn: (x: number, y: number, z: number) => V3) {
        p.visible = true;
        const a = g.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < n; i++) a.setXYZ(i, ...fn(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]));
        a.needsUpdate = true;
      },
    };
  };
  const frac = (v: number) => v - Math.floor(v);
  const snow = pts(500, "#ffffff", 0.045, 3);
  const spray = pts(700, "#f4f8ff", 0.05, 9);
  const snowfall = (t: number, yTop = 6, wind = 0.02, z0 = -2, depth = 20, y0 = -0.5) =>
    snow.set((x, y, z) => [(frac(x + t * wind) - 0.5) * 14, y0 + frac(y - t * 0.08) * (yTop - y0), z0 - z * depth]);
  const rainG = new THREE.BufferGeometry();
  rainG.setAttribute("position", new THREE.BufferAttribute(new Float32Array(350 * 6), 3));
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: "#c8d0ff", transparent: true, opacity: 0.3 }));
  rain.frustumCulled = false;
  stage.add(rain);
  const rainR = rnd(77);
  const rainBase = Array.from({ length: 350 * 3 }, () => rainR());
  const rainfall = (t: number) => {
    rain.visible = true;
    const a = rainG.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < 350; i++) {
      const x = (rainBase[i * 3] - 0.5) * 9, y = frac(rainBase[i * 3 + 1] - t * 1.6) * 5, z = -2.5 - rainBase[i * 3 + 2] * 12;
      a.setXYZ(i * 2, x, y, z);
      a.setXYZ(i * 2 + 1, x - 0.02, y - 0.22, z);
    }
    a.needsUpdate = true;
  };

  // ---------- helpers ----------
  let T = 0;
  let cur: SetDef;
  let flash = 0;

  const reset = () => {
    tracerN = 0;
    glowN = 0;
    stage.children.forEach((c) => (c.visible = false));
    Object.values(A).forEach((a, i) => {
      a.root.position.set(0, 0, 0);
      a.root.rotation.set(0, 0, 0);
      a.root.scale.setScalar(1);
      a.body.position.set(0, Math.sin(T * 3 + i) * 0.012, 0);
      a.body.rotation.set(0, 0, 0);
      a.head.rotation.set(0, Math.sin(T * 1.1 + i * 2) * 0.08, Math.sin(T * 1.7 + i) * 0.035);
      a.arms.forEach((m, k) => m.rotation.set(0, 0, Math.sin(T * 2.2 + i + k * 3) * 0.05));
      a.legs.forEach((m) => m.rotation.set(0, 0, 0));
      a.face(frac(T * 0.31 + i * 0.37) > 0.965 ? "happy" : "normal");
    });
    const p = A.boy.parts;
    ["goggB", "glasses", "mustache", "hat", "scarf", "bare"].forEach((k) => (p[k].visible = false));
    p.jacket.visible = true;
    p.gogg.visible = false;
    p.goggB.visible = true;
    held.visible = false;
    A.boy.body.add(held);
    umbrella.root.removeFromParent();
    umbrella2.root.removeFromParent();
    plane.cracks.visible = false;
    plane.canopy.visible = true;
    plane.prop.visible = true;
    plane.nose.visible = true;
  };

  /** costume presets */
  const outfit = (kind: "jacket" | "bare" | "scarf" | "cowboy") => {
    const p = A.boy.parts;
    if (kind === "jacket") return;
    p.jacket.visible = false;
    p.bare.visible = true;
    p.goggB.visible = false;
    p.gogg.visible = kind !== "cowboy";
    p.scarf.visible = kind === "scarf";
    p.hat.visible = kind === "cowboy";
  };

  const talk = (a: Actor, f: Face = "talk") => a.face(Math.sin(T * 17) > 0 ? f : "normal");

  const put = (a: Actor | THREE.Object3D, x: number, y: number, z: number, s = 1, ry = 0) => {
    const o = "root" in a ? (a as Actor).root : (a as THREE.Object3D);
    o.visible = true;
    o.position.set(x, y, z);
    o.scale.setScalar(s);
    o.rotation.set(0, ry, 0);
    return o;
  };

  /** place an actor using screen coordinates measured from the reference frames */
  const F = 1 / (2 * Math.tan(THREE.MathUtils.degToRad(20)));
  const at = (a: Actor, u: number, vFeet: number, vTop: number, ry = 0, modelH = H) => {
    const d = (cur.camH * F) / (vFeet - cur.hv);
    const s = (((vFeet - vTop) * d) / F) / modelH;
    put(a, ((u - 0.5) * ASPECT * d) / F, 0, -d, s, ry);
    return { d, s, x: ((u - 0.5) * ASPECT * d) / F };
  };

  /** ground camera: level, lens shifted so the horizon sits at hv, then 2D zoom/pan */
  const groundCam = (zoom = 1, cx = 0.5, cy = 0.5) => {
    camera.fov = 40;
    camera.position.set(0, cur.camH, 0);
    camera.rotation.set(0, 0, 0);
    view(zoom, cx, cy, cur.hv);
  };
  const view = (zoom: number, cx: number, cy: number, hv = 0.5) => {
    const shakeX = Math.sin(T * 1.9) * 0.002 + Math.sin(T * 4.3) * 0.001;
    const shakeY = Math.cos(T * 2.3) * 0.002;
    const w = W / zoom, h = HGT / zoom;
    camera.setViewOffset(W, HGT, (cx + shakeX) * W - w / 2, (cy + shakeY) * HGT - h / 2 + (0.5 - hv) * HGT, w, h);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };
  const freeCam = (pos: V3, look: V3, fov = 35, zoom = 1, cx = 0.5, cy = 0.5) => {
    camera.fov = fov;
    camera.position.set(...pos);
    camera.lookAt(...look);
    view(zoom, cx, cy);
  };
  /** interpolate between a and b while T moves from t0 to t1 */
  const k = (t0: number, t1: number, a: number, b: number) => lerp(a, b, smooth((T - t0) / (t1 - t0)));
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  const planeAt = (x: number, y: number, z: number, s: number, ry: number, rz = 0, rx = 0) => {
    put(plane.root, x, y, z, s);
    plane.root.rotation.set(rx, ry, rz, "YXZ");
    plane.prop.rotation.z = T * 37;
    plane.root.updateMatrixWorld(true);
  };
  const onPlane = (x: number, y: number, z: number) => plane.root.localToWorld(V(x, y, z));
  /** actor standing at plane-local coordinates, with its own yaw */
  const ride = (a: Actor, p: V3, s: number, ry: number) => {
    const w = onPlane(...p);
    put(a, w.x, w.y, w.z, s, ry);
  };

  const drone = (i: number, x: number, y: number, z: number, s: number) => {
    put(drones[i], x, y + Math.sin(T * 5 + i) * 0.08, z, s);
    drones[i].children.forEach((c) => c.userData.spin && (c.rotation.y = T * 45));
  };
  const tracerStream = (from: V3, to: V3, n: number, len = 0.18, r = 0.025, color?: string) => {
    for (let i = 0; i < n; i++) {
      const p = frac(T * 1.7 + i * 0.37);
      const a = V(...from), b = V(...to);
      tracer(a.clone().lerp(b, p), a.clone().lerp(b, Math.min(1, p + len)), r, color);
    }
  };
  const explosion = (p: V3, t0: number, size: number) => {
    const q = (T - t0) / 0.8;
    if (q < 0 || q > 1) return;
    const r = rnd(Math.floor(t0 * 100) + 3);
    for (let i = 0; i < 6; i++)
      puff([p[0] + (r() - 0.5) * size * q, p[1] + (r() - 0.5) * size * q, p[2] + (r() - 0.5) * 0.4], size * (0.3 + q * 0.8) * (0.5 + r()), i % 3 ? "#ff8a20" : "#ffd070", (1 - q) * 0.95, i % 3 === 0);
  };
  const umbrellaIn = (a: Actor, open: boolean, u = umbrella) => {
    a.body.add(u.root);
    u.root.visible = true;
    u.open.visible = open;
    u.closed.visible = !open;
    u.root.position.set(0.6, open ? 1.15 : 0.55, 0.12);
    u.root.rotation.set(0, 0, open ? 0.02 : -0.06);
    a.arms[1].rotation.z = open ? 0.55 : 0.1;
  };
  const cheer = (a: Actor, phase: number) => {
    a.arms[0].rotation.z = -1.8 - Math.sin(T * 8 + phase) * 0.3;
    a.arms[1].rotation.z = 1.8 + Math.sin(T * 8 + phase) * 0.3;
    a.face("happy");
    a.body.position.y = Math.abs(Math.sin(T * 6 + phase)) * 0.08;
  };

  // ---------- shots ----------
  const flight = (color: string, frame: string) => () => {
    plane.paint(color, frame, "kilat");
    const drift = Math.sin(T * 2.4) * 0.12;
    freeCam([0, 0, 14], [0, 0, 0], 35, 1 + (T % 1) * 0.04);
    planeAt(0.5 - (T % 1) * 0.2, -3.0 + drift, 0, 0.92, -0.82, -0.16, 0.2);
    ride(A.boy, [0, -0.35, 0.55], 0.9, -0.2);
    ride(A.girl, [0, 0.62, -2.3], 0.85, -0.15);
    A.girl.arms.forEach((m, i) => (m.rotation.z = (i ? 1 : -1) * 0.5));
    drone(0, 1.15, 0.45, 0.5, 0.55);
    drone(1, 3.0, 1.9, -9, 0.55);
    if (T > 1) tracerStream([3, 2.5, -3], [-2.5, -5, 4], 4, 0.14, 0.035, "#ffd890");
    snowfall(T, 8, 0.3, 4, 20, -6);
  };

  const cockpit = (color: string, frame: string, opt: { face?: Face; acc?: string; items?: boolean; hit?: boolean }) => () => {
    plane.paint(color, frame, "27");
    const bob = Math.sin(T * 6) * 0.025;
    freeCam([0, 2.35, 8.8], [0, 1.25, 0.9], 35, 1.17 + frac(T * 1.5) * 0.02, 0.5, 0.48);
    planeAt(0, bob, 0, 1, 0, Math.sin(T * 2.7) * 0.025);
    plane.prop.visible = false;
    plane.nose.visible = false;
    put(A.boy, 0, -0.22 + bob, 0.85, 0.76);
    A.boy.head.rotation.y *= 0.4;
    A.boy.face(opt.face ?? "normal");
    if (opt.acc) A.boy.parts[opt.acc].visible = true;
    put(A.girl, 0, 1.92 + bob, -1.2, 0.56);
    drone(0, -2.25, 3.5, -5, 0.75);
    drone(1, 3.4, 2.4, -12, 0.7);
    tracerStream([2.5, 4.5, -6], [-3, -0.5, 3], 3, 0.12, 0.022);
    if (opt.items)
      debris.forEach((d, i) => {
        const q = (T - 1.67) * 1.6;
        d.visible = q < 1;
        d.position.set(Math.sin(i * 2.4) * (0.2 + q), 1.2 + Math.cos(i * 1.7) * 0.5 + q * 0.6 - q * q, 1.75 + (i % 3) * 0.1);
        d.rotation.set(T * 7 + i, T * 5, i);
      });
    if (opt.hit) {
      plane.cracks.visible = true;
      explosion([0.55, 1.5, 2], 4.33, 1.6);
      explosion([-0.9, 2.3, 1.6], 4.7, 0.7);
    }
    snowfall(T, 6, 0.8, 3, 12, -2);
  };

  const villageFly = () => {
    plane.paint("#bc3418", "#c42c1c");
    const q = smooth((T - 5.3) / 2);
    freeCam([0, lerp(0, 7, q), 14], [0, lerp(0, -1, q), 0], 35);
    planeAt(-0.8 + Math.sin(T * 2) * 0.1, -3.0 + q * 0.5 + Math.sin(T * 4) * 0.06, 0, 0.8, -Math.PI / 2, lerp(0, 0.12, q), lerp(0.02, -0.12, q));
    ride(A.boy, [0, -0.3, 0.5], 0.62, -0.5);
    ride(A.girl, [0, 0.66, -2.4], 0.72, -0.2);
    A.girl.arms[0].rotation.z = -1.2;
    tracerStream([5, -0.5, 2], [-4, -5.5, 2], 5, 0.14, 0.03, "#ffd080");
    explosion([0.2, -2.0, 4], 5.05, 4.2);
    explosion([1.0, -2.6, 4], 5.3, 3);
    explosion([2.5, -4.6, 1], 5.9, 2);
    snowfall(T, 8, 0.5, 4, 20, -6);
  };
  const villageFront = () => {
    plane.paint("#bc3418", "#c42c1c");
    freeCam([0, 3.6, 15], [0, -0.6, 0], 35, k(7.33, 8.33, 1, 1.07));
    planeAt(-0.3, -1.4, 0, 0.82, 0.55, -0.1, 0.1);
    ride(A.boy, [0, -0.3, 0.55], 0.7, 0.3);
    ride(A.girl, [0, 0.66, -1.7], 0.75, 0.3);
    tracerStream([-3, 4, -5], [3, -3, 4], 5, 0.14, 0.03);
    explosion([2.6, -2, -5], 7.5, 3);
    snowfall(T, 8, 0.5, 4, 20, -6);
  };

  const wingBase = () => {
    plane.paint("#bc3418", "#c42c1c");
    planeAt(0, Math.sin(T * 3) * 0.02, 0, 1, 1.0);
    tracerStream([-10, 0, -9], [10, 5, -12], 2, 0.5, 0.045, "#e8f4ff");
    tracerStream([10, -0.5, -10], [-10, 2.5, -14], 2, 0.5, 0.04, "#e8f4ff");
    snowfall(T, 7, 0.6, 3, 14, -3);
  };
  const standing: V3 = [-2.0, -0.24, 1.15];

  const climbOut = () => {
    wingBase();
    freeCam([0.9, 3.9, 10.2], [0.0, 0.8, 0.8], 34, k(8.33, 10.3, 1.08, 1.0));
    ride(A.girl, [0, 0.82, -1.7], 0.72, 0.4);
    const q = smooth((T - 8.5) / 1.8);
    const p: V3 = [lerp(0, standing[0], q), lerp(-0.1, standing[1], q) + Math.sin(q * Math.PI) * 0.75, lerp(0.7, standing[2], q)];
    ride(A.boy, p, 0.93, 0.15);
    A.boy.legs[0].rotation.x = -Math.sin(q * Math.PI) * 0.8;
    A.boy.arms[0].rotation.z = -Math.sin(q * Math.PI) * 0.9;
    if (T > 9.6) {
      put(stick, -1.7, k(9.6, 10.2, 2.4, 1.35), 2.4, 0.6);
    }
    explosion([2.5, 0, -3], 8.33, 2.5);
  };
  const girlFocus = () => {
    wingBase();
    freeCam([0.9, 3.9, 10.2], [0.0, 0.8, 0.8], 34, k(10.33, 11.5, 1.1, 1.35), k(10.33, 11.5, 0.45, 0.38), k(10.33, 11.5, 0.5, 0.43));
    ride(A.girl, [0, 0.82, -1.0], 0.7, 0.35);
    A.girl.arms[0].rotation.z = -0.7;
    if (T > 11.9) A.girl.face("happy");
    if (T < 10.9) ride(A.boy, [-2.0 - (T - 10.33) * 2, -0.24, 1.15], 0.93, -1);
    if (T > 12.4) {
      const q = (T - 12.4) / 0.9;
      put(A.boy, lerp(-3.4, -0.3, q), 0, 4.2, 0.95, 0.3);
    }
    tracerStream([-4, 1.5, 1], [3, 3, -3], 2, 0.06, 0.03, "#ffb060");
  };
  const transform = () => {
    wingBase();
    const z = k(14.0, 15.0, 1.0, 1.14) * k(16.0, 17.5, 1, 0.9);
    freeCam([0.9, 3.9, 10.2], [0.0, 0.8, 0.8], 34, z, k(16, 17.5, 0.5, 0.42));
    ride(A.girl, [0, 0.82, -1.7], 0.72, 0.4);
    const shift = k(15.8, 16.4, 0, 0.45);
    ride(A.boy, [standing[0] + shift * 0.6, standing[1], standing[2] - shift], 1.0, T < 14.5 ? 0.3 : -0.3);
    const b = onPlane(...standing);
    if (T > 14.2) outfit("bare");
    // scanning rings
    if (T > 13.2 && T < 14.7) {
      const y = k(13.3, 14.4, 0.02, 2.4);
      rings.slice(0, 4).forEach((r, i) => {
        r.visible = true;
        r.position.set(b.x, b.y + y - i * 0.06, b.z);
        r.scale.setScalar(0.75 + i * 0.06);
      });
    }
    if (T < 13.8) A.boy.face("happy");
    if (T > 15 && T < 16) A.boy.face("wow");
    if (T >= 16 && T < 17.2) {
      A.boy.face("squint");
      A.boy.head.rotation.z = 0.18;
      A.boy.body.rotation.z = Math.sin(T * 14) * 0.04;
    }
    if (T >= 17.2) A.boy.face("wow");
    // glowing stick flying toward the chest
    const s = put(stick, k(13.6, 17.4, -1.55, -0.55), k(13.6, 17.4, 1.55, 1.2), 3.6, 0.75);
    s.rotation.z = 0.12;
    A.girl.arms[0].rotation.z = -0.8;
  };

  const fall = () => {
    freeCam([0, k(17.5, 18.5, 10, 6), 3], [0, k(17.5, 18.5, 3, 1), -20], 40);
    const q = (T - 17.5) / 1.0;
    put(A.boy, lerp(0.8, 0.2, q), lerp(6.8, 2.8, q * q), -4, 0.6, 0.6);
    outfit("bare");
    A.boy.body.rotation.z = q * 0.6;
    cheer(A.boy, 0);
    A.boy.face("wow");
    put(A.girl, -1.5, k(17.5, 18.5, 8.6, 7.4), -5, 0.55);
    snowfall(T, 10, 0.2, -1, 20, 2);
  };

  const landing = () => {
    groundCam(k(18.5, 19, 1.08, 1));
    const p = at(A.boy, 0.42, 0.79, 0.46);
    outfit("bare");
    A.boy.body.position.y = -clamp((19 - T) * 1.6) * 0.8;
    A.boy.face("squint");
    for (let i = 0; i < 9; i++) puff([p.x + Math.sin(i * 2.3) * (T - 18.4) * 1.2, 0.25 + Math.abs(Math.cos(i)) * 0.5, -p.d + 0.3], 0.5 + (T - 18.5), "#fff4f0", clamp(1.6 - (T - 18.4) * 2), false);
    at(A.old, 0.16, 0.7, 0.45, 0.4);
    at(A.lady, 0.82, 0.7, 0.45, -0.4);
    snowfall(T, 5, 0.05, -1.5, 14);
  };

  const oldMan = () => {
    groundCam(k(19, 20.75, 1.0, 1.08), 0.52, 0.5);
    put(stall, -0.05, 0, 0);
    at(A.old, 0.55, 0.8, 0.34, -0.12);
    A.old.face(T < 19.35 ? "wow" : "angry");
    A.old.arms[0].rotation.z = -1.25;
    A.old.arms[1].rotation.z = T < 19.35 ? 2.2 : 0.3;
    if (T > 19.6 && T < 20.4) talk(A.old, "angry");
    at(A.kid, 0.35, 0.68, 0.39, 0.2);
    A.kid.face("angry");
    const sn = put(glows[29], -0.75, -0.1, -2.9, 1.2);
    void sn;
    for (let i = 0; i < 5; i++) puff([1.2 + Math.sin(T * 2 + i) * 0.1, 1.7 + frac(T * 0.5 + i / 5) * 0.8, -6.1], 0.35, "#ffffff", 0.25, false);
    for (let i = 0; i < 4; i++) puff([-0.95 + i * 0.12, 0.05, -3.3], 0.8, "#fff2ec", 1, false);
    snowfall(T, 4, 0.04, -2, 6);
  };

  const sitting = () => {
    groundCam(k(20.75, 22.4, 1.12, 1.0), 0.5, k(20.75, 22.4, 0.55, 0.5));
    const up = smooth((T - 22.05) / 0.4);
    const b = at(A.boy, 0.37, 0.77, 0.43);
    const g = at(A.girl, 0.67, 0.76, 0.49, -0.15);
    outfit("bare");
    [A.boy, A.girl].forEach((a) => {
      a.body.position.y = -0.62 * (1 - up);
      a.legs.forEach((l, i) => l.rotation.set(-1.35 * (1 - up), 0, (i ? 1 : -1) * 0.18 * (1 - up)));
      a.body.rotation.x = -0.1 * (1 - up);
    });
    for (let i = 0; i < 7; i++) puff([lerp(b.x, g.x, i / 6), 0.18, -b.d - 0.5], 0.9, "#fdf0ec", 0.9 * (1 - up * 0.6), false);
    at(A.old, 0.1, 0.7, 0.42, 0.4);
    at(A.lady, 0.47, 0.64, 0.47);
    A.old.face("angry");
    if (T > 21.3) talk(A.girl);
    if (T > 22.2)
      for (let i = 0; i < 3; i++) {
        const r = rings[i];
        r.visible = true;
        r.position.set((b.x + g.x) / 2, 0.02 + i * 0.01, -b.d);
        r.scale.setScalar((T - 22.2) * 1.6 + i * 0.12);
      }
    snowfall(T, 5, 0.05, -1.5, 14);
  };

  const cityCast = (scarf = true) => {
    outfit(scarf ? "scarf" : "bare");
    rainfall(T);
  };
  const putRider = () => {
    const o = at(A.ojek, 0.13, 0.715, 0.45, 0.5);
    A.ojek.body.position.y = -0.1;
    A.ojek.legs.forEach((l) => l.rotation.set(-0.9, 0, 0));
    A.ojek.arms.forEach((m) => m.rotation.set(-0.8, 0, 0));
    put(bike, o.x + 0.02, 0, -o.d + 0.25, o.s * 0.8, -1.1);
    return o;
  };
  const cityWide = () => {
    groundCam(k(23.4, 24.6, 1, 1.12), k(23.4, 24.6, 0.5, 0.45), 0.52);
    cityCast(false);
    at(A.boy, 0.42, 0.735, 0.44, -0.1);
    at(A.girl, 0.7, 0.74, 0.55, -0.35);
    const o = putRider();
    umbrellaIn(A.ojek, true);
    A.ojek.arms[1].rotation.set(0, 0, 0.6);
    void o;
    if (T < 23.9) A.boy.face("squint");
  };
  const cityClose = () => {
    groundCam(k(24.6, 25.5, 1.55, 2.05), k(24.6, 25.5, 0.36, 0.31), k(24.6, 25.5, 0.57, 0.575));
    cityCast();
    const b = at(A.boy, 0.4, 0.745, 0.47, T < 26.2 ? -1.9 : 0.1);
    void b;
    putRider();
    umbrellaIn(A.ojek, true);
    A.ojek.arms[1].rotation.set(0, 0, 0.6);
    talk(A.ojek);
    if (T > 26.2) A.boy.face("happy");
  };
  const cityUmbrella = () => {
    groundCam(k(26.5, 28.6, 1.55, 1.1), k(26.5, 28.6, 0.36, 0.47), 0.55);
    cityCast();
    at(A.boy, 0.37, 0.745, 0.45);
    at(A.girl, 0.72, 0.75, 0.56, -0.3);
    putRider();
    A.ojek.face("happy");
    umbrellaIn(A.boy, T < 28.3);
    if (T < 27.2) A.boy.face("happy");
    if (T > 27.3 && T < 28.3) talk(A.girl);
  };

  const duo = (opts: { girlTalk?: [number, number][]; boyTalk?: [number, number][] } = {}) => {
    at(A.boy, 0.27, 0.762, 0.425, 0.12);
    at(A.girl, 0.73, 0.76, 0.51, -0.2);
    outfit("scarf");
    umbrellaIn(A.boy, false);
    opts.girlTalk?.forEach(([a, b]) => T > a && T < b && talk(A.girl));
    opts.boyTalk?.forEach(([a, b]) => T > a && T < b && talk(A.boy));
  };
  const ship = () => {
    groundCam(k(28.6, 31, 1, 1.04));
    duo({ girlTalk: [[29.2, 30]], boyTalk: [[30.1, 30.8]] });
    A.boy.parts.scarf.visible = false;
    if (T > 29.6 && T < 30.2) A.boy.face("wow");
    if (T > 29.3 && T < 29.6) A.girl.face("happy");
    const q = T - 29.4;
    if (q > 0 && q < 1.8) spray.set((x, y, z) => [0.3 + (x - 0.5) * (0.5 + q), 1.2 + q * 0.8 + (y - 0.5) * (0.4 + q) - q * q * 0.25, -8 + (z - 0.5)]);
  };
  const desert = () => {
    groundCam(1.0);
    duo({ girlTalk: [[31.3, 31.9]], boyTalk: [[32, 33]] });
    A.boy.parts.scarf.visible = false;
    if (T < 31.9) A.boy.face("happy");
    for (let i = 0; i < 4; i++) puff([0.55, 0.3 + frac(T * 1.3 + i / 4) * 0.5, -7.1], 0.25, "#ffb040", 0.7 * (1 - frac(T * 1.3 + i / 4)));
  };
  const suburb = () => {
    const z = T < 36 ? k(34, 35.6, 1, 1.08) : k(36, 37.2, 1.08, 0.98);
    groundCam(z, k(34.6, 35.8, 0.5, 0.47), 0.5);
    const turned = smooth((T - 36.9) / 0.5);
    const b = at(A.boy, 0.28, 0.765, 0.43, 0.1 + (T > 34.8 && T < 36.9 ? 1.0 : 0) + turned * 3.0);
    const g = at(A.girl, 0.69, 0.755, 0.51, -0.2 - (T > 35.2 && T < 36.9 ? 0.7 : 0) - turned * 3.0);
    void b;
    void g;
    outfit("scarf");
    umbrellaIn(A.boy, false);
    if (T < 34.6) {
      A.boy.face("happy");
    } else if (T < 35.4) A.boy.face("angry");
    else if (T < 36) {
      A.boy.face("wow");
      talk(A.girl);
      A.girl.arms[0].rotation.z = -2.2;
    } else talk(A.boy, "wow");
    put(A.door, -0.02, 0.75, -14.4, 0.72);
    put(A.lady, 1.8, 0.38, -13.7, 0.7, -0.3);
    for (let i = 0; i < 20; i++) puff([(i % 5) - 2 + Math.sin(i) * 0.3, 0.3 + Math.floor(i / 5) * 0.35, -11], 1.6, "#e8c090", T > 35.6 && T < 37 ? 0.14 : 0, false);
    snow.set((x, y, z2) => [(x - 0.5) * 7, frac(y - T * 0.06) * 3.5, -3 - z2 * 8]);
    (snow.p.material as THREE.PointsMaterial).color.set("#ffe0a0");
  };
  const hall = () => {
    groundCam(k(38.4, 39.6, 1, 1.18), k(38.4, 39.6, 0.5, 0.45));
    const walk = k(37.7, 39.6, 0, 1);
    const b = at(A.boy, 0.32, 0.95, 0.39, Math.PI);
    const g = at(A.girl, 0.69, 0.92, 0.51, Math.PI);
    A.boy.root.position.z = -b.d - walk * 0.45;
    A.girl.root.position.z = -g.d - walk * 0.6;
    [A.boy, A.girl].forEach((a) => a.legs.forEach((l, i) => (l.rotation.x = Math.sin(T * 8 + i * Math.PI) * 0.3)));
    outfit("scarf");
    A.boy.parts.gogg.visible = false;
    umbrellaIn(A.boy, false);
    umbrella.root.position.x = -0.62;
  };
  const granny = () => {
    groundCam(k(39.6, 41.6, 1.02, 1.08), 0.5, 0.52);
    const gr = at(A.granny, 0.17, 0.95, 0.33, 0.35);
    const b = at(A.boy, 0.76, 0.94, 0.33, -0.55);
    void gr;
    void b;
    outfit("bare");
    A.boy.arms[0].rotation.z = T < 40.6 ? -1.1 : 0;
    if (T < 40) A.boy.face("happy");
    else if (T < 40.8) A.boy.face("wow");
    else A.boy.face("happy");
    if (T > 40.7) talk(A.granny, "wow");
    at(A.kid, 0.42, 0.72, 0.4, 0.5);
    if (T > 41.3) for (let i = 0; i < 3; i++) {
      const r = rings[i];
      r.visible = true;
      r.position.set(A.granny.root.position.x, 0.15 + i * 0.12, -gr.d);
      r.scale.setScalar(0.45);
    }
  };
  const castleGirl = () => {
    groundCam(k(41.6, 42.9, 1.0, 0.94), 0.5, 0.5);
    at(A.girl, 0.23, 0.91, 0.5, 0.3);
    at(A.boy, 0.74, 0.91, 0.4, -0.35);
    outfit("bare");
    if (T < 42.3) {
      A.girl.face("happy");
      A.boy.face("happy");
    } else {
      A.girl.arms[1].rotation.z = 1.2;
      umbrellaIn(A.boy, false);
      A.girl.face("angry");
    }
    if (T > 42.4) puff([-0.05, 0.9, -3], k(42.4, 43, 0.1, 0.7), "#bfe8ff", 0.4);
  };

  const saloonMid = () => {
    groundCam(k(43.6, 45, 1.3, 1.45), k(43.6, 45, 0.45, 0.6), 0.5);
    at(A.boy, k(43.6, 44.4, 0.28, 0.02), 0.8, 0.45, 0.2);
    outfit("bare");
    umbrellaIn(A.boy, false);
    at(A.cowboy, k(43.8, 45, 0.76, 0.66), 0.7, 0.45, -0.2, 2.8);
    at(A.butler, 0.46, 0.67, 0.47);
    A.cowboy.legs.forEach((l, i) => (l.rotation.x = Math.sin(T * 6 + i * Math.PI) * 0.25));
    put(barrels, 0.35, 0, -5.6, 0.75);
  };
  const saloonWide = () => {
    groundCam(k(45, 46.2, 0.85, 0.8), k(45, 46.2, 0.7, 0.74), 0.46);
    at(A.girl, 0.3, 0.86, 0.62, 0.15);
    if (T > 45.8) A.girl.face("happy");
    at(A.cowboy, 0.67, 0.68, 0.53, 2.6, 2.8);
    at(A.lady, 0.98, 0.69, 0.53, -0.3);
    at(A.boater, 0.8, 0.66, 0.53, -2.8, 2.8);
    if (T < 46)
      for (let i = 0; i < 3; i++) drone(i, 0.8 + i * 1.1 - (T - 45) * 0.8, 3.7 + (i % 2) * 0.35, -11, 0.28);
    for (let i = 0; i < 3; i++) explosion([i * 1.0, 3.8 + (i % 2) * 0.3, -11], 45.9 + i * 0.08, 1.6);
  };

  const lineup = (finale: boolean) => () => {
    if (finale) groundCam(k(56.3, 57.6, 1.45, 1.0), k(56.3, 57.6, 0.6, 0.5), k(56.3, 57.6, 0.62, 0.5));
    else groundCam(k(46.2, 47, 1.02, 1.12), 0.5, 0.55);
    at(A.ojek, 0.16, 0.775, 0.5, 0.1);
    A.ojek.legs.forEach((l) => l.rotation.set(-0.7, 0, 0));
    const o = A.ojek.root;
    put(bike, o.position.x, 0, o.position.z + 0.22, o.scale.x * 0.78, -Math.PI / 2 + 0.12);
    at(A.butler, 0.36, 0.79, 0.53);
    at(A.girl, 0.58, 0.795, 0.6);
    at(A.boy, 0.8, 0.785, 0.49, -0.1, 2.9);
    outfit("cowboy");
    umbrellaIn(A.boy, false);
    A.girl.face("happy");
    A.boy.face("happy");
    if (finale) {
      cheer(A.ojek, 0);
      cheer(A.butler, 1);
      cheer(A.girl, 2);
      cheer(A.boy, 3);
      at(A.lady, 1.02, 0.75, 0.55, -0.4);
      at(A.cowboy, -0.02, 0.75, 0.52, 0.4, 2.8);
      cheer(A.lady, 4);
    }
  };

  const westCards = () => {
    groundCam(k(47, 49.2, 1.0, 1.06), 0.5, 0.5);
    at(A.girl, 0.27, 0.8, 0.45, 0.25);
    at(A.boy, 0.68, 0.775, 0.29, -0.1, 2.9);
    outfit("cowboy");
    umbrellaIn(A.boy, false);
    at(A.butler, -0.02, 0.74, 0.4, 0.3);
    at(A.lady, 1.0, 0.77, 0.45, -0.3);
    A.boy.face("happy");
    A.girl.face("happy");
    if (T > 47.8 && T < 48.4) talk(A.girl, "happy");
  };
  const westAngry = () => {
    groundCam(k(49.2, 50, 1, 1.06), 0.5, 0.5);
    at(A.girl, 0.1, 0.83, 0.47, 0.7);
    at(A.boy, 0.52, 0.81, 0.3, 0.05, 2.9);
    outfit("cowboy");
    umbrellaIn(A.boy, false);
    at(A.lady, 0.82, 0.755, 0.45, -0.3);
    at(A.boater, 1.0, 0.73, 0.44, -0.6, 2.8);
    put(barrels, 1.02, 0, -4.4, 0.8);
    A.boy.face("angry");
    A.lady.face("happy");
  };
  const westMp4 = () => {
    const second = T > 50.6;
    groundCam(second ? k(50.6, 52.2, 1.06, 1.12) : 1.0, 0.5, 0.5);
    at(A.girl, 0.19, 0.79, 0.45, second ? 0.8 : 0.2);
    at(A.boy, 0.62, 0.785, 0.29, second ? -0.25 : 0, 2.9);
    outfit("cowboy");
    umbrellaIn(A.boy, false);
    at(A.butler, 0.0, 0.73, 0.43, 0.4);
    at(A.lady, 0.98, 0.76, 0.46, -0.4);
    A.boy.face("happy");
    A.girl.face("happy");
    A.lady.face("happy");
  };
  const westTalk = () => {
    groundCam(k(52.2, 53.3, 1.12, 1.05));
    at(A.girl, 0.2, 0.8, 0.45, 0.8);
    at(A.boy, 0.62, 0.79, 0.28, -0.4, 2.9);
    outfit("cowboy");
    umbrellaIn(A.boy, false);
    A.boy.arms[1].rotation.z = 0.7;
    umbrella.root.position.set(0.72, 0.8, 0.15);
    at(A.lady, 1.0, 0.76, 0.46, -0.4);
    at(A.butler, -0.02, 0.73, 0.43, 0.4);
    talk(A.girl);
  };
  const westGoggles = () => {
    groundCam(k(53.3, 55.9, 1.0, 1.09), 0.52, 0.48);
    at(A.girl, 0.05, 0.86, 0.47, 0.6);
    at(A.boy, 0.52, 0.855, 0.225, 0.02, 2.9);
    outfit("cowboy");
    A.boy.parts.goggH.visible = false;
    held.visible = true;
    umbrellaIn(A.boy, false);
    A.boy.arms[0].rotation.z = -0.15;
    at(A.lady, 0.87, 0.79, 0.43, -0.3);
    A.lady.face("happy");
    A.boy.face("angry");
    if (T > 54.2 && T < 55.6) talk(A.boy, "angry");
  };
  const westHappy = () => {
    groundCam(1.08, 0.5, 0.5);
    at(A.girl, 0.25, 0.855, 0.52, 0.3);
    at(A.boy, 0.62, 0.8, 0.3, -0.1, 2.9);
    outfit("cowboy");
    A.boy.parts.goggH.visible = false;
    held.visible = true;
    umbrellaIn(A.boy, false);
    at(A.lady, 0.93, 0.78, 0.45, -0.3);
    [A.girl, A.boy, A.lady].forEach((a) => a.face("happy"));
  };

  type Shot = [number, SetName, () => void];
  const shots: Shot[] = [
    [0, "sky", flight("#1c6be0", "#2a78e8")],
    [1.0, "sky", flight("#17904e", "#21a05a")],
    [1.67, "sky", cockpit("#a81e16", "#c62c20", { items: true })],
    [2.33, "sky", cockpit("#1c64e0", "#2a78ee", {})],
    [3.0, "sky", cockpit("#1c64e0", "#2a78ee", { acc: "mustache", face: "talk" })],
    [3.33, "sky", cockpit("#168a46", "#20a458", { acc: "glasses" })],
    [3.67, "sky", cockpit("#168a46", "#20a458", {})],
    [4.0, "sky", cockpit("#e2461c", "#e2461c", { face: "wow" })],
    [4.33, "sky", cockpit("#98160f", "#b62218", { face: "squint", hit: true })],
    [5.0, "village", villageFly],
    [7.33, "village", villageFront],
    [8.33, "sky", climbOut],
    [10.33, "sky", girlFocus],
    [13.0, "sky", transform],
    [17.5, "lantern", fall],
    [18.5, "lantern", landing],
    [19.0, "lantern", oldMan],
    [20.75, "lantern", sitting],
    [22.6, "city", cityWide],
    [24.6, "city", cityClose],
    [26.5, "city", cityUmbrella],
    [28.7, "ship", ship],
    [30.6, "desert", desert],
    [32.9, "suburb", suburb],
    [37.6, "hall", hall],
    [39.6, "castle", granny],
    [41.6, "castle", castleGirl],
    [42.9, "western", saloonMid],
    [45.0, "western", saloonWide],
    [46.2, "western", lineup(false)],
    [47.0, "western", westCards],
    [49.2, "western", westAngry],
    [50.0, "western", westMp4],
    [52.2, "western", westTalk],
    [53.3, "western", westGoggles],
    [55.9, "western", westHappy],
    [56.3, "western", lineup(true)],
  ];

  /** hologram world-swap transitions: [shot start, duration, style] */
  const transitions: Record<number, [number, "rise" | "left" | "right" | "portal"]> = {
    22.6: [1.0, "rise"],
    28.7: [0.8, "left"],
    30.6: [0.7, "right"],
    32.9: [1.1, "right"],
    37.6: [0.9, "portal"],
    42.9: [0.7, "left"],
  };

  /** plane through the camera and two screen points, keeping `inside` */
  const screenPlane = (a: [number, number], b: [number, number], inside: [number, number]) => {
    const un = ([u, v]: [number, number]) => V(u * 2 - 1, 1 - v * 2, 0.5).unproject(camera);
    const p = new THREE.Plane().setFromCoplanarPoints(camera.position.clone(), un(a), un(b));
    if (p.distanceToPoint(un(inside)) < 0) p.negate();
    return p;
  };
  const region = (style: string, q: number, shrink = 0): THREE.Plane[] => {
    const e = q * 1.1 - shrink;
    if (style === "left") return [screenPlane([e, 0], [e - 0.08, 1], [-1, 0.5])];
    if (style === "right") return [screenPlane([1 - e, 0], [1.08 - e, 1], [2, 0.5])];
    if (style === "rise") return [screenPlane([0, 1 - e], [1, 1 - e], [0.5, 2])];
    const w = 0.08 + e * 0.6, h = 0.1 + e * 0.65, c = 0.5, m = 0.48;
    return [
      screenPlane([c - w, 0], [c - w, 1], [c, m]),
      screenPlane([c + w, 0], [c + w, 1], [c, m]),
      screenPlane([0, m - h], [1, m - h], [c, m]),
      screenPlane([0, m + h], [1, m + h], [c, m]),
    ];
  };
  const holo = new THREE.MeshBasicMaterial({ color: "#8fe4ff", wireframe: true, transparent: true, opacity: 0.45, depthWrite: false });

  const drawShot = (i: number) => {
    const [, name, fn] = shots[i];
    cur = getSet(name);
    reset();
    (snow.p.material as THREE.PointsMaterial).color.set("#ffffff");
    cur.scene.add(stage);
    fn();
    return cur;
  };

  const shotIndex = (t: number) => {
    let i = 0;
    while (i + 1 < shots.length && shots[i + 1][0] <= t) i++;
    return i;
  };

  function render(t: number) {
    T = clamp(t, 0, DURATION - 0.001);
    const i = shotIndex(T);
    const tr = transitions[shots[i][0]];
    flash = T > 0.55 && T < 1.15 ? clamp(1 - Math.abs(T - 0.82) / 0.3) : 0;
    renderer.clippingPlanes = [];
    renderer.autoClear = true;

    if (tr && i > 0 && T - shots[i][0] < tr[0]) {
      const q = smooth((T - shots[i][0]) / tr[0]);
      const real = T;
      drawShot(i - 1);
      renderer.render(cur.scene, camera);
      T = real;
      drawShot(i);
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.clippingPlanes = region(tr[1], q);
      renderer.render(cur.scene, camera);
      // glowing wireframe edge
      const hidden: THREE.Object3D[] = [];
      cur.scene.traverse((o) => {
        if (o.visible && (o.userData.noHolo || (o as THREE.Sprite).isSprite || (o as THREE.Points).isPoints)) {
          o.visible = false;
          hidden.push(o);
        }
      });
      const inner = region(tr[1], q, 0.24);
      if (tr[1] === "portal") renderer.clippingPlanes = region(tr[1], q);
      else renderer.clippingPlanes = [...region(tr[1], q), ...inner.map((p) => p.clone().negate())];
      cur.scene.overrideMaterial = holo;
      holo.opacity = 0.5 * (1 - q * 0.6);
      renderer.render(cur.scene, camera);
      cur.scene.overrideMaterial = null;
      hidden.forEach((o) => (o.visible = true));
      renderer.clippingPlanes = [];
      renderer.autoClear = true;
    } else {
      drawShot(i);
      renderer.render(cur.scene, camera);
    }
  }

  return { render, flash: () => flash };
}
export type Director = ReturnType<typeof createDirector>;
