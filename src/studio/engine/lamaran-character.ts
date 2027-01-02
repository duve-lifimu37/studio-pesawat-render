// Karakter skill lamaran (salinan sumber kebenaran skill lamaran).
import * as THREE from "three";
import { batik, flowers, jarik, plaid, labelTex } from "./lamaran-textures";
import { makeProp, type PropName } from "./lamaran-props";

export type V3 = [number, number, number];
// TANPA GIGI (MENGIKAT, nine 2026-12-31: "tanpa gigi saja jelek
// soalnya semua karakter gigi kelihatan semua"): SEMUA bentuk
// mulut hanya bibir + rongga mulut gelap lembut (+ lidah samar
// di dasar rongga). DILARANG mesh/material gigi putih di
// senyum/ketawa/teriak/nangis/bicara/kaget. "grin" = senyum
// lebar bibir saja (nama lama dipertahankan agar film lama
// tetap jalan, visualnya tanpa gigi).
export type Mouth = "smile" | "grin" | "open" | "o" | "flat";

export interface Pose {
  p?: V3;
  ry?: number;
  rx?: number;
  rz?: number;
  lean?: number;
  hipY?: number;
  head?: V3; // pitch, yaw, roll
  l?: V3; // left hand (character's own left = +x)
  r?: V3; // right hand (-x)
  lf?: V3; // left foot
  rf?: V3;
  legPole?: V3;
  armScale?: number;
  mouth?: Mouth;
  lids?: number;
  look?: [number, number];
  brow?: number;
  // Akting alis (nine 2026-12-30 "main di alis hidung juga"):
  // kaget alis naik, marah berkerut ke dalam, sedih ujung dalam naik,
  // curiga satu alis naik, senang naik lembut.
  alis?: "netral" | "kaget" | "marah" | "sedih" | "curiga" | "senang";
  // Akting hidung: kembang cuping mengembang (marah/napas lega),
  // kerut hidung berkerut (jijik/lucu), cium hidung bergerak cium bau.
  hidung?: "netral" | "kembang" | "kerut" | "cium";
  // Preset emosi dalam orisinal (assets/preset-emosi.ts): mata
  // berkaca + air mata jatuh, alis sedih, bibir gemetar, badan
  // mengecil membungkuk, jeda hening — emosi naik bertahap.
  emosi?: "takutDitinggal" | "sedihDalam" | "malu" | "marahDitahan" | "bahagiaHaru";
  // 11 ekspresi lengkap (nine 2026-12-30): visual jelas di wajah
  ekspresi?: "maluMerona" | "tidur" | "jatuhCinta" | "gugupBerkeringat" | "kaget" | "galak" | "tertawa" | "menangis" | "tekad" | "sombong" | "sedih";
  // Baju berlayer di atas motif (anti-kembar antar pemeran)
  layer?: "seragam" | "cardigan" | "jaketDenim" | "sweaterVest" | "hoodie" | "jas" | "toga" | "none";
  hold?: PropName;
  holdAt?: V3;
  outfit?: string;
  helmet?: "red" | "blue" | "lap";
  flower?: boolean;
  tear?: boolean;
  talk?: number;
}

// Semua bahan pakaian/kaki PADAT: tidak transparan, opacity 1,
// depthWrite aktif — celana/rok/kaki/sepatu tidak boleh tembus pandang.
export const std = (color: string | number, roughness = 0.55, map?: THREE.Texture) =>
  new THREE.MeshStandardMaterial({
    color, roughness, map: map ?? null, metalness: 0,
    transparent: false, opacity: 1, depthWrite: true, side: THREE.FrontSide,
  });

export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, pos?: V3, scale?: V3, rot?: V3) {
  const m = new THREE.Mesh(geo, mat);
  if (pos) m.position.set(...pos);
  if (scale) m.scale.set(...scale);
  if (rot) m.rotation.set(...rot);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const sphere = new THREE.SphereGeometry(1, 36, 24);
export const ball = (r: number, mat: THREE.Material, pos: V3, s: V3 = [1, 1, 1], rot?: V3) =>
  mesh(sphere, mat, pos, [r * s[0], r * s[1], r * s[2]], rot);

export interface Spec {
  skin: string;
  hair: string;
  hairStyle: "swoop" | "long" | "gray" | "curly" | "bun" | "hijab" | "short"
    | "parting" | "spike" | "ponytail" | "bob" | "bunTinggi" | "curlyPendek" | "grayTipis"
    // Katalog gaya rambut dunia nyata (data AI, nine 2026-12-30):
    | "buzz" | "crew" | "undercut" | "fade" | "pompadour" | "quiff" | "slickBack"
    | "curtain" | "fringe" | "mohawk" | "mullet" | "manBun" | "topKnot" | "afro"
    | "waves" | "pixie" | "braids" | "sanggul" | "hijabSegi" | "hijabPashmina" | "none";
  // ATURAN ANTI-KEMBAR (nine, 2026-12-30): dalam satu film dilarang
  // rambut kembar, skin kembar, senyum-bibir kembar, mimik kembar. TANPA GIGI.
  // Tiga varian ini yang membedakan tiap pemeran (lihat karakter200.ts
  // validasiCastAntiKembar / pilihCastAntiKembar).
  hairVariant?: number;  // bentuk/volume/belah rambut dalam look asli
  smileVariant?: number; // TANPA GIGI: lebar bibir, lesung pipi, warna bibir, bentuk mulut
  mimicVariant?: number; // mata, iris, blush baseline
  browVariant?: number;  // bentuk alis: tebal/tipis, lurus/melengkung, jarak, warna ikut rambut/uban
  noseVariant?: number;  // bentuk hidung: mancung/pesek, lebar cuping, panjang, ujung bulat/runcing
  keriput?: number;      // 0 muda mulus, 1 orang tua agak keriput, 2-3 nenek/kakek keriput jelas (hangat berwibawa)
  outfit: string;
  female?: boolean;
  glasses?: boolean;
  mustache?: boolean;
  freckles?: boolean; // wajah bersih: jangan aktifkan (tanpa jerawat)
  peci?: boolean;
  pins?: boolean;
  scale?: number;
}

interface Outfit {
  top: THREE.Material;
  bottom: THREE.Material;
  shin: THREE.Material;
  fore?: THREE.Material;
  shoe: THREE.Material;
  skirt?: THREE.Material;
}

let outfitCache: Record<string, Outfit> | null = null;
function outfits(skin: THREE.Material): Record<string, Outfit> {
  if (!outfitCache) {
    const dark = std("#22202a", 0.6);
    const brownShoe = std("#3b2119", 0.35);
    const gold = std("#c9963f", 0.45);
    const skirt = std("#ffffff", 0.6, jarik());
    const m = (top: THREE.Material, bottom = dark, shoe = brownShoe, extra: Partial<Outfit> = {}): Outfit => ({
      top,
      bottom,
      shin: bottom,
      shoe,
      ...extra,
    });
    const jeans = std("#465a78", 0.75);
    outfitCache = {
      green: m(std("#ffffff", 0.45, batik("#13806a", "#d6d88a", "#f0b95a"))),
      jacket: m(std("#2c3a55", 0.4)),
      maroon: m(std("#ffffff", 0.45, batik("#8c1f40", "#e59aa0", "#f2c87a", [5, 3]))),
      brown: m(std("#ffffff", 0.5, batik("#5c3317", "#d9a55c", "#f3dca0"))),
      navy: m(std("#ffffff", 0.5, batik("#23406b", "#9fc3e0", "#e8d9a0"))),
      plaid: m(std("#ffffff", 0.55, plaid()), jeans, std("#e8e1d4", 0.5)),
      kebayaG: m(std("#ffffff", 0.38, flowers("#14806a", "#f1ead0", "#f2b84b")), dark, gold, { skirt }),
      kebayaM: m(std("#ffffff", 0.38, flowers("#7a1c41", "#f0c8a0", "#f2b84b")), dark, std("#a9542f", 0.4), { skirt }),
      kebayaC: m(std("#ffffff", 0.45, flowers("#d9715a", "#fbe6c8", "#ffd36b")), dark, gold, { skirt }),
      mustard: m(std("#ffffff", 0.5, flowers("#c99330", "#fbeec2", "#fff")), dark, gold, { skirt }),
      // Karakter pejabat/perwira fiktif (nine 2027-01-02, gaya gambar
      // referensi, BUKAN orang asli): kemeja krem lengan panjang +
      // celana krem; seragam hijau lengan pendek (lengan bawah kulit).
      kemejaKrem: m(std("#efe6d2", 0.62), std("#e3d7bd", 0.68), std("#241a14", 0.4)),
      blazerMerah: m(std("#c81e1e", 0.5)),
      kemejaHitam: m(std("#1c1a20", 0.55)),
      kemejaMerah: m(std("#c81e1e", 0.52)),
      seragamHijau: { top: std("#2e4a34", 0.62), fore: skin, bottom: std("#2a4430", 0.68), shin: std("#2a4430", 0.68), shoe: std("#17130f", 0.4) },
      casual: {
        top: std("#f1efe8", 0.6),
        fore: skin,
        bottom: std("#263a63", 0.7),
        shin: skin,
        shoe: skin,
      },
    };
  }
  return outfitCache;
}

const DOWN = new THREE.Vector3(0, -1, 0);

function solveIK(origin: THREE.Vector3, target: THREE.Vector3, a: number, b: number, pole: THREE.Vector3) {
  const dir = target.clone().sub(origin);
  const d = THREE.MathUtils.clamp(dir.length(), Math.abs(a - b) + 0.02, a + b - 0.002);
  dir.normalize();
  const cos = THREE.MathUtils.clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  const elbow = dir.clone().multiplyScalar(a * cos).addScaledVector(perp, a * Math.sqrt(1 - cos * cos));
  const end = dir.clone().multiplyScalar(d);
  const q1 = new THREE.Quaternion().setFromUnitVectors(DOWN, elbow.clone().normalize());
  const lower = end.sub(elbow).normalize();
  const q2 = new THREE.Quaternion().setFromUnitVectors(DOWN, lower).premultiply(q1.clone().invert());
  return [q1, q2] as const;
}

export class Character {
  root = new THREE.Group();
  get headGroup() { return this.head; }
  private body = new THREE.Group();
  private torso = new THREE.Group();
  private head = new THREE.Group();
  private hairGroup = new THREE.Group(); // rambut/aksesoris: follow-through paling akhir
  private arms: { s: THREE.Group; e: THREE.Group; side: number; upper: THREE.Mesh; fore: THREE.Mesh; cuff: THREE.Mesh }[] = [];
  private legs: { h: THREE.Group; k: THREE.Group; side: number; thigh: THREE.Mesh; shin: THREE.Mesh; shoe: THREE.Group }[] = [];
  private torsoMesh!: THREE.Mesh;
  private skirt?: THREE.Mesh;
  private eyes: { g: THREE.Group; iris: THREE.Group; lid: THREE.Mesh; open: THREE.Group; closed: THREE.Mesh }[] = [];
  private brows: { m: THREE.Mesh; x: number; y: number; z: number; rz: number; side: number }[] = [];
  private nose = new THREE.Group();
  private noseWings: THREE.Mesh[] = [];
  private noseTip!: THREE.Mesh;
  private noseWrinkle = new THREE.Group();
  private mouths = {} as Record<Mouth, THREE.Object3D>;
  private helmets: Record<string, THREE.Group> = {};
  private flower?: THREE.Object3D;
  private tears = new THREE.Group();
  private blushes: THREE.Mesh[] = [];
  private sweat = new THREE.Group();
  private hearts = new THREE.Group();
  private layers = new Map<string, THREE.Group>();
  private props = new Map<PropName, THREE.Object3D>();
  private skinMat: THREE.MeshStandardMaterial;
  // MOTION TIDAK KAKU (nine 2026-12-31 "perbaiki motion kaku"):
  // pose dihaluskan antar frame (easing eksponensial per bagian
  // tubuh) supaya transisi antar beat tidak lompat/patah, plus
  // napas, goyangan berat badan, kepala menoleh halus, gestur
  // berlapis. Amplitudo goyangan kecil: tangan kontak tetap
  // menempel permukaan (anti-tembus tidak rusak).
  private lastTime = -1;
  private sm = {
    p: null as V3 | null, ry: 0, rx: 0, rz: 0, hipY: 0.9, lean: 0,
    head: [0, 0, 0] as V3, l: null as V3 | null, r: null as V3 | null,
    lf: null as V3 | null, rf: null as V3 | null, lids: 0.1, brow: 0, talkAmp: 0, blush: 0,
  };
  // SPRING BERLAPIS (prinsip motion nine 2026-12-31, referensi
  // bang-motion, implementasi orisinal kita): tiap bagian tubuh
  // punya pegas+delay sendiri — mata mendahului kepala, badan
  // bergerak dulu, kepala menyusul, rambut/aksesoris paling
  // akhir berayun lalu settle; overshoot kecil, tidak mantul
  // berlebihan; overlapping action, tidak ada yang membeku.
  private vel: Record<string, number> = {};
  private hairRot: V3 = [0, 0, 0];
  private prevHead: V3 = [0, 0, 0];
  private eyeLook: [number, number] = [0, 0];
  private spec: Spec;
  private outfit = "";

  constructor(spec: Spec) {
    this.spec = spec;
    this.skinMat = std(spec.skin, 0.52);
    const skin = this.skinMat;
    this.root.add(this.body);
    this.root.rotation.order = "YXZ";
    this.torso.position.y = 0.9;
    this.body.add(this.torso);

    // torso
    const profile = (spec.female
      ? [[0, -0.14], [0.27, -0.12], [0.28, 0.04], [0.23, 0.22], [0.27, 0.42], [0.25, 0.56], [0.14, 0.65], [0.085, 0.68]]
      : [[0, -0.05], [0.25, -0.02], [0.31, 0.14], [0.31, 0.32], [0.29, 0.48], [0.25, 0.59], [0.14, 0.66], [0.085, 0.69]]
    ).map(([x, y]) => new THREE.Vector2(x, y));
    this.torsoMesh = mesh(new THREE.LatheGeometry(profile, 40), skin, [0, 0, 0], [1.02, 1, 0.82]);
    this.torso.add(this.torsoMesh);
    this.torso.add(mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 20), skin, [0, 0.7, 0]));
    this.torso.add(mesh(new THREE.TorusGeometry(0.105, 0.026, 10, 28), std("#e5cd8c", 0.5), [0, 0.66, 0.005], [1, 1, 1], [Math.PI / 2 + 0.15, 0, 0]));
    const btn = std("#f2e3ad", 0.3);
    if (!spec.female) for (let i = 0; i < 4; i++) this.torso.add(ball(0.018, btn, [0, 0.54 - i * 0.14, 0.247 + (i > 1 ? 0.012 : -0.002)]));
    else {
      const gold = new THREE.MeshStandardMaterial({ color: "#f0c04a", roughness: 0.25, metalness: 0.5 });
      for (const sx of [-1, 1])
        this.torso.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.4, 8), gold, [sx * 0.042, 0.46, 0.225], [1, 1, 1], [0.04, 0, sx * 0.19]));
      this.torso.add(ball(0.035, gold, [0, 0.27, 0.215], [1, 1.4, 0.6]));
    }

    // arms
    for (const side of [1, -1]) {
      const s = new THREE.Group();
      s.position.set(side * 0.275, 0.53, 0);
      const e = new THREE.Group();
      e.position.y = -0.31;
      const upper = mesh(new THREE.CapsuleGeometry(0.09, 0.27, 6, 18), skin, [0, -0.15, 0]);
      const fore = mesh(new THREE.CapsuleGeometry(0.075, 0.24, 6, 18), skin, [0, -0.13, 0]);
      const cuff = mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.05, 18), std("#e5cd8c", 0.6), [0, -0.25, 0]);
      const hand = new THREE.Group();
      hand.position.y = -0.33;
      hand.add(ball(0.07, skin, [0, -0.015, 0], [0.9, 1.15, 0.72]));
      hand.add(ball(0.028, skin, [-side * 0.052, 0.01, 0.028], [1, 1.5, 1], [0, 0, side * 0.5]));
      for (let i = -1; i <= 1; i++) hand.add(ball(0.022, skin, [i * 0.033, -0.082, 0], [1, 1.7, 1]));
      e.add(fore, cuff, hand);
      s.add(upper, e);
      this.torso.add(s);
      this.arms.push({ s, e, side, upper, fore, cuff });
    }

    // legs
    for (const side of [1, -1]) {
      const h = new THREE.Group();
      h.position.set(side * 0.135, 0.9, 0);
      const k = new THREE.Group();
      k.position.y = -0.42;
      const thigh = mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.42, 20), skin, [0, -0.21, 0]);
      const shin = mesh(new THREE.CylinderGeometry(0.105, spec.female ? 0.07 : 0.102, 0.42, 20), skin, [0, -0.21, 0]);
      k.add(ball(0.105, skin, [0, 0, 0]));
      const shoe = new THREE.Group();
      shoe.position.y = -0.42;
      shoe.add(ball(0.11, skin, [0, 0, 0.055], [1, 0.72, 1.55]));
      shoe.add(ball(0.112, std("#d8c9b0", 0.6), [0, -0.042, 0.055], [1.02, 0.3, 1.56]));
      k.add(shin, shoe);
      h.add(thigh, k);
      this.body.add(h);
      this.legs.push({ h, k, side, thigh, shin, shoe });
    }

    // Rok SELALU dibuat untuk semua karakter (ditampilkan hanya bila
    // outfit ber-rok). Bug lama: rok hanya dibuat bila female, jadi
    // karakter non-female ber-outfit kebaya kakinya disembunyikan tanpa
    // rok pengganti -> badan melayang tembus pandang, hanya sepatu.
    // Profil dilebarkan sampai menutup betis, hem di atas sepatu.
    const prof = [[0.255, 0.1], [0.27, 0.14], [0.255, 0.4], [0.27, 0.7], [0.28, 0.86], [0.24, 0.98]].map(([x, y]) => new THREE.Vector2(x, y));
    this.skirt = mesh(new THREE.LatheGeometry(prof, 40), skin, [0, 0, 0], [1.22, 1, 1.0]);
    this.skirt.visible = false;
    this.body.add(this.skirt);

    this.buildHead();
    this.head.position.y = 1.09;
    this.torso.add(this.head);
    this.root.scale.setScalar(spec.scale ?? 1);
    this.setOutfit(spec.outfit);
    this.root.visible = false;
  }

  private buildHead() {
    const s = this.spec;
    const skin = this.skinMat;
    const R = 0.47;
    const h = this.head;
    h.add(this.hairGroup);
    h.add(ball(R, skin, [0, 0, 0], [1.02, 0.95, 0.95]));
    const surf = (x: number, y: number, off = 0) => {
      const k = 1 - (x / (R * 1.02)) ** 2 - (y / (R * 0.95)) ** 2;
      return R * 0.95 * Math.sqrt(Math.max(0, k)) + off;
    };
    const white = std("#fbf7f0", 0.25);
    const mv = ((s.mimicVariant ?? 0) % 24 + 24) % 24;
    const IRIS = ["#6a3a1f", "#4a2a16", "#7a4a22", "#3a2012", "#5d3418", "#83552a"];
    const irisM = std(IRIS[mv % IRIS.length], 0.2);
    const eyeScale = 0.92 + (mv % 5) * 0.04;          // ukuran mata beda
    const eyeGap = 0.16 + (mv % 4) * 0.006;           // jarak mata beda
    // Alis bervariasi tiap pemeran (browVariant 0-23): tebal/tipis,
    // panjang, melengkung/lurus, tinggi, jarak antar alis, kemiringan.
    const bv = ((s.browVariant ?? mv) % 24 + 24) % 24;
    const browThick = (s.female ? 0.009 : 0.015) + (bv % 4) * 0.0032;
    const browLift = ((bv * 7) % 5 - 2) * 0.009;
    const browLen = 0.095 + (bv % 5) * 0.007;
    const browArc = 1.15 + ((bv * 3) % 5) * 0.16;     // busur: kecil=lurus, besar=melengkung
    const browGap = (bv % 3) * 0.008;                  // jarak antar alis
    const browTilt = ((bv * 5) % 5 - 2) * 0.045;
    const uban = s.hairStyle === "gray" || s.hairStyle === "grayTipis" || (s.keriput ?? 0) >= 2;
    const browColor = uban ? ["#6b6266", "#7d7478", "#5d5558", "#8a8286"][bv % 4]
      : new THREE.Color(s.hair).lerp(new THREE.Color("#000000"), 0.25).getStyle();
    const blushOp = 0; // blush hanya momen malu merona sebentar, lalu hilang
    const black = std("#160c08", 0.2);
    const shine = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    for (const side of [-1, 1]) {
      const x = side * eyeGap;
      const y = 0.005;
      const g = new THREE.Group();
      g.position.set(x, y, surf(x, y, -0.022));
      g.rotation.y = Math.asin(x / R) * 0.75;
      const open = new THREE.Group();
      open.add(ball(0.098 * eyeScale, white, [0, 0, 0], [1.08, 0.88, 0.38]));
      const iris = new THREE.Group();
      iris.add(ball(0.054, irisM, [0, 0, 0.032], [1, 1, 0.3]));
      iris.add(ball(0.032, black, [0, 0, 0.045], [1, 1, 0.25]));
      iris.add(mesh(sphere, shine, [0.018, 0.02, 0.055], [0.012, 0.012, 0.006]));
      open.add(iris);
      const lid = mesh(new THREE.SphereGeometry(0.1, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2), skin, [0, 0, 0], [1.12, 0.93, 0.62]);
      open.add(lid);
      const closed = mesh(new THREE.TorusGeometry(0.068, 0.014, 8, 20, Math.PI), black, [0, -0.02, 0.045]);
      g.add(open, closed);
      h.add(g);
      this.eyes.push({ g, iris, lid, open, closed });

      const bx = x + side * browGap;
      const brow = mesh(new THREE.TorusGeometry(browLen, browThick, 8, 20, browArc), std(browColor, 0.65),
        [bx, 0.045 + browLift, surf(bx, 0.145, 0.014)], [1, s.female ? 1.12 : 0.92, 1],
        [0, Math.asin(bx / R) * 0.8, Math.PI / 2 - browArc / 2 + side * browTilt]);
      h.add(brow);
      this.brows.push({ m: brow, x: bx, y: 0.045 + browLift, z: brow.position.z, rz: brow.rotation.z, side });

      h.add(ball(0.095, skin, [side * 0.475, -0.04, -0.03], [0.55, 1.15, 0.85]));
      h.add(ball(0.045, std("#b96a48", 0.6), [side * 0.515, -0.04, -0.005], [0.35, 1.1, 0.8]));
      const blush = new THREE.Mesh(
        new THREE.CircleGeometry(0.075, 24),
        new THREE.MeshBasicMaterial({ color: "#e07868", transparent: true, opacity: blushOp, depthWrite: false }),
      );
      blush.position.set(side * 0.27, -0.13, surf(side * 0.27, -0.13, 0.008));
      blush.rotation.set(0.25, side * 0.62, 0);
      blush.visible = false; h.add(blush); this.blushes.push(blush); void blushOp;
      if (s.freckles)
        for (const [dx, dy] of [[0.25, -0.1], [0.31, -0.14], [0.27, -0.17]])
          h.add(ball(0.014, std("#c2463a", 0.5), [side * dx, dy, surf(dx, dy, 0.002)], [1, 1, 0.6]));
      const tear = ball(0.026, new THREE.MeshStandardMaterial({ color: "#d9f2ff", roughness: 0.05, emissive: "#6a8a9a" }), [side * 0.2, -0.15, surf(0.2, -0.15, 0.02)], [0.8, 1.4, 0.7]);
      this.tears.add(tear);
      if (s.female) {
        h.add(ball(0.03, std("#fff8ee", 0.15), [side * 0.5, -0.17, 0.01]));
      }
    }
    h.add(this.tears);
    // keringat gugup: tetes biru muda di dahi/pelipis, meluncur turun
    for (const [sx, sy] of [[-0.3, 0.3], [0.34, 0.24], [-0.42, 0.08], [0.44, 0.02]] as const) {
      const d = ball(0.032, new THREE.MeshStandardMaterial({ color: "#bfe6ff", roughness: 0.05, emissive: "#5a8aaa" }),
        [sx, sy, surf(sx, sy, 0.03)], [0.75, 1.5, 0.6]);
      this.sweat.add(d);
    }
    this.sweat.visible = false; h.add(this.sweat);
    // mata hati jatuh cinta: hati pink kecil berbinar di depan mata
    for (const side of [-1, 1]) {
      const heart = new THREE.Group();
      const hm = new THREE.MeshStandardMaterial({ color: "#f0568a", roughness: 0.35, emissive: "#c93a6a", emissiveIntensity: 0.5 });
      heart.add(ball(0.045, hm, [-0.035, 0.03, 0], [1, 1, 0.55]));
      heart.add(ball(0.045, hm, [0.035, 0.03, 0], [1, 1, 0.55]));
      const tip = mesh(new THREE.ConeGeometry(0.062, 0.11, 14), hm, [0, -0.045, 0], [1, 1, 0.55], [Math.PI, 0, 0]);
      heart.add(tip);
      heart.position.set(side * 0.17, 0.02, surf(side * 0.17, 0.02, 0.09));
      this.hearts.add(heart);
    }
    this.hearts.visible = false; h.add(this.hearts);
    // Hidung bervariasi tiap pemeran (noseVariant 0-23), tetap
    // ganteng/cantik bersih patokan lamaran: mancung sedang/pesek
    // lucu, lebar cuping, panjang batang, ujung bulat/runcing.
    const nv = ((s.noseVariant ?? mv) % 24 + 24) % 24;
    const noseMat = std(new THREE.Color(s.skin).multiplyScalar(0.94).getStyle(), 0.45);
    const noseDark = std(new THREE.Color(s.skin).multiplyScalar(0.78).getStyle(), 0.6);
    const mancung = 0.82 + (nv % 5) * 0.11;            // 0.82 pesek .. 1.26 mancung
    const cupingW = 0.85 + ((nv * 3) % 5) * 0.1;       // lebar cuping
    const noseLen = 0.85 + ((nv * 7) % 5) * 0.09;      // panjang batang hidung
    const tipR = 0.052 + (nv % 4) * 0.005;
    const tipPointy = (nv % 3) * 0.12;                 // ujung bulat -> runcing
    this.nose.position.set(0, -0.105, surf(0, -0.1, 0.012));
    // batang hidung dari antara mata turun ke ujung
    const bridge = ball(0.042, noseMat, [0, 0.075 * noseLen, -0.012], [0.72 * cupingW, 1.9 * noseLen, 0.75 * mancung]);
    this.nose.add(bridge);
    this.noseTip = ball(tipR, noseMat, [0, 0, 0.028 * mancung], [1.02 - tipPointy * 0.5, 0.92 + tipPointy, 0.95 * mancung]);
    this.nose.add(this.noseTip);
    for (const sx of [-1, 1]) {
      const wing = ball(0.034, noseMat, [sx * 0.045 * cupingW, -0.018, 0.012], [1.05, 0.8, 0.85]);
      wing.userData.base = wing.scale.clone();
      this.nose.add(wing); this.noseWings.push(wing);
      this.nose.add(ball(0.013, noseDark, [sx * 0.026 * cupingW, -0.032, 0.038 * mancung], [1.15, 0.65, 0.5]));
    }
    // garis kerut hidung (muncul saat akting kerut/jijik/lucu)
    for (let i = 0; i < 2; i++)
      this.noseWrinkle.add(mesh(new THREE.TorusGeometry(0.045 - i * 0.008, 0.0045, 6, 18, 1.7), noseDark,
        [0, 0.085 + i * 0.032, 0.03], [1, 0.55, 1], [0.3, 0, Math.PI / 2 - 0.85]));
    this.noseWrinkle.visible = false;
    this.nose.add(this.noseWrinkle);
    h.add(this.nose);

    // mouths
    const sv = ((s.smileVariant ?? 0) % 24 + 24) % 24;
    const smileW = 0.78 + (sv % 6) * 0.09;            // lebar bibir beda
    const lipThick = 0.011 + (sv % 4) * 0.0022;       // tebal bibir beda
    const LIPS = ["#7a2320", "#8c2f28", "#6e1f22", "#94403a", "#7f2a30"];
    const lip = std(LIPS[sv % LIPS.length], 0.45);
    const inside = std("#571f1c", 0.65);              // rongga mulut gelap lembut
    const tongue = std("#b45a52", 0.6);               // lidah samar, bukan gigi
    const my = -0.232;
    const mz = surf(0, my, 0.004);
    const mk = () => {
      const g = new THREE.Group();
      g.position.set(0, my, mz);
      g.rotation.x = 0.42;
      h.add(g);
      return g;
    };
    const smile = mk();
    smile.add(mesh(new THREE.TorusGeometry(0.085 * smileW, 0.013, 8, 24, 1.9), lip, [0, 0.055, 0], [1, 0.85 + (sv % 4) * 0.12, 1], [0, 0, -Math.PI / 2 - 0.95]));
    // lesung pipi: kiri / kanan / dua / tidak ada, sesuai varian
    for (const sx of [-1, 1]) if (sv % 4 === 3 || (sv % 4 === 1 && sx < 0) || (sv % 4 === 2 && sx > 0))
      smile.add(ball(0.016, std(new THREE.Color(s.skin).multiplyScalar(0.82).getStyle(), 0.6), [sx * 0.085 * smileW, 0.01, 0.012], [1, 1, 0.5]));
    const half = (r: number) => new THREE.CircleGeometry(r, 28, Math.PI, Math.PI);
    // grin = senyum/ketawa lebar BIBIR SAJA, tanpa gigi: rongga
    // gelap lembut + bibir atas/bawah + lidah samar di dasar.
    const grin = mk();
    grin.add(mesh(half(0.092 * smileW), inside, [0, 0.022, 0.006], [1, 0.62 + (sv % 4) * 0.09, 1]));
    grin.add(ball(0.04 * smileW, tongue, [0, -0.028, 0.004], [1.25, 0.42, 0.22]));
    grin.add(mesh(new THREE.TorusGeometry(0.092 * smileW, lipThick, 8, 24, Math.PI), lip, [0, 0.022, 0.01], [1, 0.72, 1], [0, 0, Math.PI]));
    grin.add(mesh(new THREE.TorusGeometry(0.088 * smileW, lipThick * 0.8, 8, 24, Math.PI), lip, [0, 0.024, 0.01], [1, 0.34, 1]));
    for (const sx of [-1, 1]) if (sv % 4 === 3 || (sv % 4 === 1 && sx < 0) || (sv % 4 === 2 && sx > 0))
      grin.add(ball(0.016, std(new THREE.Color(s.skin).multiplyScalar(0.82).getStyle(), 0.6), [sx * 0.095 * smileW, 0.012, 0.012], [1, 1, 0.5]));
    // open = bicara/teriak: rongga + lidah samar + bibir, tanpa gigi.
    const open = mk();
    open.add(mesh(half(0.072), inside, [0, 0.022, 0.008]));
    open.add(ball(0.036, tongue, [0, -0.034, 0.004], [1.15, 0.48, 0.25]));
    open.add(mesh(new THREE.TorusGeometry(0.072, lipThick, 8, 24, Math.PI), lip, [0, 0.022, 0.01], [1, 0.9, 1], [0, 0, Math.PI]));
    open.add(mesh(new THREE.TorusGeometry(0.068, lipThick * 0.8, 8, 24, Math.PI), lip, [0, 0.024, 0.01], [1, 0.4, 1]));
    const o = mk();
    o.add(ball(0.035, inside, [0, 0, 0], [1, 1.1, 0.35]));
    o.add(mesh(new THREE.TorusGeometry(0.036, lipThick * 0.9, 8, 20), lip, [0, 0, 0.008], [1, 1.12, 1]));
    const flat = mk();
    flat.add(mesh(new THREE.CapsuleGeometry(0.011, 0.085, 4, 8), lip, [0, 0, 0.004], [1, 1, 1], [0, 0, Math.PI / 2]));
    this.mouths = { smile, grin, open, o, flat };

    // Keriput orang tua (nine 2026-12-30): tua agak keriput halus,
    // nenek/kakek lebih jelas, tetap hangat bersih tidak menakutkan.
    // Pola garis beda tiap pemeran mengikuti mimicVariant (anti-kembar).
    const kr = s.keriput ?? 0;
    if (kr > 0) {
      const garis = std(new THREE.Color(s.skin).multiplyScalar(0.86).getStyle(), 0.7);
      const tebal = 0.0035 + kr * 0.0016;
      const nDahi = kr; // garis dahi 1-3
      for (let i = 0; i < nDahi; i++) {
        const y = 0.24 + i * 0.055 + ((mv + i) % 3) * 0.008;
        h.add(mesh(new THREE.TorusGeometry(0.2 - i * 0.02, tebal, 6, 24, 1.5), garis,
          [0, y, surf(0, y, 0.004)], [1, 0.55, 1], [0.35, 0, Math.PI / 2 - 0.75]));
      }
      for (const sx of [-1, 1]) {
        // sudut mata (crow's feet) 1-3 garis
        for (let i = 0; i < kr; i++)
          h.add(mesh(new THREE.CapsuleGeometry(tebal, 0.028, 3, 6), garis,
            [sx * 0.3, 0.02 - i * 0.035, surf(0.3, 0, 0.006)], [1, 1, 1], [0, sx * 0.7, sx * (1.1 + i * 0.25)]));
        // garis pipi / nasolabial dari hidung ke sudut mulut
        h.add(mesh(new THREE.CapsuleGeometry(tebal + 0.001, 0.055 + kr * 0.014, 3, 6), garis,
          [sx * (0.125 + (mv % 3) * 0.01), -0.185, surf(0.125, -0.185, 0.004)], [1, 1, 1], [0.35, sx * 0.45, sx * 0.65]));
        if (kr >= 2) // garis bawah mata nenek/kakek
          h.add(mesh(new THREE.TorusGeometry(0.075, tebal, 6, 18, 1.6), garis,
            [sx * eyeGap, -0.085, surf(eyeGap, -0.085, 0.01)], [1, 0.6, 1], [0.2, sx * 0.3, Math.PI + 0.75]));
      }
      if (kr >= 3) // garis sekitar mulut kakek/nenek paling tua
        h.add(mesh(new THREE.TorusGeometry(0.11, tebal, 6, 24, Math.PI), garis,
          [0, -0.21, surf(0, -0.21, 0.008)], [1, 0.8, 1], [0.42, 0, Math.PI]));
    }
    if (s.mustache && !s.female) // cewek dilarang berkumis (nine 2027-01-02)
      for (const sx of [-1, 1])
        h.add(ball(0.055, std("#2a1c18", 0.8), [sx * 0.052, -0.18, surf(0.05, -0.18, 0.008)], [1.4, 0.45, 0.6], [0, 0, -sx * 0.3]));
    if (s.glasses) {
      const gm = std("#3a1c12", 0.3);
      for (const sx of [-1, 1]) {
        h.add(mesh(new THREE.TorusGeometry(0.125, 0.015, 8, 32), gm, [sx * 0.172, 0.0, 0.485], [1, 0.95, 1], [0, sx * 0.2, 0]));
        h.add(mesh(new THREE.BoxGeometry(0.015, 0.018, 0.46), gm, [sx * 0.475, 0.03, 0.22], [1, 1, 1], [0, sx * 0.38, 0]));
      }
      h.add(mesh(new THREE.BoxGeometry(0.09, 0.016, 0.016), gm, [0, 0.025, 0.505]));
    }
    if (s.hairStyle !== "none") this.buildHair();
  }

  private buildHair() {
    const s = this.spec;
    const h = this.hairGroup; // rambut+peci+pins+bunga+helm ikut ayunan follow-through
    const hm = new THREE.MeshStandardMaterial({ color: s.hair, roughness: s.hairStyle === "gray" ? 0.55 : 0.27, metalness: 0.08 });
    const back = (r: number, gap: number, theta: number, pos: V3, sc: V3 = [1, 1, 1], mat: THREE.Material = hm) => {
      const g = new THREE.SphereGeometry(r, 48, 28, Math.PI / 2 + gap, Math.PI * 2 - gap * 2, 0, theta);
      const m = mesh(g, mat, pos, sc);
      (mat as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
      return m;
    };
    const cap = (r: number, theta: number, pos: V3, tilt: number, sc: V3 = [1, 1, 1], mat: THREE.Material = hm) =>
      mesh(new THREE.SphereGeometry(r, 48, 20, 0, Math.PI * 2, 0, theta), mat, pos, sc, [tilt, 0, 0]);
    const lock = (r: number, pos: V3, sc: V3, rot: V3) => h.add(ball(r, hm, pos, sc, rot));

    const hv = ((s.hairVariant ?? 0) % 24 + 24) % 24;
    const mir = hv % 2 ? -1 : 1;                       // belah kiri/kanan
    const vol = 0.92 + (hv % 5) * 0.05;                // volume rambut

    // --- Katalog gaya rambut dunia (bentuk 3D beda terlihat) ---
    const gaya = s.hairStyle;
    if (["buzz","crew","undercut","fade","pompadour","quiff","slickBack","curtain","fringe","mohawk","mullet","manBun","topKnot","afro","waves","pixie","braids","sanggul","hijabSegi","hijabPashmina"].includes(gaya)) {
      const clothCols = ["#f2e3c4","#e8d8ee","#d7ecd9","#f6d9d2","#d9e6f2","#efe0b8"];
      if (gaya === "buzz") { h.add(cap(0.492, Math.PI*0.42, [0,0.03,-0.02], -0.12, [1.02,0.9,1])); }
      else if (gaya === "crew") { h.add(back(0.495,1.5,Math.PI*0.55,[0,0.02,-0.035])); h.add(cap(0.5,Math.PI*0.3,[0,0.04,-0.01],-0.15,[1.02,vol,1])); lock(0.2,[0,0.43,0.08],[1.5,0.55*vol,1.2],[0.15,0,0]); }
      else if (gaya === "undercut" || gaya === "fade") {
        h.add(cap(0.5,Math.PI*0.3,[0,0.05,-0.01],-0.18,[1.0,vol,1]));
        lock(0.26,[mir*-0.08,0.42,0.1],[1.5,0.8*vol,1.3],[0.2,mir*0.15,mir*0.2]);
        if (gaya === "fade") h.add(cap(0.494,Math.PI*0.46,[0,0.015,-0.03],-0.1,[1.01,0.85,1]));
      }
      else if (gaya === "pompadour") { h.add(back(0.497,1.45,Math.PI*0.58,[0,0.02,-0.035])); lock(0.3,[0,0.5,0.16],[1.25,1.05*vol,1.25],[0.35,0,0]); lock(0.24,[0,0.44,-0.08],[1.4,0.8*vol,1.3],[0,0,0]); }
      else if (gaya === "quiff") { h.add(back(0.497,1.45,Math.PI*0.58,[0,0.02,-0.035])); h.add(cap(0.5,Math.PI*0.32,[0,0.04,-0.01],-0.15)); lock(0.22,[mir*0.05,0.48,0.2],[1.15,0.95*vol,1.0],[0.45,0,mir*-0.15]); }
      else if (gaya === "slickBack") { h.add(back(0.5,1.35,Math.PI*0.66,[0,0.03,-0.05])); for(let i=-1;i<=1;i++) lock(0.2,[i*0.16,0.44,-0.12],[0.85,0.6*vol,1.7],[-0.35,0,i*0.1]); }
      else if (gaya === "curtain") { h.add(back(0.5,1.3,Math.PI*0.64,[0,0.02,-0.04])); h.add(cap(0.505,Math.PI*0.3,[0,0.04,-0.01],-0.1)); for(const sx of[-1,1]) lock(0.2,[sx*0.2,0.32,0.24],[0.95,1.15*vol,0.9],[0.25,sx*-0.2,sx*0.35]); }
      else if (gaya === "fringe") { h.add(back(0.5,1.35,Math.PI*0.62,[0,0.02,-0.04])); h.add(cap(0.505,Math.PI*0.34,[0,0.04,0],0.05)); lock(0.24,[0,0.3,0.3],[1.7,0.75*vol,0.7],[0.3,0,0]); }
      else if (gaya === "mohawk") { for(let i=0;i<6;i++){ const z=0.3-i*0.13; lock(0.15,[0,0.5-Math.abs(i-2)*0.03,z],[0.42,1.45*vol,0.85],[-0.15,0,0]); } }
      else if (gaya === "mullet") { h.add(cap(0.5,Math.PI*0.3,[0,0.04,-0.01],-0.15)); lock(0.22,[0,0.42,0.12],[1.4,0.65*vol,1.2],[0.2,0,0]); lock(0.3,[0,-0.18,-0.34],[1.15,1.7,0.62],[0.1,0,0]); }
      else if (gaya === "manBun" || gaya === "topKnot") { h.add(back(0.5,1.35,Math.PI*0.64,[0,0.02,-0.04])); h.add(cap(0.505,Math.PI*0.32,[0,0.04,-0.01],-0.12)); lock(gaya==="topKnot"?0.15:0.19,[0,gaya==="topKnot"?0.56:0.5,-0.14],[1,1,1],[0,0,0]); }
      else if (gaya === "afro") { for(let i=0;i<42;i++){ const u=(i+0.5)/42, th=Math.acos(1-u*0.8), ph=i*2.39996, rr=0.5; const x=Math.sin(th)*Math.cos(ph)*rr, z=Math.sin(th)*Math.sin(ph)*rr*0.95-0.03; let y=Math.cos(th)*rr+0.08; if(z>0.24&&y<0.32)y=0.33; h.add(ball(0.17*vol,hm,[x,y,z],[1,0.9,1])); } }
      else if (gaya === "waves") { h.add(back(0.53,1.1,Math.PI*0.74,[0,0.015,-0.05])); h.add(cap(0.515,Math.PI*0.3,[0,0.04,-0.01],-0.1)); for(const sx of[-1,1]) for(let i=0;i<4;i++) lock(0.16,[sx*(0.4+((i%2)?0.05:-0.02)),0.05-i*0.24,-0.1],[0.85,1.15,0.9],[0,0,sx*(i%2?0.3:-0.15)]); }
      else if (gaya === "pixie") { h.add(back(0.5,1.3,Math.PI*0.6,[0,0.02,-0.04])); h.add(cap(0.505,Math.PI*0.32,[0,0.04,-0.01],-0.12)); lock(0.2,[mir*-0.16,0.36,0.18],[1.3,0.7*vol,1.1],[0.25,mir*0.2,mir*0.4]); }
      else if (gaya === "braids") { h.add(back(0.51,1.2,Math.PI*0.68,[0,0.02,-0.04])); h.add(cap(0.51,Math.PI*0.3,[0,0.04,-0.01],-0.1)); for(const sx of[-1,1]) for(let i=0;i<6;i++) lock(0.085,[sx*(0.42-(i%2)*0.05),0.02-i*0.16,-0.08],[1,1.15,1],[0,0,sx*0.2]); }
      else if (gaya === "sanggul") { h.add(back(0.51,1.25,Math.PI*0.67,[0,0.02,-0.035])); h.add(cap(0.505,Math.PI*0.32,[0,0.04,-0.01],-0.14)); lock(0.3,[0,-0.02,-0.44],[1.35,1.05,0.9],[0,0,0]); }
      else { // hijabSegi / hijabPashmina
        const cloth = std(clothCols[hv % clothCols.length], 0.65);
        h.add(back(0.54,1.02,Math.PI*0.8,[0,0.02,-0.03],[1,1.02,1],cloth));
        h.add(cap(0.525,Math.PI*0.26,[0,0.04,0],0.02,[1.03,1,1.02],cloth));
        h.add(mesh(new THREE.CylinderGeometry(0.25,0.42,0.3,28),cloth,[0,-0.48,-0.03]));
        if (gaya === "hijabSegi") h.add(mesh(new THREE.ConeGeometry(0.3,0.42,24),cloth,[0,-0.62,0.16],[1,1,0.55],[0.25,0,0]));
        else lock(0.2,[mir*0.42,-0.3,0.05],[0.6,1.9,0.9],[0,0,mir*0.12]);
      }
    } else if (s.hairStyle === "swoop" || s.hairStyle === "short" || s.hairStyle === "parting" || s.hairStyle === "spike") {
      const pendek = s.hairStyle === "short";
      h.add(back(0.497, 1.45, Math.PI * (pendek ? 0.52 : 0.6), [0, 0.02, -0.035]));
      h.add(cap(0.5, Math.PI * (pendek ? 0.27 : 0.34), [0, 0.035, -0.015], -0.18, [1.03, vol, 1]));
      if (s.hairStyle === "spike") {
        for (let i = -2; i <= 2; i++)
          lock(0.16, [i * 0.13, 0.47 + (2 - Math.abs(i)) * 0.035, 0.05 - Math.abs(i) * 0.03], [0.75, 1.5 * vol, 0.9], [0.15, 0, -i * 0.22]);
      } else if (s.hairStyle === "parting") {
        lock(0.26, [mir * -0.2, 0.37, 0.13], [1.25, 0.66 * vol, 1.3], [0.22, mir * 0.25, mir * 0.45]);
        lock(0.24, [mir * 0.24, 0.34, 0.14], [1.05, 0.62 * vol, 1.25], [0.22, mir * -0.2, mir * -0.35]);
        lock(0.22, [mir * 0.05, 0.46, -0.04], [1.3, 0.7 * vol, 1.3], [0, 0, mir * -0.15]);
      } else {
        const k = pendek ? 0.62 : 1; // short jauh lebih tipis/pendek dari swoop
        lock(0.27, [mir * -0.14, 0.36, 0.14], [1.55 * k, 0.72 * vol * k, 1.3], [0.22, mir * 0.2, mir * 0.28]);
        lock(0.25, [mir * 0.22, 0.35, 0.15], [1.2 * k, 0.72 * vol * k, 1.3], [0.22, mir * -0.25, mir * -0.5]);
        lock(0.24, [0.02, 0.45, -0.02], [1.45 * k, 0.75 * vol * k, 1.35], [0, 0, 0.1]);
      }
    } else if (s.hairStyle === "long" || s.hairStyle === "bob" || s.hairStyle === "ponytail") {
      h.add(back(0.53, 1.12, Math.PI * 0.72, [0, 0.015, -0.05]));
      h.add(cap(0.515, Math.PI * 0.3, [0, 0.04, -0.01], -0.1));
      lock(0.26, [-0.2, 0.34, 0.14], [1.35, 0.68, 1.3], [0.2, 0.2, 0.55]);
      lock(0.26, [0.22, 0.33, 0.13], [1.3, 0.68, 1.3], [0.2, -0.2, -0.55]);
      const panjang = s.hairStyle === "bob" ? 0.95 : s.hairStyle === "ponytail" ? 0.55 : 1.55 + (hv % 4) * 0.22;
      for (const sx of [-1, 1]) lock(0.21, [sx * 0.4, -0.1 - panjang * 0.1, -0.13], [0.82, panjang, 1], [0.05, 0, sx * 0.1]);
      lock(0.4, [0, -0.2, -0.22], [1.15, s.hairStyle === "bob" ? 0.8 : 1.25, 0.65], [0, 0, 0]);
      if (s.hairStyle === "ponytail") {
        lock(0.17, [mir * 0.1, 0.42, -0.34], [0.85, 0.85, 0.85], [0, 0, 0]);
        lock(0.15, [mir * 0.16, -0.05, -0.42], [0.72, 2.1, 0.72], [0.18, 0, mir * -0.14]);
      }
    } else if (s.hairStyle === "bun" || s.hairStyle === "bunTinggi") {
      h.add(back(0.51, 1.25, Math.PI * 0.67, [0, 0.02, -0.035]));
      h.add(cap(0.505, Math.PI * 0.32, [0, 0.04, -0.01], -0.14));
      lock(0.29, [-0.13, 0.34, 0.12], [1.5, 0.7, 1.3], [0.2, 0.2, 0.3]);
      lock(0.23, [0.25, 0.33, 0.12], [1.15, 0.72, 1.3], [0.2, -0.2, -0.55]);
      const tinggi = s.hairStyle === "bunTinggi";
      lock(0.25 * vol, [mir * (hv % 3) * 0.03, tinggi ? 0.44 : 0.12, tinggi ? -0.3 : -0.47], [1.2, 1, 0.9], [0, 0, 0]);
    } else if (s.hairStyle === "gray" || s.hairStyle === "curly" || s.hairStyle === "curlyPendek" || s.hairStyle === "grayTipis") {
      h.add(back(0.5, 1.4, Math.PI * 0.62, [0, 0.02, -0.035]));
      h.add(cap(0.49, Math.PI * 0.33, [0, 0.05, -0.02], -0.2));
      const n = s.hairStyle === "curly" ? 34 : s.hairStyle === "curlyPendek" ? 26 : s.hairStyle === "grayTipis" ? 18 : 30;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        const th = Math.acos(1 - u * 0.75);
        const ph = i * 2.39996;
        const rr = 0.46;
        const x = Math.sin(th) * Math.cos(ph) * rr;
        const z = Math.sin(th) * Math.sin(ph) * rr * 0.95 - 0.03;
        let y = Math.cos(th) * rr + 0.06;
        if (z > 0.22 && y < 0.3) y = 0.31;
        h.add(ball((s.hairStyle === "curly" ? 0.14 : s.hairStyle === "curlyPendek" ? 0.105 : 0.125) * vol, hm, [x, y, z], [1, 0.82, 1]));
      }
      if (s.hairStyle === "curly") lock(0.2, [mir * 0.04, 0.46, 0.2], [1.6, 0.85 * vol, 1.1], [0.2, 0, mir * 0.12]);
    } else if (s.hairStyle === "hijab") {
      const HIJAB = ["#f2e3c4", "#e8d8ee", "#d7ecd9", "#f6d9d2", "#d9e6f2", "#efe0b8"];
      const cloth = std(HIJAB[hv % HIJAB.length], 0.65);
      h.add(back(0.54, 1.02, Math.PI * 0.8, [0, 0.02, -0.03], [1, 1.02, 1], cloth));
      h.add(cap(0.525, Math.PI * 0.26, [0, 0.04, 0], 0.02, [1.03, 1, 1.02], cloth));
      h.add(mesh(new THREE.CylinderGeometry(0.25, 0.42, 0.3, 28), cloth, [0, -0.48, -0.03]));
    }

    if (s.peci) h.add(mesh(new THREE.CylinderGeometry(0.34, 0.39, 0.25, 36), std("#141216", 0.75), [0, 0.53, -0.04], [1, 1, 1.05], [-0.08, 0, 0]));
    if (s.pins) {
      const gold = new THREE.MeshStandardMaterial({ color: "#f3c34f", roughness: 0.25, metalness: 0.6 });
      for (const [x, y, z] of [[-0.46, 0.2, 0.25], [-0.49, 0.08, 0.2]]) {
        for (let i = 0; i < 6; i++)
          h.add(ball(0.027, gold, [x, y + Math.sin((i * Math.PI) / 3) * 0.045, z + Math.cos((i * Math.PI) / 3) * 0.045]));
        h.add(ball(0.025, gold, [x - 0.02, y, z]));
      }
    }

    // jasmine flower (hero)
    const fl = new THREE.Group();
    const fw = std("#fffdf4", 0.5);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      fl.add(ball(0.052, fw, [Math.cos(a) * 0.065, Math.sin(a) * 0.065, 0], [1.2, 0.75, 0.35], [0, 0, a]));
    }
    fl.add(ball(0.032, std("#e9b73a"), [0, 0, 0.022]));
    fl.position.set(-0.47, 0.11, 0.27);
    fl.rotation.y = -0.85;
    h.add(fl);
    this.flower = fl;

    for (const [name, color] of [["red", "#d81f26"], ["blue", "#5b86a8"]] as const) {
      const g = new THREE.Group();
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.12, metalness: 0.15, side: THREE.DoubleSide });
      g.add(cap(0.6, Math.PI * 0.44, [0, 0.07, -0.02], -0.16, [1.02, 1, 1.04], m));
      g.add(back(0.6, 1.2, Math.PI * 0.6, [0, 0.07, -0.02], [1.02, 1, 1.02], m));
      const strap = std("#17151a", 0.6);
      for (const sx of [-1, 1]) g.add(mesh(new THREE.CapsuleGeometry(0.018, 0.5, 4, 8), strap, [sx * 0.44, -0.28, 0.14], [1, 1, 1], [0, 0, sx * 0.55]));
      if (name === "red") {
        const t = labelTex(256, 128, "#d81f26", "#ffffff", ["PANTANG", "MUNDUR"], 48);
        const label = mesh(new THREE.CylinderGeometry(0.605, 0.622, 0.17, 24, 1, true, -0.5, 1.0), new THREE.MeshStandardMaterial({ map: t, roughness: 0.2 }), [0, 0.36, -0.08]);
        label.scale.set(1, 1, 1);
        g.add(label);
      }
      h.add(g);
      this.helmets[name] = g;
    }
  }

  /** Baju berlayer di atas motif: seragam/cardigan/jaket denim/
   * sweater vest/hoodie/jas/toga. Bentuk+detail beda jelas, motif
   * dasar tetap terlihat di lengan/leher. Anti-kembar antar pemeran. */
  private setLayer(name: string) {
    this.layers.forEach((g, k) => (g.visible = k === name));
    if (name === "none" || this.layers.has(name)) return;
    const g = new THREE.Group();
    const prof = [[0.3, -0.06], [0.345, 0.12], [0.345, 0.32], [0.325, 0.48], [0.285, 0.6], [0.17, 0.67]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const badan = (warna: string, rough = 0.7, y0 = 0, sy = 1) => {
      const m = mesh(new THREE.LatheGeometry(prof, 36), std(warna, rough), [0, y0, 0], [1.04, sy, 0.86]);
      g.add(m); return m;
    };
    const kotak = (w: number, hgt: number, d: number, warna: string, x: number, y: number, z: number, rz = 0, rx = 0) => {
      const m = mesh(new THREE.BoxGeometry(w, hgt, d), std(warna, 0.65), [x, y, z], [1, 1, 1], [rx, 0, rz]);
      g.add(m); return m;
    };
    if (name === "seragam") {
      badan("#f4f6f8", 0.55);
      kotak(0.2, 0.07, 0.03, "#2e4a7a", -0.13, 0.63, 0.2, 0.5); kotak(0.2, 0.07, 0.03, "#2e4a7a", 0.13, 0.63, 0.2, -0.5); // kerah
      kotak(0.09, 0.05, 0.02, "#f0c04a", 0.17, 0.48, 0.27); // badge nama emas
      kotak(0.16, 0.04, 0.1, "#2e4a7a", -0.3, 0.6, 0); kotak(0.16, 0.04, 0.1, "#2e4a7a", 0.3, 0.6, 0); // epaulet
      kotak(0.05, 0.42, 0.02, "#c93a4a", 0, 0.36, 0.285); // dasi
    } else if (name === "cardigan") {
      badan("#c98a5a", 0.9);
      kotak(0.16, 0.62, 0.03, "#f6ead8", 0, 0.3, 0.275); // bukaan depan, motif/kaos terlihat
      for (let i = 0; i < 4; i++) g.add(ball(0.02, std("#5c3a20", 0.5), [0.1, 0.52 - i * 0.15, 0.29]));
      kotak(0.13, 0.11, 0.03, "#b57a4c", -0.19, 0.08, 0.25); kotak(0.13, 0.11, 0.03, "#b57a4c", 0.19, 0.08, 0.25); // saku
    } else if (name === "jaketDenim") {
      badan("#3a5f9e", 0.8);
      kotak(0.15, 0.6, 0.03, "#f2f2f2", 0, 0.3, 0.275);
      kotak(0.2, 0.08, 0.04, "#2e4f86", -0.14, 0.63, 0.18, 0.55); kotak(0.2, 0.08, 0.04, "#2e4f86", 0.14, 0.63, 0.18, -0.55);
      kotak(0.13, 0.12, 0.03, "#2e4f86", -0.2, 0.42, 0.25); kotak(0.13, 0.12, 0.03, "#2e4f86", 0.2, 0.42, 0.25); // saku dada
      for (let i = 0; i < 4; i++) g.add(ball(0.018, std("#d8dee8", 0.3), [0.095, 0.52 - i * 0.15, 0.29]));
    } else if (name === "sweaterVest") {
      badan("#7a9a5e", 0.95, 0.02, 0.92);
      kotak(0.2, 0.3, 0.03, "#f6f2e8", 0, 0.52, 0.27, 0, 0); // V-neck kemeja dalam
      kotak(0.34, 0.07, 0.03, "#e8dcc0", 0, 0.02, 0.26); // rib bawah
      kotak(0.05, 0.5, 0.02, "#5e7a46", -0.14, 0.32, 0.285); kotak(0.05, 0.5, 0.02, "#5e7a46", 0.14, 0.32, 0.285); // garis argyle-ish
    } else if (name === "hoodie") {
      badan("#e07840", 0.9);
      const hood = mesh(new THREE.TorusGeometry(0.2, 0.085, 12, 24, Math.PI), std("#c95f2c", 0.9), [0, 0.66, -0.08], [1, 1.15, 1], [0.5, 0, Math.PI]);
      g.add(hood); // tudung di belakang leher
      kotak(0.3, 0.16, 0.04, "#c95f2c", 0, 0.06, 0.26); // kantong kanguru
      kotak(0.03, 0.22, 0.02, "#fff4e0", -0.07, 0.48, 0.29, 0.12); kotak(0.03, 0.22, 0.02, "#fff4e0", 0.07, 0.48, 0.29, -0.12); // tali
    } else if (name === "jas") {
      badan("#2c3242", 0.55);
      kotak(0.17, 0.55, 0.03, "#f8f8f8", 0, 0.34, 0.275); // kemeja putih
      kotak(0.16, 0.34, 0.035, "#1e2432", -0.15, 0.5, 0.27, 0.42); kotak(0.16, 0.34, 0.035, "#1e2432", 0.15, 0.5, 0.27, -0.42); // lapel
      kotak(0.05, 0.4, 0.02, "#7a2e4a", 0, 0.4, 0.295); // dasi
      kotak(0.07, 0.05, 0.02, "#f2a7c3", 0.2, 0.52, 0.27, 0.3); // pocket square
    } else if (name === "toga") {
      badan("#23202c", 0.7);
      kotak(0.18, 0.85, 0.04, "#f0c04a", 0, 0.3, 0.27, 0.62); // selempang emas diagonal
      kotak(0.15, 0.5, 0.03, "#f8f4e8", 0, 0.36, 0.28); // kemeja dalam
      const cap = new THREE.Group(); // topi toga di kepala
      cap.add(mesh(new THREE.BoxGeometry(0.62, 0.035, 0.62), std("#23202c", 0.6), [0, 0, 0], [1, 1, 1], [0, 0.4, 0]));
      cap.add(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.14, 20), std("#23202c", 0.6), [0, -0.07, 0]));
      cap.add(ball(0.035, std("#f0c04a", 0.4), [0.24, -0.12, 0.12], [1, 1.6, 1])); // rumbai
      cap.position.set(0, 0.52, -0.02); cap.rotation.z = 0.06;
      this.head.add(cap); g.userData.cap = cap;
    }
    g.visible = true;
    this.torso.add(g);
    this.layers.set(name, g);
    this.layers.forEach((gg, k) => { gg.visible = k === name; if (gg.userData.cap) gg.userData.cap.visible = k === name; });
  }

  private setOutfit(name: string) {
    if (this.outfit === name) return;
    this.outfit = name;
    const o = outfits(this.skinMat)[name];
    const bare = name === "casual";
    const lenganPendek = name === "seragamHijau";
    this.torsoMesh.material = o.top;
    for (const a of this.arms) {
      a.upper.material = o.top;
      a.fore.material = bare || lenganPendek ? this.skinMat : o.top;
      a.cuff.visible = !bare && !lenganPendek;
    }
    for (const l of this.legs) {
      l.thigh.material = o.bottom;
      l.shin.material = bare && this.spec.female ? this.skinMat : o.shin; // cowok celana panjang semua
      (l.k.children[0] as THREE.Mesh).material = bare ? this.skinMat : o.shin;
      (l.shoe.children[0] as THREE.Mesh).material = bare ? this.skinMat : o.shoe;
      l.shoe.children[1].visible = !bare;
      // Kaki/celana/sepatu selalu padat terlihat; rok panjang menutup
      // kaki dari luar, tidak pernah kaki dihilangkan.
      l.thigh.visible = l.shin.visible = true;
      l.k.children[0].visible = true;
      l.shoe.visible = true;
    }
    if (this.skirt) {
      this.skirt.visible = !!o.skirt && !!this.spec.female; // cowok celana, bukan rok (nine)
      if (o.skirt) {
        o.skirt.side = THREE.DoubleSide; // hem rok tidak tembus pandang dari bawah/samping
        this.skirt.material = o.skirt;
      }
    }
  }

  pose(o: Pose, time: number) {
    this.root.visible = true;
    this.setOutfit(o.outfit ?? this.spec.outfit);
    // --- penghalus gerak antar frame (anti kaku/lompat) ---
    const dt = time - this.lastTime;
    const snap = this.lastTime < 0 || dt <= 0 || dt > 0.5;
    this.lastTime = time;
    // pegas teredam: k kekakuan, zeta redaman (<1 overshoot
    // kecil lalu settle; tangan/kaki zeta ~1 agar kontak aman)
    const spring1 = (key: string, cur: number, tgt: number, k: number, zeta: number) => {
      if (snap) { this.vel[key] = 0; return tgt; }
      let x = cur, v = this.vel[key] ?? 0;
      const c = 2 * zeta * Math.sqrt(k), sub = 3, hstep = dt / sub;
      for (let i = 0; i < sub; i++) { v += (k * (tgt - x) - c * v) * hstep; x += v * hstep; }
      this.vel[key] = v;
      return x;
    };
    const zetaDari = (tau: number) => (tau >= 0.08 ? 0.76 : tau >= 0.06 ? 0.92 : 1.0);
    const smV = (key: string, cur: V3 | null, tgt: V3, tau: number, snapDist = 99): V3 => {
      if (!cur || snap || Math.hypot(tgt[0] - cur[0], tgt[1] - cur[1], tgt[2] - cur[2]) > snapDist) {
        this.vel[key + "0"] = this.vel[key + "1"] = this.vel[key + "2"] = 0;
        return [...tgt] as V3;
      }
      const k = 1 / (tau * tau), z = zetaDari(tau);
      return [0, 1, 2].map((i) => spring1(key + i, cur[i], tgt[i], k, z)) as V3;
    };
    const smA = (key: string, cur: number, tgt: number, tau: number) => {
      let d = tgt - cur;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      if (snap || Math.abs(d) > 1.25) { this.vel[key] = 0; return tgt; }
      return spring1(key, cur, cur + d, 1 / (tau * tau), zetaDari(tau));
    };
    const smN = (key: string, cur: number, tgt: number, tau: number) =>
      spring1(key, cur, tgt, 1 / (tau * tau), zetaDari(tau));
    const p = smV("p", this.sm.p, o.p ?? [0, 0, 0], 0.1, 0.95); // pindah tempat jauh = potong kamera, snap
    this.sm.p = p;
    this.sm.ry = smA("ry", this.sm.ry, o.ry ?? 0, 0.09);
    this.sm.rx = smA("rx", this.sm.rx, o.rx ?? 0, 0.11);
    this.sm.rz = smA("rz", this.sm.rz, o.rz ?? 0, 0.11);
    this.root.position.set(...p);
    this.root.rotation.set(this.sm.rx, this.sm.ry, this.sm.rz);
    const phase = this.spec.skin.charCodeAt(2) + (p[0] + p[2]) * 3;
    // napas + pindah berat badan halus (tidak membeku)
    const napasGerak = Math.sin(time * 1.9 + phase);
    const breathe = napasGerak * 0.011;
    const hipY = smN("hipY", this.sm.hipY, o.hipY ?? 0.9, 0.09); this.sm.hipY = hipY;
    this.torso.position.y = hipY + breathe;
    this.torso.scale.set(1 + napasGerak * 0.008, 1, 1 + napasGerak * 0.012); // dada mengembang bernapas
    this.sm.lean = smN("lean", this.sm.lean, o.lean ?? 0, 0.1);
    this.torso.rotation.x = this.sm.lean + Math.sin(time * 1.9 + phase + 0.6) * 0.012;
    this.torso.rotation.z = Math.sin(time * 0.85 + phase) * 0.016; // goyang berat badan
    this.torso.rotation.y = Math.sin(time * 0.62 + phase * 1.7) * 0.02;
    const talking = o.talk ?? 0;
    const hrT = o.head ?? [0, 0, 0];
    this.sm.head = smV("head", this.sm.head, hrT, 0.085);
    const hr = this.sm.head;
    this.head.rotation.set(
      hr[0] + (o.ekspresi === "tidur" ? 0.3 : o.ekspresi === "sombong" ? -0.22 : o.ekspresi === "tekad" ? -0.06 : 0)
        + Math.sin(time * 4.6 + phase) * 0.022 * talking + napasGerak * 0.008,
      hr[1] + Math.sin(time * 0.75 + phase) * 0.045 + Math.sin(time * 0.31 + phase * 2.3) * 0.03,
      hr[2] + Math.sin(time * 1.05 + phase) * 0.024,
    );
    // RAMBUT FOLLOW-THROUGH: tertinggal dari gerak kepala/badan,
    // berayun pegas lembut lalu settle (amplitudo kecil aman).
    {
      const hv: V3 = snap ? [0, 0, 0] : [
        (hr[0] - this.prevHead[0]) / dt, (hr[1] - this.prevHead[1]) / dt, (hr[2] - this.prevHead[2]) / dt,
      ];
      this.prevHead = [...hr] as V3;
      const clampN = (v: number, m: number) => Math.max(-m, Math.min(m, v));
      const tgtHair: V3 = [
        clampN(-hv[0] * 0.028, 0.07) + Math.sin(time * 1.7 + phase) * 0.006,
        clampN(-hv[1] * 0.032, 0.085),
        clampN(-hv[2] * 0.028 - (this.vel["p0"] ?? 0) * 0.012, 0.075) + Math.cos(time * 1.45 + phase) * 0.006,
      ];
      this.hairRot = [0, 1, 2].map((i) => spring1("hair" + i, this.hairRot[i], tgtHair[i], 42, 0.52)) as V3;
      this.hairGroup.rotation.set(...this.hairRot);
      this.hairGroup.position.y = spring1("hairY", this.hairGroup.position.y,
        clampN(-(this.vel["p1"] ?? 0) * 0.012, 0.03), 55, 0.55);
    }

    const hands: THREE.Vector3[] = [];
    for (const a of this.arms) {
      const raw = (a.side === 1 ? o.l : o.r) ?? [a.side * 0.42, -0.05, 0.03];
      // gestur berlapis mikro (kecil, tangan kontak tetap menempel)
      const micro: V3 = [
        raw[0] + Math.sin(time * 1.6 + phase + a.side * 1.9) * 0.007,
        raw[1] + Math.sin(time * 1.9 + phase + a.side) * 0.009,
        raw[2] + Math.cos(time * 1.35 + phase + a.side * 2.6) * 0.006,
      ];
      const key = a.side === 1 ? "l" : "r";
      this.sm[key] = smV(key, this.sm[key], micro, 0.07);
      const t = this.sm[key]!;
      const target = new THREE.Vector3(...t);
      const k = o.armScale ?? 1;
      a.s.scale.setScalar(k);
      const local = target.clone().sub(a.s.position).divideScalar(k).add(a.s.position);
      // raised hands keep the elbow tucked underneath, low hands push it outwards
      const up = THREE.MathUtils.smoothstep(target.y, 0.3, 0.6);
      const pole = new THREE.Vector3(a.side * (0.9 - up * 0.6), -0.1 - up * 1.4, -0.7 + up * 0.3);
      const [q1, q2] = solveIK(a.s.position, local, 0.31, 0.33, pole);
      a.s.quaternion.copy(q1);
      a.e.quaternion.copy(q2);
      hands.push(target);
    }
    for (const l of this.legs) {
      l.h.position.y = hipY;
      const key = l.side === 1 ? "lf" : "rf";
      this.sm[key] = smV(key, this.sm[key], (l.side === 1 ? o.lf : o.rf) ?? [l.side * 0.15, 0.075, 0], 0.045);
      const t = this.sm[key]!;
      const [q1, q2] = solveIK(l.h.position, new THREE.Vector3(...t), 0.42, 0.42, o.legPole ? new THREE.Vector3(...o.legPole) : new THREE.Vector3(l.side * 0.1, 0, 1));
      l.h.quaternion.copy(q1);
      l.k.quaternion.copy(q2);
      const total = q1.clone().multiply(q2);
      // keep soles flat on ground unless lying down
      l.shoe.quaternion.copy(o.rx ? new THREE.Quaternion() : total.invert());
    }
    if (this.skirt) this.skirt.position.y = hipY - 0.9;

    this.setLayer(o.layer ?? "none");
    // 11 ekspresi lengkap -> alis/hidung/mulut/kelopak/merona/keringat/hati
    const eks = o.ekspresi;
    const EKS: Record<string, Partial<Pose>> = {
      maluMerona: { alis: "sedih", hidung: "kerut", mouth: "smile", lids: 0.45 },
      tidur: { alis: "netral", mouth: "flat", lids: 1 },
      jatuhCinta: { alis: "senang", mouth: "grin", lids: 0.15 },
      gugupBerkeringat: { alis: "kaget", hidung: "kembang", mouth: "o", lids: 0.1 },
      kaget: { alis: "kaget", hidung: "kembang", mouth: "o", lids: 0 },
      galak: { alis: "marah", hidung: "kembang", mouth: "flat", lids: 0.35 },
      tertawa: { alis: "senang", mouth: "grin", lids: 0.55 },
      menangis: { alis: "sedih", hidung: "kerut", mouth: "flat", lids: 0.4 },
      tekad: { alis: "marah", hidung: "kembang", mouth: "flat", lids: 0.22 },
      sombong: { alis: "curiga", mouth: "grin", lids: 0.5 },
      sedih: { alis: "sedih", hidung: "kerut", mouth: "flat", lids: 0.4 },
    };
    const eksPose: Partial<Pose> = eks ? EKS[eks] : {};
    o = { ...o, ...eksPose }; // ekspresi menang atas alis/mulut pose biasa
    // Merah pipi HANYA saat malu merona sebentar (dan lembut di
    // happy ending jatuhCinta), memudar halus lalu HILANG total.
    // Dilarang baseline blush tampil terus (nine 2027-01-01).
    const blushTgt = eks === "maluMerona" ? 0.26 : eks === "jatuhCinta" ? 0.2 : 0;
    this.sm.blush = smN("blush", this.sm.blush ?? 0, blushTgt, 0.14);
    this.blushes.forEach((b) => {
      (b.material as THREE.MeshBasicMaterial).opacity = this.sm.blush;
      b.visible = this.sm.blush > 0.01;
      const sc = 0.85 + this.sm.blush * 0.5;
      b.scale.set(sc, sc, 1);
    });
    this.sweat.visible = eks === "gugupBerkeringat";
    if (this.sweat.visible) this.sweat.position.y = -(((time * 0.7) % 1) * 0.14);
    this.hearts.visible = eks === "jatuhCinta";
    if (this.hearts.visible) this.hearts.scale.setScalar(1 + Math.sin(time * 6) * 0.14); // berbinar berdenyut
    // face
    let mouth: Mouth = o.mouth ?? "smile";
    if (talking && (mouth === "open" || mouth === "smile" || mouth === "grin")) mouth = "open";
    (Object.keys(this.mouths) as Mouth[]).forEach((k) => (this.mouths[k].visible = k === mouth));
    // bukaan mulut bicara naik-turun halus mengikuti suara (bukan
    // kedip ganti bentuk), bibir saja tanpa gigi.
    const ampT = talking ? 0.72 + 0.38 * Math.abs(Math.sin(time * 8.5 + phase) * 0.7 + Math.sin(time * 13.7) * 0.3) : 1;
    this.sm.talkAmp = smN("talkAmp", this.sm.talkAmp, ampT, 0.035);
    (this.mouths.open as THREE.Object3D).scale.set(1, this.sm.talkAmp, 1);
    const blink = (time + phase * 0.37) % 3.7 < 0.13;
    const lidsT = blink ? 1 : (o.lids ?? 0.08 + (((this.spec.mimicVariant ?? 0) % 4) * 0.035));
    this.sm.lids = smN("lids", this.sm.lids, lidsT, blink ? 0.03 : 0.09);
    const lids = this.sm.lids;
    // MATA MENDAHULUI KEPALA: iris menoleh ke arah tujuan kepala
    // lebih dulu (pegas cepat), kepala menyusul di belakangnya.
    const lookT: [number, number] = o.look ?? [
      Math.max(-1, Math.min(1, hrT[1] * 0.95 + Math.sin(time * 0.53 + phase) * 0.18)),
      Math.max(-1, Math.min(1, -hrT[0] * 0.75)),
    ];
    this.eyeLook = [
      spring1("eye0", this.eyeLook[0], lookT[0], 320, 0.9),
      spring1("eye1", this.eyeLook[1], lookT[1], 320, 0.9),
    ];
    const look = this.eyeLook;
    for (const e of this.eyes) {
      e.open.visible = lids < 0.9;
      e.closed.visible = lids >= 0.9;
      e.lid.rotation.x = THREE.MathUtils.lerp(-0.95, 1.05, lids);
      e.iris.position.set(look[0] * 0.036, look[1] * 0.025, 0);
    }
    // Akting alis: preset emosi + brow numerik lama tetap jalan.
    this.sm.brow = smN("brow", this.sm.brow, o.brow ?? 0, 0.09);
    const b = this.sm.brow;
    const emosi = o.emosi;
    const alis = o.alis ?? (emosi === "takutDitinggal" || emosi === "sedihDalam" || emosi === "malu" ? "sedih"
      : emosi === "marahDitahan" ? "marah" : emosi === "bahagiaHaru" ? "senang" : "netral");
    for (const br of this.brows) {
      let dy = Math.max(0, b) * 0.035, drz = br.side * b * -0.22, dx = 0, sy = 1;
      if (alis === "kaget") { dy += 0.052; sy = 1.25; }
      else if (alis === "senang") { dy += 0.02; sy = 1.1; }
      else if (alis === "marah") { dy -= 0.018; drz += br.side * 0.42; dx = -br.side * 0.014; }
      else if (alis === "sedih") { dy += 0.012; drz -= br.side * 0.38; dx = -br.side * 0.006; }
      else if (alis === "curiga" && br.side > 0) { dy += 0.055; drz -= 0.18; }
      else if (alis === "curiga") { dy -= 0.008; drz += br.side * 0.15; }
      br.m.position.set(br.x + dx, br.y + dy, br.z);
      br.m.rotation.z = br.rz + drz;
      br.m.scale.y = (this.spec.female ? 1.12 : 0.92) * sy;
    }
    // Akting hidung: cuping kembang, kerut, cium bau + napas halus.
    const hid = o.hidung ?? (emosi === "takutDitinggal" || emosi === "sedihDalam" ? "kerut"
      : emosi === "marahDitahan" ? "kembang" : "netral");
    const napas = 1 + Math.sin(time * 2.1 + phase) * 0.03;
    let wingS = napas, tipY = 0, wrinkle = false, noseX = 0, noseRz = 0, noseSy = 1;
    if (hid === "kembang") { wingS = 1.38; tipY = 0.008; }
    else if (hid === "kerut") { wingS = 0.92; tipY = 0.016; wrinkle = true; noseSy = 0.88; }
    else if (hid === "cium") {
      const sniff = Math.sin(time * 16 + phase);
      wingS = 1.18 + sniff * 0.14; noseX = sniff * 0.006; noseRz = sniff * 0.05; tipY = 0.006 + Math.abs(sniff) * 0.006;
    }
    this.noseWings.forEach((w) => { const bs = w.userData.base as THREE.Vector3; w.scale.set(bs.x * wingS, bs.y * wingS, bs.z); });
    this.noseTip.position.y = tipY;
    this.noseWrinkle.visible = wrinkle;
    this.nose.position.x = noseX;
    this.nose.rotation.z = noseRz;
    this.nose.scale.y = noseSy;
    this.helmets.red.visible = o.helmet === "red";
    this.helmets.blue.visible = o.helmet === "blue";
    if (o.helmet === "lap") {
      this.helmets.red.visible = false;
    }
    this.flower!.visible = !!o.flower;
    const nangis = !!o.tear || eks === "menangis" || emosi === "takutDitinggal" || emosi === "sedihDalam" || emosi === "bahagiaHaru";
    this.tears.visible = nangis;
    if (nangis) { // air mata jatuh perlahan lalu muncul lagi
      const jatuh = ((time * 0.45 + phase) % 1);
      this.tears.position.y = -jatuh * 0.16;
      this.tears.scale.setScalar(0.75 + jatuh * 0.45);
    }
    if (emosi) { // bibir gemetar halus, tidak menangis keras
      const gem = Math.sin(time * 26 + phase) * 0.06 + Math.sin(time * 17) * 0.04;
      const m = this.mouths[mouth] as THREE.Object3D;
      m.scale.set(1 + gem * 0.4, 1 + gem, 1);
    }

    this.props.forEach((pr) => (pr.visible = false));
    if (o.hold) {
      let pr = this.props.get(o.hold);
      if (!pr) {
        pr = makeProp(o.hold);
        this.props.set(o.hold, pr);
        this.torso.add(pr);
      }
      pr.visible = true;
      if (o.holdAt) pr.position.set(...o.holdAt);
      else if (o.hold === "phone" || o.hold === "mic" || o.hold === "bloom") {
        pr.position.copy(hands[1]).add(new THREE.Vector3(0.01, 0.07, 0.07));
      } else {
        pr.position.copy(hands[0]).add(hands[1]).multiplyScalar(0.5);
        pr.position.z += 0.07;
        pr.position.y += 0.03;
      }
    }
  }
}

export function makeCast() {
  const mk = (s: Spec) => new Character(s);
  return {
    hero: mk({ skin: "#d98a57", hair: "#17131a", hairStyle: "swoop", outfit: "green", freckles: false }),
    girl: mk({ skin: "#eaa878", hair: "#1b1114", hairStyle: "long", outfit: "kebayaG", female: true, pins: true, scale: 0.98 }),
    papa: mk({ skin: "#bd7046", hair: "#5d5558", hairStyle: "gray", outfit: "maroon", glasses: true, mustache: true, scale: 1.04 }),
    friend: mk({ skin: "#bd7147", hair: "#2d1812", hairStyle: "curly", outfit: "plaid" }),
    mom: mk({ skin: "#c27a4e", hair: "#1c1215", hairStyle: "bun", outfit: "kebayaM", female: true, scale: 0.97 }),
    mc: mk({ skin: "#b86e44", hair: "#1b1214", hairStyle: "curly", outfit: "brown", mustache: true, peci: true }),
    aunt: mk({ skin: "#d28c5c", hair: "#222", hairStyle: "hijab", outfit: "mustard", female: true, scale: 0.95 }),
    cousin: mk({ skin: "#c98052", hair: "#19131a", hairStyle: "curly", outfit: "navy", scale: 0.94 }),
    sis: mk({ skin: "#d4905f", hair: "#24151a", hairStyle: "bun", outfit: "kebayaC", female: true, scale: 0.95 }),
    uncle: mk({ skin: "#b06a42", hair: "#1b1214", hairStyle: "short", outfit: "brown", peci: true }),
  };
}

export type Cast = ReturnType<typeof makeCast>;
export type CharId = keyof Cast;
