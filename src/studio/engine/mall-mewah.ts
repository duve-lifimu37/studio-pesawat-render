// ============================================================
// LATAR MALL MEWAH / PUSAT PERBELANJAAN — SKILL ADEGAN LAMARAN
// Seperti mall asli: atrium 3 lantai, skylight, eskalator bergerak,
// lift kaca, air mancur, lantai marmer mengkilap, dan BANYAK brand +
// store berderet di kiri-kanan tiap lantai (etalase kaca, papan nama
// menyala, manekin, rak produk). Nama brand fiktif orisinal bergaya
// brand mall sungguhan (tanpa logo/merek dagang asli).
// Tenant food court + tenant baju bersebelahan untuk film
// "Dikira Anak Orang Kaya" (Nadia karyawan tenant food court mall).
// Aturan nine: terang enak ditonton, tidak silau, tanpa merah/kuning
// jenuh, anti-tembus (koridor atrium bebas, railing kaca utuh),
// kamera bersih (store di latar, subjek di koridor tengah).
// Untuk render GitHub salin ke src/studio/engine/mall-mewah.ts
// ============================================================
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, mat, mesh, sph, texMat, textPlane, tube } from "../original/util";

export interface BrandStore {
  nama: string;
  kategori: "fashion" | "makanan" | "kopi" | "elektronik" | "sepatu" | "tas" | "jam" | "parfum" | "buku" | "bioskop" | "supermarket" | "anak" | "perhiasan" | "olahraga" | "batik";
  warna: string; // warna papan nama
  aksen: string;
}

/** Katalog brand/store mall (fiktif orisinal, gaya brand mall asli). */
export const BRAND_MALL: BrandStore[] = [
  { nama: "AURELLE", kategori: "fashion", warna: "#2b2b33", aksen: "#d8b878" },
  { nama: "VELMORA", kategori: "tas", warna: "#4a2e3a", aksen: "#e8c8d8" },
  { nama: "KAVANA", kategori: "fashion", warna: "#e8e2d4", aksen: "#8a6a4a" },
  { nama: "NOIRE ATELIER", kategori: "fashion", warna: "#17171c", aksen: "#f0ead8" },
  { nama: "LUMINA", kategori: "parfum", warna: "#dfe8f2", aksen: "#5a7aa8" },
  { nama: "BATIK NUSANTARA", kategori: "batik", warna: "#5a3a28", aksen: "#e8c878" },
  { nama: "SPORTIVA", kategori: "olahraga", warna: "#1e3a5a", aksen: "#7ac8e8" },
  { nama: "SEPATU LARAS", kategori: "sepatu", warna: "#f2ede2", aksen: "#b85a3a" },
  { nama: "JAM AURELLE", kategori: "jam", warna: "#23232a", aksen: "#d8b878" },
  { nama: "PERHIASAN AURELLE", kategori: "perhiasan", warna: "#2e2a33", aksen: "#f0d898" },
  { nama: "GADGET GALAXY", kategori: "elektronik", warna: "#16283e", aksen: "#6ac8f0" },
  { nama: "ELEKTRONIK NOVA", kategori: "elektronik", warna: "#eef2f6", aksen: "#2a6ab8" },
  { nama: "BUKU AKSARA", kategori: "buku", warna: "#3a4a3a", aksen: "#e8d8a8" },
  { nama: "ANAK CERIA", kategori: "anak", warna: "#f6e8ee", aksen: "#c86a9a" },
  { nama: "RASA NUSANTARA", kategori: "makanan", warna: "#6a3a22", aksen: "#f0d8a8" },
  { nama: "KOPI SENJA", kategori: "kopi", warna: "#33241c", aksen: "#d8a878" },
  { nama: "BURGER BLOXE", kategori: "makanan", warna: "#7a3a2a", aksen: "#f6e2b8" },
  { nama: "SUSHI KAIYO", kategori: "makanan", warna: "#1e2e3a", aksen: "#a8d8e8" },
  { nama: "PIZZA FORNO", kategori: "makanan", warna: "#5a3226", aksen: "#f0c898" },
  { nama: "MIE RASA", kategori: "makanan", warna: "#8a5a2a", aksen: "#fff2d8" },
  { nama: "CINEMA BLOXE", kategori: "bioskop", warna: "#1c1c26", aksen: "#e8b878" },
  { nama: "SUPERMARKET SEGAR", kategori: "supermarket", warna: "#2a5a3e", aksen: "#d8f0d8" },
  { nama: "ORCHIDEA", kategori: "fashion", warna: "#efe6f2", aksen: "#8a5a9a" },
  { nama: "DENIM DISTRICT", kategori: "fashion", warna: "#2a3e5e", aksen: "#c8d8ec" },
];

const kaca = (op = 0.32) =>
  new THREE.MeshStandardMaterial({ color: "#b8dcec", roughness: 0.08, metalness: 0.4, transparent: true, opacity: op, emissive: "#33566e", emissiveIntensity: 0.25 });
const emas = () => mat("#c8a85a", 0.3, undefined, 1, 0.75);
const marmerTex = () =>
  canvasTex(512, 512, (c, W, H) => {
    c.fillStyle = "#efe9dc"; c.fillRect(0, 0, W, H);
    const n = 4, s = W / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      c.fillStyle = (x + y) % 2 ? "#e7dfcd" : "#f4efe2";
      c.fillRect(x * s, y * s, s, s);
      c.strokeStyle = "rgba(160,145,115,0.35)"; c.lineWidth = 2;
      c.strokeRect(x * s + 1, y * s + 1, s - 2, s - 2);
      c.strokeStyle = "rgba(190,175,145,0.28)"; c.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(x * s + ((x * 37 + i * 53) % s), y * s);
        c.bezierCurveTo(x * s + ((y * 61 + i * 29) % s), y * s + s * 0.4, x * s + ((x * 43 + i * 71) % s), y * s + s * 0.7, x * s + ((y * 31 + i * 47) % s), y * s + s);
        c.stroke();
      }
    }
  }, [10, 6]);

function papanNama(brand: BrandStore, w: number) {
  const g = new THREE.Group();
  box(w, 0.72, 0.12, mat(brand.warna, 0.4, brand.warna, 0.18), 0, 0, 0, g);
  const t = textPlane(brand.nama, w * 0.94, 0.56, brand.aksen, null, "bold 84px Georgia, serif");
  t.position.z = 0.075; g.add(t);
  box(w, 0.05, 0.05, mat(brand.aksen, 0.35, brand.aksen, 0.5), 0, -0.4, 0.05, g);
  return g;
}

function manekin(warnaBaju: string) {
  const g = new THREE.Group();
  cyl(0.05, 0.16, 0.08, mat("#8a909c", 0.35, undefined, 1, 0.6), 0, 0.04, 0, g, 12);
  cyl(0.025, 0.025, 0.75, mat("#8a909c", 0.35, undefined, 1, 0.6), 0, 0.45, 0, g, 8);
  const badan = sph(0.21, mat(warnaBaju, 0.8), 0, 1.12, 0, g, 14);
  badan.scale.set(1, 1.55, 0.62);
  sph(0.11, mat("#e8e2d8", 0.5), 0, 1.58, 0, g, 12);
  return g;
}

/** Satu store mall: fasad, etalase kaca, pintu masuk terbuka, interior
 *  menyala lembut, display sesuai kategori. Menghadap +Z lokal. */
export function makeStoreMall(brand: BrandStore, lebar = 5.2, tinggi = 3.6) {
  const g = new THREE.Group();
  const dalam = 2.6;
  // dinding belakang + lantai interior + plafon store
  box(lebar, tinggi, 0.15, mat("#f2ecdf", 0.85), 0, tinggi / 2, -dalam, g);
  box(lebar, 0.06, dalam, mat("#e2d8c2", 0.6), 0, 0.03, -dalam / 2, g);
  box(lebar, 0.12, dalam + 0.3, mat("#faf6ec", 0.9), 0, tinggi + 0.06, -dalam / 2, g);
  // lampu plafon store (lembut, tidak silau)
  for (let i = -1; i <= 1; i++)
    box(0.9, 0.04, 0.28, mat("#fff4dc", 0.4, "#ffedb8", 0.55), i * lebar * 0.28, tinggi - 0.06, -dalam / 2, g);
  // pilar fasad kiri-kanan + header papan nama
  box(0.28, tinggi, 0.28, mat("#e8dfca", 0.55), -lebar / 2 + 0.14, tinggi / 2, 0, g);
  box(0.28, tinggi, 0.28, mat("#e8dfca", 0.55), lebar / 2 - 0.14, tinggi / 2, 0, g);
  const papan = papanNama(brand, lebar - 0.2);
  papan.position.set(0, tinggi - 0.42, 0.1); g.add(papan);
  // etalase kaca kiri-kanan, pintu masuk terbuka di tengah (bebas tembus)
  const etalaseW = (lebar - 1.7) / 2;
  [-1, 1].forEach((s) => {
    const cx = s * (0.85 + etalaseW / 2);
    box(etalaseW, tinggi - 1.15, 0.06, kaca(0.22), cx, (tinggi - 1.15) / 2 + 0.12, 0, g);
    box(etalaseW + 0.08, 0.1, 0.12, emas(), cx, 0.12, 0, g);
    box(0.07, tinggi - 1.15, 0.1, emas(), cx, (tinggi - 1.15) / 2 + 0.12, 0, g);
  });
  // display etalase + interior per kategori
  const warnaDisplay = ["#7ab0d8", "#c88aa8", "#8ab88a", "#d8b878", "#9a8ac8", "#d89a7a"];
  if (["fashion", "batik", "anak", "olahraga"].includes(brand.kategori)) {
    [-1.55, 1.55].forEach((x, i) => {
      const m = manekin(warnaDisplay[(brand.nama.length + i * 2) % warnaDisplay.length]);
      m.position.set(x, 0.06, -0.55); g.add(m);
    });
    // rak gantung baju di dalam
    cyl(0.03, 0.03, lebar - 1.6, mat("#9aa2ae", 0.3, undefined, 1, 0.7), 0, 1.55, -1.9, g, 8).rotation.z = Math.PI / 2;
    for (let i = 0; i < 9; i++)
      box(0.34, 0.85, 0.06, mat(warnaDisplay[i % warnaDisplay.length], 0.9), -lebar / 2 + 1 + i * ((lebar - 2) / 8), 1.08, -1.9, g);
  } else if (["makanan", "kopi"].includes(brand.kategori)) {
    // counter kasir + menu board + etalase makanan
    box(lebar - 1.4, 1.05, 0.7, mat(brand.warna, 0.6), 0, 0.53, -1.55, g);
    box(lebar - 1.3, 0.07, 0.8, mat("#f4ecd8", 0.4), 0, 1.09, -1.55, g);
    const menu = textPlane("MENU  •  NASI  •  MIE  •  ES TEH", lebar - 1.8, 0.5, "#f6ecd4", "#3a2c22", "bold 62px Georgia, serif");
    menu.position.set(0, 2.35, -2.45); g.add(menu);
    for (let i = 0; i < 5; i++) {
      cyl(0.17, 0.13, 0.09, mat("#faf6ec", 0.5), -1.5 + i * 0.75, 1.17, -1.55, g, 14);
      sph(0.12, mat(warnaDisplay[i % warnaDisplay.length], 0.8), -1.5 + i * 0.75, 1.24, -1.55, g, 10).scale.y = 0.55;
    }
    box(0.55, 0.42, 0.45, mat("#2e2e36", 0.5), lebar / 2 - 1.15, 1.34, -1.55, g); // kasir
  } else if (brand.kategori === "bioskop") {
    const layar = textPlane("CINEMA BLOXE", lebar - 1.6, 0.9, "#f0d8a8", "#14141e", "bold 96px Georgia, serif");
    layar.position.set(0, 2.1, -2.45); g.add(layar);
    [-1.5, 0, 1.5].forEach((x, i) => {
      const poster = textPlane(["FILM", "ROMANTIS", "BARU"][i], 0.85, 1.25, "#ffffff", warnaDisplay[i % warnaDisplay.length], "bold 72px Georgia, serif");
      poster.position.set(x, 1.05, -0.5); g.add(poster);
    });
  } else if (brand.kategori === "supermarket") {
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++)
      box(0.42, 0.5 + (i % 3) * 0.16, 0.4, mat(warnaDisplay[(i + r * 3) % warnaDisplay.length], 0.85), -lebar / 2 + 0.85 + i * 0.55, 0.55 + r * 0.75, -1.8, g);
    box(lebar - 1.2, 0.08, 0.55, mat("#c8ccd2", 0.4, undefined, 1, 0.5), 0, 0.32, -1.8, g);
    box(lebar - 1.2, 0.08, 0.55, mat("#c8ccd2", 0.4, undefined, 1, 0.5), 0, 1.07, -1.8, g);
  } else {
    // etalase produk berkaca (tas/jam/parfum/perhiasan/elektronik/buku/sepatu)
    [-1.45, 1.45].forEach((x) => {
      box(1.7, 0.95, 0.6, mat("#f6f1e4", 0.45), x, 0.48, -0.75, g);
      box(1.74, 0.55, 0.64, kaca(0.18), x, 1.22, -0.75, g);
      for (let i = 0; i < 3; i++)
        box(0.34, 0.3, 0.24, mat(warnaDisplay[(i + brand.nama.length) % warnaDisplay.length], 0.6), x - 0.5 + i * 0.5, 1.12, -0.75, g);
    });
    for (let i = 0; i < 6; i++)
      box(0.5, 0.7, 0.12, mat(warnaDisplay[i % warnaDisplay.length], 0.85), -lebar / 2 + 0.9 + i * ((lebar - 1.8) / 5), 1.9, -2.35, g);
  }
  return g;
}

function eskalator(panjang = 7, naik = 3.8) {
  const g = new THREE.Group();
  const miring = Math.atan2(naik, panjang);
  const hip = Math.hypot(panjang, naik);
  const anak: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const s = box(1.05, 0.09, 0.42, mat(i % 2 ? "#b9c0c9" : "#a7b0bb", 0.45, undefined, 1, 0.55), 0, 0, 0, g);
    anak.push(s);
  }
  [-0.62, 0.62].forEach((x) => {
    const panel = box(0.08, 0.95, hip, kaca(0.3), x, naik / 2 + 0.42, -panjang / 2, g);
    panel.rotation.x = miring;
    const pegangan = box(0.12, 0.09, hip, mat("#2e2e36", 0.5), x, naik / 2 + 0.92, -panjang / 2, g);
    pegangan.rotation.x = miring;
    const badan = box(0.16, 0.5, hip, mat("#d8d2c2", 0.5, undefined, 1, 0.3), x, naik / 2 - 0.18, -panjang / 2, g);
    badan.rotation.x = miring;
  });
  box(1.5, 0.08, 1.1, mat("#c9c2b0", 0.5), 0, 0.04, 0.45, g);
  box(1.5, 0.08, 1.1, mat("#c9c2b0", 0.5), 0, naik + 0.04, -panjang - 0.45, g);
  const update = (t: number) => {
    anak.forEach((s, i) => {
      const k = ((i / anak.length + t * 0.045) % 1 + 1) % 1;
      s.position.set(0, 0.12 + k * naik, -k * panjang);
    });
  };
  update(0);
  return { root: g, update };
}

export interface MallMewah {
  root: THREE.Group;
  update: (t: number) => void;
  /** posisi tenant food court Nadia (kiri, lantai dasar) */
  tenantFoodCourt: THREE.Vector3;
  /** posisi tenant baju sebelah food court */
  tenantBaju: THREE.Vector3;
  /** koridor atrium tengah bebas kamera/subjek */
  koridorZ: [number, number];
  jumlahStore: number;
}

/** Mall mewah utuh seperti mall asli. Sumbu X = deretan store,
 *  atrium/koridor di tengah (z -4..4), store menghadap koridor. */
export function makeMallMewah(): MallMewah {
  const root = new THREE.Group();
  const updates: ((t: number) => void)[] = [];
  const lebarMall = 46, kedalaman = 22, tinggiLantai = 3.9, lantai = 3;

  // lantai marmer mengkilap + karpet atrium
  const lantaiDasar = box(lebarMall, 0.12, kedalaman, texMat(marmerTex(), 0.25), 0, -0.06, 0, root);
  lantaiDasar.receiveShadow = true;
  box(16, 0.03, 5.6, mat("#8a4a5e", 0.95), 0, 0.015, 0, root);
  box(16.4, 0.025, 6, mat("#d8b878", 0.7), 0, 0.008, 0, root);

  // dinding ujung + kolom marmer berderet
  [-1, 1].forEach((s) => box(0.4, tinggiLantai * lantai + 1.6, kedalaman, mat("#ece3d0", 0.7), s * lebarMall / 2, (tinggiLantai * lantai + 1.6) / 2, 0, root));
  for (let x = -20; x <= 20; x += 8) [-5.4, 5.4].forEach((z) => {
    cyl(0.42, 0.48, tinggiLantai * lantai, mat("#f2ecdd", 0.35), x, tinggiLantai * lantai / 2, z, root, 18);
    cyl(0.55, 0.55, 0.22, emas(), x, 0.11, z, root, 18);
    cyl(0.55, 0.55, 0.22, emas(), x, tinggiLantai * lantai - 0.11, z, root, 18);
  });

  // balkon lantai 2 & 3: slab + railing kaca + lis emas (void atrium)
  for (let f = 1; f < lantai; f++) {
    const y = f * tinggiLantai;
    [-1, 1].forEach((s) => {
      box(lebarMall, 0.28, 5.6, mat("#efe7d6", 0.55), 0, y - 0.14, s * (kedalaman / 2 - 2.8), root);
      box(lebarMall, 0.85, 0.06, kaca(0.3), 0, y + 0.45, s * 5.35, root);
      box(lebarMall, 0.09, 0.16, emas(), 0, y + 0.92, s * 5.35, root);
      box(lebarMall, 0.16, 0.2, mat("#e2d6ba", 0.5), 0, y + 0.02, s * 5.35, root);
    });
    [-1, 1].forEach((s) => {
      box(5.6, 0.28, 10.7, mat("#efe7d6", 0.55), s * (lebarMall / 2 - 2.8), y - 0.14, 0, root);
      box(0.06, 0.85, 10.7, kaca(0.3), s * (lebarMall / 2 - 5.65), y + 0.45, 0, root);
      box(0.16, 0.09, 10.7, emas(), s * (lebarMall / 2 - 5.65), y + 0.92, 0, root);
    });
  }

  // skylight + plafon + lampu gantung cincin kristal (lembut tidak silau)
  const yPlafon = tinggiLantai * lantai + 1.4;
  box(lebarMall, 0.25, kedalaman, mat("#f6f1e4", 0.85), 0, yPlafon + 0.5, 0, root);
  box(30, 0.1, 9, kaca(0.4), 0, yPlafon + 0.35, 0, root);
  for (let x = -14; x <= 14; x += 4) box(0.18, 0.16, 9, mat("#d8cfb8", 0.5), x, yPlafon + 0.38, 0, root);
  for (let x = -12; x <= 12; x += 12) {
    cyl(0.03, 0.03, 1.6, mat("#9aa2ae", 0.4, undefined, 1, 0.6), x, yPlafon - 0.6, 0, root, 8);
    [1.5, 1.05, 0.6].forEach((r, i) => {
      const cincin = mesh(new THREE.TorusGeometry(r, 0.05, 10, 40), mat("#f0dcae", 0.3, "#ffe9b8", 0.45, 0.6), x, yPlafon - 1.5 - i * 0.42, 0, root);
      cincin.rotation.x = Math.PI / 2;
      for (let b = 0; b < 14; b++) {
        const a = (b / 14) * Math.PI * 2;
        sph(0.07, mat("#fff6de", 0.25, "#ffedb8", 0.6), x + Math.cos(a) * r, yPlafon - 1.62 - i * 0.42, Math.sin(a) * r, root, 8);
      }
    });
  }
  // banner gantung promo (tanpa merah/kuning jenuh)
  [-16, -5.5, 5.5, 16].forEach((x, i) => {
    cyl(0.02, 0.02, 1.4, mat("#9aa2ae", 0.5), x, yPlafon - 0.7, 0, root, 6);
    const banner = textPlane(["SALE", "NEW ARRIVAL", "GRAND OPENING", "PROMO"][i], 1.7, 2.6, "#ffffff", ["#7a5a8a", "#3a6a8a", "#8a5a6a", "#4a7a6a"][i], "bold 76px Georgia, serif");
    banner.position.set(x, yPlafon - 2.7, 0); root.add(banner);
    const belakang = banner.clone(); belakang.rotation.y = Math.PI; belakang.position.z = -0.02; root.add(belakang);
  });

  // deretan store tiap lantai, kiri (z<0) & kanan (z>0) menghadap atrium
  let jumlahStore = 0;
  const perLantai = 8, lebarStore = 5.35;
  for (let f = 0; f < lantai; f++) {
    [-1, 1].forEach((sisi) => {
      for (let i = 0; i < perLantai; i++) {
        const brand = BRAND_MALL[(f * perLantai * 2 + (sisi > 0 ? perLantai : 0) + i) % BRAND_MALL.length];
        const store = makeStoreMall(brand, lebarStore, tinggiLantai - 0.35);
        const x = -((perLantai - 1) * lebarStore) / 2 + i * lebarStore;
        store.position.set(x, f * tinggiLantai, sisi * (kedalaman / 2 - 2.75));
        if (sisi > 0) store.rotation.y = Math.PI;
        root.add(store);
        jumlahStore++;
      }
    });
  }

  // eskalator silang di atrium + lift kaca
  const esk1 = eskalator(6.4, tinggiLantai); esk1.root.position.set(-9.5, 0, 3.4); root.add(esk1.root); updates.push(esk1.update);
  const esk2 = eskalator(6.4, tinggiLantai); esk2.root.position.set(9.5, 0, -3.4); esk2.root.rotation.y = Math.PI; root.add(esk2.root); updates.push(esk2.update);
  const esk3 = eskalator(6.4, tinggiLantai); esk3.root.position.set(9.5, tinggiLantai, 3.4); root.add(esk3.root); updates.push(esk3.update);
  const lift = new THREE.Group(); lift.position.set(0, 0, -4.6); root.add(lift);
  box(2.6, tinggiLantai * lantai, 2.2, kaca(0.28), 0, tinggiLantai * lantai / 2, 0, lift);
  [[-1.3, -1.1], [1.3, -1.1], [-1.3, 1.1], [1.3, 1.1]].forEach(([x, z]) =>
    box(0.16, tinggiLantai * lantai, 0.16, emas(), x, tinggiLantai * lantai / 2, z, lift));
  const kabinLift = box(2.2, 2.5, 1.8, mat("#eef2f6", 0.35, "#d8ecf6", 0.25, 0.4), 0, 1.3, 0, lift);
  updates.push((t) => { kabinLift.position.y = 1.3 + (0.5 + 0.5 * Math.sin(t * 0.22)) * (tinggiLantai * 2 - 0.4); });

  // air mancur atrium tengah + tanaman + bangku + meja food court
  const mancur = new THREE.Group(); root.add(mancur);
  cyl(2.1, 2.3, 0.55, mat("#e8dfca", 0.4), 0, 0.28, 0, mancur, 28);
  cyl(1.9, 1.9, 0.1, mat("#7ec8e8", 0.15, "#4a9ac8", 0.3), 0, 0.52, 0, mancur, 28);
  cyl(0.32, 0.5, 1.15, mat("#efe7d6", 0.4), 0, 1.05, 0, mancur, 16);
  cyl(0.95, 0.7, 0.28, mat("#e8dfca", 0.4), 0, 1.72, 0, mancur, 22);
  const sembur: THREE.Mesh[] = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const p = sph(0.055, mat("#cfeefc", 0.2, "#9ad4f2", 0.4), Math.cos(a), 1.9, Math.sin(a), mancur, 8);
    sembur.push(p);
  }
  updates.push((t) => {
    sembur.forEach((p, i) => {
      const a = (i / sembur.length) * Math.PI * 2;
      const k = (t * 0.55 + i * 0.13) % 1;
      const r = 0.25 + k * 1.45;
      p.position.set(Math.cos(a) * r, 2.15 + Math.sin(k * Math.PI) * 0.75 - k * 1.35, Math.sin(a) * r);
      p.scale.setScalar(1 - k * 0.45);
    });
  });
  [-15, -6, 6, 15].forEach((x) => [-3.6, 3.6].forEach((z) => {
    cyl(0.42, 0.34, 0.55, mat("#b08a68", 0.7), x, 0.28, z, root, 14);
    sph(0.62, mat("#5a8a5e", 0.9), x, 1.15, z, root, 14).scale.y = 1.25;
    sph(0.45, mat("#6a9a6e", 0.9), x + 0.35, 0.9, z + 0.2, root, 12);
  }));
  // meja + kursi food court (duduk pantat tempel: dudukan 0.46, kaki menapak)
  const mejaFoodCourt = (x: number, z: number) => {
    cyl(0.55, 0.55, 0.06, mat("#faf6ec", 0.4), x, 0.74, z, root, 20);
    cyl(0.06, 0.06, 0.7, mat("#9aa2ae", 0.35, undefined, 1, 0.6), x, 0.37, z, root, 10);
    cyl(0.34, 0.38, 0.05, mat("#9aa2ae", 0.35, undefined, 1, 0.6), x, 0.03, z, root, 16);
    [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a) => {
      const cx = x + Math.cos(a) * 0.95, cz = z + Math.sin(a) * 0.95;
      box(0.46, 0.07, 0.44, mat("#c86a7a", 0.8), cx, 0.46, cz, root);
      const sandaran = box(0.46, 0.5, 0.07, mat("#c86a7a", 0.8), cx + Math.cos(a) * 0.24, 0.78, cz + Math.sin(a) * 0.24, root);
      sandaran.rotation.y = -a + Math.PI / 2;
      [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]].forEach(([dx, dz]) =>
        cyl(0.025, 0.025, 0.46, mat("#8a909c", 0.4, undefined, 1, 0.6), cx + dx, 0.23, cz + dz, root, 8));
    });
  };
  [[-16.5, -3.2], [-13.5, -3.2], [-16.5, 0.4], [-13.5, 0.4], [14.5, 3.2], [17.5, 3.2]].forEach(([x, z]) => mejaFoodCourt(x, z));

  // meja informasi + papan direktori + papan nama mall
  box(3.2, 1.08, 1, mat("#2e3a4a", 0.5), -5.5, 0.54, 3.9, root);
  box(3.35, 0.07, 1.12, mat("#f4ecd8", 0.4), -5.5, 1.12, 3.9, root);
  const info = textPlane("INFORMASI", 2.4, 0.5, "#f0dcae", null, "bold 88px Georgia, serif");
  info.position.set(-5.5, 0.62, 4.43); root.add(info);
  const direktori = textPlane("DIREKTORI MALL", 1.5, 2.1, "#f6ecd4", "#2e3a4a", "bold 64px Georgia, serif");
  direktori.position.set(5.5, 1.25, 3.9); root.add(direktori);
  box(1.66, 2.3, 0.14, emas(), 5.5, 1.18, 3.82, root);
  const namaMall = textPlane("BLOXE GRAND MALL", 11, 1.15, "#8a6a3a", null, "bold 110px Georgia, serif");
  namaMall.position.set(0, tinggiLantai * lantai - 0.55, -5.28); root.add(namaMall);

  // lobi depan (z+ jauh): pintu kaca geser + kanopi untuk mobil datang
  box(12, 0.35, 3.4, mat("#e8dfca", 0.5), 0, 3.7, kedalaman / 2 + 1.4, root);
  [-4.5, -1.5, 1.5, 4.5].forEach((x) => cyl(0.22, 0.26, 3.6, mat("#f2ecdd", 0.4), x, 1.8, kedalaman / 2 + 2.8, root, 14));
  const pintuLobi = box(7.5, 3.3, 0.1, kaca(0.3), 0, 1.65, kedalaman / 2 + 0.05, root);
  pintuLobi.castShadow = false;
  box(20, 0.08, 7, mat("#b9bec6", 0.7), 0, 0.02, kedalaman / 2 + 5.5, root); // jalan lobi

  return {
    root,
    update: (t) => updates.forEach((u) => u(t)),
    tenantFoodCourt: new THREE.Vector3(-16.05, 0, -(kedalaman / 2 - 2.75)),
    tenantBaju: new THREE.Vector3(-10.7, 0, -(kedalaman / 2 - 2.75)),
    koridorZ: [-4, 4],
    jumlahStore,
  };
}

export const MALL_MEWAH_INFO = {
  nama: "Bloxe Grand Mall — pusat perbelanjaan mewah seperti mall asli",
  lantai: 3,
  brand: BRAND_MALL.map((b) => b.nama),
  fasilitas: ["atrium skylight", "eskalator bergerak", "lift kaca", "air mancur", "food court", "tenant baju", "bioskop", "supermarket", "meja informasi", "direktori", "banner promo", "lobi mobil", "lampu gantung kristal"],
  aturan: "store berderet kiri-kanan tiap lantai, koridor atrium bebas subjek/kamera, terang tidak silau, anti-tembus railing/etalase",
};
