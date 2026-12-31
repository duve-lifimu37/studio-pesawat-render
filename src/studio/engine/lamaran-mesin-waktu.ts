// Film "Roy Menjemput Nadia — Mesin Waktu 30 Detik" (92 detik).
// Gagal 2 kali, percobaan ke-3 berhasil. Nadia menyeberang pelan
// di zebra cross lihat kiri-kanan tas+bunga terpegang, MOTOR ngebut
// (bukan mobil) tiba-tiba datang klakson+rem, Roy teriak
// "Nadia, jangan!" zoom wajah tangan meraih, Nadia terbaring rapi
// di jalanan aman tidak gore menangis berbisik "Tolong aku, Roy..."
// mata tertutup perlahan, Roy berlutut satu tangan menopang
// punggung satu tangan mengangkat kepala Nadia ke pangkuan
// TERPEGANG PAS menempel permukaan tidak melayang tidak tembus,
// warga mendekat diam, jam HUD digital transparan besar bergerak
// 00:30->00:00 ring berputar punch-in detik kritis, reset terlempar
// ke masa depan duduk kursi mesin waktu tertunduk menangis bahu
// bergetar air mata jatuh, tekad bangkit. Gagal 2: pegang tangan
// Nadia lepas + tahan motor, Nadia tetap menyeberang, motor lain
// lolos. Berhasil 3: Roy tahan Nadia di trotoar tangan terpegang
// pas di lengan + alihkan perhatian bunga/cincin, motor ngebut
// lewat depan mereka, jam berhenti 00:01, peluk haru menangis
// lega, pulang berdua kursi mesin waktu pegangan tangan terpegang,
// HUD hilang lembut, rumah masa depan terang hangat, CTA komentar.
// Nama pacar NADIA (nama berganti tiap film). Zoom berani FOV 23,
// wajah pembicara utuh, anti-kembar, anti-tembus jarak-aman,
// watermark Dunia Bloxe kecil tengah, subtitle karaoke saja,
// tanpa musik latar. Mode render "lamaran-mesinwaktu".
// Revisi nine 2026-12-31: (1) TANPA GIGI semua karakter, mulut/
// bibir saja; (2) anti-tembus semua titik kontak dicek validasi
// + posisi diperbaiki (kepala pelukan, bunga/tas/cincin tidak
// masuk wajah/badan, kaki di pijakan kursi tidak masuk alas);
// (3) motion tidak kaku: easing jalan dari jarak tempuh, pose
// dihaluskan mesin karakter, isak/cheer/bicara bergelombang
// halus, antisipasi+follow-through, berat badan berpindah.
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, smooth, sph } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeScooter, type Scooter } from "./motor-rumah";
import { buatEfek } from "./efek-pustaka";
import * as P from "./props";
import { validasiJarakAmanAdegan, validasiTanganKontak } from "./jarak-aman";

export interface MwLine { start: number; dur: number; speaker: string; text: string }
export const MW_LINES: MwLine[] = [
  { start: 0.6, dur: 1.85, speaker: "roy", text: "Nadia, jangan menyeberang!" },
  { start: 3.2, dur: 2.83, speaker: "nadia", text: "Roy? Kamu datang menjemputku?" },
  { start: 6.2, dur: 4.12, speaker: "roy", text: "Tiga puluh detik lagi motor itu datang. Pegang tanganku, jangan lepas." },
  { start: 10.6, dur: 1.06, speaker: "roy", text: "Nadia, jangan!" },
  { start: 13.4, dur: 2.57, speaker: "nadia", text: "Tolong aku, Roy…" },
  { start: 17.0, dur: 2.97, speaker: "roy", text: "Nadia, bangun… jangan tinggalkan aku." },
  { start: 23.0, dur: 3.01, speaker: "roy", text: "Sekali lagi… aku harus lebih cepat." },
  { start: 30.5, dur: 2.46, speaker: "roy", text: "Nadia, berhenti! Percaya sama aku!" },
  { start: 34.5, dur: 1.86, speaker: "nadia", text: "Kenapa kamu menangis, Roy?" },
  { start: 37.8, dur: 3.26, speaker: "roy", text: "Karena aku sudah kehilangan kamu dua kali." },
  { start: 62.5, dur: 3.0, speaker: "nadia", text: "Roy… kamu menyelamatkanku." },
  { start: 66.0, dur: 2.5, speaker: "roy", text: "Kali ini aku tidak terlambat." },
  { start: 79.5, dur: 1.55, speaker: "nadia", text: "Kita pulang ke rumah?" },
  { start: 83.0, dur: 3.15, speaker: "roy", text: "Iya. Pegang tanganku, kita pulang berdua." },
  { start: 87.5, dur: 3.91, speaker: "nadia", text: "Kalau bisa mengulang satu hari, kamu pilih hari apa? Komentar ya!" },
];
export const MW_BEATS = MW_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-mesinwaktu" }));

/** Sisa detik HUD jam digital transparan tiap percobaan. */
export function sisaJam(t: number): number {
  if (t < 12) return Math.max(0, 30 - (t / 12) * 30);            // gagal 1
  if (t < 20) return 0;                                           // jalanan 00:00
  if (t < 28) return Math.min(30, ((t - 20) / 3) * 30);           // reset kursi -> 00:30
  if (t < 42) return Math.max(0, 30 - ((t - 28) / 14) * 30);      // gagal 2
  if (t < 50) return Math.min(30, ((t - 42) / 3) * 30);           // reset terdalam
  if (t < 61) return Math.max(1, 30 - ((t - 50) / 11) * 29);      // berhasil: berhenti 00:01
  return 1;
}

function buket() {
  const g = new THREE.Group();
  const wrap = mesh(new THREE.ConeGeometry(0.22, 0.5, 14), mat("#f2e6c8", 0.8), 0, -0.1, 0, g);
  wrap.rotation.x = Math.PI;
  const cols = ["#f2a7c3", "#ffffff", "#c9a7e8", "#f6c453", "#e87a9a"];
  for (let i = 0; i < 9; i++)
    sph(0.09, mat(cols[i % 5], 0.6), Math.sin(i * 2.4) * 0.15, 0.16 + (i % 3) * 0.07, Math.cos(i * 2.4) * 0.15, g, 10);
  return g;
}
function tasTangan() {
  const g = new THREE.Group();
  box(0.42, 0.34, 0.16, mat("#c96a8a", 0.6), 0, 0, 0, g);
  box(0.44, 0.08, 0.18, mat("#a84a6e", 0.6), 0, 0.19, 0, g);
  const tali = mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20, Math.PI), mat("#8a3a58", 0.6), 0, 0.22, 0, g);
  tali.rotation.z = 0;
  sph(0.045, mat("#f6c453", 0.35), 0, 0.05, 0.1, g, 8);
  return g;
}
function kucing() {
  const g = new THREE.Group();
  const badan = sph(0.22, mat("#f2e6c8", 0.85), 0, 0.24, 0, g, 14); badan.scale.set(1.25, 0.8, 0.8);
  sph(0.16, mat("#f6ecd8", 0.85), 0.3, 0.38, 0, g, 14);
  [-0.09, 0.09].forEach((dz) => {
    const e = mesh(new THREE.ConeGeometry(0.06, 0.13, 8), mat("#e8b088", 0.85), 0.3, 0.55, dz, g);
    e.rotation.x = dz > 0 ? 0.25 : -0.25;
  });
  const ekor = cyl(0.035, 0.05, 0.42, mat("#e8b088", 0.85), -0.34, 0.42, 0, g, 8);
  ekor.rotation.z = 0.7;
  [[-0.16, 0.1], [0.16, 0.1], [-0.16, -0.1], [0.16, -0.1]].forEach(([dx, dz]) =>
    cyl(0.045, 0.05, 0.24, mat("#f2e6c8", 0.85), dx, 0.12, dz, g, 8));
  return g;
}
function cincinKotak() {
  const g = new THREE.Group();
  box(0.3, 0.14, 0.3, mat("#7a2e4a", 0.55), 0, 0.07, 0, g);
  const tutup = box(0.3, 0.05, 0.3, mat("#8a3a58", 0.55), 0, 0.3, -0.14, g);
  tutup.rotation.x = -1.1;
  const ring = mesh(new THREE.TorusGeometry(0.09, 0.028, 10, 24), mat("#f6c453", 0.3, "#c9a45c", 0.5, 0.7), 0, 0.24, 0, g, false);
  sph(0.05, mat("#dff2ff", 0.2, "#bfe3ff", 0.7), 0, 0.35, 0, g, 10);
  void ring;
  return g;
}

export function createLamaranMesinWaktu() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#bfe0f2"); // siang cerah enak ditonton
  scene.fog = new THREE.Fog("#cfe8f5", 30, 70);
  scene.add(new THREE.HemisphereLight("#eaf6ff", "#7a9a6a", 1.15));
  const sun = new THREE.DirectionalLight("#fff2d8", 1.9);
  sun.position.set(7, 14, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 0.5, far: 60 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.7);
  fill.position.set(-8, 6, 12); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 200); // zoom berani dracin

  // ===== SET JALANAN: zebra cross depan kafe, lokasi sama tiap loop =====
  const jalanan = new THREE.Group(); scene.add(jalanan);
  {
    const rumput = mesh(new THREE.PlaneGeometry(60, 36), mat("#7ab87a", 0.95), 0, -0.04, 0, jalanan, false);
    rumput.rotation.x = -Math.PI / 2;
    const aspal = mesh(new THREE.PlaneGeometry(44, 3.4), mat("#565e6e", 0.95), 0, 0, 0, jalanan, false);
    aspal.rotation.x = -Math.PI / 2;
    // trotoar dua sisi
    [2.35, -2.35].forEach((z) => {
      const tr = mesh(new THREE.PlaneGeometry(44, 1.4), mat("#e6d9bd", 0.92), 0, 0.02, z, jalanan, false);
      tr.rotation.x = -Math.PI / 2;
      box(44, 0.09, 0.14, mat("#c9b896", 0.9), 0, 0.045, z > 0 ? 1.72 : -1.72, jalanan);
    });
    // zebra cross di x=0,6 (garis sejajar jalan)
    for (let i = 0; i < 6; i++) {
      const s = mesh(new THREE.PlaneGeometry(1.7, 0.42), mat("#f6f2e4", 0.85), 0.6, 0.015, -1.42 + i * 0.57, jalanan, false);
      s.rotation.x = -Math.PI / 2;
    }
    // marka tengah putus-putus
    for (let i = 0; i < 12; i++) {
      if (Math.abs(-16.5 + i * 3 - 0.6) < 1.6) continue;
      const m = mesh(new THREE.PlaneGeometry(1.6, 0.16), mat("#f2e6c8", 0.85), -16.5 + i * 3, 0.012, 0, jalanan, false);
      m.rotation.x = -Math.PI / 2;
    }
    // kafe latar belakang (z=-6) + awning + papan nama
    const kafe = new THREE.Group(); kafe.position.set(0.6, 0, -6.4); jalanan.add(kafe);
    box(13, 5.2, 0.4, mat("#f2e2c4", 0.9), 0, 2.6, 0, kafe);
    box(13.6, 0.35, 1.1, mat("#b4765c", 0.85), 0, 5.35, 0.2, kafe);
    for (let i = 0; i < 4; i++) {
      box(2.2, 2.6, 0.12, mat("#fdf6ec", 0.7), -4.5 + i * 3, 1.9, 0.24, kafe);
      box(2.0, 2.4, 0.14, mat("#9ec8e8", 0.3), -4.5 + i * 3, 1.9, 0.26, kafe);
    }
    const awn = box(12.6, 0.12, 1.7, mat("#57b2a8", 0.8), 0, 3.55, 0.95, kafe);
    awn.rotation.x = 0.32;
    const papanTex = canvasTex(1024, 200, (c, W, H) => {
      c.fillStyle = "#1c5a6a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = "bold 110px Arial, sans-serif";
      c.fillText("KAFE PAGI", W / 2, 140);
    });
    mesh(new THREE.PlaneGeometry(6.4, 1.25), new THREE.MeshStandardMaterial({ map: papanTex, roughness: 0.85 }), 0, 4.55, 0.26, kafe, false);
    // meja kafe trotoar jauh dari zona aktor
    [[-4.6, -3.4], [5.6, -3.4]].forEach(([x, z]) => {
      P.table(jalanan, x, z, 1.2, 1.2, 0.85, mat("#8a5a34", 0.7));
      P.chair(jalanan, x - 0.95, z, Math.PI / 2, "#5c7a8a");
      P.chair(jalanan, x + 0.95, z, -Math.PI / 2, "#5c7a8a");
    });
    [[-6.8, -3.2, 1.35], [7.4, -3.4, 1.5], [-7.6, 3.4, 1.2], [8.2, 3.6, 1.3]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 2); p.position.set(x, 0, z); jalanan.add(p);
    });
    P.streetLamp(jalanan, -4.9, 2.9, false, true);
    P.streetLamp(jalanan, 5.9, 2.9, false, true);
    // rambu penyeberangan
    cyl(0.045, 0.05, 2.9, mat("#8a94a4", 0.5), 3.9, 1.45, 2.15, jalanan, 10);
    box(0.72, 0.72, 0.06, mat("#2e6fd8", 0.55), 3.9, 2.95, 2.15, jalanan);
    box(0.5, 0.12, 0.07, mat("#ffffff", 0.6), 3.9, 2.82, 2.15, jalanan);
    box(0.12, 0.34, 0.07, mat("#ffffff", 0.6), 3.9, 3.08, 2.15, jalanan);
  }

  // ===== SET MASA DEPAN: ruang mesin waktu + kursi + rumah hangat =====
  const masaDepan = new THREE.Group(); scene.add(masaDepan);
  {
    const fl = mesh(new THREE.PlaneGeometry(34, 26), mat("#c9b896", 0.92), 0, 0, 2, masaDepan, false);
    fl.rotation.x = -Math.PI / 2;
    box(22, 9, 0.35, mat("#d8e6f0", 0.9), 0, 4.5, -4.6, masaDepan);
    // jendela besar terang hangat
    box(5.4, 4.2, 0.14, mat("#fdf6ec", 0.7), 4.6, 4.4, -4.38, masaDepan);
    box(5.1, 3.9, 0.16, mat("#bfe0f2", 0.3), 4.6, 4.4, -4.36, masaDepan);
    sph(0.5, mat("#fff3b0", 0.4, "#ffdf70", 0.8), 6.0, 5.6, -4.25, masaDepan, 14).scale.z = 0.3;
    // foto berdua di dinding (detail bercerita)
    box(1.9, 1.4, 0.08, mat("#8a5a34", 0.6), -4.4, 4.3, -4.36, masaDepan);
    const fotoTex = canvasTex(512, 380, (c, W, H) => {
      c.fillStyle = "#bfe0f2"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#7ab87a"; c.fillRect(0, H - 70, W, 70);
      const orang = (cx: number, warna: string, h: number) => {
        c.fillStyle = "#e8b088"; c.beginPath(); c.arc(cx, H - 70 - h, 36, 0, 7); c.fill();
        c.fillStyle = warna; c.fillRect(cx - 38, H - 62 - h, 76, h);
      };
      orang(190, "#2e6fd8", 135); orang(322, "#c95a7a", 122);
      c.fillStyle = "#e87a9a"; c.font = "bold 64px Arial"; c.textAlign = "center";
      c.fillText("♥", 256, 110);
    });
    mesh(new THREE.PlaneGeometry(1.7, 1.22), new THREE.MeshStandardMaterial({ map: fotoTex, roughness: 0.85 }), -4.4, 4.3, -4.3, masaDepan, false);
    P.sofa(masaDepan, 4.4, -3.1, "#57b2a8", 0, 3.2);
    P.table(masaDepan, 4.4, -1.7, 1.7, 0.9, 0.8, mat("#8a5a34", 0.7));
    P.plant(masaDepan, -5.6, -3.4, 1.15);
    P.plant(masaDepan, 7.2, -3.6, 1.3);
    const hangat = new THREE.PointLight("#ffd9a0", 16, 14, 1.5);
    hangat.position.set(2.5, 4.2, 2.5); masaDepan.add(hangat);
  }
  // kursi mesin waktu besar (Roy tertunduk di sini tiap reset;
  // berdua Nadia saat pulang): alas, jok lebar, sandaran, ring.
  const kursiWaktu = new THREE.Group(); kursiWaktu.position.set(-0.7, 0, -0.9); masaDepan.add(kursiWaktu);
  {
    cyl(1.75, 1.95, 0.34, mat("#5a7fa8", 0.45, undefined, 1, 0.35), 0, 0.17, 0, kursiWaktu, 28);
    cyl(1.45, 1.6, 0.26, mat("#7fa8cc", 0.4, undefined, 1, 0.3), 0, 0.47, 0, kursiWaktu, 28);
    box(2.5, 0.24, 1.15, mat("#c96a8a", 0.8), 0, 0.72, 0.05, kursiWaktu); // jok lebar berdua
    box(2.5, 1.5, 0.24, mat("#b85a7e", 0.8), 0, 1.55, -0.52, kursiWaktu); // sandaran
    box(0.24, 0.55, 1.0, mat("#5a7fa8", 0.5), -1.38, 1.0, 0, kursiWaktu);
    box(0.24, 0.55, 1.0, mat("#5a7fa8", 0.5), 1.38, 1.0, 0, kursiWaktu);
    const ring = mesh(new THREE.TorusGeometry(2.05, 0.07, 12, 56),
      new THREE.MeshStandardMaterial({ color: "#9fd4e8", transparent: true, opacity: 0.5, roughness: 0.3, emissive: "#7ab8d8", emissiveIntensity: 0.35 }),
      0, 1.9, -0.75, kursiWaktu, false);
    ring.name = "ring-kursi";
    // tombol reset menyala lembut di lengan kursi kanan Roy
    sph(0.13, mat("#7ae8c9", 0.35, "#57d8b2", 0.65), 1.38, 1.34, 0.32, kursiWaktu, 12);
  }
  const ringKursi = kursiWaktu.getObjectByName("ring-kursi")!;

  // efek pustaka: mesin waktu di kapsul trotoar + perpindahan waktu
  const fxMesin = buatEfek("mesin-waktu", { intensitas: 0.8, skala: 0.82 });
  fxMesin.group.position.set(-3.6, 0, 2.7); scene.add(fxMesin.group);
  const fxPindah = buatEfek("perpindahan-waktu", { intensitas: 0.75, skala: 0.9 });
  fxPindah.group.position.set(-0.7, 0, -0.9); masaDepan.add(fxPindah.group);
  const fxTeleport = buatEfek("teleport", { intensitas: 0.7, skala: 0.85 });
  scene.add(fxTeleport.group);

  // ===== CAST anti-kembar =====
  interface Aktor { c: Character; motif: number }
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 3, motif: 2, outfit: "green" },
    { nama: "nadia", id: 33, motif: 13, outfit: "kebayaG" },
    { nama: "sinta", id: 41, motif: 14, outfit: "kebayaC" },
    { nama: "bimo", id: 83, motif: 19, outfit: "plaid" },
    { nama: "pengemudi", id: 65, motif: 37, outfit: "maroon" },
    { nama: "nenek", id: 135, motif: 64, outfit: "mustard" },
  ]);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec); scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [roy, nadia, sinta, bimo, pengemudi, nenek] = castAnti.map((_, i) => mk(i));
  const all = [roy, nadia, sinta, bimo, pengemudi, nenek];
  const LAYER: Record<string, Pose["layer"]> = {
    roy: "jaketDenim", nadia: "cardigan", sinta: "sweaterVest", bimo: "hoodie", pengemudi: "seragam", nenek: "none",
  };
  const namaAktor = new Map<Aktor, string>([[roy, "roy"], [nadia, "nadia"], [sinta, "sinta"], [bimo, "bimo"], [pengemudi, "pengemudi"], [nenek, "nenek"]]);
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.pose({
      layer: LAYER[namaAktor.get(a) ?? ""] ?? "none",
      p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2.2 + x) * 0.04, 0.08],
      r: [-0.44, -0.02 + Math.cos(t * 2.2 + z) * 0.04, 0.08],
      mouth: "smile", ...extra,
    }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const talk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, {
      talk: 1, mouth: "open", alis: "senang",
      // gestur bicara berlapis: dua tangan beda fase+frekuensi,
      // kepala mengangguk halus, badan ikut bergoyang kecil
      l: [0.5, 0.3 + Math.sin(t * 3.4) * 0.09 + Math.sin(t * 5.7) * 0.03, 0.3 + Math.cos(t * 2.6) * 0.04],
      r: [-0.42, 0.05 + Math.cos(t * 2.9) * 0.07, 0.22 + Math.sin(t * 2.2) * 0.035],
      lean: 0.05 + Math.sin(t * 1.8) * 0.025,
      head: [Math.sin(t * 2.4) * 0.045, Math.sin(t * 1.35) * 0.09, Math.sin(t * 1.1) * 0.03], ...extra,
    }, t);
  const cheer = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) =>
    P0(a, x, z, ry, {
      p: [x, Math.pow(0.5 - 0.5 * Math.cos(t * 5.2 + fase), 1.4) * 0.13, z], mouth: "grin", alis: "kaget",
      l: [0.55, 0.85 + Math.sin(t * 4.4 + fase) * 0.09, 0.12],
      r: [-0.55, 0.85 + Math.cos(t * 4.4 + fase) * 0.09, 0.12],
      head: [-0.12, Math.sin(t * 3 + fase) * 0.12, 0],
    }, t);
  /** Jalan/lari natural: kepala-badan-kaki searah, kaki bergantian
   * lutut menekuk, lengan berlawanan. Dari (x0,z0) ke (x1,z1). */
  const gerakKe = (a: Aktor, x0: number, z0: number, x1: number, z1: number, u: number, t: number, dur: number, extra: Partial<Pose> = {}, lari = false) => {
    // MOTION TIDAK KAKU: berangkat+berhenti easing lembut
    // (antisipasi pelan -> jalan -> melambat), fase langkah dari
    // JARAK TEMPUH (kaki tidak sliding/membeku), lutut menekuk
    // saat kaki terangkat, lengan berlawanan, badan naik-turun
    // dua kali per langkah + condong mengikuti kecepatan.
    const k0 = clamp(u / dur);
    const k = k0 * k0 * k0 * (k0 * (k0 * 6 - 15) + 10); // smootherstep
    const x = lerp(x0, x1, k), z = lerp(z0, z1, k);
    const ry = Math.atan2(x1 - x0, z1 - z0);
    const jarakTotal = Math.hypot(x1 - x0, z1 - z0);
    const langkah = lari ? 0.62 : 0.46;               // panjang satu langkah
    const fase = (k * jarakTotal / langkah) * Math.PI; // setengah siklus per langkah
    const amp = lari ? 0.4 : 0.27;
    const jalan = Math.sin(Math.PI * clamp(k0 * 1.15)) * (k0 > 0 && k0 < 1 ? 1 : 0); // memudar di ujung
    const step = Math.sin(fase) * Math.min(1, jalan + 0.25);
    const angkatL = Math.max(0, Math.cos(fase)) * jalan;
    const angkatR = Math.max(0, -Math.cos(fase)) * jalan;
    const bob = Math.abs(Math.sin(fase)) * (lari ? 0.055 : 0.032) * jalan;
    P0(a, x, z, ry, {
      p: [x, bob, z],
      lean: (lari ? 0.2 : 0.055) * (0.4 + 0.6 * jalan),
      lf: [0.15, 0.07 + angkatL * 0.15, step * amp],
      rf: [-0.15, 0.07 + angkatR * 0.15, -step * amp],
      l: [0.44, 0.02 + angkatR * 0.03, -step * amp * 0.8],
      r: [-0.44, 0.02 + angkatL * 0.03, step * amp * 0.8],
      head: [0.03 * jalan, Math.sin(fase * 0.5) * 0.05 * jalan, Math.sin(fase) * 0.03 * jalan],
      ...extra,
    }, t);
    return { x, z, ry, k };
  };

  // ===== MOTOR ngebut (biru) + pengemudi duduk pas =====
  const buatMotor = (rider: Aktor) => {
    const scooter: Scooter = makeScooter("#2e6fd8");
    scene.add(scooter.root);
    const DS = 0.78, HIP = 0.62;
    rider.c.root.scale.setScalar(DS);
    scooter.root.add(rider.c.root);
    const toLocal = (pt: THREE.Vector3, rootPos: THREE.Vector3) => {
      const d = pt.clone().sub(rootPos);
      return new THREE.Vector3(-d.z / DS, d.y / DS, d.x / DS);
    };
    const poseRider = (t: number, extra: Partial<Pose> = {}) => {
      const lean = 0.1, dPos = scooter.driverSeat;
      const grips = scooter.grips.map((g) => new THREE.Vector3(g.x - 0.01, g.y + 0.07, g.z));
      const handT = (pt: THREE.Vector3) => {
        const l = toLocal(pt, dPos); l.y -= HIP;
        const c = Math.cos(-lean), sn = Math.sin(-lean);
        return [l.x, l.y * c - l.z * sn, l.y * sn + l.z * c] as [number, number, number];
      };
      const footT = (pt: THREE.Vector3) => {
        const l = toLocal(pt, dPos);
        return [l.x, l.y, l.z] as [number, number, number];
      };
      rider.c.pose({
        layer: LAYER[namaAktor.get(rider) ?? ""] ?? "none",
        p: [dPos.x, dPos.y + Math.sin(t * 2.2) * 0.006, dPos.z], ry: Math.PI / 2, hipY: HIP, lean,
        l: handT(grips[1]), r: handT(grips[0]),
        lf: footT(scooter.floorboards[1]), rf: footT(scooter.floorboards[0]),
        head: [0.05, 0, 0], mouth: "flat", helmet: "blue", ...extra,
      }, t);
      applyMotifBaju(rider.c, rider.motif);
    };
    return { scooter, poseRider };
  };
  const motor1 = buatMotor(pengemudi);
  const motor2 = buatMotor(bimo);
  const taruhMotor = (m: typeof motor1, x: number, z: number, arah: 1 | -1, dist: number, speed: number, t: number, extra: Partial<Pose> = {}) => {
    m.scooter.root.visible = true;
    m.scooter.root.position.set(x, 0, z);
    m.scooter.root.rotation.y = arah === 1 ? 0 : Math.PI;
    m.poseRider(t, extra);
    m.scooter.update(dist, speed, t);
    m.scooter.kickstand.rotation.x = -1.15;
  };

  // properti
  const bunga = buket(); scene.add(bunga);
  const tas = tasTangan(); scene.add(tas);
  const kucingKecil = kucing(); scene.add(kucingKecil);
  const cincin = cincinKotak(); scene.add(cincin);

  /** Nadia menyeberang pelan: lihat kiri-kanan, tas tangan kiri
   * terpegang pas (tali di genggaman), bunga tangan kanan. */
  const nadiaMenyeberang = (u: number, t: number, dur: number, z0 = -2.3, z1 = 0.1, extra: Partial<Pose> = {}) => {
    const pos = gerakKe(nadia, 0.6, z0, 0.6, z1, u, t, dur, {
      mouth: "smile", alis: "senang",
      head: [0.02 + Math.sin(t * 2.3) * 0.02, Math.sin(t * 0.95) * 0.52 + Math.sin(t * 2.1) * 0.05, Math.sin(t * 0.95 + 1.2) * 0.04], // menoleh kiri-kanan natural
      l: [0.46, -0.08, 0.14], r: [-0.4, 0.16, 0.3], // tas kiri, bunga kanan terpegang
      ...extra,
    });
    tas.visible = true;
    tas.position.set(pos.x + 0.52, 0.78, pos.z + 0.1); tas.rotation.set(0, 0.2, 0.08);
    bunga.visible = true;
    bunga.position.set(pos.x - 0.46, 1.12, pos.z + 0.34); bunga.rotation.set(0.35, 0, -0.2);
    return pos;
  };
  /** Nadia terbaring rapi di jalanan + Roy berlutut menopang:
   * tangan kiri Roy di permukaan punggung Nadia, tangan kanan
   * mengangkat/menopang kepala Nadia ke pangkuan — target IK
   * dihitung dari titik kontak permukaan, terpegang pas. */
  const adeganJalanan = (t: number, mataTertutup: number, bicaraNadia: boolean, bicaraRoy: boolean) => {
    const isak = 0.5 - 0.5 * Math.cos(t * 4.6); // isak halus, tidak patah
    // Nadia miring ditopang: badan rebah, kepala terangkat jelas
    // dari jalanan di pangkuan Roy (kepala ~y0,78).
    P0(nadia, 0.72, 0.05, 0.18, {
      p: [0.72, 0.04, 0.05], rx: -0.48, hipY: 0.4, lean: -0.18,
      lf: [0.16, 0.06, 0.78], rf: [-0.16, 0.06, 0.72],
      l: [0.4, 0.02, 0.42], r: [-0.38, 0.1, 0.36],
      mouth: bicaraNadia ? "open" : "flat", talk: bicaraNadia ? 0.7 : 0,
      ekspresi: mataTertutup > 0.7 ? "tidur" : "menangis",
      alis: "sedih", hidung: "kerut", emosi: "sedihDalam",
      tear: true, lids: 0.25 + mataTertutup * 0.75,
      head: [0.28, -0.3, 0.24],
    }, t);
    // Roy berlutut di samping, badan condong ke Nadia.
    P0(roy, -0.28, 0.62, 1.12, {
      p: [-0.28 + Math.sin(t * 9) * 0.005, isak * 0.018, 0.62], hipY: 0.48, lean: 0.3,
      lf: [0.2, 0.06, -0.42], rf: [-0.22, 0.06, 0.3], // berlutut satu kaki
      // tangan KANAN mengangkat kepala Nadia: telapak DI BAWAH
      // sisi kepala Nadia, menempel permukaan, tidak masuk
      // kepala dan tidak melayang (anti-tembus).
      r: [-0.02, 0.58 + isak * 0.012, 0.5],
      // tangan KIRI menopang punggung Nadia: telapak menempel
      // permukaan punggung/bahu Nadia dari samping.
      l: [0.5, 0.3 + isak * 0.012, 0.48],
      mouth: bicaraRoy ? "open" : "o", talk: bicaraRoy ? 0.8 : 0,
      alis: "sedih", hidung: "kerut", emosi: "takutDitinggal",
      tear: true, lids: 0.4,
      head: [0.42 + isak * 0.06, 0.28, 0.06],
    }, t);
    // bunga + tas jatuh di jalanan dekat mereka (aman, rapi)
    bunga.visible = true; bunga.position.set(1.62, 0.16, 0.95); bunga.rotation.set(1.35, 0.4, 0.2);
    tas.visible = true; tas.position.set(1.72, 0.2, -0.42); tas.rotation.set(0.2, 0.7, 1.25);
  };
  /** Roy di kursi masa depan tertunduk menangis -> tekad bangkit. */
  const royKursiNangis = (t: number, tekad: number, bicara: boolean) => {
    const isak = (0.5 - 0.5 * Math.cos(t * 4.4)) * (1 - tekad * 0.7); // bahu bergetar halus
    P0(roy, -1.25, -0.72, 0.12, {
      p: [-1.25 + Math.sin(t * 8) * 0.006, 0.34 + isak * 0.026, -0.72], hipY: 0.52,
      // kaki menapak pijakan tingkat alas kursi (atas tier y0,60),
      // tidak masuk alas (anti-tembus karakter-objek)
      lf: [0.19, 0.29, 0.44], rf: [-0.19, 0.29, 0.44],
      lean: lerp(0.42, 0.08, tekad),
      l: [0.42, lerp(-0.05, 0.34, tekad), 0.34], // tangan ke tombol reset saat tekad
      r: [-0.42, lerp(-0.05, 0.2, tekad), 0.3],
      mouth: bicara ? "open" : "flat", talk: bicara ? 0.8 : 0,
      ekspresi: tekad > 0.6 ? "tekad" : "menangis",
      alis: tekad > 0.6 ? "marah" : "sedih", hidung: "kerut",
      emosi: "takutDitinggal", tear: tekad < 0.8, lids: lerp(0.55, 0.15, tekad),
      head: [lerp(0.52, -0.05, tekad) + isak * 0.07, Math.sin(t * 0.7) * 0.05, 0.07],
    }, t);
  };
  const wargaDiam = (t: number, dekat: number) => {
    // warga mendekat membantu lalu diam haru, jarak aman antar warga
    const k = smooth(clamp(dekat));
    P0(sinta, lerp(3.6, 2.45, k), lerp(2.5, 1.35, k), -0.9, { mouth: "o", alis: "sedih", emosi: "sedihDalam", tear: k > 0.7, l: [0.34, 0.3, 0.3], r: [-0.34, 0.3, 0.3], head: [0.24, -0.2, 0] }, t);
    P0(bimo, lerp(-3.9, -2.3, k), lerp(2.6, 1.5, k), 0.95, { mouth: "flat", alis: "sedih", head: [0.26, 0.2, 0] }, t);
    P0(nenek, lerp(4.6, 3.7, k), lerp(2.7, 2.0, k), -1.05, { mouth: "flat", alis: "sedih", emosi: "sedihDalam", l: [0.3, 0.34, 0.28], r: [-0.3, 0.34, 0.28], head: [0.3, -0.15, 0] }, t);
  };

  // ===== KAMERA terarah penuh pembicara/emosi, wajah utuh =====
  interface Shot { t0: number; t1: number; x: number; hy: number; z: number; vh: [number, number]; yaw: number; low?: number; siapa: string }
  const K = 1.99;
  const SHOTS: Shot[] = [
    { t0: 0, t1: 1.4, x: 0.2, hy: 1.8, z: 0.6, vh: [5.6, 5.0], yaw: 0.1, siapa: "wide hook zebra+motor jauh" },
    { t0: 1.4, t1: 3.2, x: -2.3, hy: K, z: 2.3, vh: [2.55, 2.32], yaw: 0.3, siapa: "roy teriak jangan menyeberang" },
    { t0: 3.2, t1: 6.2, x: 0.6, hy: K, z: -1.5, vh: [2.55, 2.38], yaw: -0.15, siapa: "nadia menyeberang pelan bicara" },
    { t0: 6.2, t1: 9.4, x: -2.3, hy: K, z: 2.3, vh: [2.5, 2.3], yaw: 0.3, siapa: "roy tiga puluh detik pegang tanganku" },
    { t0: 9.4, t1: 10.6, x: 0.6, hy: 1.8, z: -0.4, vh: [4.6, 4.2], yaw: 0.05, siapa: "motor ngebut makin dekat" },
    { t0: 10.6, t1: 12.0, x: -1.7, hy: K, z: 1.9, vh: [2.45, 2.22], yaw: 0.45, siapa: "roy TERIAK nadia jangan tangan meraih" },
    { t0: 12.0, t1: 13.4, x: 0.35, hy: 1.15, z: 0.25, vh: [3.7, 3.4], yaw: 0.4, low: 0.25, siapa: "nadia terbaring roy berlutut menopang" },
    { t0: 13.4, t1: 16.8, x: 0.55, hy: 1.12, z: 0.1, vh: [3.3, 2.95], yaw: 0.3, low: 0.3, siapa: "low angle wajah nadia tolong aku mata tertutup" },
    { t0: 16.8, t1: 20, x: -0.12, hy: 1.45, z: 0.58, vh: [2.55, 2.28], yaw: 0.85, low: 0.2, siapa: "roy menangis bangun jangan tinggalkan" },
    { t0: 20, t1: 23, x: -1.25, hy: 1.62, z: -0.72, vh: [2.6, 2.3], yaw: 0.15, siapa: "kursi masa depan tertunduk menangis" },
    { t0: 23, t1: 26.2, x: -1.25, hy: 1.68, z: -0.72, vh: [2.5, 2.32], yaw: 0.12, siapa: "roy sekali lagi tekad bangkit" },
    { t0: 26.2, t1: 28, x: -0.7, hy: 1.7, z: -0.9, vh: [4.8, 4.4], yaw: 0, siapa: "wide kursi reset jam 00:30" },
    { t0: 28, t1: 30.5, x: -0.4, hy: 1.85, z: 1.6, vh: [4.4, 4.0], yaw: 0.15, siapa: "gagal2 roy pegang tangan nadia" },
    { t0: 30.5, t1: 33.2, x: -0.9, hy: K, z: 1.7, vh: [2.55, 2.34], yaw: 0.35, siapa: "roy berhenti percaya sama aku" },
    { t0: 33.2, t1: 36.4, x: 0.6, hy: K, z: 0.2, vh: [2.55, 2.38], yaw: -0.2, siapa: "nadia kenapa menangis lepas menyeberang" },
    { t0: 36.4, t1: 39.6, x: -1.8, hy: K, z: 0.4, vh: [2.55, 2.34], yaw: 0.5, siapa: "roy tahan motor kehilangan dua kali" },
    { t0: 39.6, t1: 42, x: 0.35, hy: 1.15, z: 0.25, vh: [3.7, 3.4], yaw: 0.4, low: 0.25, siapa: "motor lain lolos nadia terbaring lagi" },
    { t0: 42, t1: 47, x: -1.25, hy: 1.6, z: -0.72, vh: [2.55, 2.26], yaw: 0.18, siapa: "kursi terdalam menangis tertunduk" },
    { t0: 47, t1: 50, x: 0.6, hy: 1.5, z: -0.6, vh: [4.2, 3.9], yaw: 0.1, siapa: "detail bunga jatuh kucing pengemudi ngantuk" },
    { t0: 50, t1: 54, x: -1.25, hy: 1.68, z: -0.72, vh: [2.5, 2.3], yaw: 0.12, siapa: "roy tekad bangkit percobaan ketiga" },
    { t0: 54, t1: 57.5, x: 1.9, hy: 1.85, z: 2.2, vh: [4.4, 4.0], yaw: -0.2, siapa: "teleport trotoar ambil bunga kucing aman" },
    { t0: 57.5, t1: 60.5, x: 1.55, hy: K, z: 2.1, vh: [3.6, 3.35], yaw: -0.25, siapa: "roy tahan nadia trotoar alihkan bunga" },
    { t0: 60.5, t1: 62.5, x: 0.9, hy: 1.8, z: 1.2, vh: [4.6, 4.3], yaw: 0.1, siapa: "motor ngebut lewat depan mereka" },
    { t0: 62.5, t1: 66, x: 0.75, hy: K, z: 2.15, vh: [2.55, 2.34], yaw: -0.1, siapa: "nadia kamu menyelamatkanku" },
    { t0: 66, t1: 69, x: 2.28, hy: K, z: 2.05, vh: [2.55, 2.3], yaw: -0.35, siapa: "roy kali ini tidak terlambat" },
    { t0: 69, t1: 73, x: 1.45, hy: 1.9, z: 2.1, vh: [3.7, 3.45], yaw: -0.15, siapa: "peluk haru menangis lega cincin" },
    { t0: 73, t1: 76.5, x: 0.75, hy: K, z: 2.15, vh: [2.5, 2.3], yaw: -0.08, siapa: "zoom wajah nadia malu merona" },
    { t0: 76.5, t1: 79.5, x: 2.1, hy: K, z: 2.05, vh: [2.5, 2.3], yaw: -0.32, siapa: "zoom wajah roy haru" },
    { t0: 79.5, t1: 83, x: -0.15, hy: 1.66, z: -0.72, vh: [2.55, 2.36], yaw: -0.12, siapa: "nadia kita pulang ke rumah kursi berdua" },
    { t0: 83, t1: 86.5, x: -1.25, hy: 1.66, z: -0.72, vh: [2.55, 2.34], yaw: 0.14, siapa: "roy pegang tanganku pulang berdua" },
    { t0: 86.5, t1: 89.5, x: -0.7, hy: 1.7, z: -0.9, vh: [4.6, 4.3], yaw: 0, siapa: "perpindahan waktu sampai rumah hangat" },
    { t0: 89.5, t1: 92.01, x: -0.15, hy: 1.7, z: -0.6, vh: [3.4, 3.2], yaw: -0.1, siapa: "peluk haru rumah CTA komentar" },
  ];

  // state kamera berpegas (persisten antar frame dalam satu shot)
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShotT0 = -1, camLastT = -1;
  const update = (t: number) => {
    const diMasaDepan = (t >= 20 && t < 28) || (t >= 42 && t < 54) || t >= 79.5;
    jalanan.visible = !diMasaDepan;
    masaDepan.visible = diMasaDepan;
    scene.background = new THREE.Color(diMasaDepan ? "#cfe4f2" : "#bfe0f2");
    all.forEach((a) => { a.c.root.visible = false; a.c.root.scale.setScalar(1); });
    motor1.scooter.root.visible = false; motor2.scooter.root.visible = false;
    bunga.visible = false; tas.visible = false; kucingKecil.visible = false; cincin.visible = false;
    fxMesin.group.visible = !diMasaDepan;
    fxMesin.update(clamp((t % 14) / 14), t);
    fxPindah.group.visible = diMasaDepan;
    fxPindah.update(clamp(((t - 79.5) % 12) / 12), t);
    fxTeleport.group.visible = false;
    ringKursi.rotation.z = t * 0.35;

    if (t < 12) { // ===== GAGAL 1: terlambat, hanya teriak =====
      // Roy muncul dari mesin waktu di trotoar
      if (t < 9.4) talk(roy, -2.3, 2.3, 0.55, t, {
        ekspresi: "gugupBerkeringat", alis: "kaget", hidung: "kembang",
        l: [0.62, 0.55, 0.35], r: [-0.3, 0.2, 0.3],
      });
      else P0(roy, -1.7, 1.9, 0.8, { // teriak jangan, tangan meraih ke Nadia
        ekspresi: "kaget", mouth: "open", alis: "kaget", hidung: "kembang", lean: 0.3,
        l: [0.55, 0.62, 0.55], r: [-0.2, 0.45, 0.6], head: [-0.08, 0.3, 0],
      }, t);
      nadiaMenyeberang(t, t, 11.5, -2.3, 0.05, t >= 3.2 && t < 6.0 ? { talk: 1, mouth: "open", head: [0, -0.5, 0] } : {});
      // motor ngebut dari jauh makin dekat, klakson+rem di akhir
      const mx = lerp(-13, -0.95, Math.pow(clamp(t / 11.7), 1.6)); // berhenti sebelum Nadia, tidak tembus
      taruhMotor(motor1, mx, -0.35, 1, mx + 13, clamp(t / 10), t, { ekspresi: "galak", alis: "marah" });
      P0(sinta, 3.6, 2.5, -0.7, { mouth: "smile" }, t);
      P0(nenek, 5.15, 2.7, -0.8, { mouth: "smile" }, t);
    } else if (t < 20) { // ===== jalanan: tolong aku, mata tertutup =====
      const mata = clamp((t - 15.2) / 2.2);
      adeganJalanan(t, mata, t >= 13.4 && t < 16.0, t >= 17.0 && t < 20);
      wargaDiam(t, (t - 12.5) / 3.5);
      taruhMotor(motor1, 2.6, -0.35, 1, 15.6, 0, t, { ekspresi: "kaget", alis: "kaget", head: [0.3, -0.5, 0] });
    } else if (t < 28) { // ===== reset kursi masa depan =====
      const tekad = clamp((t - 24.8) / 2.2);
      royKursiNangis(t, tekad, t >= 23 && t < 26.1);
    } else if (t < 42) { // ===== GAGAL 2: pegang lepas + tahan motor =====
      if (t < 33.2) {
        // Roy pegang tangan Nadia di trotoar, Nadia lepas menyeberang
        const lepas = clamp((t - 31.5) / 1.6);
        talk(roy, -0.98, 1.72, 0.7, t, {
          ekspresi: "gugupBerkeringat", alis: "kaget", tear: t > 30.5,
          l: [0.58, 0.22, 0.42], r: [-0.42, 0.1, 0.2],
        });
        if (lepas < 1) {
          P0(nadia, lerp(0.35, 0.6, lepas), lerp(1.55, 0.7, lepas), -0.6, {
            mouth: "o", alis: "kaget", head: [0, -0.55, 0],
            l: [0.46, -0.08, 0.14], r: [-0.52, 0.2, 0.3], // tangan kanan masih terpegang Roy lalu lepas
          }, t);
          tas.visible = true; tas.position.set(lerp(0.35, 0.6, lepas) + 0.52, 0.78, lerp(1.55, 0.7, lepas) + 0.1);
          bunga.visible = true; bunga.position.set(lerp(0.35, 0.6, lepas) - 0.58, 1.15, lerp(1.55, 0.7, lepas) + 0.32);
        } else nadiaMenyeberang(t - 33.2, t, 6.5, 0.7, -0.15);
      } else if (t < 39.6) {
        // Nadia menyeberang pelan, Roy tahan motor pertama
        nadiaMenyeberang(t - 33.2, t, 6.5, 0.7, -0.15, t >= 34.5 && t < 36.4 ? { talk: 1, mouth: "open", head: [0, -0.55, 0], alis: "sedih" } : {});
        P0(roy, -1.8, 0.4, 1.25, {
          mouth: t >= 37.8 ? "open" : "o", talk: t >= 37.8 && t < 41.1 ? 1 : 0,
          ekspresi: "menangis", alis: "sedih", hidung: "kerut", tear: true, lean: 0.18,
          l: [0.6, 0.72, 0.3], r: [-0.6, 0.72, 0.3], head: [0.1, 0.45, 0], // dua tangan tahan motor
        }, t);
        taruhMotor(motor1, -3.6, -0.35, 1, 9, 0.05, t, { ekspresi: "kaget", alis: "kaget" });
        // motor lain lolos dari arah berlawanan
        const mx2 = lerp(12, 1.75, Math.pow(clamp((t - 36.8) / 2.9), 1.5)); // lewat samping Nadia, tidak tembus badan
        if (t > 36.8) taruhMotor(motor2, mx2, 0.62, -1, 12 - mx2, 1, t, { ekspresi: "galak", alis: "marah" });
      } else {
        adeganJalanan(t, clamp((t - 40.6) / 1.2), false, false);
        wargaDiam(t, 0.8);
        taruhMotor(motor2, -1.9, 0.62, -1, 13.9, 0, t, { ekspresi: "kaget", alis: "kaget", head: [0.3, 0.5, 0] });
      }
    } else if (t < 54) { // ===== kursi terdalam + detail + tekad =====
      if (t < 47) royKursiNangis(t, 0, false);
      else if (t < 50) {
        // insert detail: bunga jatuh, kucing menyeberang, Nadia berhenti
        jalanan.visible = true; masaDepan.visible = false;
        P0(nadia, 0.6, -0.55, 0.1, {
          mouth: "o", alis: "kaget", lean: 0.42, hipY: 0.72,
          l: [0.46, -0.08, 0.14], r: [-0.3, -0.42, 0.5], head: [0.5, 0, 0], // membungkuk ambil bunga
        }, t);
        bunga.visible = true; bunga.position.set(0.25, 0.16, 0.05); bunga.rotation.set(1.35, 0.4, 0.2);
        tas.visible = true; tas.position.set(1.12, 0.78, -0.45);
        kucingKecil.visible = true;
        kucingKecil.position.set(lerp(-1.6, 1.9, clamp((t - 47) / 3)), 0, 0.45);
        kucingKecil.rotation.y = Math.PI / 2 - Math.PI / 2;
        taruhMotor(motor1, -5.2, -0.35, 1, 7.8, 0.35, t, { ekspresi: "tidur", lids: 0.8, head: [0.42, 0, 0.12] }); // pengemudi ngantuk
        P0(roy, -2.3, 2.3, 0.55, { mouth: "flat", alis: "sedih", emosi: "sedihDalam", tear: true, head: [0.3, 0.2, 0] }, t);
      } else royKursiNangis(t, clamp((t - 50.8) / 2.4), false);
    } else if (t < 79.5) { // ===== BERHASIL 3: tahan di trotoar =====
      if (t < 57.5) {
        // teleport lembut ke trotoar tujuan, ambil bunga, kucing aman
        fxTeleport.group.visible = t < 55.6;
        fxTeleport.group.position.set(2.15, 0, 2.05);
        fxTeleport.update(clamp((t - 54) / 1.8), t);
        P0(roy, 2.15, 2.05, -0.5, {
          ekspresi: "tekad", alis: "marah", lean: t < 55.8 ? 0.4 : 0.05, hipY: t < 55.8 ? 0.7 : 0.9,
          l: [0.44, t < 55.8 ? -0.4 : 0.14, 0.4], r: [-0.44, 0.05, 0.15], head: [t < 55.8 ? 0.45 : 0, -0.2, 0],
        }, t);
        bunga.visible = true; bunga.position.set(1.68, t < 55.8 ? 0.18 : 1.18, 2.42); bunga.rotation.set(t < 55.8 ? 1.3 : 0.3, 0, -0.2);
        kucingKecil.visible = true; kucingKecil.position.set(2.85, 0, 2.75); kucingKecil.rotation.y = -0.6;
        nadiaMenyeberang(t - 54, t, 9, -2.3, 1.35);
      } else if (t < 62.5) {
        // Roy tahan Nadia DI TROTOAR: tangan terpegang pas di lengan
        // Nadia + alihkan perhatian dengan bunga. Nadia tidak turun.
        P0(roy, 2.28, 2.08, -0.85, {
          ekspresi: "gugupBerkeringat", alis: "kaget", hidung: "kembang", lean: 0.1,
          l: [0.6, 0.28, 0.4], // tangan kiri terpegang pas di lengan Nadia
          r: [-0.4, 0.18, 0.44], // tangan kanan sodorkan bunga rendah, jauh dari wajah
          head: [0, -0.35, 0],
        }, t);
        P0(nadia, 0.88, 1.92, 0.75, {
          mouth: "o", alis: "kaget", ekspresi: "kaget",
          l: [0.46, -0.08, 0.14], r: [-0.48, 0.24, 0.3], head: [0, 0.5, 0],
        }, t);
        tas.visible = true; tas.position.set(1.36, 0.66, 1.7); tas.rotation.set(0, 0.4, 0.06); // tergantung di tangan kiri Nadia
        bunga.visible = true; bunga.position.set(1.72, 1.02, 2.52); bunga.rotation.set(0.3, 0, -0.25);
        kucingKecil.visible = true; kucingKecil.position.set(2.85, 0, 2.75);
        const mx = lerp(-13, 7.5, Math.pow(clamp((t - 57.5) / 5.2), 1.35));
        taruhMotor(motor1, mx, -0.35, 1, mx + 13, 1, t, { ekspresi: "galak", alis: "marah" });
      } else {
        // Nadia selamat di trotoar, motor berhenti jauh, peluk haru
        if (t < 69) {
          talk(nadia, 0.88, 1.92, 0.55, t, { ekspresi: "jatuhCinta", alis: "senang", tear: true, l: [0.5, 0.42, 0.36], r: [-0.42, 0.2, 0.3] });
          if (t >= 66) talk(roy, 2.28, 2.08, -0.65, t, { ekspresi: "menangis", alis: "sedih", hidung: "kerut", tear: true, l: [0.52, 0.3, 0.38], r: [-0.44, 0.14, 0.3] });
          else P0(roy, 2.28, 2.08, -0.65, { ekspresi: "menangis", mouth: "o", alis: "sedih", tear: true, l: [0.52, 0.3, 0.38], r: [-0.44, 0.14, 0.3] }, t);
        } else {
          // peluk haru menangis lega, cincin muncul, warga sorak
          // peluk haru anti-tembus: jarak pusat 1,24 m + stagger
          // kedalaman, kepala bersebelahan tidak saling masuk,
          // tangan menempel permukaan bahu/punggung lawan.
          P0(roy, 2.02, 2.24, -0.95, {
            ekspresi: "menangis", mouth: "grin", alis: "senang", tear: true, lean: 0.09,
            l: [0.54, 0.36, 0.4], r: [-0.3, 0.28, 0.42], head: [0.16, -0.34, 0.1],
          }, t);
          P0(nadia, 0.9, 1.86, 0.85, {
            ekspresi: t < 73 ? "jatuhCinta" : "maluMerona", mouth: "grin", alis: "senang", tear: t < 74, lean: 0.08,
            l: [0.5, 0.38, 0.4], r: [-0.32, 0.3, 0.42], head: [0.12, 0.36, -0.08],
          }, t);
          cincin.visible = true; cincin.position.set(1.46, 0.92, 2.72); cincin.rotation.y = 0.4; // di depan, tidak masuk badan
          cheer(sinta, 3.6, 2.5, -0.7, t, 1);
          cheer(bimo, -2.6, 2.4, 0.7, t, 2);
          P0(nenek, 5.15, 2.7, -0.85, { mouth: "grin", alis: "senang", l: [0.5, 0.6, 0.2], r: [-0.5, 0.6, 0.2] }, t);
        }
        bunga.visible = true; bunga.position.set(0.38, 1.1, 2.42); bunga.rotation.set(0.3, 0, 0.25);
        tas.visible = true; tas.position.set(1.36, 0.66, 1.66); tas.rotation.set(0, 0.4, 0.06);
        kucingKecil.visible = true; kucingKecil.position.set(2.85, 0, 2.75);
        taruhMotor(motor1, 5.6, -0.35, 1, 18.6, 0, t, { ekspresi: "sedih", alis: "sedih", head: [0.38, -0.4, 0] });
      }
    } else { // ===== pulang berdua kursi mesin waktu =====
      // duduk berdua, pegangan tangan terpegang pas di tengah jok
      const isak = (0.5 - 0.5 * Math.cos(t * 4.2)) * clamp((92 - t) / 6);
      P0(roy, -1.35, -0.72, 0.18, {
        p: [-1.35, 0.34, -0.72], hipY: 0.52,
        lf: [0.19, 0.29, 0.44], rf: [-0.19, 0.29, 0.44], // kaki di pijakan alas, tidak tembus
        mouth: t >= 83 && t < 86.2 ? "open" : "grin", talk: t >= 83 && t < 86.2 ? 0.9 : 0,
        ekspresi: "menangis", alis: "senang", hidung: "kerut", tear: t < 88, lean: 0.1,
        l: [0.58, 0.24 + isak * 0.012, 0.4], // tangan kiri terpegang tangan Nadia
        r: [-0.44, 0.02, 0.3], head: [0.12, 0.42, 0.05],
      }, t);
      P0(nadia, -0.05, -0.72, -0.15, {
        p: [-0.05, 0.34, -0.72], hipY: 0.52,
        lf: [0.19, 0.29, 0.44], rf: [-0.19, 0.29, 0.44], // kaki di pijakan alas, tidak tembus
        mouth: (t >= 79.5 && t < 81.1) || t >= 87.5 ? "open" : "grin",
        talk: (t >= 79.5 && t < 81.1) || t >= 87.5 ? 0.9 : 0,
        ekspresi: t >= 87.5 ? "tertawa" : "jatuhCinta", alis: "senang", tear: t < 87, lean: 0.1,
        l: [0.44, 0.02, 0.3],
        r: [-0.58, 0.24 + isak * 0.012, 0.4], // tangan kanan terpegang tangan Roy
        head: [0.1, -0.42, -0.05],
      }, t);
      bunga.visible = true; bunga.position.set(0.55, 1.0, -0.25); bunga.rotation.set(0.3, 0, -0.3);
      cincin.visible = t > 86.5; cincin.position.set(-0.7, 1.02, 0.15);
    }

    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    const vh = lerp(shot.vh[0], shot.vh[1], ease);
    const lookT = new THREE.Vector3(shot.x, shot.hy - 0.18 * vh, shot.z);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(
      lookT.x + Math.sin(shot.yaw) * jarak + Math.sin(t * 0.6) * 0.012,
      lookT.y + (shot.low ? -shot.low : 0.1) + Math.sin(t * 0.8) * 0.008,
      lookT.z + Math.cos(shot.yaw) * jarak,
    );
    // KAMERA FOLLOW BERPEGAS (prinsip motion nine 2026-12-31):
    // kamera mengikuti subjek dengan lag pegas lembut + overshoot
    // kecil lalu settle, bukan terkunci kaku; potong shot dracin
    // tetap snap ke framing baru, di dalam shot dunia/subjek
    // berkesinambungan. Zoom berani wajah pembicara utuh tetap.
    if (camShotT0 !== shot.t0 || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0);
      camShotT0 = shot.t0;
    } else {
      const dt = Math.max(0.001, t - camLastT);
      const springV = (cur: THREE.Vector3, vel: THREE.Vector3, tgt: THREE.Vector3, k: number, zeta: number) => {
        const c = 2 * zeta * Math.sqrt(k), sub = 3, h = dt / sub;
        for (let i = 0; i < sub; i++) {
          vel.addScaledVector(tgt.clone().sub(cur), k * h).addScaledVector(vel, -c * h);
          cur.addScaledVector(vel, h);
        }
      };
      springV(camPos, camVelP, posT, 30, 0.86);
      springV(camLook, camVelL, lookT, 42, 0.88);
    }
    camLastT = t;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    // potong putih lembut aman saat tabrakan (tidak silau, maks 0,5)
    const fadePutih = (t0: number) => {
      const u = (time - t0) / 0.9;
      return u >= 0 && u <= 1 ? Math.sin(u * Math.PI) * 0.5 : 0;
    };
    const fp = Math.max(fadePutih(11.55), fadePutih(39.3));
    if (fp > 0) { c.fillStyle = `rgba(238,246,252,${fp})`; c.fillRect(0, 0, W, H); }
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.3, W / 2, H * 0.5, H * 0.8);
    vg.addColorStop(0, "rgba(255,244,220,0.06)");
    vg.addColorStop(1, "rgba(20,45,85,0.16)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);

    // ===== HUD JAM DIGITAL TRANSPARAN BESAR ala dracin =====
    // Layar transparan melayang di atas, angka berubah tiap detik,
    // ring berputar + arc progres, pulse lembut detik kritis,
    // reset kembali 00:30, berhenti 00:01 lalu hilang lembut
    // saat pulang. Tidak menutup wajah/subtitle, tidak silau.
    const sisa = sisaJam(time);
    const hudAlpha = time > 86.5 ? Math.max(0, 1 - (time - 86.5) / 2.5) : 1;
    if (hudAlpha > 0.02) {
      const kritis = sisa <= 5.5 && sisa > 1.05;
      const pulse = kritis ? 1 + Math.sin(time * 9) * 0.035 : 1 + Math.sin(time * 2.2) * 0.008;
      const pw = 332 * pulse, ph = 132 * pulse;
      const px = W / 2 - pw / 2, py = 34;
      c.save();
      c.globalAlpha = hudAlpha;
      // panel kaca transparan
      c.beginPath();
      c.roundRect(px, py, pw, ph, 30);
      c.fillStyle = "rgba(12,42,72,0.34)"; c.fill();
      c.lineWidth = 2.5; c.strokeStyle = kritis ? "rgba(255,190,170,0.85)" : "rgba(150,220,245,0.8)"; c.stroke();
      // garis scan bergerak
      const scanY = py + ((time * 46) % ph);
      c.beginPath(); c.roundRect(px, py, pw, ph, 30); c.clip();
      c.fillStyle = "rgba(170,230,250,0.10)"; c.fillRect(px, scanY, pw, 16);
      c.restore();
      c.save();
      c.globalAlpha = hudAlpha;
      // ring berputar kiri + arc progres sisa waktu
      const cx = px + 70, cy = py + ph / 2, rr = 42;
      c.lineWidth = 7; c.strokeStyle = "rgba(150,220,245,0.35)";
      c.beginPath(); c.arc(cx, cy, rr, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = kritis ? "rgba(255,170,150,0.95)" : "rgba(120,225,250,0.95)";
      c.lineCap = "round";
      c.beginPath(); c.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + (sisa / 30) * Math.PI * 2); c.stroke();
      // titik ring berputar
      for (let i = 0; i < 3; i++) {
        const a = time * 2.6 + (i * Math.PI * 2) / 3;
        c.fillStyle = "rgba(200,245,255,0.9)";
        c.beginPath(); c.arc(cx + Math.cos(a) * (rr + 13), cy + Math.sin(a) * (rr + 13), 5, 0, Math.PI * 2); c.fill();
      }
      // angka digital besar
      const det = Math.ceil(sisa);
      const teks = `00:${String(det).padStart(2, "0")}`;
      c.font = "800 80px 'Courier New', monospace";
      c.textAlign = "center"; c.textBaseline = "middle";
      c.shadowColor = kritis ? "rgba(255,150,130,0.65)" : "rgba(90,200,245,0.65)";
      c.shadowBlur = 16;
      c.fillStyle = kritis ? "rgba(255,225,215,0.97)" : "rgba(225,248,255,0.97)";
      c.fillText(teks, px + pw / 2 + 58, cy + 4);
      c.shadowBlur = 0;
      c.font = "700 25px Arial, sans-serif";
      c.fillStyle = "rgba(200,238,250,0.85)";
      c.fillText(sisa <= 1.05 && time > 61 ? "BERHENTI" : "WAKTU", px + pw / 2 + 58, py + ph - 24);
      c.restore();
    }

    // watermark kecil Dunia Bloxe di tengah, semi transparan
    c.save();
    c.font = "700 26px Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(10,25,55,0.5)"; c.shadowBlur = 5; c.shadowOffsetY = 1;
    c.fillStyle = "rgba(255,255,255,0.38)";
    c.fillText("Dunia Bloxe", W / 2, H / 2);
    c.restore();

    // subtitle karaoke saja, kata aktif kuning
    const line = MW_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
    if (!line) return;
    const words = line.text.split(" ");
    const size = 41;
    c.font = `800 ${size}px Arial, sans-serif`;
    c.textAlign = "left"; c.textBaseline = "middle";
    const maxW = W * 0.88, spaceW = c.measureText(" ").width;
    const lines: string[][] = [[]]; let lineW = 0;
    for (const w of words) {
      const ww = c.measureText(w).width;
      if (lineW + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lineW = 0; }
      lines[lines.length - 1].push(w); lineW += ww + spaceW;
    }
    const active = Math.floor(clamp((time - line.start) / line.dur) * words.length);
    const y0 = H - (lines.length * size * 1.3 + 56);
    let idx = 0;
    lines.forEach((ln, li) => {
      const totalW = ln.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (ln.length - 1);
      let x = (W - totalW) / 2;
      const y = y0 + li * size * 1.3;
      for (const w of ln) {
        const ww = c.measureText(w).width;
        c.lineWidth = 8; c.lineJoin = "round"; c.strokeStyle = "rgba(0,0,0,.88)";
        c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff";
        c.fillText(w, x, y);
        x += ww + spaceW; idx++;
      }
    });
  };

  // audit jarak aman adegan kunci (throw bila tembus)
  validasiJarakAmanAdegan("hook zebra",
    [{ nama: "roy", x: -2.3, z: 2.3 }, { nama: "nadia", x: 0.6, z: -1.2 }, { nama: "sinta", x: 3.6, z: 2.5 }, { nama: "nenek", x: 5.15, z: 2.7 }],
    [{ nama: "kafe", x: 0.6, z: -6.4, lebar: 13, dalam: 0.6 }, { nama: "kapsul mesin waktu", x: -3.6, z: 2.7, lebar: 1.4, dalam: 1.4 }]);
  validasiJarakAmanAdegan("jalanan menopang",
    [{ nama: "roy", x: -0.18, z: 0.66 }, { nama: "nadia", x: 0.62, z: 0.18 }, { nama: "sinta", x: 2.45, z: 1.35 }, { nama: "bimo", x: -2.3, z: 1.5 }, { nama: "nenek", x: 3.7, z: 2.0 }],
    [{ nama: "motor berhenti", x: 2.6, z: -0.35, lebar: 2.3, dalam: 0.7 }],
    [{ a: "roy", b: "nadia", min: 0.55, alasan: "Roy berlutut menopang punggung+mengangkat kepala Nadia terpegang pas" }]);
  validasiJarakAmanAdegan("tahan trotoar berhasil",
    [{ nama: "roy", x: 2.28, z: 2.08 }, { nama: "nadia", x: 0.88, z: 1.92 }],
    [{ nama: "kafe", x: 0.6, z: -6.4, lebar: 13, dalam: 0.6 }]);
  validasiJarakAmanAdegan("kursi berdua pulang",
    [{ nama: "roy", x: -1.35, z: -0.72 }, { nama: "nadia", x: -0.05, z: -0.72 }],
    [{ nama: "kursi mesin waktu", x: -0.7, z: -0.9, lebar: 3.0, dalam: 1.6 }, { nama: "sofa rumah", x: 4.4, z: -3.1, lebar: 3.45, dalam: 0.9 }],
    [
      { a: "roy", b: "nadia", min: 1.15, alasan: "duduk berdua pegangan tangan terpegang pas" },
      { a: "roy", b: "kursi mesin waktu", alasan: "Roy duduk di kursi mesin waktu" },
      { a: "nadia", b: "kursi mesin waktu", alasan: "Nadia duduk di kursi mesin waktu" },
    ]);
  validasiJarakAmanAdegan("gagal2 pegang tangan trotoar",
    [{ nama: "roy", x: -0.98, z: 1.72 }, { nama: "nadia", x: 0.35, z: 1.55 }, { nama: "motor tahan", x: -3.6, z: -0.35 }],
    [{ nama: "kafe", x: 0.6, z: -6.4, lebar: 13, dalam: 0.6 }]);
  validasiJarakAmanAdegan("peluk haru trotoar",
    [{ nama: "roy", x: 2.02, z: 2.24 }, { nama: "nadia", x: 0.9, z: 1.86 }, { nama: "sinta", x: 3.6, z: 2.5 }, { nama: "bimo", x: -2.6, z: 2.4 }, { nama: "nenek", x: 5.15, z: 2.7 }],
    [{ nama: "motor berhenti jauh", x: 5.6, z: -0.35, lebar: 2.3, dalam: 0.7 }, { nama: "kafe", x: 0.6, z: -6.4, lebar: 13, dalam: 0.6 }],
    [{ a: "roy", b: "nadia", min: 1.12, alasan: "peluk haru tangan di permukaan bahu/punggung, kepala stagger tidak saling masuk" }]);
  validasiJarakAmanAdegan("kursi roy sendiri reset",
    [{ nama: "roy", x: -1.25, z: -0.72 }],
    [{ nama: "kursi mesin waktu", x: -0.7, z: -0.9, lebar: 3.0, dalam: 1.6 }, { nama: "sofa rumah", x: 4.4, z: -3.1, lebar: 3.45, dalam: 0.9 }],
    [{ a: "roy", b: "kursi mesin waktu", alasan: "Roy duduk di jok kursi, kaki di pijakan alas" }]);
  // titik kontak tangan: permukaan sasaran, tidak masuk/melayang
  validasiTanganKontak("tangan roy mengangkat kepala nadia", [0.45, 0.55, 0.05], [0.62, 0.85, 0.0], 0.34);
  validasiTanganKontak("tangan roy menopang punggung nadia", [0.32, 0.62, 0.42], [0.62, 0.78, 0.1], 0.34);
  validasiTanganKontak("tangan roy terpegang lengan nadia trotoar", [1.62, 1.12, 2.18], [1.3, 1.18, 2.0], 0.3);
  validasiTanganKontak("pegangan tangan pulang kursi", [-0.7, 1.1, -0.32], [-0.66, 1.08, -0.3], 0.03);
  validasiTanganKontak("tangan peluk bahu nadia", [1.52, 1.32, 2.2], [1.24, 1.36, 2.05], 0.3);

  update(0);
  return { scene, camera, duration: 92, update, overlay, lines: MW_LINES };
}
