// Aset sekolah SMA dibangun pakai KODE 3D (bukan gambar datar / tekstur foto).
// Desain orisinal mengikuti patokan user: gedung 2 lantai krem-biru lembut,
// genteng cokelat, balkon/koridor lantai 2, tangga luar, tiang bendera
// Indonesia berkibar di lingkaran taman, gerbang pilar krem-biru lampu bola +
// pagar besi hitam, halaman paving, pohon bulat, kantin kanopi biru,
// perpustakaan rak buku, parkir motor beratap, bangku + taman bunga.
// Reusable: makeSekolahSMA() -> { root, update(t) } (update = bendera berkibar).
import * as THREE from "three";
import { box, canvasTex, cyl, mat, mesh, sph, texMat } from "../original/util";
import { bubbleTree, makeScooter } from "./motor-rumah";
import * as P from "./props";

const CREAM = "#f3ead2", BLUE = "#5b9bd5", BLUE_D = "#3a7ab8", TRIM = "#fbf7ec";
const ROOF = "#a96a4a", GLASS = "#a8d4ec";

function pavingTex() {
  return canvasTex(512, 512, (c, W, H) => {
    c.fillStyle = "#d8cbb2"; c.fillRect(0, 0, W, H);
    const s = 64;
    for (let y = 0; y < H / s; y++) for (let x = 0; x < W / s; x++) {
      c.fillStyle = (x + y) % 2 ? "#e2d6bd" : "#d2c2a4";
      c.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
    }
  }, [10, 10]);
}
function roofTex() {
  return canvasTex(256, 256, (c, W, H) => {
    c.fillStyle = ROOF; c.fillRect(0, 0, W, H);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      c.fillStyle = (x + y) % 2 ? "#b57a56" : "#9c5f40";
      c.beginPath(); c.arc(x * 32 + 16, y * 32 + 30, 17, Math.PI, 0); c.fill();
    }
  }, [6, 2]);
}

export interface SekolahSMA { root: THREE.Group; update: (t: number) => void }

export function makeSekolahSMA(): SekolahSMA {
  const g = new THREE.Group();
  const cream = mat(CREAM, 0.85), blue = mat(BLUE, 0.6), blueD = mat(BLUE_D, 0.6);
  const trim = mat(TRIM, 0.7), roofM = texMat(roofTex(), 0.85);

  // ---- halaman paving + rumput tepi ----
  const yard = mesh(new THREE.PlaneGeometry(30, 26), texMat(pavingTex(), 0.95), 0, 0, 2, g, false);
  yard.rotation.x = -Math.PI / 2;
  const grass = mesh(new THREE.PlaneGeometry(90, 60), mat("#69b45e", 0.95), 0, -0.04, -6, g, false);
  grass.rotation.x = -Math.PI / 2;

  // ---- gedung utama 2 lantai (menghadap +Z, di z=-10) ----
  const b = new THREE.Group(); b.position.set(0, 0, -10); g.add(b);
  box(17, 3.1, 3.6, cream, 0, 1.55, 0, b);            // lantai 1
  box(17, 2.9, 3.6, cream, 0, 4.55, 0, b);            // lantai 2
  box(17.3, 0.28, 3.9, blue, 0, 3.18, 0, b);          // lis biru antar lantai
  box(17.3, 0.24, 3.9, blue, 0, 6.05, 0, b);          // lis biru atas
  // genteng cokelat dua sisi + bubungan
  [-1, 1].forEach((s) => {
    const slope = box(18.2, 0.16, 3.1, roofM, 0, 6.95, s * 1.15, b);
    slope.rotation.x = s * 0.58;
  });
  box(18.3, 0.2, 0.4, mat("#8a5340", 0.85), 0, 7.75, 0, b);
  // gable tengah + lambang biru (lingkaran, tanpa tulisan)
  const gableShape = new THREE.Shape([new THREE.Vector2(-2.2, 6.0), new THREE.Vector2(2.2, 6.0), new THREE.Vector2(0, 7.6)]);
  const gable = mesh(new THREE.ExtrudeGeometry(gableShape, { depth: 0.25, bevelEnabled: false }), cream, 0, 0, 1.7, b);
  void gable;
  const emblem = cyl(0.42, 0.42, 0.1, blueD, 0, 6.55, 2.0, b, 24); emblem.rotation.x = Math.PI / 2;
  sph(0.16, mat("#f4ecd2", 0.5), 0, 6.6, 2.08, b, 12).scale.z = 0.4;

  // jendela kaca biru bingkai putih, dua lantai
  const win = (x: number, y: number, w = 1.7, h = 1.5) => {
    box(w + 0.16, h + 0.16, 0.1, trim, x, y, 1.82, b);
    box(w, h, 0.12, mat(GLASS, 0.15, "#3a6a8a", 0.35, 0.4), x, y, 1.84, b);
    box(0.06, h, 0.14, trim, x, y, 1.85, b);
    box(w, 0.06, 0.14, trim, x, y, 1.85, b);
    box(w + 0.3, 0.1, 0.26, blue, x, y - h / 2 - 0.12, 1.88, b);
  };
  [-6.8, -4.4, 4.4, 6.8].forEach((x) => { win(x, 1.8); win(x, 4.8); });
  win(-2.2, 4.8, 1.3, 1.4); win(2.2, 4.8, 1.3, 1.4);
  // pintu-pintu cokelat lantai 1 + pintu tengah besar
  [-5.6, 5.6].forEach((x) => { box(1.0, 2.2, 0.12, mat("#7a4a30", 0.6), x, 1.1, 1.84, b); sph(0.05, mat("#d8b040", 0.3), x + 0.32, 1.05, 1.94, b, 8); });
  box(2.2, 2.6, 0.14, mat("#6a4028", 0.55), 0, 1.3, 1.86, b);
  box(0.08, 2.6, 0.16, trim, 0, 1.3, 1.87, b);
  [-0.55, 0.55].forEach((x) => box(0.8, 1.1, 0.16, mat(GLASS, 0.15, "#3a6a8a", 0.3), x, 1.85, 1.87, b));
  // teras tengah berpilar krem-biru + tangga masuk
  box(5.4, 0.18, 1.9, trim, 0, 3.05, 2.6, b);
  [-2.4, -0.8, 0.8, 2.4].forEach((x) => { cyl(0.14, 0.16, 3.0, trim, x, 1.5, 3.3, b, 12); box(0.36, 0.5, 0.36, blue, x, 0.25, 3.3, b); });
  for (let i = 0; i < 3; i++) box(4.6 - i * 0.0, 0.14, 0.5, mat("#e6dcc4", 0.9), 0, 0.07 + i * 0.14, 4.1 - i * 0.42, b);
  // balkon/koridor lantai 2: lantai, pagar biru-krem, tiang biru
  box(15.5, 0.16, 1.25, trim, 0, 3.32, 2.35, b);
  box(15.5, 0.55, 0.1, blue, 0, 3.85, 2.95, b);
  box(15.5, 0.09, 0.16, trim, 0, 4.16, 2.95, b);
  for (let x = -7.4; x <= 7.4; x += 0.74) box(0.09, 0.5, 0.12, trim, x, 3.85, 2.96, b);
  [-7.2, -3.6, 3.6, 7.2].forEach((x) => box(0.3, 2.7, 0.3, blue, x, 4.7, 2.85, b));
  // pot tanaman di balkon
  [-6, -3, 3, 6].forEach((x) => P.plant(b, x, 2.55, 0.75));
  // tangga luar kiri naik ke balkon
  const stair = new THREE.Group(); stair.position.set(-9.6, 0, -6.4); g.add(stair);
  for (let i = 0; i < 11; i++) box(1.5, 0.14, 0.42, mat("#e6dcc4", 0.9), 0, 0.3 + i * 0.3, 2.2 - i * 0.42, stair);
  const rail = box(0.08, 0.08, 5.4, blueD, -0.8, 2.6, 0.1, stair); rail.rotation.x = 0.62;
  const rail2 = box(0.08, 0.08, 5.4, blueD, 0.8, 2.6, 0.1, stair); rail2.rotation.x = 0.62;
  box(0.12, 3.4, 0.12, blue, -0.8, 1.7, -2.0, stair); box(0.12, 3.4, 0.12, blue, 0.8, 1.7, -2.0, stair);

  // ---- tiang bendera + lingkaran taman (tengah halaman) ----
  const flagBase = new THREE.Group(); flagBase.position.set(3.1, 0, -3.6); g.add(flagBase);
  cyl(2.05, 2.2, 0.22, mat("#cfd8dc", 0.8), 0, 0.11, 0, flagBase, 36);
  cyl(1.8, 1.8, 0.3, mat("#3f8a45", 0.95), 0, 0.2, 0, flagBase, 36);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    sph(0.09, mat(["#f2a7c3", "#ffffff", "#e88bb0"][i % 3], 0.7), Math.cos(a) * 1.62, 0.42, Math.sin(a) * 1.62, flagBase, 8);
    sph(0.16, mat("#57b25e", 0.95), Math.cos(a + 0.12) * 1.45, 0.38, Math.sin(a + 0.12) * 1.45, flagBase, 8).scale.y = 0.7;
  }
  cyl(0.55, 0.7, 0.35, trim, 0, 0.35, 0, flagBase, 24);
  cyl(0.045, 0.06, 7.6, mat("#e8ecef", 0.3, undefined, 1, 0.7), 0, 4.1, 0, flagBase, 10);
  sph(0.11, mat("#d8b040", 0.3, undefined, 1, 0.8), 0, 7.98, 0, flagBase, 10);
  // bendera Indonesia berkibar: kain 2 warna, vertex digoyang di update()
  const flagGeo = new THREE.PlaneGeometry(1.9, 1.15, 18, 8);
  const flagTex = canvasTex(256, 160, (c, W, H) => {
    c.fillStyle = "#d43a2e"; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = "#ffffff"; c.fillRect(0, H / 2, W, H / 2);
  });
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.position.set(0.98, 7.25, 0); flag.castShadow = true; flagBase.add(flag);
  const flagPos = flagGeo.attributes.position as THREE.BufferAttribute;
  const flagBasePos = flagPos.array.slice();

  // ---- gerbang depan: pilar krem-biru lampu bola + pagar besi hitam ----
  const gate = new THREE.Group(); gate.position.set(0, 0, 8.6); g.add(gate);
  const pillar = (x: number) => {
    box(0.95, 2.5, 0.95, cream, x, 1.25, 0, gate);
    box(1.15, 0.22, 1.15, blue, x, 2.58, 0, gate);
    box(1.0, 0.4, 1.0, blueD, x, 0.2, 0, gate);
    cyl(0.09, 0.13, 0.22, mat("#2e3238", 0.5), x, 2.8, 0, gate, 10);
    sph(0.3, mat("#ffffff", 0.35, "#fff2cc", 0.55), x, 3.18, 0, gate, 18);
  };
  pillar(-3.4); pillar(3.4);
  const fenceRun = (x0: number, x1: number) => {
    const w = Math.abs(x1 - x0), cx = (x0 + x1) / 2, iron = mat("#23262c", 0.45, undefined, 1, 0.4);
    box(w, 0.55, 0.22, cream, cx, 0.28, 0, gate);
    for (let x = Math.min(x0, x1) + 0.16; x < Math.max(x0, x1); x += 0.32) {
      box(0.045, 1.35, 0.045, iron, x, 1.2, 0, gate);
      mesh(new THREE.ConeGeometry(0.05, 0.16, 6), mat("#c89838", 0.4, undefined, 1, 0.6), x, 1.95, 0, gate);
    }
    box(w, 0.06, 0.06, iron, cx, 1.82, 0, gate); box(w, 0.06, 0.06, iron, cx, 0.68, 0, gate);
  };
  fenceRun(-11, -3.9); fenceRun(3.9, 11);
  // daun gerbang besi terbuka ke dalam
  const leaf = (hingeX: number, dir: number, open: number) => {
    const lg = new THREE.Group(); lg.position.set(hingeX, 0, 0); lg.rotation.y = open; gate.add(lg);
    const iron = mat("#23262c", 0.45, undefined, 1, 0.4);
    for (let i = 0; i <= 7; i++) box(0.045, 1.8, 0.045, iron, dir * (0.15 + i * 0.36), 1.05, 0, lg);
    [0.25, 1.05, 1.85].forEach((y) => box(2.75, 0.07, 0.07, iron, dir * 1.42, y, 0, lg));
  };
  leaf(-2.9, 1, -0.95); leaf(2.9, -1, 0.55);

  // ---- pohon bulat + bangku + taman bunga ----
  [[-6.6, -4.6, 1.25], [6.8, -4.8, 1.15], [-8.6, 1.5, 1.0], [8.8, 2.5, 1.05]].forEach(([x, z, s], i) => {
    const t = bubbleTree(s, i); t.position.set(x, 0, z); g.add(t);
  });
  [[-3.6, -5.2], [6.2, 0.6]].forEach(([x, z]) => {
    box(1.9, 0.12, 0.55, mat("#cfd8dc", 0.8), x, 0.5, z, g);
    [-0.75, 0.75].forEach((dx) => box(0.18, 0.5, 0.5, mat("#b8c4cc", 0.8), x + dx, 0.25, z, g));
  });
  const flowerBed = (x: number, z: number, w: number) => {
    box(w, 0.3, 0.9, mat("#3f8a45", 0.95), x, 0.15, z, g).scale.y = 1;
    for (let i = 0; i < Math.floor(w * 4); i++)
      sph(0.09, mat(["#f2a7c3", "#ffffff", "#e88bb0", "#f6c453"][i % 4], 0.7), x - w / 2 + 0.25 + i * 0.24, 0.38, z + ((i % 3) - 1) * 0.24, g, 8);
  };
  flowerBed(-5.4, 7.6, 3.4); flowerBed(5.6, 7.6, 3.4); flowerBed(-5.8, -6.2, 4.2); flowerBed(6.0, -6.2, 4.2);
  // lampu taman
  [[-2.6, -1.2], [6.4, -1.4]].forEach(([x, z]) => {
    cyl(0.05, 0.07, 2.6, mat("#2e3238", 0.5), x, 1.3, z, g, 8);
    sph(0.17, mat("#ffffff", 0.35, "#fff2cc", 0.6), x, 2.75, z, g, 12);
  });

  // ---- kantin + perpustakaan kanan: kanopi biru, meja kursi, rak buku ----
  const kantin = new THREE.Group(); kantin.position.set(8.6, 0, 1.8); kantin.rotation.y = -Math.PI / 2; g.add(kantin);
  box(6.4, 2.7, 2.6, cream, 0, 1.35, -1.1, kantin);
  box(6.8, 0.16, 3.4, mat("#e8e2d2", 0.8), 0, 2.85, -0.8, kantin);
  const canopy = box(6.4, 0.09, 1.7, blueD, 0, 2.45, 1.15, kantin); canopy.rotation.x = 0.28;
  P.counter(kantin, -1.3, 0.55, 3.6, "#a8713a");
  for (let i = 0; i < 4; i++) { cyl(0.26, 0.26, 0.09, mat(["#5b9bd5", "#e88bb0", "#57b25e", "#5b9bd5"][i], 0.6), -2.6 + i * 0.85, 0.78, 1.45, kantin, 14); cyl(0.05, 0.05, 0.75, mat("#2e3238", 0.5), -2.6 + i * 0.85, 0.38, 1.45, kantin, 8); }
  P.shelf(kantin, 2.15, 0.1, 1.7, 3, 0, ["#5b9bd5", "#e88bb0", "#57b25e", "#f6c453", "#8e6cc8"]);
  P.plant(kantin, -3.1, 1.3, 0.9); P.plant(kantin, 3.1, 1.3, 0.9);

  // ---- parkir motor beratap kiri + motor ----
  const park = new THREE.Group(); park.position.set(-8.8, 0, 2.2); g.add(park);
  const proof = box(3.2, 0.1, 6.4, mat("#cfd8dc", 0.5, undefined, 1, 0.4), 0, 2.7, 0, park); proof.rotation.z = 0.1;
  [[-1.4, -3], [1.4, -3], [-1.4, 3], [1.4, 3]].forEach(([x, z]) => cyl(0.06, 0.06, 2.7, blueD, x, 1.35, z, park, 8));
  ["#159a7c", "#3a7ab8", "#7a8a99"].forEach((paint, i) => {
    const sc = makeScooter(paint);
    sc.root.scale.setScalar(0.92);
    sc.root.position.set(-0.5 + (i % 2) * 1.0, 0, -2.1 + i * 2.0);
    sc.root.rotation.y = Math.PI / 2 + (i - 1) * 0.06;
    park.add(sc.root);
  });
  // pagar biru kecil parkir
  for (let z = -3.2; z <= 3.2; z += 0.5) box(0.05, 0.8, 0.05, blueD, 1.85, 0.4, z, park);
  box(0.06, 0.06, 6.6, blueD, 1.85, 0.82, 0, park);

  const update = (t: number) => {
    // kain bendera berkibar halus, ujung bebas bergerak lebih besar
    for (let i = 0; i < flagPos.count; i++) {
      const x = flagBasePos[i * 3], y = flagBasePos[i * 3 + 1];
      const k = (x + 0.95) / 1.9;
      flagPos.setZ(i, Math.sin(t * 5.2 - k * 5.5 + y * 1.2) * 0.16 * k);
      flagPos.setY(i, y + Math.sin(t * 4.1 - k * 4.0) * 0.05 * k);
    }
    flagPos.needsUpdate = true;
    flagGeo.computeVertexNormals();
  };
  update(0);
  return { root: g, update };
}
