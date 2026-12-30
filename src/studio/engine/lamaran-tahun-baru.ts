// Film "Tahun Baru Roy — Mau Ayah Pulang" (88 detik, 11 beat x 8 detik).
// Orisinal versi kita dari referensi pembuka Tahun Baru + emosi anak
// takut ditinggal: hook premis ajaib detik 1-3 di keramaian orang
// semua berjalan padat, kontras keinginan mewah vs emosional,
// pemicu kecil foto diturunkan, tas/jaket ayah benda kesayangan,
// bisik polos, usaha gagal 3x, mentor Ibu+Laras, titik sedih zoom
// alis/hidung/mata berkaca, payoff ayah pulang beneran karena
// usaha keluarga bukan sulap, penutup kelompok CTA loop.
// Malam biru lembut lampu hangat kembang api, tidak merah/kuning/
// gelap, subtitle karaoke saja, tanpa musik latar, anti-kembar
// rambut perempuan panjang+sanggul campur alis/hidung beda.
// Mode render "lamaran-tahunbaru".
// REVISI nine 2026-12-30: zoom berani ala dracin sinematik (FOV 28,
// kamera jauh lebih dekat, extreme close-up bergantian), watermark
// kecil "Dunia Bloxe" di TENGAH frame semi transparan, dan adegan
// wajib Roy duduk menangis di tepi kasur peluk jaket Ayah dihibur
// Ibu duduk di samping memeluk mengelus kepala (beat titik sedih,
// dibuat ulang jauh lebih sedih dramatis: diam membeku, mata
// berkaca air mata jatuh, bibir gemetar, bahu bergetar, bisik
// polos, jeda hening, Ibu luluh, emosi naik bertahap).
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, smooth, sph } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { buatKeramaianBerjalan, updateKeramaian } from "./staging-pembuka";
import * as P from "./props";

export interface TbLine { start: number; dur: number; speaker: string; text: string }
// dur diisi ulang dari timing suara standar Muse (voices-tahunbaru)
export const TB_LINES: TbLine[] = [
  { start: 0.7, dur: 3.229, speaker: "laras", text: "Jam dua belas, semua dapat barang paling diinginkan!" },
  { start: 4.1, dur: 1.812, speaker: "bimo", text: "Aku mau mobil sport!" },
  { start: 6.2, dur: 2.015, speaker: "sinta", text: "Aku rumah tiga lantai!" },
  { start: 9.6, dur: 4.553, speaker: "roy", text: "Aku cuma mau Ayah pulang… tapi orang tak bisa diminta." },
  { start: 16.7, dur: 3.051, speaker: "ibu", text: "Roy, keinginan hati harus diusahakan, Nak." },
  { start: 20.2, dur: 2.943, speaker: "roy", text: "Aku nabung dari bantu warung. Buat tiket Ayah!" },
  { start: 24.7, dur: 3.032, speaker: "laras", text: "Hujan deras, Roy! Tabungannya jangan basah!" },
  { start: 32.7, dur: 2.792, speaker: "bimo", text: "Bus terakhir penuh… Ayah belum bisa pulang." },
  { start: 40.7, dur: 3.767, speaker: "roy", text: "Nomor Ayah tidak aktif. Jaketnya masih kusimpan…" },
  { start: 48.7, dur: 2.979, speaker: "laras", text: "Kita patungan, kita telepon terminal. Sama-sama!" },
  { start: 56.7, dur: 3.619, speaker: "roy", text: "Jaket Ayah… boleh kupeluk sampai jam dua belas?" },
  { start: 60.5, dur: 4.969, speaker: "ibu", text: "Sini, Nak… Ibu di sini. Menangis saja dulu, tidak apa-apa." },
  { start: 65.6, dur: 3.398, speaker: "ibu", text: "Sabar, usaha, doa. Lihat ke gerbang, Roy." },
  { start: 77.6, dur: 2.051, speaker: "ayah", text: "Roy! Ayah pulang, Nak!" },
  { start: 81.8, dur: 2.716, speaker: "roy", text: "Ayah! Ini hadiah Tahun Baru terbaik!" },
  { start: 85.0, dur: 2.394, speaker: "laras", text: "Selamat Tahun Baru! Subscribe ya!" },
];
export const TB_BEATS = TB_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-tahunbaru" }));
type V3 = [number, number, number];

function spanduk(g: THREE.Group, x: number, y: number, z: number, teks: string) {
  [-2.9, 2.9].forEach((dx) => cyl(0.05, 0.06, 3.8, mat("#8a5a34", 0.7), x + dx, y - 0.7, z, g, 10));
  const t = canvasTex(1024, 220, (c, W, H) => {
    c.fillStyle = "#1c3a6a"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#ffffff"; c.textAlign = "center";
    c.font = "bold 104px Arial, sans-serif"; c.fillText(teks, W / 2, 148);
  });
  mesh(new THREE.PlaneGeometry(6.0, 1.3), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide }), x, y + 0.7, z, g, false);
}
function tanahMalam(g: THREE.Group) {
  const rumput = mesh(new THREE.PlaneGeometry(48, 30), mat("#3f7a5e", 0.95), 0, -0.03, 2, g, false);
  rumput.rotation.x = -Math.PI / 2;
  const jalan = mesh(new THREE.PlaneGeometry(34, 8), mat("#46506a", 0.95), 0, 0, 1.4, g, false);
  jalan.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 10; i++) {
    const m = mesh(new THREE.PlaneGeometry(1.5, 0.18), mat("#f2e6c8", 0.8), -13.5 + i * 3, 0.015, 1.4, g, false);
    m.rotation.x = -Math.PI / 2;
  }
}
function langitMalam(g: THREE.Group) {
  sph(0.62, mat("#fdf6d8", 0.4, "#ffedb0", 0.9), -7.5, 9.2, -16, g, 18).scale.z = 0.35; // bulan
  for (let i = 0; i < 70; i++)
    sph(0.055 + (i % 3) * 0.02, mat("#ffffff", 0.4, "#ffffff", 0.8), -13 + (i * 37 % 260) / 10, 6.2 + (i * 53 % 50) / 10, -16, g, 6).scale.z = 0.3;
}
function lampuLampion(g: THREE.Group) {
  const cols = ["#f2a7c3", "#7ab8e2", "#57b25e", "#f6c453", "#c9a7e8"];
  for (let r = 0; r < 2; r++) for (let i = 0; i <= 16; i++) {
    const x = -8 + i;
    sph(0.13, mat(cols[i % 5], 0.5, cols[i % 5], 0.55), x, 4.6 + r * 0.9 - Math.sin((i / 16) * Math.PI) * 0.5, -3.4 + r * 2.2, g, 10);
  }
  P.streetLamp(g, -5.2, 3.4, true, true); P.streetLamp(g, 5.4, 3.4, true, true);
}
function interiorMalam(wall: string) {
  const g = new THREE.Group();
  const fl = mesh(new THREE.PlaneGeometry(28, 22), mat("#b89a72", 0.95), 0, 0, 2, g, false);
  fl.rotation.x = -Math.PI / 2;
  box(19, 8, 0.3, mat(wall, 0.9), 0, 4, -3.8, g);
  // jendela malam bulan bintang
  box(2.2, 2.5, 0.12, mat("#fdf6ec", 0.7), 4.2, 4.1, -3.62, g);
  box(2.0, 2.3, 0.14, mat("#2a4a7a", 0.3), 4.2, 4.1, -3.6, g);
  sph(0.24, mat("#fdf6d8", 0.4, "#ffedb0", 0.8), 4.65, 4.75, -3.5, g, 12).scale.z = 0.3;
  return g;
}
function fotoKeluarga(g: THREE.Group, x: number, y: number, z: number) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); g.add(grp);
  box(1.7, 1.25, 0.07, mat("#8a5a34", 0.6), 0, 0, 0, grp);
  const t = canvasTex(512, 380, (c, W, H) => {
    c.fillStyle = "#bfe0f2"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#7ab87a"; c.fillRect(0, H - 70, W, 70);
    const orang = (cx: number, warna: string, h: number) => {
      c.fillStyle = "#e8b088"; c.beginPath(); c.arc(cx, H - 70 - h, 34, 0, 7); c.fill();
      c.fillStyle = warna; c.fillRect(cx - 36, H - 62 - h, 72, h);
    };
    orang(150, "#2e6fd8", 130); orang(256, "#57b25e", 82); orang(362, "#c95a7a", 118);
  });
  mesh(new THREE.PlaneGeometry(1.5, 1.08), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), 0, 0, 0.05, grp, false);
  return grp;
}
function jaketAyah() {
  const g = new THREE.Group();
  box(0.62, 0.78, 0.2, mat("#3a5a8a", 0.75), 0, 0, 0, g);
  box(0.2, 0.62, 0.16, mat("#33507c", 0.75), -0.42, -0.04, 0, g).rotation.z = 0.18;
  box(0.2, 0.62, 0.16, mat("#33507c", 0.75), 0.42, -0.04, 0, g).rotation.z = -0.18;
  box(0.66, 0.12, 0.22, mat("#f2e6c8", 0.7), 0, 0.4, 0, g); // kerah
  return g;
}
function tasKecil() {
  const g = new THREE.Group();
  box(0.66, 0.5, 0.3, mat("#3a3f4a", 0.7), 0, 0.25, 0, g);
  box(0.5, 0.1, 0.05, mat("#f6c453", 0.5), 0, 0.44, 0.16, g); // resleting
  return g;
}
function mobilSport(g: THREE.Group, x: number, z: number, warna = "#2e6fd8") {
  const grp = new THREE.Group(); grp.position.set(x, 0, z); g.add(grp);
  box(2.6, 0.42, 1.15, mat(warna, 0.35), 0, 0.42, 0, grp);
  box(1.35, 0.4, 1.02, mat("#22304a", 0.25), -0.15, 0.8, 0, grp);
  [[-0.85, 0.58], [0.85, 0.58], [-0.85, -0.58], [0.85, -0.58]].forEach(([dx, dz]) => {
    const w = cyl(0.3, 0.3, 0.18, mat("#22202a", 0.6), dx, 0.3, dz, grp, 18);
    w.rotation.x = Math.PI / 2;
  });
  sph(0.11, mat("#fff3b0", 0.3, "#ffdf70", 0.9), 1.32, 0.48, 0.36, grp, 10);
  sph(0.11, mat("#fff3b0", 0.3, "#ffdf70", 0.9), 1.32, 0.48, -0.36, grp, 10);
  return grp;
}
function papanLangkah(g: THREE.Group) {
  box(4.4, 2.7, 0.1, mat("#5c3a20", 0.7), -1.7, 3.9, -3.6, g);
  const t = canvasTex(900, 540, (c, W, H) => {
    c.fillStyle = "#1f4a36"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#eef4ea"; c.textAlign = "center"; c.font = "bold 96px Arial, sans-serif";
    c.fillText("1. SABAR", W / 2, 145); c.fillText("2. USAHA", W / 2, 295); c.fillText("3. DOA", W / 2, 445);
  });
  mesh(new THREE.PlaneGeometry(4.15, 2.45), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), -1.7, 3.9, -3.53, g, false);
}

export function createLamaranTahunBaru() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#2a4a7a"); // malam biru lembut
  scene.fog = new THREE.Fog("#3a5a8a", 10, 30); // latar melunak sinematik
  scene.add(new THREE.HemisphereLight("#bcd4ff", "#5a4a3a", 1.05));
  const moon = new THREE.DirectionalLight("#d8e8ff", 1.15);
  moon.position.set(-7, 13, 9); moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048); moon.shadow.normalBias = 0.03;
  Object.assign(moon.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 60 });
  scene.add(moon); scene.add(moon.target);
  const warm = new THREE.DirectionalLight("#ffd9a0", 1.5);
  warm.position.set(6, 7, 11); scene.add(warm);
  const camera = new THREE.PerspectiveCamera(28, 720 / 1280, 0.05, 200); // zoom berani dracin (dari 40 tanggung)
  const sets: THREE.Group[] = [];

  const kotaMalam = (teks: string) => {
    const g = new THREE.Group();
    tanahMalam(g); langitMalam(g); lampuLampion(g);
    const rumah = makeRumah({ wall: "#e8dcc0", gateX: 2.8, seed: 5 });
    rumah.position.set(-3.4, 0, -8.2); g.add(rumah);
    const rumah2 = makeRumah({ wall: "#d8e4ee", gateX: -2.8, seed: 9 });
    rumah2.position.set(4.2, 0, -8.6); g.add(rumah2);
    [[-6.6, -3.4, 1.3], [6.8, -3.6, 1.45]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 1); p.position.set(x, 0, z); g.add(p);
    });
    spanduk(g, 0, 3.6, -4.6, teks);
    scene.add(g); return g;
  };
  sets[0] = kotaMalam("SELAMAT TAHUN BARU");            // hook keramaian padat
  const ruang = interiorMalam("#e4d4b4"); scene.add(ruang); sets[1] = ruang; // foto diturunkan
  const foto = fotoKeluarga(ruang, -1.6, 4.3, -3.55);
  P.sofa(ruang, 1.8, -2.2, "#3a8a8a", 0, 3.0);
  P.table(ruang, 1.8, -0.9, 1.8, 0.9, 0.8, mat("#8a5a34", 0.7));
  sets[2] = kotaMalam("PASAR MALAM");                   // usaha warung
  P.cart(sets[2], -3.2, -1.6, "makanan");
  sets[3] = kotaMalam("PASAR MALAM");                   // gagal hujan
  const hujan: THREE.Mesh[] = [];
  for (let i = 0; i < 90; i++) { const d = cyl(0.012, 0.012, 0.34, mat("#9ec8e8", 0.3), 0, -10, 0, sets[3], 5); d.castShadow = false; hujan.push(d); }
  sets[4] = kotaMalam("TERMINAL");                      // gagal bus penuh
  mobilSport(sets[4], 3.4, -2.2, "#57b25e");
  const kamar = interiorMalam("#d4e0ea"); scene.add(kamar); sets[5] = kamar; // tas+jaket
  P.bed(kamar, -2.6, -2.0, "#5b9bd5", 0);
  sets[6] = kotaMalam("PATUNGAN WARGA");                // proses
  const sedih = interiorMalam("#e4d4b4"); scene.add(sedih); sets[7] = sedih; // titik sedih: kasur
  fotoKeluarga(sedih, -1.6, 4.3, -3.55);
  P.bed(sedih, 0, -1.7, "#5b9bd5", 0); // kasur Roy, tepi depan z~-0,4
  P.sofa(sedih, 3.1, -2.4, "#3a8a8a", 0, 2.2);
  const lampuKasur = new THREE.PointLight("#ffd9a0", 14, 9, 1.6);
  lampuKasur.position.set(-2.2, 2.6, 0.6); sedih.add(lampuKasur); // cahaya hangat lembut wajah
  const langkah = interiorMalam("#cfe0c8"); scene.add(langkah); sets[8] = langkah;
  papanLangkah(langkah);
  sets[9] = kotaMalam("SELAMAT TAHUN BARU");            // payoff gerbang
  sets[10] = kotaMalam("SELAMAT TAHUN BARU");           // penutup kelompok

  // kembang api
  const api: THREE.Mesh[] = [];
  const apiCols = ["#f2a7c3", "#7ab8e2", "#57b25e", "#f6c453", "#c9a7e8", "#ffffff"];
  for (let i = 0; i < 90; i++) {
    const m = sph(0.07, mat(apiCols[i % 6], 0.4, apiCols[i % 6], 0.9), 0, -10, -13, scene, 8);
    m.castShadow = false; api.push(m);
  }
  const jaket = jaketAyah(); scene.add(jaket);
  const tas = tasKecil(); scene.add(tas);
  const mobilImpian = mobilSport(scene, -4.6, -2.4); mobilImpian.visible = false;

  interface Aktor { c: Character; motif: number }
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 3, motif: 2, outfit: "green" },
    { nama: "laras", id: 33, motif: 13, outfit: "kebayaG" },
    { nama: "bimo", id: 83, motif: 19, outfit: "plaid" },
    { nama: "sinta", id: 41, motif: 14, outfit: "kebayaC" },
    { nama: "ibu", id: 103, motif: 16, outfit: "kebayaM" },
    { nama: "raka", id: 7, motif: 25, outfit: "navy" },
    { nama: "ayah", id: 65, motif: 37, outfit: "maroon" },
    { nama: "nenek", id: 135, motif: 64, outfit: "mustard" },
  ]);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec); scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [roy, laras, bimo, sinta, ibu, raka, ayah, nenek] = castAnti.map((_, i) => mk(i));
  const all = [roy, laras, bimo, sinta, ibu, raka, ayah, nenek];
  const keramaian = buatKeramaianBerjalan(scene, 18, 201);

  const LAYER: Record<string, Pose["layer"]> = {
    roy: "hoodie", laras: "cardigan", bimo: "jaketDenim", sinta: "sweaterVest",
    raka: "seragam", ayah: "jas", ibu: "none", nenek: "none",
  };
  const namaAktor = new Map<Aktor, string>([[roy, "roy"], [laras, "laras"], [bimo, "bimo"], [sinta, "sinta"], [ibu, "ibu"], [raka, "raka"], [ayah, "ayah"], [nenek, "nenek"]]);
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
      l: [0.5, 0.3 + Math.sin(t * 5.2) * 0.1, 0.3],
      r: [-0.42, 0.05 + Math.cos(t * 4.6) * 0.08, 0.22],
      head: [Math.sin(t * 3.1) * 0.05, Math.sin(t * 1.7) * 0.1, 0], ...extra,
    }, t);
  const cheer = (a: Aktor, x: number, z: number, ry: number, t: number, fase = 0) =>
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.sin(t * 6 + fase)) * 0.14, z], mouth: "grin", alis: "kaget",
      l: [0.55, 0.85 + Math.sin(t * 7 + fase) * 0.08, 0.12],
      r: [-0.55, 0.85 + Math.cos(t * 7 + fase) * 0.08, 0.12],
      head: [-0.12, Math.sin(t * 3 + fase) * 0.12, 0],
    }, t);
  const pelukJaket = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    P0(a, x, z, ry, {
      l: [0.24, 0.12, 0.42], r: [-0.24, 0.12, 0.42],
      lean: 0.12, head: [0.24, 0, 0.05], ...extra,
    }, t);
    jaket.visible = true;
    jaket.scale.setScalar(0.68); jaket.position.set(x + Math.sin(ry) * 0.4, 1.02, z + Math.cos(ry) * 0.4);
    jaket.rotation.y = ry;
  };
  const jalanKe = (a: Aktor, x0: number, x1: number, z: number, u: number, t: number, dur = 2.8) => {
    const k = smooth(clamp(u / dur));
    const x = lerp(x0, x1, k);
    const dir = x1 >= x0 ? Math.PI / 2 : -Math.PI / 2;
    const ry = k < 0.88 ? dir : lerp(dir, 0, (k - 0.88) / 0.12);
    const step = Math.sin(t * 8.5) * (k < 0.98 ? 1 : 0);
    P0(a, x, z, ry, {
      p: [x, Math.abs(Math.sin(t * 8.5)) * 0.045 * (k < 0.98 ? 1 : 0), z],
      lf: [0.15, 0.07 + Math.max(0, step) * 0.14, step * 0.34],
      rf: [-0.15, 0.07 + Math.max(0, -step) * 0.14, -step * 0.34],
      l: [0.44, 0.02, -step * 0.3], r: [-0.44, 0.02, step * 0.3], mouth: "smile",
    }, t);
  };

  type Shot = { pos: V3; look: V3 };
  const CAM: Shot[][] = [
    [{ pos: [0, 2.7, 11.5], look: [0, 1.6, -0.6] }, { pos: [-2.2, 2.1, 7.2], look: [-0.8, 1.5, 0] }, { pos: [0.6, 2.0, 6.2], look: [0, 1.45, 0.4] }],
    [{ pos: [1.8, 2.1, 6.6], look: [-0.4, 1.7, -1.2] }, { pos: [-1.9, 2.0, 5.6], look: [-0.7, 1.5, -0.6] }, { pos: [0, 2.4, 8.6], look: [0, 1.7, -1.2] }],
    [{ pos: [-2.2, 2.2, 7.4], look: [-0.6, 1.5, -0.8] }, { pos: [1.9, 2.0, 5.8], look: [0.7, 1.5, -0.4] }, { pos: [0, 2.7, 10.2], look: [0, 1.6, -1.2] }],
    [{ pos: [2.1, 2.1, 6.8], look: [0.4, 1.5, -0.6] }, { pos: [-1.9, 2.0, 5.6], look: [-0.7, 1.5, -0.4] }, { pos: [0, 2.6, 9.8], look: [0, 1.6, -1.2] }],
    [{ pos: [-2.3, 2.3, 7.6], look: [-0.4, 1.5, -0.9] }, { pos: [2.0, 2.0, 5.8], look: [0.8, 1.5, -0.5] }, { pos: [0, 2.8, 10.4], look: [0, 1.7, -1.4] }],
    [{ pos: [1.8, 2.0, 6.2], look: [0, 1.4, -0.8] }, { pos: [-1.8, 1.9, 5.4], look: [-0.5, 1.4, -0.6] }, { pos: [0, 2.6, 9.4], look: [0, 1.6, -1.2] }],
    [{ pos: [0, 2.6, 9.8], look: [0, 1.6, -1.2] }, { pos: [2.1, 2.0, 5.8], look: [0.9, 1.5, -0.6] }, { pos: [-2.1, 2.1, 6.0], look: [-0.9, 1.5, -0.7] }],
    [{ pos: [1.5, 2.0, 5.6], look: [0, 1.4, -0.4] }, { pos: [-1.5, 1.9, 4.9], look: [-0.2, 1.4, -0.4] }, { pos: [0.3, 2.5, 8.2], look: [0.4, 1.9, -1.8] }],
    [{ pos: [0, 2.6, 9.4], look: [-0.4, 2.0, -1.6] }, { pos: [-2.2, 2.2, 6.0], look: [-1.3, 2.0, -2] }, { pos: [2.0, 2.0, 5.8], look: [1.0, 1.5, -0.5] }],
    [{ pos: [-2.2, 2.1, 7.0], look: [-0.2, 1.5, -0.8] }, { pos: [1.2, 2.0, 5.8], look: [0.2, 1.45, -0.4] }, { pos: [0, 2.9, 10.8], look: [0, 1.9, -1.6] }],
    [{ pos: [0, 2.9, 11.0], look: [0, 1.8, -1.0] }, { pos: [2.0, 2.2, 7.0], look: [0.6, 1.5, -0.2] }, { pos: [0, 2.7, 10.0], look: [0.2, 1.6, -0.6] }],
  ];

  const update = (t: number) => {
    const beat = Math.min(10, Math.floor(t / 8));
    const u = t - beat * 8;
    sets.forEach((s, i) => (s.visible = i === beat));
    all.forEach((a) => (a.c.root.visible = false));
    keramaian.forEach((o) => (o.c.root.visible = false));
    jaket.visible = false; tas.visible = false; mobilImpian.visible = false;
    const kembangApi = beat === 0 || beat === 9 || beat === 10;
    api.forEach((m, i) => {
      m.visible = kembangApi;
      if (!kembangApi) return;
      const burst = Math.floor(i / 30), j = i % 30;
      const age = ((t * 0.55 + burst * 0.37) % 1);
      const ang = (j / 30) * Math.PI * 2;
      const cx = [-4.5, 0.5, 5][burst], cy = 8.6 + burst * 0.5;
      m.position.set(cx + Math.cos(ang) * age * 2.2, cy + Math.sin(ang) * age * 2.2 - age * age * 0.8, -13);
      m.scale.setScalar(1 - age * 0.6);
    });
    scene.background = new THREE.Color(beat === 1 || beat === 5 || beat === 7 || beat === 8 ? "#3a5a8a" : "#2a4a7a");

    switch (beat) {
      case 0: { // HOOK keramaian padat + premis + kontras keinginan
        updateKeramaian(keramaian, t);
        talk(laras, -2.5, 0.2, 0.45, t, { mouth: "grin" });
        if (u > 3.4) cheer(bimo, -3.9, -0.9, 0.55, t, 1); else P0(bimo, -3.9, -0.9, 0.55, { ekspresi: "sombong" }, t); // Bimo sombong mau mobil sport
        if (u > 5.2) cheer(sinta, 3.2, -0.7, -0.5, t, 2); else P0(sinta, 3.2, -0.7, -0.5, { ekspresi: "kaget" }, t); // Sinta kaget
        cheer(raka, 4.4, 0.6, -0.6, t, 3);
        // Roy di tengah arus, diam terpisah — kontras emosi
        P0(roy, 0, 0.9, 0.08, {
          ekspresi: u > 6.8 ? "sedih" : undefined, mouth: u > 6.8 ? "flat" : "smile", emosi: u > 6.8 ? "takutDitinggal" : undefined,
          alis: u > 6.8 ? "sedih" : "netral", head: [u > 6.8 ? 0.18 : -0.08, 0, 0.04],
          l: [0.3, 0.12, 0.3], r: [-0.3, 0.12, 0.3],
        }, t);
        mobilImpian.visible = u > 4.0;
        break;
      }
      case 1: { // pemicu kecil: Ibu menurunkan foto, Roy membeku; bisik mau Ayah
        const turun = smooth(clamp((u - 0.6) / 2.2));
        foto.position.y = lerp(4.3, 3.1, turun);
        foto.rotation.z = turun * 0.06;
        talk(ibu, -2.6, -1.4, 0.6, t, { mouth: "smile", l: [0.45, 0.75, -0.2], r: [-0.45, 0.75, -0.2] });
        if (u < 5.6) P0(roy, 0.4, 0.3, -0.35, { // membeku menatap foto
          mouth: "flat", alis: "sedih", emosi: "takutDitinggal", head: [0.1, -0.3, 0.05],
          l: [0.34, 0.3, 0.24], r: [-0.44, -0.02, 0.08],
        }, t);
        else talk(roy, 0.4, 0.3, -0.2, t, { mouth: "flat", emosi: "takutDitinggal", alis: "sedih", head: [0.16, -0.1, 0.05] });
        P0(laras, 2.7, -0.6, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 2: { // mentor Ibu + usaha warung
        talk(ibu, -2.4, -0.6, 0.55, t);
        P0(roy, 0.2, 0.5, -0.25, { // melayani warung, tekad nabung
          ekspresi: "tekad", mouth: "grin", lean: 0.14,
          r: [-0.35 + Math.sin(t * 4.5) * 0.16, 0.42, 0.42], l: [0.3, 0.2, 0.44],
          head: [0.16, -0.1, 0],
        }, t);
        P0(laras, 2.6, -0.4, -0.55, { mouth: "grin" }, t);
        P0(nenek, -4.2, 0.9, 0.7, { mouth: "smile" }, t);
        break;
      }
      case 3: { // gagal 1 hujan, tabungan dilindungi
        hujan.forEach((d, i) => {
          const fall = ((t * 2.6 + i * 0.37) % 1);
          d.position.set(-5.5 + (i * 53 % 110) / 10, 5.6 - fall * 5.6, -2.5 + (i * 29 % 60) / 10);
          d.rotation.z = 0.18;
        });
        talk(laras, -1.7, 0.2, 0.4, t, { mouth: "o", alis: "kaget" });
        P0(roy, 0.7, 0.6, -0.3, {
          ekspresi: "gugupBerkeringat", mouth: "o", alis: "kaget", lean: 0.24,
          l: [0.26, 0.34, 0.44], r: [-0.26, 0.34, 0.44], head: [0.3, 0.1, 0],
        }, t);
        tas.visible = true; tas.position.set(0.7, 0.72, 1.08); tas.rotation.y = -0.3;
        P0(bimo, 3.2, -0.7, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 4: { // gagal 2 terminal bus penuh, keramaian padat lagi
        updateKeramaian(keramaian.slice(0, 12), t);
        talk(bimo, -2.2, 0.1, 0.45, t, { mouth: "flat", alis: "sedih" });
        P0(roy, 0.3, 0.7, -0.15, { mouth: "flat", emosi: "sedihDalam", head: [0.26, 0, 0.05], lean: 0.12 }, t);
        P0(sinta, 2.7, -0.5, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 5: { // gagal 3 kamar: tas tersembunyi + jaket ayah, HP mati
        talk(roy, -0.5, 0.4, 0.25, t, { mouth: "flat", emosi: "takutDitinggal", hold: "phone", r: [-0.3, 0.45, 0.36], head: [0.24, 0.08, 0.05] });
        tas.visible = true; tas.position.set(-2.6, 0.12, -0.7);
        if (u > 4.4) pelukJaket(roy, -0.5, 0.4, 0.25, t, { mouth: "flat", emosi: "takutDitinggal" });
        P0(laras, 2.6, -0.6, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 6: { // proses patungan + telepon terminal
        talk(laras, -1.8, 0.2, 0.4, t, { ekspresi: "jatuhCinta", mouth: "grin", hold: "phone", r: [-0.34, 0.62, 0.3] });
        cheer(roy, 0.5, 0.6, -0.2, t, 0.6);
        cheer(bimo, 2.7, -0.5, -0.55, t, 1.4);
        cheer(sinta, -3.8, -0.9, 0.6, t, 2.2);
        P0(ibu, 4.1, 0.4, -0.65, { mouth: "grin" }, t);
        P0(nenek, -0.6, 1.6, 0.1, { mouth: "grin" }, t);
        break;
      }
      case 7: { // TITIK SEDIH DRAMATIS: Roy duduk menangis di tepi kasur
        // peluk jaket Ayah, Ibu duduk di samping memeluk mengelus kepala.
        // Emosi naik bertahap: diam membeku -> mata berkaca -> bisik polos
        // -> jeda hening -> Ibu luluh memeluk. Extreme close-up bergantian.
        const getar = u > 2.2 ? Math.sin(t * 21) * 0.009 * Math.min(1, (u - 2.2) / 1.2) : 0; // bahu bergetar menahan tangis
        const dudukRoy = (extra: Partial<Pose>) => P0(roy, -0.48, -0.42, 0.12, {
          p: [-0.48, getar, -0.42], hipY: 0.8, // duduk penuh di tepi kasur
          lf: [0.17, 0.07, 0.46], rf: [-0.17, 0.07, 0.46], // kaki menapak lantai
          l: [0.22, 0.16, 0.42], r: [-0.22, 0.16, 0.42], // peluk jaket erat
          lean: 0.2, ekspresi: u > 1.4 ? "menangis" : "sedih", mouth: "flat", alis: "sedih", hidung: "kerut",
          emosi: "takutDitinggal", tear: u > 1.4, // air mata jatuh perlahan
          head: [0.34, Math.sin(t * 0.7) * 0.05, 0.07], ...extra,
        }, t);
        dudukRoy(u >= 0.7 && u < 4.5 ? { talk: 1 } : {}); // bisik polos 56,7-60,3
        jaket.visible = true; jaket.scale.setScalar(0.66);
        jaket.position.set(-0.43, 1.04 + getar, 0.02); jaket.rotation.y = 0.12;
        // Ibu duduk di samping di kasur yang sama, memeluk + mengelus kepala Roy
        const elus = Math.sin(t * 2.6) * 0.05;
        P0(ibu, 0.62, -0.42, -0.18, {
          hipY: 0.8, lf: [0.17, 0.07, 0.46], rf: [-0.17, 0.07, 0.46],
          // tangan kanan Ibu melingkungi bahu Roy, mengelus kepalanya perlahan
          r: [-0.82, 0.92 + elus, 0.12], l: [0.34, 0.14, 0.36],
          lean: 0.14, mouth: u >= 4.5 ? "open" : "flat", talk: u >= 4.5 ? 1 : 0,
          ekspresi: "sedih", alis: "sedih", emosi: "sedihDalam", tear: u > 5.4,
          head: [0.2, -0.34, -0.06],
        }, t);
        P0(laras, 2.9, -1.1, -0.55, { mouth: "flat", emosi: "sedihDalam", alis: "sedih" }, t);
        break;
      }
      case 8: { // papan 3 langkah mentor Ibu
        talk(ibu, -2.7, -0.9, 0.5, t);
        if (u > 1.2) P0(ibu, -2.7, -0.9, 0.5, {
          talk: 1, mouth: "open", alis: "senang",
          l: [0.62, 0.78, -0.15], r: [-0.42, 0.02, 0.12], head: [0, 0.35, 0],
        }, t);
        if (u < 5.2) pelukJaket(roy, 0.9, 0.1, -0.3, t, { mouth: "flat", emosi: "sedihDalam" });
        else cheer(roy, 0.9, 0.1, -0.2, t, 0.5);
        P0(laras, 2.8, -0.6, -0.55, { mouth: "grin" }, t);
        break;
      }
      case 9: { // payoff jam 12: Ayah pulang di gerbang, peluk
        updateKeramaian(keramaian.slice(0, 10), t);
        talk(ibu, -2.6, -0.4, 0.55, t, { mouth: "grin" });
        if (u < 4.2) pelukJaket(roy, 0.1, 0.7, 0.05, t, { mouth: "flat", emosi: "takutDitinggal", tear: true });
        else if (u < 5.4) P0(roy, 0.1, 0.7, 0.05, { mouth: "o", alis: "kaget", head: [-0.15, 0, 0] }, t);
        else cheer(roy, 0.1, 0.7, 0.05, t, 0.4);
        if (u > 3.4) jalanKe(ayah, 5.2, 1.7, 0.5, u - 3.4, t, 2.2);
        if (u > 6.2) P0(ayah, 1.7, 0.5, -0.5, { // peluk Roy
          mouth: "grin", emosi: "bahagiaHaru", lean: 0.16,
          l: [0.55, 0.42, 0.34], r: [-0.2, 0.42, 0.42], head: [0.14, -0.2, 0],
        }, t);
        P0(laras, -3.9, 0.7, 0.65, { ekspresi: "maluMerona", p: [-3.9, Math.abs(Math.sin(t * 6 + 1.2)) * 0.1, 0.7], l: [0.5, 0.7, 0.2], r: [-0.5, 0.7, 0.2] }, t);
        cheer(bimo, 3.6, -1.0, -0.6, t, 2.0);
        cheer(sinta, -1.4, -1.6, 0.3, t, 2.8);
        break;
      }
      case 10: { // penutup kelompok + CTA loop keramaian
        updateKeramaian(keramaian.slice(0, 8), t);
        const row: [Aktor, number, number][] = [
          [nenek, -4.1, -0.9], [ibu, -2.9, -0.3], [laras, -1.7, 0.2], [roy, -0.2, 0.5],
          [ayah, 1.15, 0.35], [sinta, 2.5, -0.2], [bimo, 3.7, -0.8],
        ];
        row.forEach(([a, x, z], i) => {
          if (a === bimo) P0(bimo, x, z, 0.1, { ekspresi: "tertawa", p: [x, Math.abs(Math.sin(t * 6 + 2)) * 0.12, z], l: [0.55, 0.85, 0.12], r: [-0.55, 0.85, 0.12] }, t);
          else if (a === roy && u > 4.4) talk(roy, x, z, 0.05, t, { mouth: "grin", emosi: "bahagiaHaru" });
          else if (a === laras && u > 6.4) talk(laras, x, z, 0.2, t, { mouth: "grin" });
          else cheer(a, x, z, Math.sin(i * 2.1) * 0.16, t, i * 1.3);
        });
        break;
      }
    }

    if (beat === 7) {
      // extreme close-up bergantian Roy-Ibu ala dracin (FOV28, jarak ~2,0-2,4
      // => visibleHeight ~1,0-1,2 wajah memenuhi frame), push-in perlahan
      // seg0 two-shot duduk di tepi kasur (kasur+jaket+pelukan terlihat),
      // seg1 extreme Roy bisik, seg2 extreme Ibu luluh, seg3 two-shot dipeluk
      const seg = u < 1.6 ? 0 : u < 4.5 ? 1 : u < 6.2 ? 2 : 3;
      const su7 = seg === 0 ? u / 1.6 : seg === 1 ? (u - 1.6) / 2.9 : seg === 2 ? (u - 4.5) / 1.7 : (u - 6.2) / 1.8;
      const look7 = seg === 1 ? new THREE.Vector3(-0.45, 1.68, -0.42)
        : seg === 2 ? new THREE.Vector3(0.55, 1.7, -0.42)
        : new THREE.Vector3(0.05, 1.42, -0.42);
      const d7 = seg === 0 ? 3.6 - su7 * 0.35 : seg === 3 ? 3.35 - su7 * 0.3 : 2.75 - su7 * 0.4;
      camera.position.set(look7.x + (seg === 2 ? -0.3 : 0.28) + Math.sin(t * 0.6) * 0.02, look7.y + 0.14, look7.z + d7);
      camera.lookAt(look7);
    } else {
      const shotIdx = u < 2.7 ? 0 : u < 5.3 ? 1 : 2;
      const shot = CAM[beat][shotIdx];
      const su = shotIdx === 0 ? u / 2.7 : shotIdx === 1 ? (u - 2.7) / 2.6 : (u - 5.3) / 2.7;
      const look = new THREE.Vector3(...shot.look);
      // ZOOM BERANI: faktor jarak jauh lebih kecil dari lama (1,4->1,22):
      // establishing singkat 0,8, dialog/reaksi 0,52, penutup beat 0,66
      const faktor = [0.8, 0.52, 0.66][shotIdx] - su * 0.07;
      const pos = new THREE.Vector3(...shot.pos).sub(look).multiplyScalar(faktor).add(look);
      pos.x += Math.sin(t * 0.7) * 0.03; pos.y += Math.sin(t * 0.9 + 1) * 0.02;
      camera.position.copy(pos);
      camera.lookAt(look);
    }
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.28, W / 2, H * 0.5, H * 0.78);
    vg.addColorStop(0, "rgba(255,244,220,0.08)");
    vg.addColorStop(0.65, "rgba(20,40,80,0)");
    vg.addColorStop(1, "rgba(15,35,75,0.22)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    // watermark kecil Dunia Bloxe di TENGAH frame, semi transparan halus
    c.save();
    c.font = "700 26px Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(10,25,55,0.5)"; c.shadowBlur = 5; c.shadowOffsetY = 1;
    c.fillStyle = "rgba(255,255,255,0.38)";
    c.fillText("Dunia Bloxe", W / 2, H / 2);
    c.restore();
    const line = TB_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.55);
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

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: TB_LINES };
}
