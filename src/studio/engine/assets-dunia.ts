// ============================================================
// DUNIA LAMARAN DI BUMI — data AI ukuran nyata (user 2026-12-30)
// Cerita utama di Bumi: kota/desa Indonesia. Luar angkasa hanya
// adegan khusus roket/mimpi/menengadah bulan bintang.
// Alam, cuaca, hewan, ikan per habitat, pasar ikan, bangunan +
// pemerintahan, komplek rumah + data jalan, tata surya, langit
// malam bulan bintang, emosi + gerakan manusia natural.
// Satuan: 1 unit = 1 meter terhadap karakter chibi lamaran.
// ============================================================
import * as THREE from "three";
import { box, cyl, mat, mesh, sph, tube } from "../original/util";
import { V3 } from "./assets-aksi";

// ---------- DATA UKURAN BANGUNAN DUNIA ----------
export const UKURAN_BANGUNAN = {
  pintuRumah: [0.9, 2.1], pintuKamar: [0.8, 2.0], jendela: [1.2, 1.4],
  plafonRumah: [2.7, 3.2], lantaiGedung: [3.0, 4.0], ruangKelas: [7, 9],
  rumahTipe: { "36": [6, 6], "45": [6, 7.5], "60": [6, 10], "90": [9, 10], mewah: [15, 20] },
  apartemenUnit: [24, 90], hotelKamar: [4, 7], mallLantai: [4.5, 6],
  masjidKubah: [8, 30], gerejaMenara: [15, 40], kuilTingkat: [10, 30],
  gayaArsitektur: ["Indonesia tropis", "Jepang", "Eropa klasik", "Timur Tengah", "Amerika modern", "Bali", "Joglo Jawa", "Rumah Gadang", "Mediterania", "Skandinavia"],
} as const;

export const DATA_JALAN = {
  jalanKomplek: 6, jalanUtama: 12, gang: 2.5, trotoar: 1.8,
  marka: "garis putus-putus putih tengah, zebra cross di persimpangan",
  lampuJalan: "tiang 6m tiap 25m, cahaya hangat malam",
  rambu: ["STOP", "dilarang parkir", "penyeberangan", "sekolah", "satu arah", "batas 30 km/jam"],
  gerbangKomplek: "pilar + palang + pos satpam + papan nama komplek",
} as const;

export const DATA_PEMERINTAHAN = [
  { tingkat: "RT/RW", bangunan: "balai warga", pejabat: "Ketua RT/RW", layanan: "surat pengantar, ronda, arisan, posyandu" },
  { tingkat: "Kelurahan/Desa", bangunan: "kantor kelurahan/balai desa", pejabat: "Lurah/Kepala Desa", layanan: "KTP, KK, surat domisili, loket antrean" },
  { tingkat: "Kecamatan", bangunan: "kantor camat", pejabat: "Camat", layanan: "legalisir, KTP/KK, perizinan kecil" },
  { tingkat: "KUA", bangunan: "kantor KUA", pejabat: "Kepala KUA/penghulu", layanan: "lamaran, nikah, buku nikah, bimbingan pranikah" },
  { tingkat: "Kabupaten/Kota", bangunan: "kantor bupati/wali kota", pejabat: "Bupati/Wali Kota", layanan: "perizinan, dukcapil, layanan publik" },
  { tingkat: "Provinsi", bangunan: "kantor gubernur", pejabat: "Gubernur", layanan: "layanan provinsi, upacara bendera" },
  { tingkat: "Pusat", bangunan: "istana negara", pejabat: "Presiden", layanan: "upacara kenegaraan, bendera merah putih" },
  { tingkat: "Kesehatan", bangunan: "puskesmas/rumah sakit", pejabat: "dokter/perawat", layanan: "berobat, UGD, apotek" },
  { tingkat: "Keamanan", bangunan: "kantor polisi/pemadam", pejabat: "polisi/pemadam", layanan: "laporan, patroli, kebakaran" },
  { tingkat: "Hukum", bangunan: "pengadilan", pejabat: "hakim/jaksa", layanan: "sidang" },
] as const;

// ---------- KATALOG IKAN PER HABITAT (ukuran nyata) ----------
export interface IkanData { nama: string; habitat: string; panjangCm: [number, number]; warna: string }
export const KATALOG_IKAN: IkanData[] = [
  { nama: "Cupang", habitat: "selokan kecil", panjangCm: [4, 6], warna: "#4a7ae8" },
  { nama: "Guppy", habitat: "selokan kecil", panjangCm: [2, 4], warna: "#e88a4a" },
  { nama: "Medaka", habitat: "selokan kecil", panjangCm: [2, 4], warna: "#d8c88a" },
  { nama: "Sepat", habitat: "parit", panjangCm: [10, 15], warna: "#8a9a7a" },
  { nama: "Gabus kecil", habitat: "parit", panjangCm: [15, 30], warna: "#6a7a5e" },
  { nama: "Lele", habitat: "parit", panjangCm: [20, 40], warna: "#4e5a66" },
  { nama: "Nila", habitat: "sungai", panjangCm: [20, 35], warna: "#7a8a96" },
  { nama: "Mas", habitat: "sungai", panjangCm: [25, 50], warna: "#c8a85a" },
  { nama: "Patin", habitat: "sungai", panjangCm: [40, 80], warna: "#9ab8c8" },
  { nama: "Gabus", habitat: "sungai", panjangCm: [30, 60], warna: "#5e6e52" },
  { nama: "Baung", habitat: "sungai", panjangCm: [30, 70], warna: "#7a6a52" },
  { nama: "Belanak", habitat: "pantai", panjangCm: [20, 35], warna: "#b8c8d8" },
  { nama: "Kakap", habitat: "pantai", panjangCm: [30, 60], warna: "#c88a7a" },
  { nama: "Kerapu", habitat: "pantai", panjangCm: [25, 50], warna: "#8a6a4e" },
  { nama: "Tongkol", habitat: "laut", panjangCm: [40, 70], warna: "#4a7a96" },
  { nama: "Tuna", habitat: "laut", panjangCm: [80, 200], warna: "#3a6a96" },
  { nama: "Kerapu besar", habitat: "laut", panjangCm: [60, 120], warna: "#7a5a42" },
  { nama: "Hiu paus", habitat: "laut", panjangCm: [500, 1000], warna: "#6a8aa8" },
];
export const IKAN_PASAR = ["tongkol", "kembung", "bandeng", "nila", "mas", "lele", "patin", "kakap", "kerapu", "cumi", "udang", "kepiting"] as const;

export function makeIkan(data: IkanData, skalaVisual = 6): THREE.Group {
  // skalaVisual: ikan kecil diperbesar supaya terlihat di film,
  // perbandingan antar ikan tetap sesuai ukuran nyata.
  const g = new THREE.Group();
  const p = ((data.panjangCm[0] + data.panjangCm[1]) / 2 / 100) * skalaVisual;
  const badan = sph(0.5, mat(data.warna, 0.45, undefined, 1, 0.35), 0, 0, 0, g, 18);
  badan.scale.set(p, p * 0.42, p * 0.22);
  const ekor = mesh(new THREE.ConeGeometry(p * 0.3, p * 0.55, 10), mat(data.warna, 0.6), -p * 0.72, 0, 0, g);
  ekor.rotation.z = Math.PI / 2; ekor.scale.z = 0.25;
  g.userData.ekor = ekor;
  [-1, 1].forEach((s) => {
    const sirip = mesh(new THREE.ConeGeometry(p * 0.16, p * 0.4, 8), mat(data.warna, 0.6), p * 0.05, -p * 0.12, s * p * 0.22, g);
    sirip.rotation.x = s * 1.1;
    sph(p * 0.055, mat("#1a2028", 0.3), p * 0.36, p * 0.1, s * p * 0.19, g, 10);
  });
  const siripAtas = mesh(new THREE.ConeGeometry(p * 0.13, p * 0.26, 8), mat(data.warna, 0.6), -p * 0.05, p * 0.22, 0, g);
  siripAtas.scale.z = 0.3;
  return g;
}

/** Kelompok ikan berenang: ekor/sirip gerak, sesekali lompat percik. */
export function makeKelompokIkan(habitat: string, jumlah = 9, lebar = 7) {
  const grup = new THREE.Group();
  const jenis = KATALOG_IKAN.filter((i) => i.habitat === habitat);
  const ikan: { g: THREE.Group; fase: number; r: number; y: number; kecepatan: number }[] = [];
  for (let i = 0; i < jumlah; i++) {
    const data = jenis[i % jenis.length];
    const g = makeIkan(data, habitat === "laut" ? 2.2 : 5);
    grup.add(g);
    ikan.push({ g, fase: i * 0.9, r: lebar * (0.35 + (i % 4) * 0.16), y: -0.25 - (i % 3) * 0.22, kecepatan: 0.35 + (i % 3) * 0.1 });
  }
  const percik: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) percik.push(sph(0.05, mat("#dff4ff", 0.2), 0, -10, 0, grup, 8));
  return {
    grup,
    update(t: number) {
      ikan.forEach(({ g, fase, r, y, kecepatan }, i) => {
        const a = t * kecepatan + fase;
        const lompat = i === 0 ? Math.max(0, Math.sin(t * 0.9)) ** 8 * 0.85 : 0;
        g.position.set(Math.cos(a) * r, y + Math.sin(t * 2 + fase) * 0.07 + lompat, Math.sin(a) * r * 0.45);
        g.rotation.y = -a - Math.PI / 2 + (lompat > 0.2 ? -0.5 : 0);
        g.rotation.z = Math.sin(t * 7 + fase) * 0.08;
        const ekor = g.userData.ekor as THREE.Mesh;
        if (ekor) ekor.rotation.y = Math.sin(t * 9 + fase) * 0.55;
      });
      const lompat = Math.max(0, Math.sin(t * 0.9)) ** 8;
      percik.forEach((s, i) => {
        const a = t * ikan[0].kecepatan + ikan[0].fase;
        s.position.set(Math.cos(a) * ikan[0].r + Math.sin(i * 2.7) * 0.35,
          lompat > 0.05 ? -0.05 + Math.sin(i * 1.7) * 0.18 * lompat : -10,
          Math.sin(a) * ikan[0].r * 0.45 + Math.cos(i * 2.7) * 0.35);
      });
    },
  };
}

export function makeHabitatAir(habitat: string) {
  const g = new THREE.Group();
  const air = box(16, 0.12, 8, new THREE.MeshStandardMaterial({ color: "#5ab8d8", transparent: true, opacity: 0.72, roughness: 0.15 }), 0, 0, 0, g);
  air.receiveShadow = true;
  if (habitat === "selokan kecil" || habitat === "parit") {
    box(16, 0.5, 0.7, mat("#9aa0a8", 0.95), 0, 0.18, 2.1, g);
    box(16, 0.5, 0.7, mat("#9aa0a8", 0.95), 0, 0.18, -2.1, g);
    box(16, 0.1, 5, mat("#7ab86a", 0.95), 0, 0.42, 4.6, g);
    box(16, 0.1, 5, mat("#7ab86a", 0.95), 0, 0.42, -4.6, g);
  } else if (habitat === "pantai" || habitat === "laut") {
    box(16, 0.16, 4.5, mat("#f0dfae", 0.98), 0, 0.05, 5.8, g); // pasir
    for (let i = 0; i < 5; i++) tube([[-7 + i * 3.4, 0.1, 3.4], [-5.8 + i * 3.4, 0.16, 3.9], [-4.6 + i * 3.4, 0.1, 3.4]], 0.06, mat("#ffffff", 0.6), g, 8);
    const perahu = box(2.6, 0.55, 1.0, mat("#c86a4a", 0.8), -4.5, 0.3, -1.8, g); perahu.rotation.y = 0.4;
  } else {
    box(16, 0.35, 3.4, mat("#8ab86a", 0.95), 0, 0.12, 5.2, g);
    box(16, 0.35, 3.4, mat("#8ab86a", 0.95), 0, 0.12, -5.2, g);
    for (let i = 0; i < 7; i++) sph(0.32, mat("#9aa0a8", 0.95), -7 + i * 2.3, 0.12, 3.6 + (i % 2), g, 10).scale.y = 0.55;
  }
  const kelompok = makeKelompokIkan(habitat, habitat === "laut" ? 7 : 10, habitat === "selokan kecil" ? 3.4 : 6.5);
  g.add(kelompok.grup);
  return { grup: g, update: kelompok.update };
}

/** Pasar ikan: lapak es batu, ikan mati segar bermacam tertata,
 *  timbangan, nampan. Penjual/pembeli dari karakter film. */
export function makePasarIkan() {
  const g = new THREE.Group();
  box(15, 0.12, 9, mat("#b8c0c8", 0.98), 0, 0.02, 0, g);
  const warnaIkan = ["#4a7a96", "#7a96a8", "#b8c8d8", "#7a8a96", "#c8a85a", "#4e5a66", "#9ab8c8", "#c88a7a", "#8a6a4e", "#e8d8c8", "#e89a7a", "#a86a4e"];
  IKAN_PASAR.forEach((nama, li) => {
    const x = -6 + (li % 4) * 4.1, z = li < 4 ? -2.6 : li < 8 ? 0.2 : 3.0;
    box(3.4, 0.85, 1.9, mat("#7a5a42", 0.9), x, 0.45, z, g); // meja lapak
    box(3.25, 0.22, 1.75, mat("#eef8ff", 0.35), x, 0.98, z, g); // es batu
    for (let i = 0; i < 8; i++) box(0.32, 0.16, 0.32, mat("#ffffff", 0.3), x - 1.4 + (i % 4) * 0.9, 1.14, z - 0.55 + Math.floor(i / 4) * 1.1, g);
    for (let i = 0; i < 4; i++) {
      const ikan = makeIkan({ nama, habitat: "pasar", panjangCm: [28, 38], warna: warnaIkan[li] }, 3.2);
      ikan.position.set(x - 1.25 + (i % 3) * 1.2, 1.22, z - 0.42 + Math.floor(i / 3) * 0.85);
      ikan.rotation.y = (i % 2 ? 0.12 : -0.08);
      g.add(ikan);
    }
    // timbangan gantung + nampan
    tube([[x + 1.45, 0.9, z + 0.7], [x + 1.45, 2.15, z + 0.7]], 0.035, mat("#5a606c", 0.5), g, 2);
    cyl(0.34, 0.26, 0.09, mat("#c8ccd6", 0.3, undefined, 1, 0.7), x + 1.45, 1.72, z + 0.7, g, 18);
    const payung = mesh(new THREE.ConeGeometry(2.3, 0.75, 10), mat(li % 2 ? "#3a9a8a" : "#4a7ab8", 0.85), x, 3.15, z, g);
    void payung;
    tube([[x, 0.9, z], [x, 3.0, z]], 0.045, mat("#6a5138", 0.9), g, 2);
  });
  return g;
}

// ---------- HEWAN DARAT ukuran nyata ----------
export const KATALOG_HEWAN = [
  { nama: "Kucing", tinggiCm: 25, warna: "#e89a4e" }, { nama: "Anjing", tinggiCm: 45, warna: "#b88a5e" },
  { nama: "Ayam", tinggiCm: 40, warna: "#f2ead8" }, { nama: "Bebek", tinggiCm: 35, warna: "#e8eef4" },
  { nama: "Kambing", tinggiCm: 75, warna: "#d8d0c0" }, { nama: "Sapi", tinggiCm: 140, warna: "#e8e0d0" },
  { nama: "Kuda", tinggiCm: 160, warna: "#8a5e3e" }, { nama: "Kerbau", tinggiCm: 150, warna: "#5e6068" },
  { nama: "Burung", tinggiCm: 18, warna: "#4a9ae8" }, { nama: "Kupu-kupu", tinggiCm: 6, warna: "#e88ac8" },
  { nama: "Kelinci", tinggiCm: 30, warna: "#e8e4da" }, { nama: "Monyet", tinggiCm: 55, warna: "#9a7a5e" },
] as const;

export function makeHewan(nama: string) {
  const data = KATALOG_HEWAN.find((h) => h.nama === nama) ?? KATALOG_HEWAN[0];
  const g = new THREE.Group();
  const s = data.tinggiCm / 100;
  const warna = mat(data.warna, 0.9);
  const badan = sph(0.5, warna, 0, s * 0.62, 0, g, 18);
  badan.scale.set(s * 1.5, s * 0.85, s * 0.75);
  const kepala = sph(s * 0.34, warna, s * 0.85, s * 0.95, 0, g, 16);
  void kepala;
  const sayapTerbang = nama === "Burung" || nama === "Kupu-kupu";
  const kaki = sayapTerbang ? 2 : 4;
  for (let i = 0; i < kaki; i++) {
    const x = kaki === 2 ? 0 : (i < 2 ? s * 0.45 : -s * 0.45);
    const z = (i % 2 ? 1 : -1) * s * 0.28;
    tube([[x, s * 0.45, z], [x, 0.02, z]], s * 0.07, warna, g, 2);
  }
  const ekor = tube([[-s * 0.72, s * 0.75, 0], [-s * 1.25, s * (nama === "Kucing" ? 1.25 : 0.65), 0]], s * 0.06, warna, g, 6);
  const sayap: THREE.Mesh[] = [];
  if (sayapTerbang || nama === "Ayam" || nama === "Bebek") {
    [-1, 1].forEach((sd) => {
      const w = sph(0.5, mat(data.warna, 0.85), 0, s * 0.85, sd * s * 0.55, g, 14);
      w.scale.set(s * 1.1, s * 0.12, s * (nama === "Kupu-kupu" ? 1.5 : 0.8));
      sayap.push(w);
    });
  }
  if (nama === "Ayam") { sph(s * 0.16, mat("#d86a6a", 0.7), s * 0.85, s * 1.32, 0, g, 10); }
  if (nama === "Sapi" || nama === "Kerbau" || nama === "Kambing") {
    [-1, 1].forEach((sd) => tube([[s * 0.85, s * 1.2, sd * s * 0.25], [s * 0.8, s * 1.55, sd * s * 0.55]], s * 0.05, mat("#e8e0cc", 0.8), g, 4));
  }
  if (nama === "Kelinci") [-1, 1].forEach((sd) => { const t = sph(s * 0.16, warna, s * 0.8, s * 1.6, sd * s * 0.18, g, 10); t.scale.y = 2.6; });
  if (nama === "Kuda") box(s * 0.9, s * 0.55, s * 0.12, mat("#4e3423", 0.95), s * 0.55, s * 1.25, 0, g).rotation.z = -0.5;
  return {
    grup: g,
    update(t: number, jalan = 0) {
      g.position.y = Math.abs(Math.sin(t * 6)) * 0.05 * jalan + (sayapTerbang ? Math.sin(t * 2.2) * 0.35 + 1.1 : 0);
      ekor.rotation.y = Math.sin(t * 4) * 0.35;
      sayap.forEach((w, i) => { w.rotation.x = Math.sin(t * (nama === "Kupu-kupu" ? 14 : 9)) * 0.75 * (i ? 1 : -1); });
      kepala.position.y = s * 0.95 + Math.sin(t * 2.4) * s * 0.05;
    },
  };
}

// ---------- ALAM + BANGUNAN TAMBAHAN + KOMPLEK ----------
export function makeAlam(jenis: string) {
  const g = new THREE.Group();
  const hijau = mat("#5ea85e", 0.95), hijauTua = mat("#3e7e4e", 0.95);
  if (jenis === "gunung" || jenis === "gua") {
    const gng = mesh(new THREE.ConeGeometry(9, 11, 9), mat("#7a9a8a", 0.98), 0, 5.5, 0, g);
    void gng;
    mesh(new THREE.ConeGeometry(3.2, 3.6, 9), mat("#f4fafc", 0.9), 0, 9.4, 0, g);
    if (jenis === "gua") { const mulut = sph(1.7, mat("#2e3438", 1), 0, 1.5, 7.6, g, 18); mulut.scale.set(1, 1.15, 0.45); }
  } else if (jenis === "air terjun") {
    box(9, 8, 3, mat("#8a9a8e", 0.98), 0, 4, -2.5, g);
    box(3.2, 7.6, 0.35, new THREE.MeshStandardMaterial({ color: "#a8e0f8", transparent: true, opacity: 0.85, roughness: 0.2 }), 0, 3.9, -0.85, g);
    cyl(3.4, 3.8, 0.35, mat("#5ab8d8", 0.3), 0, 0.18, 1.6, g, 26);
    for (let i = 0; i < 12; i++) sph(0.28, mat("#ffffff", 0.5), Math.sin(i * 2.2) * 1.6, 0.45 + (i % 3) * 0.22, 0.4 + Math.cos(i * 2.2) * 0.8, g, 10);
  } else if (jenis === "sawah") {
    for (let i = 0; i < 5; i++) box(15, 0.22 + i * 0.3, 2.6, mat(i % 2 ? "#8ad86a" : "#6ac85e", 0.95), 0, 0.12 + i * 0.16, -5 + i * 2.6, g);
    box(1.6, 1.5, 1.6, mat("#a87a52", 0.95), 4.5, 1.6, 2.5, g);
    mesh(new THREE.ConeGeometry(1.7, 1.0, 4), mat("#8a5e3e", 0.95), 4.5, 2.85, 2.5, g).rotation.y = Math.PI / 4;
  } else if (jenis === "danau" || jenis === "pulau") {
    cyl(7, 7.5, 0.25, mat("#5ab8d8", 0.25), 0, 0.12, 0, g, 32);
    if (jenis === "pulau") { cyl(2.6, 3.4, 0.9, mat("#f0dfae", 0.98), 0, 0.5, 0, g, 24); }
  } else { // hutan / pantai / sungai / taman
    box(16, 0.14, 11, mat(jenis === "pantai" ? "#f0dfae" : "#7ab86a", 0.98), 0, 0.04, 0, g);
    if (jenis === "sungai") box(16, 0.1, 3.4, mat("#5ab8d8", 0.25), 0, 0.14, 0, g);
    if (jenis === "pantai") box(16, 0.1, 5.5, mat("#4aa8d8", 0.25), 0, 0.12, -3.4, g);
  }
  // pohon + bunga tersebar (semua alam)
  for (let i = 0; i < 9; i++) {
    const x = -7 + (i % 3) * 6.5 + Math.sin(i * 3.1) * 1.2, z = -4 + Math.floor(i / 3) * 4 + Math.cos(i * 2.3);
    if (jenis === "sungai" && Math.abs(z) < 2.2) continue;
    tube([[x, 0, z], [x, 1.7, z]], 0.14, mat("#7a5a42", 0.95), g, 2);
    sph(1.05, i % 2 ? hijau : hijauTua, x, 2.5, z, g, 16);
    sph(0.72, hijau, x + 0.65, 2.05, z + 0.3, g, 14);
  }
  const warnaBunga = ["#e88ac8", "#f2d86a", "#e86a6a", "#b88ae8", "#ffffff"];
  for (let i = 0; i < 26; i++) {
    const x = Math.sin(i * 12.9) * 7.2, z = Math.cos(i * 7.7) * 4.6;
    sph(0.11, mat(warnaBunga[i % 5], 0.7), x, 0.3, z, g, 8);
    tube([[x, 0, z], [x, 0.26, z]], 0.02, hijauTua, g, 2);
  }
  return g;
}

export const BANGUNAN_TAMBAHAN = [
  "pasar", "pasar ikan", "masjid", "gereja", "kuil", "rumah sakit", "puskesmas",
  "stasiun", "bandara", "pelabuhan", "mall", "warung", "bengkel",
  "kantor polisi", "pemadam", "balai warga", "kantor kelurahan", "kantor camat",
  "KUA", "kantor bupati/wali kota", "kantor gubernur", "pengadilan", "istana",
] as const;

export function makeBangunanTambahan(nama: string) {
  const g = new THREE.Group();
  const besar = ["mall", "bandara", "istana", "kantor gubernur", "rumah sakit"].includes(nama);
  const P = besar ? 16 : 10, T = besar ? 7.5 : 4.6, L = 7;
  const warnaDinding = nama === "masjid" || nama === "istana" ? "#f6f0e2"
    : nama === "pemadam" ? "#e8eef4" : nama === "kantor polisi" ? "#d8e4f2" : "#f2e8d8";
  box(P, T, L, mat(warnaDinding, 0.9), 0, T / 2, 0, g);
  box(P + 0.7, 0.45, L + 0.7, mat("#8a5e3e", 0.9), 0, T + 0.2, 0, g);
  // pintu 0,9x2,1m + jendela + loket antrean interior terlihat cutaway depan
  box(1.5, 2.5, 0.16, mat("#6a4a32", 0.8), 0, 1.25, L / 2 + 0.05, g);
  for (let i = 0; i < Math.floor(P / 2.2); i++) {
    const x = -P / 2 + 1.6 + i * 2.2;
    if (Math.abs(x) < 1.4) continue;
    box(1.25, 1.45, 0.1, mat("#a8d8f0", 0.25, undefined, 1, 0.3), x, T * 0.58, L / 2 + 0.04, g);
  }
  box(P - 2, 0.95, 0.7, mat("#8a6a52", 0.85), 0, 0.55, L / 2 - 1.15, g); // loket
  for (let i = 0; i < 5; i++) box(0.55, 0.75, 0.55, mat("#4a7ab8", 0.85), -P / 2 + 2 + i * 1.7, 0.4, L / 2 - 2.5, g); // kursi antre
  // bendera merah putih (pemerintahan/sekolah/kantor)
  tube([[P / 2 - 1.2, 0, L / 2 + 2.2], [P / 2 - 1.2, 7, L / 2 + 2.2]], 0.05, mat("#c8ccd6", 0.4), g, 2);
  box(1.7, 0.55, 0.05, mat("#d84a4a", 0.8), P / 2 - 0.32, 6.68, L / 2 + 2.2, g);
  box(1.7, 0.55, 0.05, mat("#ffffff", 0.8), P / 2 - 0.32, 6.12, L / 2 + 2.2, g);
  if (nama === "masjid") {
    sph(2.5, mat("#3a9a8a", 0.5, undefined, 1, 0.25), 0, T + 1.7, 0, g, 24).scale.y = 0.95;
    cyl(0.55, 0.75, 8.5, mat("#f6f0e2", 0.9), P / 2 - 1.4, 4.25, -L / 2 + 1, g, 14); // menara
    mesh(new THREE.ConeGeometry(0.95, 1.8, 14), mat("#3a9a8a", 0.7), P / 2 - 1.4, 9.4, -L / 2 + 1, g);
  }
  if (nama === "gereja") {
    box(2.2, 9.5, 2.2, mat("#f2ead8", 0.9), -P / 2 + 1.6, 4.75, 0, g);
    mesh(new THREE.ConeGeometry(1.9, 3.2, 4), mat("#6a7a96", 0.85), -P / 2 + 1.6, 11.1, 0, g).rotation.y = Math.PI / 4;
    box(0.16, 1.5, 0.16, mat("#e8eef4", 0.6), -P / 2 + 1.6, 13.3, 0, g);
    box(0.95, 0.16, 0.16, mat("#e8eef4", 0.6), -P / 2 + 1.6, 13.45, 0, g);
  }
  if (nama === "kuil") for (let i = 0; i < 4; i++) box(P - i * 2.4, 0.55, L - i * 1.3, mat("#8a8e96", 0.95), 0, T + 0.7 + i * 0.85, 0, g);
  if (nama === "stasiun" || nama === "pelabuhan" || nama === "bandara") {
    box(P + 3, 0.3, 3.2, mat("#6a7a96", 0.8), 0, T + 1.5, L / 2 + 1.2, g); // kanopi peron/terminal
    for (let i = 0; i < 5; i++) tube([[-P / 2 + i * (P / 4), 0, L / 2 + 2.5], [-P / 2 + i * (P / 4), T + 1.4, L / 2 + 2.5]], 0.09, mat("#5a606c", 0.6), g, 2);
  }
  if (nama === "pasar" || nama === "warung" || nama === "bengkel") {
    for (let i = 0; i < 4; i++) {
      const x = -P / 2 + 1.8 + i * 2.6;
      box(2.2, 0.9, 1.5, mat("#a87a52", 0.9), x, 0.5, L / 2 + 2.0, g);
      mesh(new THREE.ConeGeometry(1.8, 0.7, 8), mat(i % 2 ? "#3a9a8a" : "#e8b45a", 0.85), x, 2.85, L / 2 + 2.0, g);
    }
  }
  if (nama === "rumah sakit" || nama === "puskesmas") {
    box(0.5, 1.7, 0.12, mat("#3a9a6a", 0.6), 0, T + 1.35, L / 2 + 0.1, g);
    box(1.7, 0.5, 0.12, mat("#3a9a6a", 0.6), 0, T + 1.35, L / 2 + 0.1, g);
  }
  return g;
}

/** Komplek perumahan: rumah tipe 36/45/60/90/mewah bervariasi,
 *  jalan komplek 6m + trotoar + marka + lampu + gerbang + pos satpam. */
export function makeKomplekPerumahan(jumlahRumah = 8) {
  const g = new THREE.Group();
  box(46, 0.1, DATA_JALAN.jalanKomplek, mat("#565a63", 0.95), 0, 0.03, 0, g); // jalan 6m
  [-1, 1].forEach((s) => box(46, 0.16, DATA_JALAN.trotoar, mat("#c8ccd2", 0.95), 0, 0.08, s * (3 + DATA_JALAN.trotoar / 2), g));
  for (let i = 0; i < 15; i++) box(1.6, 0.03, 0.18, mat("#f4ecd2", 0.85), -21 + i * 3, 0.1, 0, g);
  for (let i = 0; i < 6; i++) { // lampu jalan 6m
    const x = -20 + i * 8, z = i % 2 ? 4.1 : -4.1;
    tube([[x, 0, z], [x, 6, z]], 0.07, mat("#5a606c", 0.6), g, 2);
    sph(0.24, mat("#fff3cf", 0.3, "#ffe9a8", 1.5), x, 6.1, z, g, 12);
  }
  const tipe = ["36", "45", "60", "90", "mewah"] as const;
  const warnaRumah = ["#f6ead2", "#e8f2f8", "#f8e8e8", "#eaf4e2", "#fdf6e3", "#e8e4f4", "#f2e8d8", "#e2f0ea"];
  const warnaAtap = ["#a86a4e", "#6a7a96", "#8a5e4e", "#5e7a6a", "#96686a"];
  for (let i = 0; i < jumlahRumah; i++) {
    const sisi = i % 2 ? 1 : -1;
    const x = -19 + Math.floor(i / 2) * 12.5;
    const t = tipe[i % tipe.length];
    const [lebar, dalam] = UKURAN_BANGUNAN.rumahTipe[t];
    const lantai = t === "90" || t === "mewah" ? 2 : 1;
    const tinggi = lantai * 3.1;
    const rumah = new THREE.Group();
    rumah.position.set(x, 0, sisi * (5.6 + dalam / 2));
    rumah.rotation.y = sisi > 0 ? Math.PI : 0;
    g.add(rumah);
    box(lebar, tinggi, dalam, mat(warnaRumah[i % warnaRumah.length], 0.92), 0, tinggi / 2, 0, rumah);
    const atap = mesh(new THREE.ConeGeometry(Math.max(lebar, dalam) * 0.72, 1.9, 4), mat(warnaAtap[i % warnaAtap.length], 0.9), 0, tinggi + 0.95, 0, rumah);
    atap.rotation.y = Math.PI / 4; atap.scale.set(lebar / Math.max(lebar, dalam), 1, dalam / Math.max(lebar, dalam));
    box(0.95, 2.1, 0.14, mat("#6a4a32", 0.8), -lebar / 4, 1.05, dalam / 2 + 0.05, rumah); // pintu 0,9x2,1
    box(1.25, 1.3, 0.1, mat("#a8d8f0", 0.3), lebar / 4, 1.65, dalam / 2 + 0.04, rumah);
    if (lantai === 2) box(1.25, 1.3, 0.1, mat("#a8d8f0", 0.3), 0, 4.6, dalam / 2 + 0.04, rumah);
    // pagar + taman + nomor rumah (papan kecil)
    box(lebar + 1.6, 0.09, 2.6, mat("#7ab86a", 0.98), 0, 0.05, dalam / 2 + 1.5, rumah);
    for (let f = 0; f < 7; f++) box(0.09, 1.05, 0.09, mat("#4e6e5e", 0.8), -lebar / 2 - 0.6 + f * ((lebar + 1.2) / 6), 0.55, dalam / 2 + 2.75, rumah);
    box(lebar + 1.3, 0.08, 0.08, mat("#4e6e5e", 0.8), 0, 1.02, dalam / 2 + 2.75, rumah);
    box(0.55, 0.4, 0.06, mat("#2e4a6e", 0.7), lebar / 2 + 0.45, 1.35, dalam / 2 + 2.78, rumah); // nomor rumah
    sph(0.55, mat("#5ea85e", 0.95), lebar / 2 - 0.5, 0.75, dalam / 2 + 1.6, rumah, 14);
  }
  // gerbang komplek + pos satpam + rambu
  [-3.6, 3.6].forEach((z) => box(0.8, 3.6, 0.8, mat("#e8dcc2", 0.9), -23.5, 1.8, z, g));
  box(0.5, 0.7, 8.2, mat("#8a5e3e", 0.9), -23.5, 3.85, 0, g);
  box(2.2, 2.6, 2.2, mat("#f2e8d8", 0.9), -23.5, 1.3, 5.6, g);
  mesh(new THREE.ConeGeometry(2.0, 1.1, 4), mat("#a86a4e", 0.9), -23.5, 3.15, 5.6, g).rotation.y = Math.PI / 4;
  box(2.8, 0.12, 0.12, mat("#e8b45a", 0.7), -23.5, 1.05, 1.6, g).rotation.x = 0.0; // palang
  const rambu = cyl(0.42, 0.42, 0.06, mat("#d84a4a", 0.6), -21.5, 2.3, 4.1, g, 20); rambu.rotation.x = Math.PI / 2;
  tube([[-21.5, 0, 4.1], [-21.5, 2.3, 4.1]], 0.045, mat("#5a606c", 0.6), g, 2);
  return g;
}

// ---------- LANGIT MALAM + TATA SURYA ----------
export function makeLangitMalam() {
  const g = new THREE.Group();
  const bulan = sph(2.6, mat("#f8f4dc", 0.55, "#f2e8b8", 0.85), 9, 13.5, -26, g, 32);
  void bulan;
  [[8.1, 14.4, 0.55], [9.8, 12.8, 0.42], [9.3, 14.9, 0.3], [8.6, 12.5, 0.34]].forEach(([x, y, r]) =>
    sph(r, mat("#ddd6bc", 0.8), x, y, -23.55, g, 16).scale.z = 0.35); // kawah
  const bintang: THREE.Mesh[] = [];
  for (let i = 0; i < 160; i++) {
    const acak = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    const x = (acak(i + 1) - 0.5) * 68, y = 5 + acak(i + 71) * 24, z = -30 - (i % 5) * 3;
    bintang.push(sph(0.09 + (i % 4) * 0.035, mat("#ffffff", 0.3, "#ffffff", 1.6), x, y, z, g, 8));
  }
  return {
    grup: g,
    update(t: number) { bintang.forEach((b, i) => b.scale.setScalar(1 + Math.sin(t * 3 + i * 1.7) * 0.45)); },
  };
}

export const PLANET_TATA_SURYA = [
  { nama: "Matahari", r: 3.2, warna: "#ffd76a", jarak: 0, kecepatan: 0 },
  { nama: "Merkurius", r: 0.42, warna: "#b8a898", jarak: 6, kecepatan: 1.6 },
  { nama: "Venus", r: 0.72, warna: "#e8c88a", jarak: 8.6, kecepatan: 1.18 },
  { nama: "Bumi", r: 0.78, warna: "#4a9ae8", jarak: 11.4, kecepatan: 1.0 },
  { nama: "Mars", r: 0.58, warna: "#d88a6a", jarak: 14.4, kecepatan: 0.81 },
  { nama: "Jupiter", r: 1.9, warna: "#e0c8a8", jarak: 19.5, kecepatan: 0.44 },
  { nama: "Saturnus", r: 1.6, warna: "#ecd8a8", jarak: 25.5, kecepatan: 0.32 },
  { nama: "Uranus", r: 1.05, warna: "#9ad8e0", jarak: 30.5, kecepatan: 0.23 },
  { nama: "Neptunus", r: 1.0, warna: "#5a7ae8", jarak: 35, kecepatan: 0.18 },
] as const;

export function makeTataSurya() {
  const g = new THREE.Group();
  const planet: { grup: THREE.Group; bola: THREE.Mesh; jarak: number; kecepatan: number; fase: number }[] = [];
  PLANET_TATA_SURYA.forEach((p, i) => {
    if (p.jarak > 0) {
      const orbit = mesh(new THREE.TorusGeometry(p.jarak, 0.025, 6, 90),
        new THREE.MeshBasicMaterial({ color: "#7ab8e8", transparent: true, opacity: 0.4 }), 0, 0, 0, g, false);
      orbit.rotation.x = Math.PI / 2;
    }
    const grup = new THREE.Group(); g.add(grup);
    const bola = sph(p.r, mat(p.warna, 0.65, p.nama === "Matahari" ? "#ffb84a" : undefined, p.nama === "Matahari" ? 1.8 : 1), 0, 0, 0, grup, 30);
    if (p.nama === "Bumi") {
      for (let j = 0; j < 7; j++) sph(p.r * 0.34, mat("#5eb86a", 0.9), Math.sin(j * 2.4) * p.r * 0.82, Math.cos(j * 3.1) * p.r * 0.55, Math.cos(j * 2.4) * p.r * 0.82, grup, 12).scale.y = 0.5;
      for (let j = 0; j < 6; j++) sph(p.r * 0.3, mat("#ffffff", 0.7), Math.cos(j * 3.7) * p.r * 0.95, Math.sin(j * 2.9) * p.r * 0.7, Math.sin(j * 3.7) * p.r * 0.95, grup, 12).scale.y = 0.42;
      const atmosfer = sph(p.r * 1.12, new THREE.MeshStandardMaterial({ color: "#7ac8f8", transparent: true, opacity: 0.28, roughness: 0.2 }), 0, 0, 0, grup, 26);
      void atmosfer;
      // Bulan berkawah mengorbit Bumi
      const bulan = sph(0.24, mat("#e8e4d4", 0.85), 1.9, 0.35, 0, grup, 20);
      grup.userData.bulan = bulan;
      [[1.78, 0.48, 0.18], [2.02, 0.22, 0.16]].forEach(([x, y, z]) => sph(0.07, mat("#c8c2ae", 0.9), x, y, z, grup, 10));
    }
    if (p.nama === "Jupiter") {
      [-0.55, -0.2, 0.18, 0.55].forEach((y, j) => {
        const garis = mesh(new THREE.TorusGeometry(p.r * Math.sqrt(1 - y * y), p.r * 0.09, 8, 40), mat(j % 2 ? "#c8a87e" : "#f2e2c2", 0.8), 0, y * p.r, 0, grup);
        garis.rotation.x = Math.PI / 2;
      });
      sph(p.r * 0.3, mat("#e08a6a", 0.8), p.r * 0.72, -p.r * 0.3, p.r * 0.62, grup, 14).scale.y = 0.6; // badai
    }
    if (p.nama === "Saturnus") {
      const cincin = mesh(new THREE.TorusGeometry(p.r * 1.75, p.r * 0.34, 8, 52), mat("#e8d8ae", 0.75), 0, 0, 0, grup);
      cincin.rotation.x = Math.PI / 2 - 0.32; cincin.scale.z = 0.16;
    }
    if (p.nama === "Mars") for (let j = 0; j < 5; j++) sph(p.r * 0.22, mat("#b86a4e", 0.95), Math.sin(j * 2.8) * p.r * 0.85, Math.cos(j * 3.4) * p.r * 0.5, Math.cos(j * 2.8) * p.r * 0.85, grup, 10).scale.y = 0.45;
    planet.push({ grup, bola, jarak: p.jarak, kecepatan: p.kecepatan, fase: i * 1.35 });
  });
  // bintang + nebula biru lembut (tidak gelap pekat)
  for (let i = 0; i < 120; i++) {
    const a = i * 2.399, r = 48 + (i % 7) * 4;
    sph(0.14 + (i % 3) * 0.07, mat("#ffffff", 0.3, "#ffffff", 1.5), Math.cos(a) * r, Math.sin(i * 12.9) * 24, Math.sin(a) * r, g, 8);
  }
  [[-30, 12, -42, "#7ab8e8"], [34, -8, -46, "#b88ae8"], [6, 22, -52, "#7ae0d8"]].forEach(([x, y, z, c]) =>
    sph(9, new THREE.MeshStandardMaterial({ color: c as string, transparent: true, opacity: 0.13, roughness: 1 }), x as number, y as number, z as number, g, 20).scale.y = 0.55);
  return {
    grup: g,
    update(t: number) {
      planet.forEach(({ grup, bola, jarak, kecepatan, fase }) => {
        const a = fase + t * kecepatan * 0.22;
        grup.position.set(Math.cos(a) * jarak, 0, Math.sin(a) * jarak);
        bola.rotation.y = t * (0.5 + kecepatan);
        const bulan = grup.userData.bulan as THREE.Mesh | undefined;
        if (bulan) bulan.position.set(Math.cos(t * 1.6) * 1.9, 0.35 + Math.sin(t * 1.6) * 0.25, Math.sin(t * 1.6) * 1.9);
      });
    },
  };
}

/** Permukaan Bulan/Mars bisa didarati astronaut roket. */
export function makePermukaanPlanet(nama: "Bulan" | "Mars") {
  const g = new THREE.Group();
  const warna = nama === "Bulan" ? "#d8d2c2" : "#d89a76";
  box(34, 0.3, 20, mat(warna, 0.98), 0, -0.15, 0, g);
  for (let i = 0; i < 16; i++) {
    const x = Math.sin(i * 9.7) * 14, z = Math.cos(i * 6.3) * 7.5;
    const kawah = cyl(0.8 + (i % 4) * 0.45, 1.1 + (i % 4) * 0.5, 0.32, mat(nama === "Bulan" ? "#bcb4a0" : "#bc7a56", 0.98), x, 0.08, z, g, 20);
    void kawah;
    sph(0.4 + (i % 3) * 0.22, mat(warna, 0.98), x + 2.2, 0.25, z + 1.1, g, 12).scale.y = 0.7;
  }
  const langit = makeLangitMalam(); langit.grup.position.set(0, 2, -8); g.add(langit.grup);
  return { grup: g, update: langit.update };
}

// ---------- EMOSI + GERAKAN MANUSIA (data AI) ----------
export const PRESET_EMOSI = {
  netral: { alis: 0, mulut: 0, bahu: 0, kepala: 0, jedaDengar: 0.35 },
  senang: { alis: 0.5, mulut: 1, bahu: 0.4, kepala: -0.1, lompatKecil: true, suara: "ceria cepat" },
  tertawa: { alis: 0.7, mulut: 1, bahu: 0.8, kepala: -0.28, badanGoyang: true, suara: "ha-ha bertahap" },
  sedih: { alis: -0.7, mulut: -0.8, bahu: -0.8, kepala: 0.38, mataBerkaca: true, suara: "pelan lambat" },
  kaget: { alis: 1, mulut: 0.6, bahu: 0.7, kepala: -0.2, mundurSelangkah: true, suara: "tinggi pendek" },
  marah: { alis: -1, mulut: -0.5, bahu: 0.5, kepala: 0.12, tanganPinggang: true, suara: "tegas" },
  malu: { alis: 0.3, mulut: 0.35, bahu: -0.3, kepala: 0.3, pipiMerah: true, suara: "kecil" },
  bangga: { alis: 0.4, mulut: 0.7, bahu: 0.7, kepala: -0.16, dadaMembusung: true, suara: "mantap" },
  bingung: { alis: 0.6, mulut: -0.2, bahu: 0.2, kepala: 0.18, garukKepala: true, suara: "bertanya" },
} as const;
/** Aturan menjawab natural: dengar dulu, jeda berpikir 0,3-0,5 dtk,
 *  mata lihat pembicara, alis/mulut berubah BERTAHAP (transisi
 *  emosi halus tidak lompat), angguk/geleng, gestur tangan sesuai
 *  kata, pendengar ikut bereaksi (angguk, senyum, kaget bersama). */
export const ATURAN_REAKSI_NATURAL = [
  "dengar dulu sampai selesai, jangan langsung jawab",
  "jeda berpikir 0,3-0,5 detik, mata lihat pembicara",
  "alis dan mulut berubah bertahap mengikuti emosi",
  "angguk saat setuju, geleng saat tidak, miring kepala saat bingung",
  "gestur tangan sesuai kata yang diucapkan, tidak acak",
  "sedih: mata berkaca, bahu turun, suara pelan dan lambat",
  "senang: senyum lebar, lompat kecil, tangan terangkat",
  "lucu: tertawa bertahap, badan bergoyang, pegang perut",
  "pendengar ikut bereaksi: angguk, senyum, kaget bersama",
  "transisi emosi halus dengan easing, tidak lompat tiba-tiba",
] as const;

export const KATALOG_GERAKAN = [
  "jalan normal 360", "lari", "duduk-berdiri", "membungkuk", "mengambil barang",
  "memegang pas", "melambai", "tepuk tangan", "menari", "berenang", "naik tangga",
  "membuka pintu dipegang", "mengendarai motor/mobil", "berlutut lamaran", "memeluk",
  "menunjuk", "menggaruk kepala bingung", "mengangguk", "menggeleng", "melompat senang",
  "menangis bahu bergetar", "tertawa pegang perut", "menggendong anak", "mendorong gerobak",
  "menyapu", "memasak", "menulis", "pegang HP", "ngintip jendela", "berenang gaya bebas",
] as const;
/** Prinsip gerakan: antisipasi (gerak kecil berlawanan dulu),
 *  follow-through (rambut/baju/tangan menyusul), easing halus,
 *  berat badan berpindah, kaki menapak tidak melayang/tembus. */
export const PRINSIP_GERAKAN = ["antisipasi", "follow-through", "easing halus", "berat badan berpindah", "kaki menapak", "tidak kaku", "tidak melayang", "tidak tembus"] as const;

export { V3 };

// ---------- SUASANA KERAMAIAN (data AI) ----------
export const PRESET_SUASANA = {
  "demo damai": { properti: ["spanduk tulisan", "megafon", "papan tuntutan", "bendera", "nasi kotak + air mineral dibagikan relawan, dipegang pas dua tangan, peserta duduk makan bersama"], pengaman: "polisi berjaga rapi", emosi: "semangat tertib", suara: "orasi + yel-yel" },
  "antri beras": { properti: ["karung beras 10kg", "kupon bantuan", "meja petugas", "tenda"], pengaman: "petugas kelurahan + RT", emosi: "sabar lalu senang dapat beras", suara: "panggilan nomor kupon" },
  "antri gas LPG": { properti: ["tabung gas hijau 3kg dijinjing pas", "truk gas", "timbangan"], pengaman: "petugas pangkalan", emosi: "lelah menunggu, lega dapat gas", suara: "denting tabung" },
  "antri BPJS": { properti: ["loket pendaftaran", "mesin nomor antrean", "kursi tunggu", "kartu BPJS dipegang"], pengaman: "satpam puskesmas", emosi: "sabar, lelah, berharap cepat dipanggil", suara: "panggilan nomor antrean" },
} as const;

export function makeSuasanaKeramaian(jenis: keyof typeof PRESET_SUASANA) {
  const g = new THREE.Group();
  box(20, 0.12, 12, mat("#b8bcc2", 0.98), 0, 0.02, 0, g);
  if (jenis === "demo damai") {
    // spanduk besar dipegang dua tiang + papan tuntutan
    tube([[-5.5, 0, -2], [-5.5, 3.6, -2]], 0.05, mat("#6a5138", 0.9), g, 2);
    tube([[5.5, 0, -2], [5.5, 3.6, -2]], 0.05, mat("#6a5138", 0.9), g, 2);
    box(11, 1.7, 0.08, mat("#ffffff", 0.85), 0, 2.7, -2, g);
    box(9.5, 0.5, 0.1, mat("#2e6fd8", 0.8), 0, 2.95, -1.94, g);
    box(7.5, 0.4, 0.1, mat("#e86a6a", 0.8), 0, 2.3, -1.94, g);
    for (let i = 0; i < 7; i++) {
      tube([[-6 + i * 2, 0, 1.5], [-6 + i * 2, 1.9, 1.5]], 0.035, mat("#6a5138", 0.9), g, 2);
      box(1.25, 0.85, 0.06, mat(i % 2 ? "#f2d86a" : "#ffffff", 0.85), -6 + i * 2, 2.35, 1.5, g);
    }
    const megafon = mesh(new THREE.ConeGeometry(0.42, 0.75, 16), mat("#e8eef4", 0.6), 0, 1.75, 3.4, g);
    megafon.rotation.x = Math.PI / 2.4;
    // relawan bagikan nasi kotak + air mineral: tumpukan kotak di meja
    box(3.4, 0.85, 1.3, mat("#8a6a52", 0.9), 6.8, 0.45, 3.2, g);
    for (let i = 0; i < 18; i++) {
      box(0.52, 0.2, 0.52, mat(i % 3 ? "#ffffff" : "#f2e2c2", 0.85), 5.6 + (i % 6) * 0.58, 1.0 + Math.floor(i / 6) * 0.22, 3.2, g);
      cyl(0.09, 0.09, 0.42, mat("#a8d8f0", 0.35), 5.6 + (i % 6) * 0.58, 1.05 + Math.floor(i / 6) * 0.22, 3.62, g, 10);
    }
    box(5.5, 0.08, 2.2, mat("#7ab86a", 0.95), -5.8, 0.08, 3.6, g); // tikar makan bersama
  } else if (jenis === "antri beras") {
    box(7, 0.14, 5, mat("#3a9a8a", 0.9), 0, 3.4, -2.5, g); // tenda
    [[-3.2, -4.6], [3.2, -4.6], [-3.2, -0.4], [3.2, -0.4]].forEach(([x, z]) => tube([[x, 0, z], [x, 3.4, z]], 0.06, mat("#5a606c", 0.6), g, 2));
    box(4.6, 0.9, 1.2, mat("#8a6a52", 0.9), 0, 0.5, -2.2, g); // meja petugas
    for (let i = 0; i < 18; i++) {
      const karung = sph(0.52, mat(i % 3 ? "#f6f0dc" : "#e8dcc0", 0.95), -5.5 + (i % 6) * 1.15, 0.42 + Math.floor(i / 6) * 0.72, -4.3, g, 14);
      karung.scale.set(1, 0.78, 0.72);
      box(0.7, 0.34, 0.06, mat("#3a9a6a", 0.8), -5.5 + (i % 6) * 1.15, 0.48 + Math.floor(i / 6) * 0.72, -3.88, g);
    }
  } else if (jenis === "antri gas LPG") {
    // truk gas + tumpukan tabung hijau 3kg
    box(6.5, 2.4, 2.6, mat("#e8eef4", 0.8), -4.5, 1.7, -3.2, g);
    box(1.9, 1.9, 2.5, mat("#3a9a6a", 0.8), -0.4, 1.45, -3.2, g);
    for (let i = 0; i < 24; i++) {
      const x = 2.6 + (i % 8) * 0.78, z = -3.6 + Math.floor(i / 8) * 0.85;
      cyl(0.3, 0.34, 0.78, mat("#3a9a5e", 0.55, undefined, 1, 0.3), x, 0.42, z, g, 16);
      cyl(0.11, 0.14, 0.2, mat("#2e7e4a", 0.5), x, 0.9, z, g, 12);
    }
  } else {
    // antri BPJS: loket + mesin nomor + kursi tunggu berderet
    box(9, 1.15, 0.9, mat("#d8e8f2", 0.85), 0, 0.62, -3.4, g);
    box(9, 2.2, 0.18, mat("#a8d8f0", 0.35), 0, 2.3, -3.85, g);
    for (let i = 0; i < 4; i++) box(1.5, 0.75, 0.1, mat("#2e6fd8", 0.7), -3.4 + i * 2.25, 3.15, -3.8, g);
    box(0.75, 1.55, 0.6, mat("#e8eef4", 0.7), 5.6, 0.8, -2.6, g); // mesin nomor antrean
    box(0.55, 0.45, 0.08, mat("#7ae8c8", 0.35, "#3ac898", 1.0), 5.6, 1.35, -2.28, g);
    for (let baris = 0; baris < 3; baris++)
      for (let i = 0; i < 7; i++)
        box(0.62, 0.75, 0.6, mat("#4a7ab8", 0.85), -4.5 + i * 1.15, 0.42, -0.6 + baris * 1.7, g);
  }
  return g;
}

// ---------- PROFESI + SUASANA PAS + SEMUA KEGIATAN ----------
export const SUASANA_PROFESI: Record<string, string> = {
  Streamer: "kamar streaming: monitor, headset, mic, ring light, kursi gaming, chat penonton",
  Guru: "kelas: papan tulis, meja murid, murid angkat tangan, buku dipegang",
  Pemancing: "tepi sungai/danau/laut: joran dua tangan, umpan, pelampung, ember ikan, topi, strike joran melengkung",
  Dokter: "puskesmas/RS: stetoskop, bed periksa, loket BPJS",
  Petani: "sawah: cangkul, caping, padi, saung",
  Nelayan: "perahu + jaring + keranjang ikan di pantai/laut",
  Polisi: "kantor polisi/pos lalu lintas: seragam, peluit, rambu",
  Pemadam: "pos pemadam: truk merah lembut, selang air",
  Sopir: "bus/angkot/truk sesuai kapasitas kendaraan",
  Pilot: "kokpit pesawat sesuai ukuran pesawat",
  Masinis: "kabin lokomotif kereta 8 gerbong",
  Nakhoda: "anjungan kapal",
  Astronaut: "kapsul roket 5 orang, permukaan Bulan/Mars",
  Tentara: "heli perang 8 tentara, barak, upacara",
  Pedagang: "pasar/pasar ikan/warung: lapak, timbangan, tawar-menawar",
  Koki: "dapur: kompor, wajan dipegang, bahan masakan",
  Tukang: "bengkel/bangunan: palu, kunci pas dipegang pas",
  Satpam: "pos satpam gerbang komplek, senter, patroli jalan normal",
  Pramugari: "kabin pesawat, troli, lorong",
  Atlet: "lapangan/stadion: bola, garis lapangan, penonton",
};
export const KATALOG_KEGIATAN = [
  "masak", "makan bersama", "tidur", "mandi", "belajar", "bekerja kantor",
  "olahraga lari", "main bola", "berkebun", "belanja pasar", "ibadah",
  "pesta keluarga", "piknik", "camping", "berenang", "musik gitar",
  "menari", "memancing", "streaming", "mengajar", "demo damai + nasi kotak",
  "antri beras", "antri gas LPG", "antri BPJS", "lamaran seserahan",
  "naik kendaraan 360", "menengadah bulan bintang", "bermain layangan",
  "bersepeda", "bertani sawah", "melaut nelayan", "upacara bendera",
] as const;

export function makeSuasanaProfesi(nama: string) {
  const g = new THREE.Group();
  box(14, 0.12, 9, mat("#d8cbb2", 0.98), 0, 0.02, 0, g);
  if (nama !== "Pemancing") box(14, 5.2, 0.25, mat("#f2e8d8", 0.95), 0, 2.6, -4.2, g);
  if (nama === "Streamer") {
    box(4.6, 0.16, 1.5, mat("#3a3f48", 0.8), 0, 1.28, -1.6, g); // meja
    [-1.35, 0, 1.35].forEach((x, i) => {
      box(1.55, 0.95, 0.08, mat(i === 1 ? "#7ac8f8" : "#2e3642", 0.35, i === 1 ? "#3a9ae8" : undefined, 0.8), x, 2.05, -1.95, g).rotation.y = -x * 0.18;
    });
    box(1.7, 0.08, 0.6, mat("#22262e", 0.7), 0, 1.42, -1.25, g); // keyboard
    const ring = mesh(new THREE.TorusGeometry(0.62, 0.07, 10, 36), mat("#ffffff", 0.3, "#ffffff", 1.6), 0, 2.35, -0.55, g);
    void ring;
    tube([[0, 0.1, -0.55], [0, 1.75, -0.55]], 0.04, mat("#3a3f48", 0.7), g, 2);
    tube([[1.9, 1.35, -1.6], [1.55, 2.15, -1.1], [0.85, 2.25, -0.75]], 0.04, mat("#3a3f48", 0.7), g, 8); // lengan mic
    cyl(0.13, 0.16, 0.5, mat("#22262e", 0.7), 0.78, 2.18, -0.72, g, 14).rotation.z = 0.7; // mic
    box(1.05, 1.65, 0.22, mat("#4a4a72", 0.85), 0, 1.75, 0.65, g); // kursi gaming sandaran
    box(1.05, 0.18, 1.0, mat("#3a3a5e", 0.85), 0, 0.95, 0.25, g);
    // chat penonton: gelembung pesan di dinding
    for (let i = 0; i < 6; i++) box(1.7 - (i % 3) * 0.35, 0.34, 0.06, mat(i % 2 ? "#dff2ff" : "#ffe8f2", 0.8), -4.6, 3.9 - i * 0.52, -4.02, g);
    const headset = mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 24, Math.PI), mat("#22262e", 0.7), 2.9, 1.62, -1.6, g);
    void headset;
  } else if (nama === "Guru") {
    box(7.5, 2.6, 0.14, mat("#2e5e4e", 0.85), 0, 2.75, -4.0, g); // papan tulis kelas 7x9m
    box(7.7, 0.18, 0.2, mat("#a87a52", 0.9), 0, 1.38, -3.95, g);
    for (let i = 0; i < 4; i++) box(1.1 + (i % 2), 0.09, 0.05, mat("#ffffff", 0.8), -2.6 + (i % 2) * 2.6, 3.45 - Math.floor(i / 2) * 0.75, -3.9, g);
    for (let baris = 0; baris < 3; baris++) for (let i = 0; i < 4; i++) {
      box(1.25, 0.12, 0.75, mat("#c8a87a", 0.9), -3.6 + i * 2.4, 0.95, -1.2 + baris * 1.9, g);
      box(0.85, 0.85, 0.14, mat("#a87a52", 0.9), -3.6 + i * 2.4, 0.62, -0.72 + baris * 1.9, g);
      box(0.5, 0.07, 0.38, mat(["#e86a6a", "#4a9ae8", "#5eb86a", "#f2d86a"][i], 0.85), -3.6 + i * 2.4, 1.06, -1.2 + baris * 1.9, g); // buku
    }
  } else if (nama === "Pemancing") {
    const habitat = makeHabitatAir("sungai"); habitat.grup.position.z = -1.5; g.add(habitat.grup);
    g.userData.updateIkan = habitat.update;
    // joran melengkung strike + senar + pelampung + ember ikan
    tube([[1.8, 1.25, 2.6], [0.4, 2.6, 0.6], [-0.7, 3.15, -1.6], [-1.5, 2.7, -3.2]], 0.035, mat("#5a4632", 0.8), g, 20);
    tube([[-1.5, 2.7, -3.2], [-1.55, 0.35, -3.3]], 0.012, mat("#e8eef4", 0.6), g, 2);
    sph(0.13, mat("#e86a6a", 0.6), -1.55, 0.32, -3.3, g, 12);
    cyl(0.42, 0.34, 0.62, mat("#4a7ab8", 0.8), 2.7, 0.35, 2.7, g, 18); // ember
    const ikan = makeIkan(KATALOG_IKAN[7], 4); ikan.position.set(2.7, 0.72, 2.7); ikan.rotation.y = 0.7; g.add(ikan);
    box(1.15, 0.5, 0.75, mat("#e8dcc0", 0.9), 3.6, 0.28, 1.7, g); // kotak umpan
  } else {
    const b = makeBangunanTambahan(nama === "Dokter" ? "puskesmas" : nama === "Polisi" ? "kantor polisi" : nama === "Pemadam" ? "pemadam" : "balai warga");
    b.scale.setScalar(0.82); g.add(b);
  }
  return g;
}

// ---------- EKSPRESI WAJAH DATA AI / FACS ----------
export interface EkspresiFACS {
  nama: string; alisDalam: number; alisLuar: number; mataBuka: number;
  mulutSenyum: number; mulutBuka: number; pipi: number; kepala: number;
  kedipPerMenit: number; catatan: string;
}
export const KATALOG_EKSPRESI: EkspresiFACS[] = [
  { nama: "senang", alisDalam: 0.2, alisLuar: 0.4, mataBuka: 0.85, mulutSenyum: 0.9, mulutBuka: 0.25, pipi: 0.8, kepala: -0.06, kedipPerMenit: 18, catatan: "pipi naik, mata menyipit bahagia" },
  { nama: "sedih", alisDalam: 0.85, alisLuar: -0.3, mataBuka: 0.55, mulutSenyum: -0.8, mulutBuka: 0.1, pipi: -0.3, kepala: 0.34, kedipPerMenit: 12, catatan: "alis dalam naik miring, mata berkaca, bahu turun" },
  { nama: "kaget", alisDalam: 1, alisLuar: 1, mataBuka: 1.25, mulutSenyum: 0, mulutBuka: 0.85, pipi: 0, kepala: -0.18, kedipPerMenit: 6, catatan: "mata membelalak, mulut O, mundur selangkah" },
  { nama: "marah", alisDalam: -1, alisLuar: 0.3, mataBuka: 0.7, mulutSenyum: -0.55, mulutBuka: 0.35, pipi: 0.2, kepala: 0.1, kedipPerMenit: 10, catatan: "alis turun menyatu, tatapan tajam" },
  { nama: "takut", alisDalam: 0.9, alisLuar: 0.7, mataBuka: 1.15, mulutSenyum: -0.4, mulutBuka: 0.55, pipi: -0.2, kepala: -0.12, kedipPerMenit: 26, catatan: "bahu naik tegang, tangan melindungi" },
  { nama: "malu", alisDalam: 0.35, alisLuar: 0.2, mataBuka: 0.65, mulutSenyum: 0.4, mulutBuka: 0.05, pipi: 1, kepala: 0.3, kedipPerMenit: 22, catatan: "pipi merah, pandangan turun, senyum kecil" },
  { nama: "bangga", alisDalam: 0.15, alisLuar: 0.45, mataBuka: 0.9, mulutSenyum: 0.7, mulutBuka: 0.15, pipi: 0.5, kepala: -0.16, kedipPerMenit: 14, catatan: "dagu naik, dada membusung" },
  { nama: "bingung", alisDalam: 0.6, alisLuar: -0.4, mataBuka: 0.8, mulutSenyum: -0.2, mulutBuka: 0.2, pipi: 0, kepala: 0.2, kedipPerMenit: 20, catatan: "satu alis naik, kepala miring, garuk kepala" },
  { nama: "lelah", alisDalam: -0.2, alisLuar: -0.4, mataBuka: 0.4, mulutSenyum: -0.3, mulutBuka: 0.45, pipi: -0.4, kepala: 0.26, kedipPerMenit: 8, catatan: "kelopak berat, menguap, bahu turun" },
  { nama: "tertawa", alisDalam: 0.4, alisLuar: 0.6, mataBuka: 0.45, mulutSenyum: 1, mulutBuka: 0.9, pipi: 1, kepala: -0.3, kedipPerMenit: 24, catatan: "mata menyipit, badan bergoyang, pegang perut" },
  { nama: "menangis", alisDalam: 1, alisLuar: -0.5, mataBuka: 0.35, mulutSenyum: -1, mulutBuka: 0.6, pipi: -0.5, kepala: 0.42, kedipPerMenit: 30, catatan: "air mata, bahu bergetar, suara tersendat" },
  { nama: "jatuh cinta", alisDalam: 0.45, alisLuar: 0.35, mataBuka: 0.8, mulutSenyum: 0.85, mulutBuka: 0.2, pipi: 0.9, kepala: 0.12, kedipPerMenit: 16, catatan: "pipi merah, tatapan lembut ke pasangan, senyum malu" },
];
/** Interpolasi ekspresi bertahap (transisi halus tidak lompat),
 *  kedip alami, mata lihat pembicara. Wajah bersih tanpa
 *  jerawat/tonggos, model wajah asli lamaran tidak diganti. */
export function campurEkspresi(a: EkspresiFACS, b: EkspresiFACS, k: number): EkspresiFACS {
  const c = Math.max(0, Math.min(1, k));
  const lerpN = (x: number, y: number) => x + (y - x) * c;
  return {
    nama: c < 0.5 ? a.nama : b.nama,
    alisDalam: lerpN(a.alisDalam, b.alisDalam), alisLuar: lerpN(a.alisLuar, b.alisLuar),
    mataBuka: lerpN(a.mataBuka, b.mataBuka), mulutSenyum: lerpN(a.mulutSenyum, b.mulutSenyum),
    mulutBuka: lerpN(a.mulutBuka, b.mulutBuka), pipi: lerpN(a.pipi, b.pipi),
    kepala: lerpN(a.kepala, b.kepala), kedipPerMenit: lerpN(a.kedipPerMenit, b.kedipPerMenit),
    catatan: b.catatan,
  };
}
export const kedipAlami = (t: number, perMenit = 17) =>
  Math.max(0, Math.sin(t * (perMenit / 60) * Math.PI * 2)) ** 24;

// ---------- SUASANA HOROR + KOMEDI ----------
export const PRESET_HOROR = {
  latar: "lorong desa malam biru lembut, tidak gelap pekat, tanpa merah/kuning jenuh",
  properti: ["lampu jalan berkedip padam-nyala", "kabut tipis", "rumah angker", "sumur tua", "pohon besar", "kursi bergeser sendiri bunyi seret", "pintu terbuka sendiri berderit", "bayangan lewat"],
  suara: "jangkrik, angin, pintu berderit, kursi seret, hening sebelum kaget; tanpa musik latar",
  ekspresi: "takut/kaget FACS, mundur selangkah, pegang teman",
  hantu: "lucu/seram secukupnya, ramah di akhir cerita",
} as const;
export function makeSuasanaHoror() {
  const g = new THREE.Group();
  box(18, 0.12, 7, mat("#5e6e66", 0.98), 0, 0.02, 0, g); // lorong desa
  const malam = makeLangitMalam(); malam.grup.position.set(0, 1, -6); g.add(malam.grup);
  // rumah angker + sumur tua + pohon besar
  box(5.5, 4.2, 4.5, mat("#8a7a66", 0.98), -6, 2.1, -4.5, g);
  mesh(new THREE.ConeGeometry(4.4, 2.2, 4), mat("#5e4e42", 0.98), -6, 5.3, -4.5, g).rotation.y = Math.PI / 4;
  box(1.1, 2.2, 0.14, mat("#4e3e32", 0.95), -6, 1.1, -2.2, g);
  box(1.0, 1.1, 0.1, mat("#f2e2a8", 0.4, "#e8c86a", 0.9), -7.6, 2.8, -2.2, g);
  cyl(0.95, 1.05, 1.0, mat("#8a8e96", 0.98), 5.8, 0.5, -3.4, g, 18);
  cyl(0.8, 0.8, 0.12, mat("#22303e", 0.6), 5.8, 1.02, -3.4, g, 18);
  tube([[7.5, 0, -5], [7.2, 3.6, -5], [6.2, 5.2, -5]], 0.34, mat("#4e3e32", 0.98), g, 8);
  tube([[7.2, 3.6, -5], [8.6, 5.0, -5]], 0.2, mat("#4e3e32", 0.98), g, 6);
  sph(2.3, mat("#2e5e4a", 0.98), 7.3, 6.0, -5, g, 18);
  // lampu berkedip + kursi geser sendiri + kabut tipis + bayangan
  const lampu: THREE.Mesh[] = [];
  [-3.5, 2.5].forEach((x) => {
    tube([[x, 0, 2.8], [x, 4.4, 2.8]], 0.07, mat("#3e464e", 0.7), g, 2);
    lampu.push(sph(0.3, mat("#fff3cf", 0.3, "#ffe9a8", 1.8), x, 4.55, 2.8, g, 14));
  });
  const kursi = new THREE.Group(); g.add(kursi);
  box(0.85, 0.12, 0.85, mat("#8a6a52", 0.9), 0, 0.62, 0, kursi);
  box(0.85, 1.0, 0.12, mat("#8a6a52", 0.9), 0, 1.15, -0.38, kursi);
  [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]].forEach(([x, z]) => box(0.1, 0.62, 0.1, mat("#6a5138", 0.9), x, 0.31, z, kursi));
  kursi.position.set(1.2, 0, 0.6);
  const kabut: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) kabut.push(sph(1.4 + (i % 3) * 0.5,
    new THREE.MeshStandardMaterial({ color: "#cfe4f4", transparent: true, opacity: 0.16, roughness: 1 }),
    -8 + i * 1.5, 0.55, Math.sin(i * 2.1) * 2.2, g, 14));
  const bayangan = sph(0.85, new THREE.MeshStandardMaterial({ color: "#22303e", transparent: true, opacity: 0.55, roughness: 1 }), -9, 1.5, -1.5, g, 16);
  bayangan.scale.set(0.75, 1.7, 0.4);
  // hantu lucu kain putih melayang
  const hantu = new THREE.Group(); g.add(hantu);
  sph(0.55, mat("#f6fafc", 0.85), 0, 0.55, 0, hantu, 18);
  cyl(0.55, 0.72, 1.15, mat("#f6fafc", 0.85), 0, -0.25, 0, hantu, 18);
  [-0.2, 0.2].forEach((x) => sph(0.09, mat("#22303e", 0.6), x, 0.68, 0.48, hantu, 10));
  sph(0.13, mat("#e8a8c8", 0.8), 0, 0.38, 0.5, hantu, 10).scale.y = 0.6;
  hantu.position.set(-4.5, 1.7, -1.8);
  return {
    grup: g,
    update(t: number) {
      malam.update(t);
      lampu.forEach((l, i) => { l.visible = Math.sin(t * 13 + i * 4) > -0.55 && Math.sin(t * 1.7 + i) > -0.92; });
      const geser = Math.max(0, Math.sin(t * 0.8)) ** 6;
      kursi.position.x = 1.2 + geser * 1.7;
      kursi.rotation.y = geser * 0.7;
      kabut.forEach((k, i) => { k.position.x = -8 + ((i * 1.5 + t * 0.35) % 17); });
      bayangan.position.x = -9 + ((t * 2.2) % 19);
      hantu.position.y = 1.7 + Math.sin(t * 2.1) * 0.28;
      hantu.position.x = -4.5 + Math.sin(t * 0.55) * 1.6;
    },
  };
}

export const PRESET_KOMEDI = {
  gaya: "standar Hollywood + sinetron Indonesia",
  timing: "setup, jeda 0,4 detik, punchline, reaksi close-up 1 detik, lanjut",
  slapstick: "aman: terpeleset pelan, benda jatuh lucu, ekspresi berlebihan, tidak menyakiti",
  cerita: "salah paham, identitas tertukar, rencana gagal jadi lucu, akhir hangat",
  shotDesign: ["wide establishing", "medium dua orang", "close-up reaksi", "insert benda lucu", "push-in punchline", "cutaway pendengar tertawa"],
  lighting: "terang bersih enak ditonton, warna cerah lembut",
  ekspresi: "tertawa/kaget/bingung FACS bertahap, pendengar ikut tertawa",
} as const;

// ---------- KATA TREND DIALOG KOMEDI (dipakai jika dibutuhkan) ----------
export const KATA_TREND = [
  { kata: "hihu / hi-huu", konteks: "prank jagang, kaget lucu" },
  { kata: "apa-apa apantat", konteks: "balasan lucu anak-anak, secukupnya" },
  { kata: "ha ha hanyut", konteks: "tertawa lepas" },
  { kata: "eak eak", konteks: "sorakan komedi" },
  { kata: "spill", konteks: "minta cerita dibocorkan" },
  { kata: "no viral no justice", konteks: "hanya adegan keadilan yang pas" },
  { kata: "bestie", konteks: "sahabat" }, { kata: "gas", konteks: "ayo lanjut" },
  { kata: "santuy", konteks: "santai" }, { kata: "auto", konteks: "pasti langsung" },
  { kata: "fix", konteks: "sudah pasti" }, { kata: "real", konteks: "beneran" },
  { kata: "no debat", konteks: "penutup lucu" }, { kata: "mantap jiwa", konteks: "pujian" },
  { kata: "gaskeun", konteks: "semangat" }, { kata: "bestie banget", konteks: "akrab" },
] as const;
/** Aturan: pakai secukupnya sesuai adegan dan umur karakter,
 *  aman anak, jangan kasar, jangan di semua dialog. */
