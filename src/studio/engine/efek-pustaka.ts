// ============================================================
// PUSTAKA EFEK BAGUS — SKILL ADEGAN LAMARAN (nine, 2026-12-30)
// Efek siap pakai mesin film lamaran (Three.js): lari flash,
// kekuatan super, teleport, petir, angin, gunung meletus, ombak,
// mesin waktu, perpindahan waktu + terbang, api, es, pusaran air,
// tanah retak, ledakan lembut, portal, aura, slow motion, hujan,
// badai, salju, kabut, kembang api, cahaya penyembuh, perisai
// energi, jurus cahaya. Total 26 efek terdaftar di KATALOG_EFEK.
//
// Cara pakai:
//   const fx = buatEfek("petir", { intensitas: 1, warna: "#bfe3ff" });
//   scene.add(fx.group); fx.group.position.set(x, 0, z);
//   tiap frame: fx.update(u, t);  // u = 0..1 progres adegan efek,
//                                  // t = detik global (osilasi)
// Deterministik murni dari (u, t): aman render shard GitHub yang
// melompat antar frame. Tanpa state yang menumpuk.
//
// ATURAN ANTI-SILAU + MUDAH DITONTON (MENGIKAT, nine 2026-12-31:
// "adegan jangan silau ya" + "susah di tonton" pada parade efek
// lama). Ditegakkan DI KODE lewat ANTI_SILAU di bawah, bukan
// catatan saja: TIDAK ADA flash putih menyilaukan; opacity glow
// maks 0,52, partikel maks 0,55 dan jumlahnya dipangkas 55%,
// ukuran partikel x0,72, cahaya titik maks 1,6 (dulu update()
// menyetel 10-20 tanpa batas = sumber silau utama), emissive
// maks 0,45, warna glow dilembutkan pastel (putih murni dilarang),
// gerak/osilasi efek diperlambat x0,55, fade-in/out lembut di
// awal-akhir tiap adegan efek (tidak meledak tiba-tiba), satu
// efek jadi fokus tiap adegan, karakter besar terbaca utuh,
// kamera stabil. Terang enak ditonton, TANPA merah/kuning jenuh
// menyakitkan mata (lava/api oranye-persik lembut), latar siang
// terang atau malam biru lembut lampu hangat, partikel di
// SEKITAR karakter radius aman tidak menutupi wajah/badan —
// efek tidak menembus badan karakter/objek secara kasar
// (jarak-aman.ts tetap berlaku; cincin/aura/perisai radius
// >= 0,8 m dari pusat karakter, petir/beam menyamping).
// ============================================================
import * as THREE from "three";
import { clamp, mat, mesh, rnd, smooth } from "../original/util";

export interface OpsiEfek {
  warna?: string;
  warna2?: string;
  /** 0,3..1,0 kekuatan visual (dibatasi anti-silau; bawaan 0,85) */
  intensitas?: number;
  skala?: number;
  seed?: number;
}
export interface Efek {
  id: string;
  group: THREE.Group;
  update: (u: number, t: number) => void;
}

export interface EntriEfek {
  id: string; nama: string; kategori: "super" | "alam" | "waktu" | "cahaya";
  kapan: string; aman: string;
}
export const KATALOG_EFEK: EntriEfek[] = [
  { id: "lari-flash", nama: "Lari Cepat seperti Flash", kategori: "super", kapan: "tokoh berlari super cepat menyelamatkan/mengejar", aman: "jejak cahaya + afterimage di belakang badan, garis kecepatan menyamping" },
  { id: "kekuatan-super", nama: "Kekuatan Super Angkat Berat", kategori: "super", kapan: "angkat mobil/batu/kontainer satu tangan jadi ringan", aman: "aura + retak tanah kecil di kaki, barang di atas tangan tidak menembus kepala" },
  { id: "teleport", nama: "Teleport Pindah Tempat", kategori: "super", kapan: "hilang partikel cahaya lalu muncul di tempat lain", aman: "kolom cahaya mengelilingi, tidak memotong badan" },
  { id: "petir", nama: "Petir", kategori: "alam", kapan: "sambaran petir dramatis / kekuatan listrik", aman: "kilat biru lembut dibatasi, sambaran menyamping dari karakter" },
  { id: "angin-kencang", nama: "Angin Kencang", kategori: "alam", kapan: "daun/debu beterbangan, baju-rambut tertiup, pohon melengkung", aman: "daun melintas di sekitar, tidak menembus wajah" },
  { id: "gunung-meletus", nama: "Gunung Meletus", kategori: "alam", kapan: "latar gunung berapi berasap, lava lembut, abu, batu beterbangan", aman: "lava oranye-persik lembut BUKAN merah jenuh, batu jauh dari tokoh" },
  { id: "ombak-kencang", nama: "Ombak Kencang", kategori: "alam", kapan: "gelombang besar pantai, buih, cipratan", aman: "ombak di belakang/samping tokoh, buih di kaki" },
  { id: "mesin-waktu", nama: "Mesin Waktu", kategori: "waktu", kapan: "kapsul mesin waktu, cincin cahaya berputar, jarum jam mundur", aman: "cincin mengelilingi kapsul radius aman" },
  { id: "perpindahan-waktu", nama: "Perpindahan Waktu", kategori: "waktu", kapan: "pindah masa lalu/masa depan, warna lembut berubah, jam berputar", aman: "spiral cahaya mengelilingi tokoh tetap utuh" },
  { id: "terbang", nama: "Terbang", kategori: "super", kapan: "tokoh terbang di atas awan/kota", aman: "awan di bawah kaki, garis angin menyamping" },
  { id: "api", nama: "Api", kategori: "alam", kapan: "api unggun / jurus api lembut", aman: "oranye-persik lembut tidak merah jenuh, api di depan/samping" },
  { id: "es-beku", nama: "Es / Beku", kategori: "alam", kapan: "kristal es tumbuh, lantai membeku, napas beruap", aman: "kristal di sekitar kaki radius aman" },
  { id: "air-pusaran", nama: "Air Pusaran", kategori: "alam", kapan: "pusaran air / tornado air kecil", aman: "cincin air mengelilingi radius aman" },
  { id: "tanah-retak", nama: "Tanah Retak", kategori: "alam", kapan: "gempa kecil / hentakan kekuatan, tanah retak terangkat", aman: "retakan menjalar dari kaki, lempeng tidak menembus kaki" },
  { id: "ledakan-lembut", nama: "Ledakan Lembut Aman Mata", kategori: "super", kapan: "ledakan dramatis tanpa menyilaukan", aman: "persik lembut, gelombang kejut di tanah, serpihan jauh" },
  { id: "portal", nama: "Portal", kategori: "super", kapan: "gerbang cahaya ke tempat/dunia lain", aman: "cincin portal di samping tokoh, partikel tersedot masuk" },
  { id: "aura-kekuatan", nama: "Aura Kekuatan", kategori: "super", kapan: "tokoh mengerahkan tenaga dalam / berubah kuat", aman: "selubung cahaya radius > badan, wajah tetap terlihat" },
  { id: "slow-motion", nama: "Slow Motion", kategori: "waktu", kapan: "waktu melambat, benda jatuh sangat lambat, daun melayang", aman: "benda melayang di sekitar, cincin waktu lembut" },
  { id: "hujan-deras", nama: "Hujan Deras", kategori: "alam", kapan: "hujan lebat + cipratan + genangan", aman: "garis hujan tipis biru lembut, tidak menutup wajah" },
  { id: "badai", nama: "Badai", kategori: "alam", kapan: "awan gelap biru lembut berputar, hujan miring, angin", aman: "tidak gelap pekat, kilat kecil jauh di latar" },
  { id: "salju", nama: "Salju", kategori: "alam", kapan: "salju turun lembut, tanah memutih", aman: "partikel putih lembut, latar tetap terang" },
  { id: "kabut", nama: "Kabut", kategori: "alam", kapan: "kabut tipis pagi/horor lembut", aman: "kabut rendah di kaki, wajah tetap jelas" },
  { id: "kembang-api", nama: "Kembang Api", kategori: "cahaya", kapan: "perayaan malam, ledakan warna pastel di langit", aman: "pastel lembut di langit jauh, tidak menyilaukan" },
  { id: "cahaya-penyembuh", nama: "Cahaya Penyembuh", kategori: "cahaya", kapan: "menyembuhkan / menghidupkan kembali dengan cahaya hijau-emas lembut", aman: "kolom cahaya mengelilingi, tanda plus melayang di sekitar" },
  { id: "perisai-energi", nama: "Perisai Energi", kategori: "super", kapan: "kubah pelindung menahan serangan/benda jatuh", aman: "kubah radius 1,35 m, tokoh utuh di dalam" },
  { id: "jurus-cahaya", nama: "Jurus Cahaya", kategori: "super", kapan: "tembakan sinar cahaya dari tangan ke sasaran", aman: "sinar dari depan tangan menyamping, tidak menembus badan sendiri" },
];
if (KATALOG_EFEK.length !== 26) throw new Error("KATALOG_EFEK harus 26");
if (new Set(KATALOG_EFEK.map((e) => e.id)).size !== 26) throw new Error("id efek duplikat");

// ---------- ANTI-SILAU + MUDAH DITONTON (mengikat, nine 2026-12-31) ----------
/** Batas aman mata yang ditegakkan kode untuk SEMUA efek. Jangan
 * dilonggarkan tanpa permintaan user: parade lama silau karena
 * opacity 0,9+, cahaya titik 10-20, partikel ratusan, flicker
 * cepat, karakter kecil (visibleHeight 7,5-10), 2 dtk/efek. */
export const ANTI_SILAU = {
  opacityGlowMaks: 0.52,
  opacityPartikelMaks: 0.55,
  opacityBahanMaks: 0.62,
  faktorJumlahPartikel: 0.45,
  faktorUkuranPartikel: 0.72,
  cahayaTitikMaks: 1.6,
  emissiveMaks: 0.45,
  /** osilasi/gerak efek diperlambat supaya jelas terbaca */
  faktorKecepatan: 0.55,
  intensitasDefault: 0.85,
  intensitasMaks: 1.0,
  /** fade lembut awal/akhir adegan efek (fraksi progres u) */
  fadeFraksi: 0.14,
  fadeMin: 0.45,
  aturan: "tanpa flash putih menyilaukan; petir/teleport/portal/jurus cahaya/kembang api/ledakan/aura pastel lembut enak mata; warna putih murni dilarang untuk glow; latar siang terang atau malam biru lembut lampu hangat, tanpa merah/kuning jenuh",
} as const;
export const MUDAH_DITONTON = {
  satuEfekFokus: "satu efek jadi fokus tiap adegan, tidak ditumpuk efek lain yang bersaing",
  karakterBesar: "karakter besar terbaca utuh tidak terpotong (zoom berani dracin tetap); parade efek visibleHeight 5,2-6,5, bukan 7,5-10",
  kameraStabil: "kamera stabil, yaw drift maks +-2,5 derajat, push-in pelan; tidak goyang berlebihan",
  partikel: "partikel sedikit, kecil, tembus lembut; tidak ramai, tidak menutupi wajah/badan karakter",
  durasi: "tiap efek cukup lama dipahami: parade 3,2 detik per efek (26 efek = 83,2 detik)",
  kontras: "kontras lembut, exposure adegan efek diturunkan, tanpa musik latar, SFX per efek boleh lembut",
} as const;

/** Lembutkan warna glow jadi pastel enak mata: desaturasi ke abu
 * biru lembut + redam terang. Putih murni -> abu lembut. */
function warnaLembut(color: string): THREE.Color {
  const c = new THREE.Color(color);
  c.lerp(new THREE.Color("#c8d4de"), 0.18);
  c.multiplyScalar(0.86);
  return c;
}
const opacityAman = (opacity: number, maks: number) => Math.min(opacity * 0.62, maks);

// ---------- helper ----------
const glow = (color: string, opacity: number) =>
  new THREE.MeshBasicMaterial({ color: warnaLembut(color), transparent: true, opacity: opacityAman(opacity, ANTI_SILAU.opacityGlowMaks), depthWrite: false, side: THREE.DoubleSide });
const glowAdd = glow;

interface Partikel { points: THREE.Points; pos: Float32Array; n: number; set: (i: number, x: number, y: number, z: number) => void; commit: () => void }
function partikel(nAwal: number, size: number, color: string, opacity = 0.9, additive = true): Partikel {
  void additive;
  const n = Math.max(12, Math.round(nAwal * ANTI_SILAU.faktorJumlahPartikel));
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: warnaLembut(color), size: size * ANTI_SILAU.faktorUkuranPartikel, transparent: true, opacity: opacityAman(opacity, ANTI_SILAU.opacityPartikelMaks), depthWrite: false, sizeAttenuation: true,
    blending: THREE.NormalBlending });
  const points = new THREE.Points(geo, m);
  points.frustumCulled = false;
  return { points, pos, n,
    set: (i, x, y, z) => { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; },
    commit: () => { (geo.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; } };
}
function cincinTanah(r: number, tube: number, color: string, opacity: number, parent: THREE.Group, y = 0.04) {
  const m = mesh(new THREE.TorusGeometry(r, tube, 10, 48), glowAdd(color, opacity), 0, y, 0, parent, false);
  m.rotation.x = Math.PI / 2; return m;
}
function cahaya(color: string, intensity: number, dist: number, parent: THREE.Group, y = 1.6) {
  const l = new THREE.PointLight(warnaLembut(color), Math.min(intensity * 0.16, ANTI_SILAU.cahayaTitikMaks), dist, 1.6);
  // ANTI-SILAU: intensitas tidak bisa dinaikkan melewati batas,
  // berapa pun yang disetel update() tiap efek (dulu 10-20).
  let nilai = l.intensity;
  Object.defineProperty(l, "intensity", {
    get: () => nilai,
    set: (v: number) => { nilai = Math.max(0, Math.min(v * 0.1, ANTI_SILAU.cahayaTitikMaks)); }, // lampu dekat wajah tidak memutihkan muka
  });
  l.position.set(0, y, 0.6); parent.add(l); return l;
}
function awanPuff(parent: THREE.Group, x: number, y: number, z: number, s: number, color: string, opacity = 0.92) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const m = new THREE.MeshStandardMaterial({ color, roughness: 1, transparent: true, opacity: Math.min(opacity, 0.8) });
  [[0, 0, 0, 0.62], [0.55, -0.08, 0.1, 0.45], [-0.55, -0.06, -0.05, 0.48], [0.2, 0.22, -0.1, 0.42], [-0.25, 0.18, 0.12, 0.4]]
    .forEach(([px, py, pz, r]) => mesh(new THREE.SphereGeometry(r * s, 14, 10), m, px * s, py * s, pz * s, g, false));
  return g;
}
const frac = (x: number) => x - Math.floor(x);

// ---------- 1. LARI FLASH ----------
function lariFlash(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fa8e0"; const inten = o.intensitas ?? 1;
  // afterimage: siluet tembus cahaya tertinggal di belakang (-x)
  const ghosts: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const gh = new THREE.Group(); const m = glowAdd(warna, 0.30 - i * 0.08);
    mesh(new THREE.CapsuleGeometry(0.34, 0.85, 6, 12), m, 0, 1.15, 0, gh, false);
    mesh(new THREE.SphereGeometry(0.42, 14, 10), m, 0.06, 2.0, 0, gh, false);
    gh.position.x = -0.85 * (i + 1); g.add(gh); ghosts.push(gh);
  }
  // garis kecepatan horizontal
  const garis: THREE.Mesh[] = [];
  const r = rnd(o.seed ?? 7);
  for (let i = 0; i < Math.round(26 * inten); i++) {
    const len = 0.7 + r() * 1.6;
    const m = mesh(new THREE.BoxGeometry(len, 0.045, 0.045), glowAdd(i % 3 ? warna : "#ffffff", 0.75), 0, 0, 0, g, false);
    m.userData = { y: 0.25 + r() * 2.3, z: (r() - 0.5) * 1.7, off: r(), sp: 2.2 + r() * 2.4, len };
    garis.push(m);
  }
  const jejak = partikel(Math.round(90 * inten), 0.09, warna, 0.85); g.add(jejak.points);
  const light = cahaya(warna, 14 * inten, 7, g);
  return { id: "lari-flash", group: g, update: (u, t) => {
    ghosts.forEach((gh, i) => { gh.position.x = -0.8 * (i + 1) - Math.sin(t * 9 - i) * 0.08; gh.position.y = Math.abs(Math.sin(t * 10 - i * 0.9)) * 0.12; });
    garis.forEach((m) => { const d = m.userData; m.position.set(2.6 - frac(d.off + t * d.sp) * 6.4, d.y, d.z); });
    for (let i = 0; i < jejak.n; i++) {
      const k = frac(i / jejak.n + t * 1.7);
      jejak.set(i, -k * 3.4, 0.2 + Math.sin(i * 2.7) * 0.9 + k * 0.6 + 0.9, Math.cos(i * 1.9) * (0.25 + k * 0.5));
    }
    jejak.commit(); light.intensity = (12 + Math.sin(t * 14) * 4) * inten;
  } };
}

// ---------- 2. KEKUATAN SUPER ----------
function kekuatanSuper(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#e8a83b"; const inten = o.intensitas ?? 1;
  const ring = cincinTanah(1.15, 0.05, warna, 0.85, g);
  const ring2 = cincinTanah(1.55, 0.035, "#fff3d6", 0.6, g, 0.03);
  // retak tanah kecil menjalar dari kaki
  const retak: THREE.Mesh[] = []; const r = rnd(o.seed ?? 11);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r() * 0.4; let x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55;
    for (let s = 0; s < 3; s++) {
      const len = 0.42 - s * 0.08;
      const m = mesh(new THREE.BoxGeometry(len, 0.025, 0.07 - s * 0.015), mat("#5a4a3a", 1), x + Math.cos(a) * len / 2, 0.02, z + Math.sin(a) * len / 2, g, false);
      m.rotation.y = -a; retak.push(m); x += Math.cos(a) * len; z += Math.sin(a) * len;
    }
  }
  const debu = partikel(Math.round(80 * inten), 0.11, "#e8d9b8", 0.7, false); g.add(debu.points);
  const naik = partikel(Math.round(70 * inten), 0.08, warna, 0.9); g.add(naik.points);
  const light = cahaya(warna, 16 * inten, 8, g, 1.2);
  return { id: "kekuatan-super", group: g, update: (u, t) => {
    const s = 1 + Math.sin(t * 6) * 0.05; ring.scale.set(s, s, 1); ring2.scale.set(2 - s, 2 - s, 1);
    retak.forEach((m, i) => { m.visible = u > 0.12 + (i % 3) * 0.1; });
    for (let i = 0; i < debu.n; i++) { const k = frac(i / debu.n + t * 0.35); const a = i * 2.4;
      debu.set(i, Math.cos(a) * (0.7 + k * 1.5), 0.08 + k * 0.5, Math.sin(a) * (0.7 + k * 1.5)); }
    debu.commit();
    for (let i = 0; i < naik.n; i++) { const k = frac(i / naik.n + t * 0.8); const a = i * 2.9 + t * 2;
      naik.set(i, Math.cos(a) * 0.85, k * 2.6, Math.sin(a) * 0.85); }
    naik.commit(); light.intensity = (14 + Math.sin(t * 8) * 5) * inten;
  } };
}

// ---------- 3. TELEPORT ----------
function teleport(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fb0e8"; const inten = o.intensitas ?? 1;
  const kolom = mesh(new THREE.CylinderGeometry(0.85, 0.95, 3.1, 24, 1, true), glowAdd(warna, 0.20), 0, 1.55, 0, g, false);
  const ringB = cincinTanah(0.95, 0.06, warna, 0.9, g, 0.06);
  const ringA = cincinTanah(0.8, 0.05, "#ffffff", 0.8, g, 2.9);
  const spiral = partikel(Math.round(150 * inten), 0.1, warna, 0.95); g.add(spiral.points);
  const bintang = partikel(50, 0.13, "#ffffff", 0.95); g.add(bintang.points);
  const light = cahaya(warna, 18 * inten, 8, g);
  return { id: "teleport", group: g, update: (u, t) => {
    const pulsa = Math.sin(clamp(u) * Math.PI); // kuat di tengah transisi
    (kolom.material as THREE.MeshBasicMaterial).opacity = 0.03 + pulsa * 0.06; // wajah tetap jelas, tidak tertutup kolom
    kolom.rotation.y = t * 3.2;
    const rb = 0.8 + pulsa * 0.55; ringB.scale.set(rb, rb, 1); ringA.scale.set(1.5 - pulsa * 0.5, 1.5 - pulsa * 0.5, 1);
    ringA.position.y = 0.4 + pulsa * 2.5;
    for (let i = 0; i < spiral.n; i++) { const k = frac(i / spiral.n + t * 0.9); const a = i * 2.4 + k * 9;
      spiral.set(i, Math.cos(a) * (0.95 - k * 0.25), k * 3.1, Math.sin(a) * (0.95 - k * 0.25)); }
    spiral.commit();
    for (let i = 0; i < bintang.n; i++) { const a = i * 2.7 + t * 1.5;
      bintang.set(i, Math.cos(a) * (1.1 + Math.sin(t * 3 + i) * 0.2), 0.4 + frac(i / bintang.n + t * 0.4) * 2.6, Math.sin(a) * 1.1); }
    bintang.commit(); light.intensity = (10 + pulsa * 16) * inten;
  } };
}

// ---------- 4. PETIR ----------
function petir(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#bfe3ff"; const inten = o.intensitas ?? 1;
  awanPuff(g, 0, 5.1, -0.4, 1.7, "#7d94b8"); awanPuff(g, -1.7, 4.8, -0.7, 1.25, "#8fa6c4"); awanPuff(g, 1.8, 4.85, -0.6, 1.3, "#748cb0");
  // sambaran bergerigi menyamping (x offset 1,5 dari pusat tokoh)
  const bolt = new THREE.Group(); bolt.position.x = 1.55; g.add(bolt);
  const r = rnd(o.seed ?? 5); const pts: [number, number, number][] = [];
  let x = 0; for (let i = 0; i <= 7; i++) { pts.push([x, 4.7 - i * 0.66, 0]); x += (r() - 0.5) * 0.55; }
  const mkBolt = (p: [number, number, number][], rad: number, op: number) => {
    const curve = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, "catmullrom", 0.05);
    return mesh(new THREE.TubeGeometry(curve, 40, rad, 6), glowAdd("#eaf6ff", op), 0, 0, 0, bolt, false);
  };
  const inti = mkBolt(pts, 0.055, 0.95); const halo = mkBolt(pts, 0.16, 0.30);
  const cabang = mkBolt([pts[2]!, [pts[2]![0] + 0.8, pts[2]![1] - 0.7, 0.1], [pts[2]![0] + 1.15, pts[2]![1] - 1.5, 0.1]], 0.035, 0.8);
  const percik = partikel(70, 0.09, warna, 0.95); percik.points.position.x = 1.55; g.add(percik.points);
  const ringTanah = cincinTanah(0.75, 0.05, warna, 0.8, g, 0.05); ringTanah.position.x = 1.55 + pts[7]![0];
  const light = cahaya("#cfeaff", 10 * inten, 11, g, 3); light.position.x = 1.2;
  return { id: "petir", group: g, update: (u, t) => {
    // kilat lembut: denyut terbatas, tidak menyilaukan
    const denyut = Math.max(0, Math.sin(t * 7.3)) ** 6 * 0.75 + Math.max(0, Math.sin(t * 2.1 + 1)) ** 8 * 0.5;
    const vis = 0.35 + denyut;
    (inti.material as THREE.MeshBasicMaterial).opacity = Math.min(0.95, vis);
    (halo.material as THREE.MeshBasicMaterial).opacity = 0.12 + denyut * 0.25;
    (cabang.material as THREE.MeshBasicMaterial).opacity = Math.min(0.85, vis * 0.9);
    bolt.position.x = 1.55 + Math.sin(Math.floor(t * 3) * 12.9) * 0.14;
    for (let i = 0; i < percik.n; i++) { const k = frac(i / percik.n + t * 1.4); const a = i * 2.6;
      percik.set(i, Math.cos(a) * k * 0.9, 0.1 + k * 0.9, Math.sin(a) * k * 0.9); }
    percik.commit(); light.intensity = (7 + denyut * 15) * inten;
  } };
}

// ---------- 5. ANGIN KENCANG ----------
function anginKencang(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const daun = partikel(Math.round(130 * inten), 0.3, "#4da63e", 0.95, false); g.add(daun.points);
  const daun2 = partikel(70, 0.19, "#7cc45e", 0.9, false); g.add(daun2.points);
  const garis: THREE.Mesh[] = []; const r = rnd(o.seed ?? 9);
  for (let i = 0; i < 16; i++) {
    const m = mesh(new THREE.TorusGeometry(0.9 + r() * 1.1, 0.04, 8, 32, 1.9), glow("#5db9e8", 0.8), 0, 0, 0, g, false);
    m.userData = { y: 0.5 + r() * 2.4, z: (r() - 0.5) * 2.2, off: r(), sp: 0.55 + r() * 0.5 };
    garis.push(m);
  }
  const stream = (p: Partikel, t: number, sp: number, seedOff: number) => {
    for (let i = 0; i < p.n; i++) {
      const k = frac(i / p.n + t * sp + seedOff);
      p.set(i, -3.4 + k * 7.2, 0.35 + frac(i * 0.37) * 2.6 + Math.sin(k * 12 + i) * 0.35, Math.sin(i * 2.3) * 1.35 + Math.cos(k * 9 + i) * 0.3);
    }
    p.commit();
  };
  return { id: "angin-kencang", group: g, update: (u, t) => {
    stream(daun, t, 0.42, 0); stream(daun2, t, 0.55, 0.4);
    garis.forEach((m) => { const d = m.userData; const k = frac(d.off + t * d.sp);
      m.position.set(-3 + k * 6.4, d.y + Math.sin(k * 9) * 0.25, d.z); m.rotation.set(0.4, 0.3, t * 2.4 + d.off * 7); });
  } };
}

// ---------- 6. GUNUNG MELETUS ----------
function gunungMeletus(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const gunung = mesh(new THREE.ConeGeometry(3.4, 4.6, 26), mat("#77644f", 1), 0, 2.3, 0, g);
  mesh(new THREE.ConeGeometry(1.15, 1.5, 20), mat("#a08a72", 1), 0, 4.15, 0, g);
  mesh(new THREE.CylinderGeometry(0.62, 0.8, 0.35, 18), mat("#6e5c4c", 1), 0, 4.72, 0, g);
  // lava lembut oranye-persik (BUKAN merah jenuh) mengalir di lereng depan
  const lavaMat = new THREE.MeshStandardMaterial({ color: "#e87f45", emissive: "#d96f32", emissiveIntensity: 0.42, roughness: 0.6 });
  const lava: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const a = -0.5 + i * 0.5;
    const m = mesh(new THREE.BoxGeometry(0.24 - i * 0.04, 3.4, 0.12), lavaMat, Math.sin(a) * 1.55, 2.75, Math.cos(a) * 1.55, g, false);
    m.rotation.x = 0.62; m.rotation.y = a; lava.push(m);
  }
  mesh(new THREE.CylinderGeometry(1.5, 1.8, 0.16, 24), lavaMat, 0, 0.08, 2.6, g, false); // kolam lava lembut di kaki
  const asap: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) asap.push(awanPuff(g, 0, 5.2, 0, 0.8 + i * 0.16, i % 2 ? "#98a2b2" : "#7e8a9c", 0.9));
  const abu = partikel(Math.round(160 * inten), 0.09, "#cfd4de", 0.85, false); g.add(abu.points);
  const batu: THREE.Mesh[] = []; const r = rnd(o.seed ?? 3);
  for (let i = 0; i < 10; i++) {
    const m = mesh(new THREE.DodecahedronGeometry(0.13 + r() * 0.12), mat("#7a6a58", 1), 0, 0, 0, g);
    m.userData = { a: r() * Math.PI * 2, off: r(), jarak: 2.2 + r() * 1.8, tinggi: 1.6 + r() * 1.6 };
    batu.push(m);
  }
  const light = cahaya("#ffb27a", 13 * inten, 12, g, 4.4);
  return { id: "gunung-meletus", group: g, update: (u, t) => {
    asap.forEach((a, i) => { const k = frac(i / asap.length + t * 0.16);
      a.position.set(Math.sin(i * 2.2) * 0.4 + k * 1.7, 5.1 + k * 2.6, Math.cos(i * 1.7) * 0.35);
      const s = 0.75 + k * 1.5; a.scale.set(s, s * 0.82, s); });
    for (let i = 0; i < abu.n; i++) { const k = frac(i / abu.n + t * 0.22);
      abu.set(i, Math.sin(i * 2.9) * (1 + k * 3.4) + k * 1.6, 5.6 - k * 5.4, Math.cos(i * 2.3) * (1 + k * 2.6)); }
    abu.commit();
    batu.forEach((m) => { const d = m.userData; const k = frac(d.off + t * 0.45);
      m.position.set(Math.cos(d.a) * d.jarak * k, 4.7 + Math.sin(k * Math.PI) * d.tinggi - k * k * 4.4, Math.sin(d.a) * d.jarak * k);
      m.rotation.set(t * 3 + d.a, t * 2.2, 0); });
    lavaMat.emissiveIntensity = 0.34 + Math.sin(t * 3.4) * 0.08; // anti-silau
    light.intensity = (11 + Math.sin(t * 5) * 3) * inten;
    void gunung; void lava;
  } };
}

// ---------- 7. OMBAK KENCANG ----------
function ombakKencang(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const airMat = new THREE.MeshStandardMaterial({ color: "#1783c4", roughness: 0.25, transparent: true, opacity: 0.8, emissive: "#1d6fa8", emissiveIntensity: 0.25 });
  // dinding gelombang melengkung (silinder terbuka) di belakang tokoh
  const gelombang = mesh(new THREE.CylinderGeometry(2.6, 2.6, 5.6, 28, 1, true, Math.PI * 0.72, Math.PI * 0.62),
    new THREE.MeshStandardMaterial({ color: "#1f92d4", roughness: 0.2, transparent: true, opacity: 0.78, side: THREE.DoubleSide, emissive: "#2277b5", emissiveIntensity: 0.30 }),
    0, 1.9, -3.1, g, false);
  gelombang.rotation.z = Math.PI / 2; gelombang.rotation.y = Math.PI / 2;
  const badan = mesh(new THREE.BoxGeometry(5.6, 3.1, 1.1), airMat, 0, 1.35, -2.55, g, false);
  badan.rotation.x = -0.18;
  const buih: THREE.Mesh[] = []; const r = rnd(o.seed ?? 6);
  for (let i = 0; i < 26; i++) {
    const m = mesh(new THREE.SphereGeometry(0.15 + r() * 0.2, 12, 9), mat("#ffffff", 0.55), -2.7 + (i / 25) * 5.4, 2.95 + Math.sin(i * 1.7) * 0.22, -2.15 + (r() - 0.5) * 0.5, g, false);
    m.userData = { x: m.position.x, y: m.position.y, ph: r() * 7 }; buih.push(m);
  }
  const lantaiBuih = mesh(new THREE.CylinderGeometry(3.1, 3.4, 0.14, 30), mat("#eaf7ff", 0.4), 0, 0.07, -0.7, g, false);
  const ciprat = partikel(Math.round(150 * inten), 0.1, "#dff4ff", 0.95); g.add(ciprat.points);
  return { id: "ombak-kencang", group: g, update: (u, t) => {
    const maju = Math.sin(clamp(u) * Math.PI) * 0.85;
    badan.position.z = -2.55 + maju; gelombang.position.z = -3.1 + maju;
    badan.position.y = 1.35 + Math.sin(t * 2.6) * 0.12;
    buih.forEach((m) => { m.position.y = m.userData.y + Math.sin(t * 4.2 + m.userData.ph) * 0.16; m.position.z = -2.15 + maju; });
    lantaiBuih.scale.set(1 + maju * 0.22, 1, 1 + maju * 0.3);
    for (let i = 0; i < ciprat.n; i++) { const k = frac(i / ciprat.n + t * 0.85);
      ciprat.set(i, Math.sin(i * 2.8) * 2.8, 2.85 + Math.sin(k * Math.PI) * 1.15 - k * 1.7, -1.95 + maju + Math.cos(i * 1.9) * 0.45); }
    ciprat.commit();
  } };
}

// ---------- 8. MESIN WAKTU ----------
function mesinWaktu(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fb0e8"; const inten = o.intensitas ?? 1;
  mesh(new THREE.CylinderGeometry(1.25, 1.45, 0.42, 26), mat("#5a7fa8", 0.45, undefined, 1, 0.35), 0, 0.21, 0, g);
  mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.3, 26), mat("#7fa8cc", 0.4, undefined, 1, 0.3), 0, 0.57, 0, g);
  const kubah = mesh(new THREE.SphereGeometry(1.12, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.62),
    new THREE.MeshStandardMaterial({ color: "#cfeeff", transparent: true, opacity: 0.34, roughness: 0.12, side: THREE.DoubleSide, depthWrite: false }), 0, 0.72, 0, g, false);
  // kursi di dalam kapsul
  mesh(new THREE.BoxGeometry(0.72, 0.18, 0.7), mat("#c96a8a", 0.8), 0, 0.82, -0.1, g);
  mesh(new THREE.BoxGeometry(0.72, 0.95, 0.16), mat("#c96a8a", 0.8), 0, 1.3, -0.42, g);
  // jam besar di belakang, jarum berputar mundur
  const jam = new THREE.Group(); jam.position.set(0, 3.35, -1.15); g.add(jam);
  mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.14, 32), mat("#f6ecd8", 0.6), 0, 0, 0, jam).rotation.x = Math.PI / 2;
  const ringJam = mesh(new THREE.TorusGeometry(1.02, 0.09, 10, 40), mat("#c9a45c", 0.4, undefined, 1, 0.5), 0, 0, 0.05, jam, false);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2;
    mesh(new THREE.BoxGeometry(0.07, 0.2, 0.05), mat("#5a4a2e", 0.7), Math.sin(a) * 0.84, Math.cos(a) * 0.84, 0.1, jam, false).rotation.z = -a; }
  const jarumP = new THREE.Group(); jarumP.position.z = 0.14; jam.add(jarumP);
  mesh(new THREE.BoxGeometry(0.09, 0.78, 0.04), mat("#3a5a8a", 0.6), 0, 0.32, 0, jarumP, false);
  const jarumJ = new THREE.Group(); jarumJ.position.z = 0.16; jam.add(jarumJ);
  mesh(new THREE.BoxGeometry(0.12, 0.55, 0.04), mat("#c96a8a", 0.6), 0, 0.2, 0, jarumJ, false);
  mesh(new THREE.SphereGeometry(0.11, 12, 9), mat("#c9a45c", 0.4), 0, 0, 0.18, jam, false);
  // cincin cahaya berputar mengelilingi kapsul
  const cincin: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const m = mesh(new THREE.TorusGeometry(1.55 + i * 0.22, 0.045, 10, 52), glowAdd(i % 2 ? "#e8a83b" : "#1fb0e8", 0.75), 0, 1.55, 0, g, false);
    cincin.push(m);
  }
  const percik = partikel(Math.round(110 * inten), 0.09, warna, 0.95); g.add(percik.points);
  const light = cahaya(warna, 15 * inten, 9, g, 2);
  return { id: "mesin-waktu", group: g, update: (u, t) => {
    cincin.forEach((m, i) => { m.rotation.set(Math.PI / 2.4 + Math.sin(t * 1.6 + i * 2.1) * 0.55, t * (1.5 + i * 0.55) * (i % 2 ? -1 : 1), i * 0.7); });
    jarumP.rotation.z = t * 2.6; // mundur (berlawanan jarum jam)
    jarumJ.rotation.z = t * 0.45 + 2.2;
    kubah.rotation.y = t * 0.7;
    for (let i = 0; i < percik.n; i++) { const k = frac(i / percik.n + t * 0.75); const a = i * 2.5 + t * 3;
      percik.set(i, Math.cos(a) * (1.35 + Math.sin(k * 6) * 0.3), 0.3 + k * 3.1, Math.sin(a) * (1.35 + Math.cos(k * 6) * 0.3)); }
    percik.commit(); light.intensity = (13 + Math.sin(t * 6) * 4) * inten;
    void ringJam;
  } };
}

// ---------- 9. PERPINDAHAN WAKTU ----------
function perpindahanWaktu(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const ringJam = mesh(new THREE.TorusGeometry(1.85, 0.09, 12, 56), glowAdd("#e8a83b", 0.9), 0, 2.05, -0.55, g, false);
  const muka = mesh(new THREE.CircleGeometry(1.8, 40), glow("#f7e3b0", 0.28), 0, 2.05, -0.58, g, false);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2;
    mesh(new THREE.BoxGeometry(0.09, 0.3, 0.05), glowAdd("#e8a83b", 0.95), Math.sin(a) * 1.58, 2.05 + Math.cos(a) * 1.58, -0.5, g, false).rotation.z = -a; }
  const jarum = new THREE.Group(); jarum.position.set(0, 2.05, -0.45); g.add(jarum);
  mesh(new THREE.BoxGeometry(0.11, 1.45, 0.05), glowAdd("#ffffff", 0.95), 0, 0.6, 0, jarum, false);
  const jarum2 = new THREE.Group(); jarum2.position.set(0, 2.05, -0.42); g.add(jarum2);
  mesh(new THREE.BoxGeometry(0.15, 1.0, 0.05), glowAdd("#ffb8d0", 0.95), 0, 0.4, 0, jarum2, false);
  const spiralEmas = partikel(Math.round(110 * inten), 0.12, "#f2b84b", 0.95); g.add(spiralEmas.points);
  const spiralBiru = partikel(Math.round(110 * inten), 0.12, "#2fb9e8", 0.95); g.add(spiralBiru.points);
  const ringTanah = cincinTanah(1.35, 0.055, "#e8a83b", 0.85, g, 0.05);
  const light = cahaya("#ffe2a8", 15 * inten, 9, g, 2);
  return { id: "perpindahan-waktu", group: g, update: (u, t) => {
    // jarum berputar makin cepat lalu melambat (perjalanan waktu)
    const kecepatan = 1.5 + Math.sin(clamp(u) * Math.PI) * 7;
    jarum.rotation.z = -(t * kecepatan); jarum2.rotation.z = -(t * kecepatan * 0.22 + 1.4);
    const s = 1 + Math.sin(t * 3) * 0.03; ringJam.scale.set(s, s, 1); muka.scale.set(s, s, 1);
    const rt = 1.1 + Math.sin(clamp(u) * Math.PI) * 0.6; ringTanah.scale.set(rt / 1.35, rt / 1.35, 1);
    const spiral = (p: Partikel, arah: number, off: number) => {
      for (let i = 0; i < p.n; i++) { const k = frac(i / p.n + t * 0.65 + off); const a = i * 2.4 + arah * (t * 3.4 + k * 8);
        p.set(i, Math.cos(a) * (1.25 - k * 0.35), k * 3.4, Math.sin(a) * (1.25 - k * 0.35)); }
      p.commit();
    };
    spiral(spiralEmas, 1, 0); spiral(spiralBiru, -1, 0.5);
    light.intensity = (12 + Math.sin(clamp(u) * Math.PI) * 9) * inten;
  } };
}

// ---------- 10. TERBANG ----------
function terbang(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const awan: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) awan.push(awanPuff(g, 0, 0, 0, 0.85, "#ffffff", 0.95));
  const garis: THREE.Mesh[] = []; const r = rnd(o.seed ?? 13);
  for (let i = 0; i < 18; i++) {
    const m = mesh(new THREE.BoxGeometry(0.04, 0.8 + r() * 1.1, 0.04), glowAdd("#ffffff", 0.65), 0, 0, 0, g, false);
    m.userData = { x: (r() - 0.5) * 4.6, z: -0.6 - r() * 1.6, off: r(), sp: 0.7 + r() * 0.7 };
    garis.push(m);
  }
  const jejak = partikel(Math.round(80 * inten), 0.1, "#bfeaff", 0.9); g.add(jejak.points);
  return { id: "terbang", group: g, update: (u, t) => {
    awan.forEach((a, i) => { const k = frac(i / awan.length + t * 0.34);
      a.position.set(Math.sin(i * 2.6) * 2.3, -1.7 + k * 0.5, 1.6 - k * 4.6);
      const s = 0.7 + k * 0.9; a.scale.set(s, s * 0.7, s); });
    garis.forEach((m) => { const d = m.userData; const k = frac(d.off + t * d.sp);
      m.position.set(d.x, 2.6 - k * 4.6, d.z); });
    for (let i = 0; i < jejak.n; i++) { const k = frac(i / jejak.n + t * 1.1);
      jejak.set(i, Math.sin(i * 2.2) * 0.4, -k * 1.9, -0.25 - k * 0.5); }
    jejak.commit();
  } };
}

// ---------- 11. API ----------
function api(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  // kayu + batu api unggun di depan tokoh
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2;
    mesh(new THREE.DodecahedronGeometry(0.17), mat("#9a938c", 1), Math.cos(a) * 0.72, 0.13, Math.sin(a) * 0.72, g); }
  for (let i = 0; i < 4; i++) { const m = mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.05, 10), mat("#7a5230", 1), 0, 0.16, 0, g);
    m.rotation.z = Math.PI / 2; m.rotation.y = (i / 4) * Math.PI; }
  const lidah: THREE.Mesh[] = [];
  const warnaApi = ["#f08a3c", "#f6a54e", "#fbc06a", "#ee7f38"] as const;
  for (let i = 0; i < 9; i++) {
    const m = mesh(new THREE.ConeGeometry(0.3 - (i % 3) * 0.06, 1.25, 12),
      new THREE.MeshStandardMaterial({ color: warnaApi[i % 4], emissive: "#e87f35", emissiveIntensity: 0.42, transparent: true, opacity: 0.72, roughness: 0.5 }),
      Math.sin(i * 2.4) * 0.3, 0.85, Math.cos(i * 2.4) * 0.3, g, false);
    m.userData = { ph: i * 1.37, x: m.position.x, z: m.position.z }; lidah.push(m);
  }
  const bara = partikel(Math.round(90 * inten), 0.08, "#ffc98a", 0.95); g.add(bara.points);
  const light = cahaya("#ffb27a", 16 * inten, 9, g, 1.1);
  return { id: "api", group: g, update: (u, t) => {
    lidah.forEach((m) => { const f = 1 + Math.sin(t * 9 + m.userData.ph) * 0.24 + Math.sin(t * 15 + m.userData.ph * 2) * 0.1;
      m.scale.set(2 - f > 0.7 ? 1 / f : 1, f, 1 / f);
      m.position.x = m.userData.x + Math.sin(t * 5 + m.userData.ph) * 0.07;
      m.rotation.z = Math.sin(t * 6 + m.userData.ph) * 0.14; });
    for (let i = 0; i < bara.n; i++) { const k = frac(i / bara.n + t * 0.55);
      bara.set(i, Math.sin(i * 2.7 + k * 7) * (0.18 + k * 0.55), 0.6 + k * 2.5, Math.cos(i * 2.1 + k * 6) * (0.18 + k * 0.5)); }
    bara.commit(); light.intensity = (14 + Math.sin(t * 11) * 3.5) * inten;
  } };
}

// ---------- 12. ES BEKU ----------
function esBeku(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const esMat = new THREE.MeshStandardMaterial({ color: "#6fc8f2", transparent: true, opacity: 0.76, roughness: 0.15, emissive: "#3fa8de", emissiveIntensity: 0.42 });
  mesh(new THREE.CylinderGeometry(2.1, 2.35, 0.13, 30), new THREE.MeshStandardMaterial({ color: "#dff4ff", roughness: 0.3, emissive: "#a8d8f2", emissiveIntensity: 0.20 }), 0, 0.065, 0, g, false);
  const kristal: THREE.Mesh[] = []; const r = rnd(o.seed ?? 17);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + r() * 0.3; const rad = 1.05 + r() * 0.85; const h = 0.7 + r() * 1.25;
    const m = mesh(new THREE.ConeGeometry(0.2 + r() * 0.14, h, 6), esMat, Math.cos(a) * rad, h / 2, Math.sin(a) * rad, g, false);
    m.rotation.set(Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32); m.userData = { h, urut: i / 14 }; kristal.push(m);
  }
  const keping = partikel(Math.round(120 * inten), 0.09, "#ffffff", 0.95, false); g.add(keping.points);
  const kilau = partikel(60, 0.1, "#bfeaff", 0.95); g.add(kilau.points);
  const light = cahaya("#bfeaff", 11 * inten, 9, g, 1.6);
  return { id: "es-beku", group: g, update: (u, t) => {
    kristal.forEach((m) => { const s = smooth(clamp((u - m.userData.urut * 0.45) / 0.4)); m.scale.set(1, Math.max(0.02, s), 1); m.position.y = (m.userData.h / 2) * Math.max(0.02, s); });
    for (let i = 0; i < keping.n; i++) { const k = frac(i / keping.n + t * 0.28);
      keping.set(i, Math.sin(i * 2.9) * 2.6 + Math.sin(t * 1.6 + i) * 0.3, 3.6 - k * 3.5, Math.cos(i * 2.3) * 1.7); }
    keping.commit();
    for (let i = 0; i < kilau.n; i++) { const a = i * 2.6 + t * 1.8;
      kilau.set(i, Math.cos(a) * 1.5, 0.5 + frac(i / kilau.n + t * 0.4) * 2.3, Math.sin(a) * 1.5); }
    kilau.commit(); light.intensity = (10 + Math.sin(t * 4) * 2.5) * inten;
  } };
}

// ---------- 13. AIR PUSARAN ----------
function airPusaran(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const cincinAir: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) {
    const rad = 1.45 - i * 0.13;
    const m = mesh(new THREE.TorusGeometry(rad, 0.13, 12, 44),
      new THREE.MeshStandardMaterial({ color: i % 2 ? "#6fc4ee" : "#3f9fd8", transparent: true, opacity: 0.74, roughness: 0.25, emissive: "#2277b5", emissiveIntensity: 0.30 }),
      0, 0.35 + i * 0.42, 0, g, false);
    m.rotation.x = Math.PI / 2; cincinAir.push(m);
  }
  mesh(new THREE.CylinderGeometry(1.7, 1.95, 0.18, 30), mat("#eaf7ff", 0.4), 0, 0.09, 0, g, false);
  const tetes = partikel(Math.round(170 * inten), 0.1, "#dff4ff", 0.95); g.add(tetes.points);
  const light = cahaya("#8fd8ff", 12 * inten, 9, g, 1.8);
  return { id: "air-pusaran", group: g, update: (u, t) => {
    cincinAir.forEach((m, i) => { m.rotation.z = t * (2.6 - i * 0.22); m.position.y = 0.35 + i * 0.42 + Math.sin(t * 3.4 + i) * 0.06; });
    for (let i = 0; i < tetes.n; i++) { const k = frac(i / tetes.n + t * 0.7); const a = i * 2.4 + t * 5 + k * 7;
      const rad = 1.55 - k * 0.85; tetes.set(i, Math.cos(a) * rad, 0.2 + k * 3.1, Math.sin(a) * rad); }
    tetes.commit(); light.intensity = (11 + Math.sin(t * 5) * 3) * inten;
  } };
}

// ---------- 14. TANAH RETAK ----------
function tanahRetak(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const lempeng: THREE.Mesh[] = []; const r = rnd(o.seed ?? 19);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + r() * 0.35; const rad = 1.0 + (i % 2) * 0.75;
    const m = mesh(new THREE.BoxGeometry(0.95, 0.22, 0.8), mat(i % 2 ? "#b09a7d" : "#9a8468", 1), Math.cos(a) * rad, 0.1, Math.sin(a) * rad, g);
    m.rotation.y = -a; m.userData = { a, rad, urut: i / 10 }; lempeng.push(m);
  }
  const retak: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3; let x = Math.cos(a) * 0.5, z = Math.sin(a) * 0.5;
    for (let s = 0; s < 4; s++) { const len = 0.5;
      const m = mesh(new THREE.BoxGeometry(len, 0.03, 0.11 - s * 0.018),
        new THREE.MeshStandardMaterial({ color: "#4a3a2a", emissive: "#d89a52", emissiveIntensity: 0.35, roughness: 1 }),
        x + Math.cos(a) * len / 2, 0.16, z + Math.sin(a) * len / 2, g, false);
      m.rotation.y = -a + (s % 2 ? 0.22 : -0.18); retak.push(m); x += Math.cos(a) * len; z += Math.sin(a) * len; }
  }
  const debu = partikel(Math.round(110 * inten), 0.13, "#d8c4a3", 0.75, false); g.add(debu.points);
  const batu: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) { const m = mesh(new THREE.DodecahedronGeometry(0.12 + r() * 0.1), mat("#8a7660", 1), 0, 0, 0, g);
    m.userData = { a: r() * Math.PI * 2, off: r() }; batu.push(m); }
  return { id: "tanah-retak", group: g, update: (u, t) => {
    const goyang = Math.sin(clamp(u) * Math.PI) * 0.014; // goyang kecil saja, mudah ditonton
    g.position.x = Math.sin(t * 26) * goyang; g.position.z = Math.cos(t * 22) * goyang;
    lempeng.forEach((m) => { const s = smooth(clamp((u - m.userData.urut * 0.4) / 0.45));
      m.position.y = 0.1 + s * (0.22 + (m.userData.rad > 1.4 ? 0.1 : 0.3));
      m.rotation.x = Math.sin(m.userData.a) * s * 0.38; m.rotation.z = -Math.cos(m.userData.a) * s * 0.38; });
    retak.forEach((m, i) => { m.visible = u > 0.08 + (i % 4) * 0.14; });
    for (let i = 0; i < debu.n; i++) { const k = frac(i / debu.n + t * 0.4); const a = i * 2.5;
      debu.set(i, Math.cos(a) * (0.7 + k * 1.9), 0.15 + k * 0.85, Math.sin(a) * (0.7 + k * 1.9)); }
    debu.commit();
    batu.forEach((m) => { const d = m.userData; const k = frac(d.off + t * 0.8);
      m.position.set(Math.cos(d.a) * (1 + k * 0.9), 0.35 + Math.sin(k * Math.PI) * 0.75, Math.sin(d.a) * (1 + k * 0.9));
      m.rotation.set(t * 4 + d.a, t * 3, 0); });
  } };
}

// ---------- 15. LEDAKAN LEMBUT ----------
function ledakanLembut(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const bola = mesh(new THREE.SphereGeometry(1, 26, 18), glowAdd("#f2a56b", 0.42), 0, 1.7, -0.4, g, false);
  const inti = mesh(new THREE.SphereGeometry(0.62, 22, 16), glowAdd("#ffd9ae", 0.65), 0, 1.7, -0.4, g, false);
  const asap: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2;
    const p = awanPuff(g, Math.cos(a) * 1.2, 1.7 + Math.sin(a) * 0.8, -0.4, 0.75, i % 2 ? "#d9bfa8" : "#c4a88e", 0.92);
    p.userData = { a }; asap.push(p); }
  const gelombang = cincinTanah(1, 0.07, "#f2a56b", 0.8, g, 0.06);
  const serpih = partikel(Math.round(130 * inten), 0.1, "#ffe2b8", 0.95); g.add(serpih.points);
  const light = cahaya("#ffd9ae", 15 * inten, 11, g, 1.8);
  return { id: "ledakan-lembut", group: g, update: (u, t) => {
    const k = smooth(clamp(u * 1.15));
    const s = 0.35 + k * 1.75; bola.scale.set(s, s, s);
    (bola.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - k * 0.75);
    const si = 0.3 + k * 1.1; inti.scale.set(si, si, si);
    (inti.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - k * 0.8);
    asap.forEach((p) => { const a = p.userData.a; const rad = 0.7 + k * 1.9;
      p.position.set(Math.cos(a) * rad, 1.7 + Math.sin(a) * 0.75 * (0.5 + k) + k * 0.7, -0.4 + Math.sin(a * 2) * 0.3);
      const sc = 0.6 + k * 1.15; p.scale.set(sc, sc * 0.85, sc); });
    gelombang.scale.set(0.6 + k * 2.9, 0.6 + k * 2.9, 1);
    (gelombang.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - k * 0.8);
    for (let i = 0; i < serpih.n; i++) { const a = i * 2.5; const kk = clamp(u * 1.2 - frac(i * 0.31) * 0.25);
      serpih.set(i, Math.cos(a) * kk * 2.9, 1.7 + Math.sin(i * 1.9) * kk * 1.7 - kk * kk * 1.2, -0.4 + Math.sin(a) * kk * 1.2); }
    serpih.commit(); light.intensity = (8 + (1 - k) * 14) * inten;
    void t;
  } };
}

// ---------- 16. PORTAL ----------
function portal(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fb0e8"; const warna2 = o.warna2 ?? "#9a6fe8"; const inten = o.intensitas ?? 1;
  const ring = mesh(new THREE.TorusGeometry(1.35, 0.13, 14, 52), glowAdd(warna, 0.95), 0, 1.85, 0, g, false);
  const ring2 = mesh(new THREE.TorusGeometry(1.58, 0.06, 10, 52), glowAdd(warna2, 0.8), 0, 1.85, -0.06, g, false);
  const isi = mesh(new THREE.CircleGeometry(1.32, 40),
    new THREE.MeshBasicMaterial({ color: "#7db3e2", transparent: true, opacity: 0.36, depthWrite: false, side: THREE.DoubleSide }), 0, 1.85, -0.04, g, false);
  const spiral = partikel(Math.round(150 * inten), 0.1, "#ffffff", 0.95); g.add(spiral.points);
  const tersedot = partikel(80, 0.09, warna2, 0.9); g.add(tersedot.points);
  const light = cahaya(warna, 15 * inten, 9, g, 1.9);
  return { id: "portal", group: g, update: (u, t) => {
    const s = 0.55 + smooth(clamp(u * 1.6)) * 0.45 + Math.sin(t * 3.2) * 0.03;
    ring.scale.set(s, s, 1); ring2.scale.set(s, s, 1); isi.scale.set(s, s, 1);
    ring.rotation.z = t * 0.9; ring2.rotation.z = -t * 0.65;
    for (let i = 0; i < spiral.n; i++) { const k = frac(i / spiral.n + t * 0.5); const a = i * 2.4 + t * 3.6 + k * 6;
      const rad = (1.25 - k * 1.1) * s;
      spiral.set(i, Math.cos(a) * rad, 1.85 + Math.sin(a) * rad, 0.08 + Math.sin(k * 9) * 0.08); }
    spiral.commit();
    for (let i = 0; i < tersedot.n; i++) { const k = frac(i / tersedot.n + t * 0.8); const a = i * 2.7;
      const rad = (2.3 - k * 1.5);
      tersedot.set(i, Math.cos(a) * rad, 1.85 + Math.sin(a) * rad * 0.8, 0.5 - k * 0.45); }
    tersedot.commit(); light.intensity = (13 + Math.sin(t * 5) * 4) * inten;
  } };
}

// ---------- 17. AURA KEKUATAN ----------
function auraKekuatan(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fb0e8"; const inten = o.intensitas ?? 1;
  const selubung = mesh(new THREE.ConeGeometry(1.02, 3.3, 26, 1, true), glowAdd(warna, 0.1), 0, 1.75, 0, g, false);
  const selubung2 = mesh(new THREE.ConeGeometry(0.82, 2.9, 22, 1, true), glowAdd("#7fd4ff", 0.07), 0, 1.6, 0, g, false);
  const ring = cincinTanah(1.2, 0.06, warna, 0.9, g, 0.05);
  const naik = partikel(Math.round(150 * inten), 0.1, warna, 0.95); g.add(naik.points);
  const percik = partikel(60, 0.09, "#ffffff", 0.9); g.add(percik.points);
  const light = cahaya(warna, 16 * inten, 9, g, 1.8);
  return { id: "aura-kekuatan", group: g, update: (u, t) => {
    const f = 1 + Math.sin(t * 8.5) * 0.09 + Math.sin(t * 13) * 0.05;
    selubung.scale.set(f, 1 + Math.sin(t * 7) * 0.07, f); selubung.rotation.y = t * 2.6;
    selubung2.scale.set(2 - f, 1 + Math.cos(t * 8) * 0.06, 2 - f); selubung2.rotation.y = -t * 3.4;
    const rs = 1 + Math.sin(t * 5) * 0.1; ring.scale.set(rs, rs, 1);
    for (let i = 0; i < naik.n; i++) { const k = frac(i / naik.n + t * 0.95); const a = i * 2.5 + t * 2.2;
      const rad = 0.95 - k * 0.45; naik.set(i, Math.cos(a) * rad, k * 3.4, Math.sin(a) * rad); }
    naik.commit();
    for (let i = 0; i < percik.n; i++) { const k = frac(i / percik.n + t * 1.3); const a = i * 2.8;
      percik.set(i, Math.cos(a) * (1 + k * 0.7), 0.3 + k * 2.6, Math.sin(a) * (1 + k * 0.7)); }
    percik.commit(); light.intensity = (14 + Math.sin(t * 9) * 5) * inten;
  } };
}

// ---------- 18. SLOW MOTION ----------
function slowMotion(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const ring = mesh(new THREE.TorusGeometry(1.9, 0.05, 10, 52), glowAdd("#2fb9e8", 0.8), 0, 2.0, -0.6, g, false);
  const jarum = new THREE.Group(); jarum.position.set(0, 2.0, -0.55); g.add(jarum);
  mesh(new THREE.BoxGeometry(0.09, 1.5, 0.04), glowAdd("#2fb9e8", 0.9), 0, 0.65, 0, jarum, false);
  // benda jatuh sangat lambat: apel, bola, daun dengan jejak
  const benda: THREE.Mesh[] = []; const r = rnd(o.seed ?? 23);
  const warnaBenda = ["#e88a9a", "#8fc4e8", "#a8d89a", "#f2c98a", "#c9a7f2"];
  for (let i = 0; i < 9; i++) {
    const m = i % 3 === 2
      ? mesh(new THREE.ConeGeometry(0.16, 0.34, 8), mat(warnaBenda[i % 5]!, 0.8), 0, 0, 0, g, false)
      : mesh(new THREE.SphereGeometry(0.17, 14, 10), mat(warnaBenda[i % 5]!, 0.55), 0, 0, 0, g, false);
    m.userData = { x: [-2.4, -1.35, 1.7, 2.5, -2.0, 2.1, -2.7, 1.25, -0.95][i]!, z: -0.5 + (i % 3) * 0.5, off: r(), ph: r() * 7 };
    benda.push(m);
  }
  const jejak = partikel(Math.round(90 * inten), 0.08, "#bfe3ff", 0.8); g.add(jejak.points);
  const riak = cincinTanah(1.5, 0.04, "#bfe3ff", 0.6, g, 0.05);
  return { id: "slow-motion", group: g, update: (u, t) => {
    jarum.rotation.z = -t * 0.22; // jarum nyaris berhenti = waktu melambat
    ring.rotation.z = t * 0.12;
    benda.forEach((m) => { const d = m.userData; const k = frac(d.off + t * 0.055); // jatuh amat lambat
      m.position.set(d.x + Math.sin(t * 0.9 + d.ph) * 0.16, 3.3 - k * 2.9, d.z);
      m.rotation.set(t * 0.5 + d.ph, t * 0.35, Math.sin(t * 0.7 + d.ph) * 0.5); });
    for (let i = 0; i < jejak.n; i++) { const b = benda[i % benda.length]!; const k = frac(i / jejak.n);
      jejak.set(i, b.position.x, b.position.y + 0.25 + k * 0.85, b.position.z); }
    jejak.commit();
    const rs = 1 + Math.sin(t * 1.6) * 0.16; riak.scale.set(rs, rs, 1);
  } };
}

// ---------- 19. HUJAN DERAS ----------
function hujanDeras(o: OpsiEfek, badaiMode = false): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  awanPuff(g, -1.4, 4.9, -0.8, 1.5, badaiMode ? "#7186a8" : "#93a9c4");
  awanPuff(g, 1.3, 5.05, -0.9, 1.65, badaiMode ? "#647aa0" : "#829cbc");
  awanPuff(g, 0, 5.3, -1.1, 1.4, badaiMode ? "#7d94b8" : "#a3b8d2");
  const hujan = partikel(Math.round((badaiMode ? 340 : 280) * inten), 0.105, "#cfeaff", 0.9); g.add(hujan.points);
  const garisHujan: THREE.Mesh[] = []; const r = rnd(o.seed ?? 29);
  for (let i = 0; i < 42; i++) {
    const m = mesh(new THREE.BoxGeometry(0.022, 0.5, 0.022), glow("#dff2ff", 0.55), 0, 0, 0, g, false);
    m.rotation.z = badaiMode ? 0.5 : 0.22;
    m.userData = { x: (r() - 0.5) * 6.4, z: (r() - 0.5) * 3.2, off: r() };
    garisHujan.push(m);
  }
  mesh(new THREE.CylinderGeometry(3.0, 3.3, 0.1, 30), new THREE.MeshStandardMaterial({ color: "#9fd0ee", roughness: 0.2, transparent: true, opacity: 0.85 }), 0, 0.05, 0, g, false);
  const ciprat = partikel(110, 0.08, "#ffffff", 0.9); g.add(ciprat.points);
  const riak: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) { const m = cincinTanah(0.3, 0.025, "#ffffff", 0.7, g, 0.12);
    m.position.set(Math.sin(i * 2.7) * 2.1, 0.12, Math.cos(i * 2.1) * 1.3); m.userData = { off: i / 7 }; riak.push(m); }
  return { id: badaiMode ? "badai" : "hujan-deras", group: g, update: (u, t) => {
    const miring = badaiMode ? 1.5 : 0.65;
    for (let i = 0; i < hujan.n; i++) { const k = frac(i / hujan.n + t * (badaiMode ? 1.5 : 1.25));
      hujan.set(i, Math.sin(i * 2.9) * 3.2 + k * miring, 4.7 - k * 4.6, Math.cos(i * 2.3) * 1.8); }
    hujan.commit();
    garisHujan.forEach((m) => { const d = m.userData; const k = frac(d.off + t * 1.35);
      m.position.set(d.x + k * miring, 4.6 - k * 4.5, d.z); });
    for (let i = 0; i < ciprat.n; i++) { const k = frac(i / ciprat.n + t * 1.8);
      ciprat.set(i, Math.sin(i * 2.8) * 2.8, 0.12 + Math.sin(k * Math.PI) * 0.3, Math.cos(i * 2.2) * 1.6); }
    ciprat.commit();
    riak.forEach((m) => { const k = frac(m.userData.off + t * 0.9); const s = 0.5 + k * 1.7;
      m.scale.set(s, s, 1); (m.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k); });
  } };
}

// ---------- 20. BADAI (hujan miring + daun + kilat jauh) ----------
function badai(o: OpsiEfek): Efek {
  const dasar = hujanDeras(o, true);
  const g = dasar.group;
  const daun = partikel(90, 0.15, "#7fb85e", 0.95, false); g.add(daun.points);
  const kilatJauh = mesh(new THREE.ConeGeometry(0.16, 1.9, 5), glowAdd("#eaf6ff", 0.0), -3.1, 3.6, -2.6, g, false);
  kilatJauh.rotation.z = 0.35;
  const light = cahaya("#cfeaff", 6, 13, g, 4);
  return { id: "badai", group: g, update: (u, t) => {
    dasar.update(u, t);
    for (let i = 0; i < daun.n; i++) { const k = frac(i / daun.n + t * 0.6);
      daun.set(i, -3.6 + k * 7.6, 0.4 + frac(i * 0.41) * 2.7 + Math.sin(k * 13 + i) * 0.4, Math.sin(i * 2.4) * 1.5); }
    daun.commit();
    const denyut = Math.max(0, Math.sin(t * 1.9 + 0.6)) ** 14; // kilat kecil jauh, lembut
    (kilatJauh.material as THREE.MeshBasicMaterial).opacity = denyut * 0.85;
    light.intensity = 5 + denyut * 9;
  } };
}

// ---------- 21. SALJU ----------
function salju(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  mesh(new THREE.CylinderGeometry(3.2, 3.5, 0.16, 30), mat("#f4f9ff", 0.9), 0, 0.08, 0, g, false);
  // gundukan salju + manusia salju kecil di samping
  [[-2.2, 0.5, 0.75], [2.3, 0.2, 0.6], [-1.7, -1.1, 0.55]].forEach(([x, z, s]) =>
    mesh(new THREE.SphereGeometry(s, 16, 10), mat("#ffffff", 0.95), x, s * 0.32, z, g, false).scale.y = 0.55);
  const sm = new THREE.Group(); sm.position.set(1.32, 0, 0.55); g.add(sm);
  mesh(new THREE.SphereGeometry(0.52, 18, 12), mat("#ffffff", 0.9), 0, 0.48, 0, sm);
  mesh(new THREE.SphereGeometry(0.36, 16, 11), mat("#ffffff", 0.9), 0, 1.22, 0, sm);
  mesh(new THREE.ConeGeometry(0.09, 0.42, 10), mat("#f2a56b", 0.8), 0, 1.22, 0.42, sm).rotation.x = Math.PI / 2;
  mesh(new THREE.SphereGeometry(0.055, 8, 6), mat("#333a44", 0.7), -0.13, 1.36, 0.31, sm, false);
  mesh(new THREE.SphereGeometry(0.055, 8, 6), mat("#333a44", 0.7), 0.13, 1.36, 0.31, sm, false);
  mesh(new THREE.TorusGeometry(0.34, 0.1, 10, 24), mat("#e88a9a", 0.85), 0, 0.98, 0, sm).rotation.x = Math.PI / 2;
  const keping = partikel(Math.round(240 * inten), 0.11, "#ffffff", 0.95, false); g.add(keping.points);
  const kilau = partikel(60, 0.09, "#dff2ff", 0.9); g.add(kilau.points);
  return { id: "salju", group: g, update: (u, t) => {
    for (let i = 0; i < keping.n; i++) { const k = frac(i / keping.n + t * 0.2);
      keping.set(i, Math.sin(i * 2.9) * 3.3 + Math.sin(t * 1.3 + i * 1.7) * 0.45, 4.4 - k * 4.3, Math.cos(i * 2.3) * 1.9); }
    keping.commit();
    for (let i = 0; i < kilau.n; i++) { const a = i * 2.6 + t;
      kilau.set(i, Math.cos(a) * 2.4, 0.3 + frac(i / kilau.n + t * 0.3) * 2.6, Math.sin(a) * 1.6); }
    kilau.commit();
  } };
}

// ---------- 22. KABUT ----------
function kabut(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const gumpal: THREE.Group[] = [];
  for (let i = 0; i < 11; i++) {
    const p = awanPuff(g, 0, 0, 0, 1.15, "#eef4fa", 0.62);
    p.userData = { x: Math.sin(i * 2.4) * 2.9, z: Math.cos(i * 1.9) * 1.7 - 0.4, y: 0.32 + (i % 3) * 0.3, ph: i * 1.31 };
    gumpal.push(p);
  }
  const titik = partikel(Math.round(120 * inten), 0.16, "#ffffff", 0.5, false); g.add(titik.points);
  const light = cahaya("#fff2d8", 9, 10, g, 2.6); light.position.x = -2.2;
  return { id: "kabut", group: g, update: (u, t) => {
    gumpal.forEach((p) => { const d = p.userData;
      p.position.set(d.x + Math.sin(t * 0.32 + d.ph) * 0.85, d.y + Math.sin(t * 0.5 + d.ph) * 0.09, d.z);
      const s = 1 + Math.sin(t * 0.4 + d.ph) * 0.16; p.scale.set(s * 1.35, s * 0.52, s); });
    for (let i = 0; i < titik.n; i++) { const k = frac(i / titik.n + t * 0.14);
      titik.set(i, -3.4 + k * 6.8, 0.25 + frac(i * 0.43) * 1.5, Math.sin(i * 2.5) * 1.8); }
    titik.commit();
  } };
}

// ---------- 23. KEMBANG API ----------
function kembangApi(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const inten = o.intensitas ?? 1;
  const warnaLedak = ["#e86aa8", "#3fa8de", "#e8a83b", "#4fc46a", "#9a6fe8"];
  const pusat: [number, number, number][] = [[-1.9, 3.9, -2.2], [1.8, 4.4, -2.5], [0.0, 4.9, -2.9]];
  const ledak = pusat.map((p, idx) => {
    const part = partikel(Math.round(190 * inten), 0.42, warnaLedak[idx % 5], 0.95);
    part.points.position.set(...p); g.add(part.points);
    // arah ledakan acak merata (dulu berkorelasi jadi pita spiral,
    // susah dibaca sebagai kembang api)
    const rr = rnd((o.seed ?? 41) + idx * 17);
    const arah: [number, number, number][] = [];
    for (let i = 0; i < part.n; i++) {
      const th = rr() * Math.PI * 2, ph = Math.acos(1 - 2 * rr());
      arah.push([Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th) * 0.5]);
    }
    return { part, arah };
  });
  const ekor = partikel(90, 0.09, "#ffe2a8", 0.9); g.add(ekor.points);
  const light = cahaya("#ffd9ec", 10 * inten, 13, g, 4.4);
  return { id: "kembang-api", group: g, update: (u, t) => {
    ledak.forEach(({ part, arah }, idx) => {
      const k = frac(u * 1.35 + idx * 0.37);
      const rad = 0.3 + smooth(k) * 2.1;
      for (let i = 0; i < part.n; i++) {
        const a = arah[i]!;
        part.set(i, a[0] * rad, a[1] * rad * 0.92 - k * k * 0.55, a[2] * rad);
      }
      part.commit();
      (part.points.material as THREE.PointsMaterial).opacity = 0.95 * (1 - k * 0.75);
    });
    for (let i = 0; i < ekor.n; i++) { const p = pusat[i % 3]!; const k = frac(i / ekor.n + u * 1.35 + (i % 3) * 0.37);
      ekor.set(i, p[0] + Math.sin(i * 3.1) * 0.12, p[1] - 2.6 + k * 2.6, p[2]); }
    ekor.commit(); light.intensity = (8 + Math.max(0, Math.sin(t * 2.6)) ** 3 * 8) * inten;
  } };
}

// ---------- 24. CAHAYA PENYEMBUH ----------
function cahayaPenyembuh(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#35c46a"; const inten = o.intensitas ?? 1;
  const kolom = mesh(new THREE.CylinderGeometry(1.0, 1.25, 3.6, 24, 1, true), glowAdd(warna, 0.18), 0, 1.8, 0, g, false);
  const ring = cincinTanah(1.25, 0.06, warna, 0.9, g, 0.05);
  const ring2 = cincinTanah(0.9, 0.045, "#fff3d6", 0.8, g, 0.06);
  const plus: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) {
    const p = new THREE.Group();
    mesh(new THREE.BoxGeometry(0.3, 0.1, 0.05), glowAdd("#35c46a", 0.95), 0, 0, 0, p, false);
    mesh(new THREE.BoxGeometry(0.1, 0.3, 0.05), glowAdd("#35c46a", 0.95), 0, 0, 0, p, false);
    p.userData = { a: (i / 7) * Math.PI * 2, off: i / 7 }; g.add(p); plus.push(p);
  }
  const daunCahaya = partikel(Math.round(110 * inten), 0.1, "#c9f2c9", 0.95); g.add(daunCahaya.points);
  const light = cahaya(warna, 15 * inten, 9, g, 2);
  return { id: "cahaya-penyembuh", group: g, update: (u, t) => {
    (kolom.material as THREE.MeshBasicMaterial).opacity = 0.2 + Math.sin(t * 3) * 0.07;
    kolom.rotation.y = t * 1.2;
    const rs = 1 + Math.sin(t * 2.6) * 0.12; ring.scale.set(rs, rs, 1); ring2.scale.set(2 - rs, 2 - rs, 1);
    plus.forEach((p) => { const d = p.userData; const k = frac(d.off + t * 0.3); const a = d.a + t * 0.9;
      p.position.set(Math.cos(a) * 1.15, 0.4 + k * 2.7, Math.sin(a) * 1.15);
      const s = 0.7 + Math.sin(k * Math.PI) * 0.7; p.scale.set(s, s, s); p.rotation.y = -a; });
    for (let i = 0; i < daunCahaya.n; i++) { const k = frac(i / daunCahaya.n + t * 0.45); const a = i * 2.5 + t * 1.6;
      daunCahaya.set(i, Math.cos(a) * (1.05 - k * 0.3), k * 3.3, Math.sin(a) * (1.05 - k * 0.3)); }
    daunCahaya.commit(); light.intensity = (13 + Math.sin(t * 3.4) * 4) * inten;
  } };
}

// ---------- 25. PERISAI ENERGI ----------
function perisaiEnergi(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#1fb0e8"; const inten = o.intensitas ?? 1;
  const kubah = mesh(new THREE.SphereGeometry(1.42, 30, 20, 0, Math.PI * 2, 0, Math.PI * 0.58),
    new THREE.MeshBasicMaterial({ color: warna, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }), 0, 0.55, 0, g, false);
  const pita: THREE.Mesh[] = [];
  [0.55, 1.15, 1.7].forEach((y, i) => {
    const rad = Math.sqrt(Math.max(0.2, 1.42 * 1.42 - (y - 0.55) ** 2));
    const m = mesh(new THREE.TorusGeometry(rad, 0.035, 10, 52), glowAdd(i % 2 ? "#ffffff" : warna, 0.85), 0, y, 0, g, false);
    m.rotation.x = Math.PI / 2; pita.push(m);
  });
  const ringTanah = cincinTanah(1.42, 0.06, warna, 0.9, g, 0.05);
  const kilau = partikel(Math.round(90 * inten), 0.09, "#ffffff", 0.9); g.add(kilau.points);
  // benda jatuh memantul di kubah (batu kecil dari atas menyamping)
  const batu = mesh(new THREE.DodecahedronGeometry(0.3), mat("#9a8a76", 1), 0, 0, 0, g);
  const riak = mesh(new THREE.TorusGeometry(0.4, 0.04, 10, 36), glowAdd("#ffffff", 0.0), 0.75, 2.15, 0.35, g, false);
  const light = cahaya(warna, 13 * inten, 9, g, 1.7);
  return { id: "perisai-energi", group: g, update: (u, t) => {
    const s = 1 + Math.sin(t * 3.6) * 0.025; kubah.scale.set(s, s, s);
    (kubah.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(t * 4.4) * 0.07;
    pita.forEach((m, i) => { m.rotation.z = t * (0.7 + i * 0.35) * (i % 2 ? -1 : 1); });
    const rs = 1 + Math.sin(t * 3) * 0.06; ringTanah.scale.set(rs, rs, 1);
    for (let i = 0; i < kilau.n; i++) { const a = i * 2.5 + t * 1.4; const y = 0.5 + frac(i / kilau.n + t * 0.25) * 1.9;
      const rad = Math.sqrt(Math.max(0.15, 1.42 * 1.42 - (y - 0.55) ** 2));
      kilau.set(i, Math.cos(a) * rad, y, Math.sin(a) * rad); }
    kilau.commit();
    const k = frac(t * 0.5);
    if (k < 0.45) batu.position.set(0.75, 3.9 - smooth(k / 0.45) * 1.55, 0.35); // jatuh ke kubah
    else { const kk = (k - 0.45) / 0.55; batu.position.set(0.75 + kk * 1.7, 2.35 + Math.sin(kk * Math.PI) * 0.8 - kk * kk * 1.9, 0.35); } // memantul menjauh
    batu.rotation.set(t * 3, t * 2.2, 0);
    const rk = clamp((k - 0.42) / 0.3);
    riak.scale.set(0.5 + rk * 1.8, 0.5 + rk * 1.8, 1);
    (riak.material as THREE.MeshBasicMaterial).opacity = k > 0.42 && k < 0.75 ? 0.85 * (1 - rk) : 0;
    light.intensity = (12 + Math.sin(t * 5) * 3.5) * inten;
  } };
}

// ---------- 26. JURUS CAHAYA ----------
function jurusCahaya(o: OpsiEfek): Efek {
  const g = new THREE.Group(); const warna = o.warna ?? "#f2a83b"; const inten = o.intensitas ?? 1;
  // bola energi di depan tangan (x +0,75 dari pusat tokoh) + sinar ke +x
  const bola = mesh(new THREE.SphereGeometry(0.34, 20, 14), glowAdd("#fff6e0", 0.95), 0.78, 1.62, 0, g, false);
  const haloBola = mesh(new THREE.SphereGeometry(0.52, 20, 14), glowAdd(warna, 0.4), 0.78, 1.62, 0, g, false);
  const sinar = mesh(new THREE.CylinderGeometry(0.16, 0.24, 3.1, 18, 1, true), glowAdd(warna, 0.6), 2.45, 1.62, 0, g, false);
  sinar.rotation.z = Math.PI / 2;
  const intiSinar = mesh(new THREE.CylinderGeometry(0.1, 0.15, 3.1, 14, 1, true), glowAdd("#ffffff", 0.95), 2.45, 1.62, 0, g, false);
  intiSinar.rotation.z = Math.PI / 2;
  const ledakUjung = mesh(new THREE.SphereGeometry(0.55, 20, 14), glowAdd("#fff3d6", 0.7), 4.05, 1.62, 0, g, false);
  const percik = partikel(Math.round(130 * inten), 0.09, warna, 0.95); g.add(percik.points);
  const light = cahaya(warna, 16 * inten, 10, g, 1.7); light.position.x = 1.6;
  return { id: "jurus-cahaya", group: g, update: (u, t) => {
    const tembak = smooth(clamp((u - 0.18) / 0.22)); // charge dulu, lalu tembak
    const f = 0.75 + tembak * 0.45 + Math.sin(t * 12) * 0.08;
    bola.scale.set(f, f, f); haloBola.scale.set(f * 1.15, f * 1.15, f * 1.15);
    sinar.scale.set(1, Math.max(0.02, tembak), 1); intiSinar.scale.set(1, Math.max(0.02, tembak), 1);
    sinar.position.x = 0.95 + (3.1 * tembak) / 2; intiSinar.position.x = sinar.position.x;
    (sinar.material as THREE.MeshBasicMaterial).opacity = 0.35 + tembak * 0.45;
    const ls = tembak * (1 + Math.sin(t * 14) * 0.18); ledakUjung.scale.set(Math.max(0.02, ls), Math.max(0.02, ls), Math.max(0.02, ls));
    for (let i = 0; i < percik.n; i++) { const k = frac(i / percik.n + t * 1.6);
      if (i % 3 === 0) percik.set(i, 4.05 + Math.cos(i * 2.7) * k * 0.95, 1.62 + Math.sin(i * 2.3) * k * 0.95, Math.sin(i * 1.9) * k * 0.5);
      else percik.set(i, 0.95 + k * 3.1 * tembak, 1.62 + Math.sin(i * 2.9 + t * 9) * 0.3, Math.cos(i * 2.4 + t * 8) * 0.3); }
    percik.commit(); light.intensity = (9 + tembak * 11 + Math.sin(t * 13) * 3) * inten;
  } };
}

const PEMBUAT: Record<string, (o: OpsiEfek) => Efek> = {
  "lari-flash": lariFlash, "kekuatan-super": kekuatanSuper, "teleport": teleport,
  "petir": petir, "angin-kencang": anginKencang, "gunung-meletus": gunungMeletus,
  "ombak-kencang": ombakKencang, "mesin-waktu": mesinWaktu, "perpindahan-waktu": perpindahanWaktu,
  "terbang": terbang, "api": api, "es-beku": esBeku, "air-pusaran": airPusaran,
  "tanah-retak": tanahRetak, "ledakan-lembut": ledakanLembut, "portal": portal,
  "aura-kekuatan": auraKekuatan, "slow-motion": slowMotion, "hujan-deras": (o) => hujanDeras(o, false),
  "badai": badai, "salju": salju, "kabut": kabut, "kembang-api": kembangApi,
  "cahaya-penyembuh": cahayaPenyembuh, "perisai-energi": perisaiEnergi, "jurus-cahaya": jurusCahaya,
};

/** Buat efek dari katalog: buatEfek("petir") — intensitas bawaan
 * 0,85 dan dibatasi maks 1,0 (anti-silau mengikat). update(u, t)
 * otomatis diperlambat x0,55, fade lembut awal/akhir, dan semua
 * bahan tembus + emissive dibatasi ulang tiap frame. */
export function buatEfek(id: string, opsi: OpsiEfek = {}): Efek {
  const buat = PEMBUAT[id];
  if (!buat) throw new Error(`Efek tidak dikenal: ${id}. Pilihan: ${KATALOG_EFEK.map((e) => e.id).join(", ")}`);
  const intensitas = Math.max(0.3, Math.min(opsi.intensitas ?? ANTI_SILAU.intensitasDefault, ANTI_SILAU.intensitasMaks));
  const fx = buat({ ...opsi, intensitas });
  const skala = opsi.skala ?? 1;
  fx.group.scale.setScalar(skala);
  fx.group.name = `efek-${id}`;
  // catat opacity dasar bahan tembus supaya fade deterministik
  // (aman shard: frame mana pun hasilnya sama, tidak menumpuk)
  const bahan: { m: THREE.Material & { opacity: number }; dasar: number }[] = [];
  const terlihat = new Set<THREE.Material>();
  fx.group.traverse((obj) => {
    const meshObj = obj as THREE.Mesh;
    const mats = Array.isArray(meshObj.material) ? meshObj.material : meshObj.material ? [meshObj.material] : [];
    for (const m of mats) {
      if (m.transparent && !terlihat.has(m)) { terlihat.add(m); bahan.push({ m: m as THREE.Material & { opacity: number }, dasar: m.opacity }); }
    }
  });
  const updateAsli = fx.update;
  fx.update = (u: number, t: number) => {
    for (const b of bahan) b.m.opacity = b.dasar;
    updateAsli(clamp(u), t * ANTI_SILAU.faktorKecepatan);
    const fade = ANTI_SILAU.fadeMin + (1 - ANTI_SILAU.fadeMin) *
      Math.min(smooth(clamp(u / ANTI_SILAU.fadeFraksi)), smooth(clamp((1 - u) / ANTI_SILAU.fadeFraksi)));
    for (const b of bahan) {
      b.m.opacity = Math.min(b.m.opacity, ANTI_SILAU.opacityBahanMaks) * fade;
      const std = b.m as THREE.MeshStandardMaterial;
      if (typeof std.emissiveIntensity === "number") std.emissiveIntensity = Math.min(std.emissiveIntensity, ANTI_SILAU.emissiveMaks);
    }
  };
  return fx;
}
export const ID_EFEK = KATALOG_EFEK.map((e) => e.id);
