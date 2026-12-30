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
// REVISI KAMERA PEMBICARA (nine 2026-12-30: "adegan ibunya banyak
// terpotong tidak tersorot ke ibunya, ayahnya juga tidak tersorot
// seharusnya kamera semua adegan seperti roy selalu terarah dengan
// baik penuh ke karakter bicara seperti kamera dracin"): kamera
// lama mengunci tengah/Roy per beat (CAM generik 3 shot) sehingga
// pembicara di tepi (Laras/Bimo/Sinta/Ibu/Ayah) keluar frame dan
// extreme close-up kasur memotong wajah Roy+Ibu. Sekarang shot
// list per pembicara/emosi (SHOT_PEMBICARA): wajah pembicara UTUH
// tidak terpotong kiri/kanan/atas, headroom aman, medium close-up
// zoom berani FOV 23, shot-reverse-shot dracin 2-4 dtk (reaksi
// 1,5-2,5), two-shot hanya bila dua wajah utuh, punch-in emosi.
// Kepala lamaran lebar ~1,0-1,1 m, jadi visibleHeight single
// MINIMAL 2,2 (lebar frame 1,24 m) supaya wajah utuh; extreme
// lama 0,85-1,45 memotong sisi wajah dan DILARANG untuk dialog.
// PERBAIKAN TEMBUS (nine 2026-12-30: "perbaiki bugs tembus
// antar karakter dilarang tembus antar karakter objek latar
// semua dilarang tembus"): audit semua adegan + sistem jarak
// aman assets/jarak-aman.ts. Penyebab lama: barisan penutup
// jarak 0,7 m (kepala 1,05 m saling masuk), keramaian satu
// lane kecepatan acak saling menyusul + lane melewati pemeran,
// tangan Ibu masuk kepala Roy, jaket/tas menelan tangan dan
// menempel dada, Laras di dalam footprint meja, kasur sempit
// 1,6 m untuk dua orang, tas menembus rangka kasur, hujan
// menembus kepala. Sekarang: jarak pusat >= 1,28 m (kasur
// rapat 1,16 m dinyatakan), keramaian slot tetap lane
// terpisah, tangan di permukaan bahu/kepala/sisi properti,
// kasur lebar 2,7 m bantal+selimut, perabot/latar di luar
// zona aktor, validasiJarakAmanAdegan() THROW sebelum render
// bila masih ada tembus.
// EMOSI BARU (nine: "ada saat roy teriak aku cuma mau ayah pulang
// lalu menangis terseduh seduh"): preset teriakMenahanLukaTersedu
// di kasur 56-65,6 dtk — diam menahan luka -> TERIAK "Aku cuma
// mau Ayah pulang!" punch-in wajah utuh -> RUNTUH tersedu-sedu
// peluk jaket -> Ibu reaksi penuh lalu memeluk mengelus.
import * as THREE from "three";
import { box, canvasTex, clamp, cyl, lerp, mat, mesh, smooth, sph } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { buatKeramaianBerjalan, updateKeramaian } from "./staging-pembuka";
import * as P from "./props";
import { validasiJarakAmanAdegan, validasiPropertiPelukan, validasiTanganKontak } from "./jarak-aman";

export interface TbLine { start: number; dur: number; speaker: string; text: string }
// dur diisi ulang dari timing suara standar Muse (voices-tahunbaru)
export const TB_LINES: TbLine[] = [
  { start: 0.7, dur: 3.229, speaker: "laras", text: "Jam dua belas, semua dapat barang paling diinginkan!" },
  { start: 4.1, dur: 1.812, speaker: "bimo", text: "Aku mau mobil sport!" },
  { start: 5.85, dur: 2.015, speaker: "sinta", text: "Aku rumah tiga lantai!" },
  { start: 9.6, dur: 4.553, speaker: "roy", text: "Aku cuma mau Ayah pulang… tapi orang tak bisa diminta." },
  { start: 16.7, dur: 3.051, speaker: "ibu", text: "Roy, keinginan hati harus diusahakan, Nak." },
  { start: 20.2, dur: 2.943, speaker: "roy", text: "Aku nabung dari bantu warung. Buat tiket Ayah!" },
  { start: 24.7, dur: 3.032, speaker: "laras", text: "Hujan deras, Roy! Tabungannya jangan basah!" },
  { start: 32.7, dur: 2.792, speaker: "bimo", text: "Bus terakhir penuh… Ayah belum bisa pulang." },
  { start: 40.7, dur: 3.767, speaker: "roy", text: "Nomor Ayah tidak aktif. Jaketnya masih kusimpan…" },
  { start: 44.6, dur: 3.39, speaker: "roy", text: "Jaket Ayah… boleh kupeluk sampai jam dua belas?" },
  { start: 48.7, dur: 2.979, speaker: "laras", text: "Kita patungan, kita telepon terminal. Sama-sama!" },
  { start: 56.6, dur: 2.15, speaker: "roy", text: "Aku cuma mau Ayah pulang!" },
  { start: 60.5, dur: 4.969, speaker: "ibu", text: "Sini, Nak… Ibu di sini. Menangis saja dulu, tidak apa-apa." },
  { start: 65.8, dur: 3.398, speaker: "ibu", text: "Sabar, usaha, doa. Lihat ke gerbang, Roy." },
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
    sph(0.13, mat(cols[i % 5], 0.5, cols[i % 5], 0.55), x, 4.6 + r * 0.9 - Math.sin((i / 16) * Math.PI) * 0.5, -4.6 + r * 1.6, g, 10);
  }
  P.streetLamp(g, -6.4, -3.6, true, true); P.streetLamp(g, 6.6, -3.6, true, true);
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
function mobilSport(g: THREE.Object3D, x: number, z: number, warna = "#2e6fd8") {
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
  box(4.4, 2.7, 0.1, mat("#5c3a20", 0.7), -1.7, 3.9, -3.52, g);
  const t = canvasTex(900, 540, (c, W, H) => {
    c.fillStyle = "#1f4a36"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#eef4ea"; c.textAlign = "center"; c.font = "bold 96px Arial, sans-serif";
    c.fillText("1. SABAR", W / 2, 145); c.fillText("2. USAHA", W / 2, 295); c.fillText("3. DOA", W / 2, 445);
  });
  mesh(new THREE.PlaneGeometry(4.15, 2.45), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), -1.7, 3.9, -3.45, g, false);
}

export function createLamaranTahunBaru() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#2a4a7a"); // malam biru lembut
  scene.fog = new THREE.Fog("#3a5a8a", 26, 62); // latar melunak sinematik
  scene.add(new THREE.HemisphereLight("#bcd4ff", "#5a4a3a", 1.05));
  const moon = new THREE.DirectionalLight("#d8e8ff", 1.15);
  moon.position.set(-7, 13, 9); moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048); moon.shadow.normalBias = 0.03;
  Object.assign(moon.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 60 });
  scene.add(moon); scene.add(moon.target);
  const warm = new THREE.DirectionalLight("#ffd9a0", 1.5);
  warm.position.set(6, 7, 11); scene.add(warm);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 200); // zoom berani dracin FOV 23 sesuai camera-settings.ts
  const sets: THREE.Group[] = [];

  const kotaMalam = (teks: string) => {
    const g = new THREE.Group();
    tanahMalam(g); langitMalam(g); lampuLampion(g);
    // Rumah+pagar+gerbang jauh di latar (pagar z ~ -6,8) supaya
    // tidak pernah memotong/menembus badan aktor di zona z -1..1.
    const rumah = makeRumah({ wall: "#e8dcc0", gateX: 2.8, seed: 5 });
    rumah.position.set(-3.6, 0, -10.6); g.add(rumah);
    const rumah2 = makeRumah({ wall: "#d8e4ee", gateX: -2.8, seed: 9 });
    rumah2.position.set(4.4, 0, -11.0); g.add(rumah2);
    [[-7.4, -4.4, 1.3], [7.6, -4.6, 1.45]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 3 + 1); p.position.set(x, 0, z); g.add(p);
    });
    spanduk(g, 0, 3.6, -5.4, teks);
    scene.add(g); return g;
  };
  sets[0] = kotaMalam("SELAMAT TAHUN BARU");            // hook keramaian padat
  const ruang = interiorMalam("#e4d4b4"); scene.add(ruang); sets[1] = ruang; // foto diturunkan
  const foto = fotoKeluarga(ruang, -1.55, 3.25, -3.55);
  P.sofa(ruang, 1.8, -2.75, "#3a8a8a", 0, 3.0); // sofa+meja di luar footprint aktor
  P.table(ruang, 1.7, -1.55, 1.8, 0.9, 0.8, mat("#8a5a34", 0.7));
  sets[2] = kotaMalam("PASAR MALAM");                   // usaha warung
  P.cart(sets[2], -0.9, -2.2, "makanan"); // gerobak warung di belakang Roy, tidak menembus siapa pun
  sets[3] = kotaMalam("PASAR MALAM");                   // gagal hujan
  const hujan: THREE.Mesh[] = [];
  for (let i = 0; i < 90; i++) { const d = cyl(0.012, 0.012, 0.34, mat("#9ec8e8", 0.3), 0, -10, 0, sets[3], 5); d.castShadow = false; hujan.push(d); }
  sets[4] = kotaMalam("TERMINAL");                      // gagal bus penuh
  mobilSport(sets[4], 4.2, -2.8, "#57b25e"); // mobil terminal jauh dari aktor
  const kamar = interiorMalam("#d4e0ea"); scene.add(kamar); sets[5] = kamar; // tas+jaket
  P.bed(kamar, -2.6, -2.0, "#5b9bd5", 0);
  sets[6] = kotaMalam("PATUNGAN WARGA");                // proses
  const sedih = interiorMalam("#e4d4b4"); scene.add(sedih); sets[7] = sedih; // titik sedih: kasur
  fotoKeluarga(sedih, -1.6, 4.3, -3.55);
  // Kasur LEBAR 2,7 m untuk Roy+Ibu duduk samping (kasur lama
  // 1,6 m membuat badan keluar tepi/menembus rangka): rangka,
  // kasur, selimut, dua bantal terpisah, kepala kasur.
  box(2.7, 0.45, 2.6, mat("#5c3a20", 0.7), 0, 0.25, -1.75, sedih);
  box(2.6, 0.22, 2.5, mat("#f4f2ec", 0.8), 0, 0.57, -1.75, sedih);
  box(2.64, 0.12, 1.5, mat("#5b9bd5", 0.85), 0, 0.68, -1.28, sedih); // selimut bagian kaki
  box(0.95, 0.18, 0.45, mat("#ffffff", 0.85), -0.66, 0.76, -2.68, sedih); // bantal Roy
  box(0.95, 0.18, 0.45, mat("#fdf0f4", 0.85), 0.66, 0.76, -2.68, sedih); // bantal Ibu
  box(2.8, 1.15, 0.12, mat("#5c3a20", 0.7), 0, 0.82, -3.08, sedih); // kepala kasur
  P.sofa(sedih, 3.6, -2.6, "#3a8a8a", 0, 2.2);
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
  const keramaian = buatKeramaianBerjalan(scene, 32, 201); // slot tetap, lane terpisah dari pemeran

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
    // Tangan menggenggam SISI jaket (x +-0,30), bukan di dalam
    // kotak jaket; jaket diberi celah kecil dari dada.
    P0(a, x, z, ry, {
      l: [0.3, 0.14, 0.46], r: [-0.3, 0.14, 0.46],
      lean: 0.12, head: [0.24, 0, 0.05], ...extra,
    }, t);
    jaket.visible = true;
    jaket.scale.setScalar(0.62); jaket.position.set(x + Math.sin(ry) * 0.5, 1.04, z + Math.cos(ry) * 0.5);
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

  // ===== KAMERA TERARAH PENUH KE PEMBICARA (mengikat) =====
  // Tiap shot menarget PUSAT KEPALA karakter yang bicara/beremosi
  // pada detik itu. vh = visibleHeight; single dialog 2,5->2,3,
  // reaksi 2,45->2,3, punch-in emosi sampai 2,22 (wajah tetap
  // utuh: lebar frame vh*9/16 >= 1,25 m > lebar kepala ~1,05 m).
  // lookY = pusatKepala - 0,18*vh: headroom aman di atas rambut,
  // wajah besar di tengah-atas, ruang subtitle di bawah.
  // yaw = arah kamera dari target (mengikuti arah hadap tokoh
  // supaya wajah frontal, bukan profil terpotong).
  // two-shot vh >= 3,75 dan hanya bila dua wajah utuh masuk.
  interface ShotPembicara { t0: number; t1: number; x: number; hy: number; z: number; vh: [number, number]; yaw: number; siapa: string }
  const KEPALA = 1.99; // hipY 0,9 + 1,09 berdiri
  const KEPALA_DUDUK = 1.87; // hipY 0,78 kasur + 1,09
  const SHOT_PEMBICARA: ShotPembicara[] = [
    // Beat 0 hook keramaian padat: wide singkat Roy di tengah arus,
    // lalu single penuh tiap pembicara keinginan.
    { t0: 0, t1: 1.1, x: 0, hy: 1.75, z: 0, vh: [5.8, 5.4], yaw: 0, siapa: "wide keramaian+Roy diam" },
    { t0: 1.1, t1: 3.9, x: -2.5, hy: KEPALA, z: 0.2, vh: [2.55, 2.38], yaw: 0.32, siapa: "laras bicara hook" },
    { t0: 3.9, t1: 5.85, x: -4.1, hy: KEPALA, z: -0.9, vh: [2.5, 2.34], yaw: 0.38, siapa: "bimo bicara mobil sport" },
    { t0: 5.85, t1: 8, x: 3.3, hy: KEPALA, z: -0.7, vh: [2.5, 2.34], yaw: -0.35, siapa: "sinta bicara rumah" },
    // Beat 1 foto diturunkan: Ibu+foto, Ibu, Roy bisik, reaksi Laras, Roy, Ibu.
    { t0: 8, t1: 9.0, x: -2.15, hy: 2.3, z: -3.0, vh: [3.6, 3.45], yaw: 0.2, siapa: "ibu menurunkan foto" },
    { t0: 9.0, t1: 9.6, x: -2.75, hy: KEPALA, z: -3.05, vh: [2.5, 2.42], yaw: 0.42, siapa: "ibu reaksi" },
    { t0: 9.6, t1: 12.2, x: 0.4, hy: KEPALA, z: 0.3, vh: [2.5, 2.3], yaw: -0.18, siapa: "roy bicara mau ayah" },
    { t0: 12.2, t1: 13.5, x: 2.7, hy: KEPALA, z: -0.6, vh: [2.45, 2.34], yaw: -0.38, siapa: "laras reaksi sedih" },
    { t0: 13.5, t1: 14.7, x: 0.4, hy: KEPALA, z: 0.3, vh: [2.34, 2.26], yaw: -0.15, siapa: "roy punch-in bisik" },
    { t0: 14.7, t1: 16, x: -2.75, hy: KEPALA, z: -3.05, vh: [2.45, 2.34], yaw: 0.42, siapa: "ibu reaksi luluh" },
    // Beat 2 mentor Ibu -> Roy nabung.
    { t0: 16, t1: 20.0, x: -2.5, hy: KEPALA, z: -0.5, vh: [2.55, 2.38], yaw: 0.38, siapa: "ibu bicara mentor" },
    { t0: 20.0, t1: 23.3, x: 0.2, hy: KEPALA, z: 0.55, vh: [2.5, 2.32], yaw: -0.18, siapa: "roy bicara nabung" },
    { t0: 23.3, t1: 24, x: 2.7, hy: KEPALA, z: -0.4, vh: [2.45, 2.38], yaw: -0.38, siapa: "laras reaksi senang" },
    // Beat 3 hujan: Laras bicara, Roy gugup, Bimo reaksi, Roy.
    { t0: 24, t1: 27.9, x: -1.9, hy: KEPALA, z: 0.1, vh: [2.55, 2.38], yaw: 0.28, siapa: "laras bicara hujan" },
    { t0: 27.9, t1: 29.4, x: 0.8, hy: KEPALA, z: 0.65, vh: [2.5, 2.36], yaw: -0.2, siapa: "roy reaksi gugup tabungan" },
    { t0: 29.4, t1: 30.8, x: 3.3, hy: KEPALA, z: -0.7, vh: [2.45, 2.34], yaw: -0.38, siapa: "bimo reaksi sedih" },
    { t0: 30.8, t1: 32, x: 0.8, hy: KEPALA, z: 0.65, vh: [2.42, 2.32], yaw: -0.2, siapa: "roy emosi hujan" },
    // Beat 4 terminal: Bimo bicara, Roy sedih, Sinta reaksi, Roy.
    { t0: 32, t1: 35.7, x: -2.4, hy: KEPALA, z: 0, vh: [2.55, 2.38], yaw: 0.32, siapa: "bimo bicara bus penuh" },
    { t0: 35.7, t1: 37.2, x: 0.3, hy: KEPALA, z: 0.7, vh: [2.45, 2.3], yaw: -0.1, siapa: "roy reaksi sedih dalam" },
    { t0: 37.2, t1: 38.6, x: 2.9, hy: KEPALA, z: -0.6, vh: [2.45, 2.34], yaw: -0.38, siapa: "sinta reaksi sedih" },
    { t0: 38.6, t1: 40, x: 0.3, hy: KEPALA, z: 0.7, vh: [2.38, 2.28], yaw: -0.1, siapa: "roy punch-in sedih" },
    // Beat 5 kamar: Roy bicara + bisik peluk jaket, wajah penuh.
    { t0: 40, t1: 44.4, x: -0.5, hy: KEPALA, z: 0.4, vh: [2.55, 2.38], yaw: 0.18, siapa: "roy bicara nomor ayah" },
    { t0: 44.4, t1: 48, x: -0.5, hy: KEPALA, z: 0.4, vh: [2.4, 2.26], yaw: 0.15, siapa: "roy bisik peluk jaket" },
    // Beat 6 patungan: Laras bicara, reaksi Roy, Ibu, Bimo.
    { t0: 48, t1: 51.9, x: -2.0, hy: KEPALA, z: 0.1, vh: [2.55, 2.38], yaw: 0.28, siapa: "laras bicara patungan" },
    { t0: 51.9, t1: 53.3, x: 0.6, hy: KEPALA, z: 0.65, vh: [2.45, 2.34], yaw: -0.14, siapa: "roy reaksi sorak" },
    { t0: 53.3, t1: 54.7, x: 4.5, hy: KEPALA, z: 0.3, vh: [2.45, 2.34], yaw: -0.45, siapa: "ibu reaksi senang" },
    { t0: 54.7, t1: 56, x: 2.9, hy: KEPALA, z: -0.6, vh: [2.45, 2.34], yaw: -0.38, siapa: "bimo reaksi sorak" },
    // Beat 7 kasur (diperpanjang s/d 65,6): two-shot dua wajah utuh
    // -> Roy TERIAK punch-in -> Roy tersedu -> Ibu reaksi+bicara
    // penuh mengelus -> two-shot dipeluk dua wajah utuh.
    { t0: 56, t1: 56.6, x: 0, hy: KEPALA_DUDUK, z: -0.42, vh: [4.2, 4.05], yaw: 0, siapa: "two-shot roy+ibu kasur" },
    { t0: 56.6, t1: 58.95, x: -0.58, hy: KEPALA_DUDUK, z: -0.42, vh: [2.62, 2.24], yaw: 0.08, siapa: "roy TERIAK mau ayah pulang" },
    { t0: 58.95, t1: 60.4, x: -0.58, hy: KEPALA_DUDUK, z: -0.42, vh: [2.34, 2.24], yaw: 0.06, siapa: "roy runtuh tersedu-sedu" },
    { t0: 60.4, t1: 63.2, x: 0.58, hy: KEPALA_DUDUK, z: -0.42, vh: [2.5, 2.32], yaw: -0.12, siapa: "ibu reaksi+bicara mengelus" },
    { t0: 63.2, t1: 65.6, x: 0, hy: KEPALA_DUDUK, z: -0.42, vh: [4.2, 4.05], yaw: 0, siapa: "two-shot ibu memeluk roy" },
    // Beat 8 papan langkah: Ibu bicara penuh, reaksi Roy, Laras.
    { t0: 65.6, t1: 69.3, x: -2.8, hy: KEPALA, z: -0.8, vh: [2.55, 2.38], yaw: 0.35, siapa: "ibu bicara sabar usaha doa" },
    { t0: 69.3, t1: 70.7, x: 1.0, hy: KEPALA, z: 0, vh: [2.45, 2.34], yaw: -0.14, siapa: "roy reaksi bangkit" },
    { t0: 70.7, t1: 72, x: 3.0, hy: KEPALA, z: -0.7, vh: [2.45, 2.34], yaw: -0.38, siapa: "laras reaksi senang" },
    // Beat 9 payoff: Ibu reaksi, Roy menunggu, Ayah masuk tracking
    // (x dihitung khusus mengikuti jalan Ayah), Ayah bicara penuh,
    // Roy kaget.
    { t0: 72, t1: 73.4, x: -2.8, hy: KEPALA, z: -0.5, vh: [2.5, 2.38], yaw: 0.38, siapa: "ibu reaksi menanti" },
    { t0: 73.4, t1: 75.4, x: 0, hy: KEPALA, z: 0.65, vh: [2.45, 2.3], yaw: 0.04, siapa: "roy menanti peluk jaket" },
    { t0: 75.4, t1: 77.6, x: 3.6, hy: KEPALA, z: 0.45, vh: [2.75, 2.5], yaw: -0.3, siapa: "ayah masuk tracking" },
    { t0: 77.6, t1: 79.7, x: 1.85, hy: KEPALA, z: 0.45, vh: [2.5, 2.32], yaw: -0.35, siapa: "ayah bicara pulang" },
    { t0: 79.7, t1: 81.8, x: 0, hy: KEPALA, z: 0.65, vh: [2.45, 2.3], yaw: 0.02, siapa: "roy kaget+sorak" },
    // Beat 10 penutup: Roy bicara, Ayah+Ibu reaksi, Laras CTA,
    // wide kelompok akhir semua wajah utuh (loop).
    { t0: 81.8, t1: 84.5, x: -0.65, hy: KEPALA, z: 0.55, vh: [2.5, 2.34], yaw: 0.02, siapa: "roy bicara hadiah terbaik" },
    { t0: 84.5, t1: 85.0, x: 0, hy: KEPALA, z: -0.85, vh: [2.5, 2.44], yaw: -0.05, siapa: "ayah reaksi haru" },
    { t0: 85.0, t1: 87.2, x: 0.65, hy: KEPALA, z: 0.55, vh: [2.5, 2.36], yaw: 0.1, siapa: "laras bicara CTA" },
    { t0: 87.2, t1: 88.01, x: 0, hy: 1.75, z: 0, vh: [11.2, 10.9], yaw: 0, siapa: "wide kelompok penutup" },
  ];

  const update = (t: number) => {
    // Kasur titik sedih diperpanjang 56-65,6 (teriak->tersedu->Ibu
    // memeluk utuh satu adegan), papan langkah 65,6-72.
    const beat = t >= 56 && t < 65.6 ? 7 : t >= 65.6 && t < 72 ? 8 : Math.min(10, Math.floor(t / 8));
    const u = beat === 7 ? t - 56 : beat === 8 ? t - 65.6 : t - beat * 8;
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

    // Keramaian lane depan (z 0,7 & 2,6) DILARANG lewat di depan
    // single pembicara: kepala keramaian menutup/memotong wajah
    // pembicara. Saat single, keramaian hanya lane belakang.
    const keramaianBelakang = (list: typeof keramaian, tt: number) => {
      updateKeramaian(list, tt);
      list.forEach((o) => { if (o.lane >= 3) o.c.root.visible = false; });
    };
    switch (beat) {
      case 0: { // HOOK keramaian padat + premis + kontras keinginan
        if (t < 1.1) updateKeramaian(keramaian, t); else keramaianBelakang(keramaian, t);
        talk(laras, -2.5, 0.2, 0.45, t, { mouth: "grin" });
        if (u > 3.4) cheer(bimo, -4.1, -0.9, 0.55, t, 1); else P0(bimo, -4.1, -0.9, 0.55, { ekspresi: "sombong" }, t); // Bimo sombong mau mobil sport
        if (u > 5.2) cheer(sinta, 3.3, -0.7, -0.5, t, 2); else P0(sinta, 3.3, -0.7, -0.5, { ekspresi: "kaget" }, t); // Sinta kaget
        cheer(raka, 4.7, 0.5, -0.6, t, 3);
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
        foto.position.y = lerp(3.0, 2.45, turun);
        foto.rotation.z = turun * 0.06;
        // Ibu berdiri di samping foto, tangan kiri memegang tepi
        // bingkai (permukaan), badan tidak masuk dinding/foto.
        P0(ibu, -2.75, -3.05, 0.35, { mouth: "smile", talk: 0, l: [0.62, 1.25, -0.28], r: [-0.44, 0.08, 0.14], head: [0.08, 0.25, 0] }, t);
        if (u < 1.6) P0(roy, 0.4, 0.3, -0.35, { // membeku menatap foto
          mouth: "flat", alis: "sedih", emosi: "takutDitinggal", head: [0.1, -0.3, 0.05],
          l: [0.34, 0.3, 0.24], r: [-0.44, -0.02, 0.08],
        }, t);
        else talk(roy, 0.4, 0.3, -0.2, t, { mouth: "flat", emosi: "takutDitinggal", alis: "sedih", head: [0.16, -0.1, 0.05] });
        P0(laras, 2.7, -0.6, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 2: { // mentor Ibu + usaha warung
        if (t < 20.0) talk(ibu, -2.5, -0.5, 0.55, t);
        else P0(ibu, -2.5, -0.5, 0.55, { mouth: "grin", alis: "senang" }, t);
        P0(roy, 0.2, 0.55, -0.25, { // melayani warung (gerobak di belakang), tekad nabung
          alis: "marah", hidung: "kembang", mouth: t >= 20.2 && t < 23.2 ? "open" : "grin",
          talk: t >= 20.2 && t < 23.2 ? 1 : 0, lean: 0.14,
          r: [-0.35 + Math.sin(t * 4.5) * 0.16, 0.42, 0.42], l: [0.3, 0.2, 0.44],
          head: [0.16, -0.1, 0],
        }, t);
        P0(laras, 2.7, -0.4, -0.55, { mouth: "grin" }, t);
        P0(nenek, -4.3, 0.7, 0.7, { mouth: "smile" }, t);
        break;
      }
      case 3: { // gagal 1 hujan, tabungan dilindungi
        hujan.forEach((d, i) => {
          const fall = ((t * 2.6 + i * 0.37) % 1);
          // Hujan hanya di latar belakang aktor (z -3,4..-1,7)
          // supaya tetes tidak menembus kepala/badan pemeran.
          d.position.set(-5.5 + (i * 53 % 110) / 10, 5.6 - fall * 5.6, -3.4 + (i * 29 % 18) / 10);
          d.rotation.z = 0.18;
        });
        talk(laras, -1.9, 0.1, 0.4, t, { mouth: "o", alis: "kaget" });
        P0(roy, 0.8, 0.65, -0.3, {
          ekspresi: "gugupBerkeringat", mouth: "o", alis: "kaget", lean: 0.24,
          l: [0.45, 0.28, 0.5], r: [-0.05, 0.28, 0.55], head: [0.3, 0.1, 0], // dua telapak di permukaan atas tas
        }, t);
        tas.visible = true; tas.position.set(0.8, 0.58, 1.32); tas.rotation.y = -0.3; // celah dari dada, tangan di permukaan atas
        P0(bimo, 3.3, -0.7, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 4: { // gagal 2 terminal bus penuh, keramaian padat lagi
        keramaianBelakang(keramaian, t);
        talk(bimo, -2.4, 0, 0.45, t, { mouth: "flat", alis: "sedih" });
        P0(roy, 0.3, 0.7, -0.15, { mouth: "flat", emosi: "sedihDalam", head: [0.26, 0, 0.05], lean: 0.12 }, t);
        P0(sinta, 2.9, -0.6, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 5: { // gagal 3 kamar: tas tersembunyi + jaket ayah, HP mati
        talk(roy, -0.5, 0.4, 0.25, t, { mouth: "flat", emosi: "takutDitinggal", hold: "phone", r: [-0.3, 0.45, 0.36], head: [0.24, 0.08, 0.05] });
        tas.visible = true; tas.position.set(-2.6, 0.02, -0.15); // di lantai depan kasur, celah dari rangka
        if (u > 4.4) pelukJaket(roy, -0.5, 0.4, 0.25, t, { mouth: "flat", emosi: "takutDitinggal", talk: t >= 44.6 && t < 48 ? 1 : 0, tear: t > 46.2 });
        P0(laras, 2.8, -0.7, -0.55, { mouth: "flat", alis: "sedih" }, t);
        break;
      }
      case 6: { // proses patungan + telepon terminal
        talk(laras, -2.0, 0.1, 0.4, t, { ekspresi: "jatuhCinta", mouth: "grin", hold: "phone", r: [-0.34, 0.62, 0.3] });
        cheer(roy, 0.6, 0.65, -0.2, t, 0.6);
        cheer(bimo, 2.9, -0.6, -0.55, t, 1.4);
        cheer(sinta, -4.0, -0.9, 0.6, t, 2.2);
        P0(ibu, 4.5, 0.3, -0.65, { mouth: "grin" }, t);
        P0(nenek, 1.8, 1.5, 0.1, { mouth: "grin" }, t);
        break;
      }
      case 7: { // TITIK SEDIH: preset teriakMenahanLukaTersedu.
        // Roy duduk di tepi kasur peluk jaket Ayah, Ibu di samping.
        // 56-56,6 diam menahan luka; 56,6-58,92 TERIAK "Aku cuma
        // mau Ayah pulang!" (suara Roy sama, lebih keras pecah);
        // 58,92-60,4 RUNTUH tersedu-sedu bahu naik-turun air mata
        // deras; Ibu kaget reaksi penuh lalu 60,5 bicara memeluk
        // mengelus kepala sampai 65,6. Kamera shot-reverse-shot
        // wajah utuh (SHOT_PEMBICARA), bukan extreme memotong.
        const fase = t < 56.6 ? "diam" : t < 58.92 ? "teriak" : t < 60.4 ? "tersedu" : "dipeluk";
        const isak = fase === "tersedu" ? Math.abs(Math.sin(t * 5.6)) : fase === "dipeluk" ? Math.abs(Math.sin(t * 5.6)) * Math.max(0, 1 - (t - 60.4) / 2.4) : 0;
        const gemetar = fase === "teriak" ? Math.sin(t * 29) * 0.013 : Math.sin(t * 21) * 0.007;
        P0(roy, -0.58, -0.42, 0.1, {
          p: [-0.58 + gemetar, isak * 0.035, -0.42], hipY: 0.78 + isak * 0.028, // duduk di atas kasur lebar, bahu naik-turun tersedu
          lf: [0.17, 0.07, 0.4], rf: [-0.17, 0.07, 0.4],
          l: [0.3, 0.16 + isak * 0.03, 0.46], r: [-0.3, 0.16 + isak * 0.03, 0.46], // genggam sisi jaket, bukan masuk jaket
          lean: fase === "teriak" ? 0.05 : 0.22,
          ekspresi: fase === "diam" ? "sedih" : undefined, // manual: ekspresi menangis menimpa alis marah+mulut teriak
          mouth: fase === "teriak" ? "open" : fase === "tersedu" ? "o" : "flat",
          talk: 0, // mulut terbuka penuh saat teriak
          alis: fase === "teriak" ? "marah" : "sedih", // alis tegang saat teriak
          hidung: fase === "teriak" ? "kembang" : "kerut",
          emosi: fase === "teriak" ? "marahDitahan" : "takutDitinggal",
          tear: t > 57.4, lids: fase === "tersedu" ? 0.55 : 0.35,
          head: fase === "teriak" ? [-0.1 + Math.sin(t * 13) * 0.03, Math.sin(t * 9) * 0.05, 0.03]
            : [0.36 + isak * 0.07, Math.sin(t * 0.7) * 0.05, 0.07], // menunduk tersedu
        }, t);
        jaket.visible = true; jaket.scale.setScalar(0.62);
        jaket.position.set(-0.53 + gemetar, 1.0 + isak * 0.03, 0.08); jaket.rotation.y = 0.1; // celah kecil dari dada Roy
        // Ibu: kaget saat Roy teriak, lalu luluh memeluk mengelus.
        const elus = Math.sin(t * 2.6) * 0.035;
        P0(ibu, 0.58, -0.42, -0.16, {
          hipY: 0.78, lf: [0.17, 0.07, 0.4], rf: [-0.17, 0.07, 0.4],
          // Tangan kanan mengelus PERMUKAAN sisi kepala/bahu Roy
          // (target lama -0,86 masuk ke dalam kepala Roy).
          r: [-0.6 + elus * 0.5, 1.02 + elus, 0.2], l: [0.34, 0.14, 0.36],
          lean: 0.14,
          mouth: t >= 60.5 ? "open" : fase === "teriak" ? "o" : "flat",
          talk: t >= 60.5 && t < 65.5 ? 1 : 0,
          ekspresi: fase === "teriak" ? "kaget" : "sedih",
          alis: fase === "teriak" ? "kaget" : "sedih",
          emosi: "sedihDalam", tear: t > 59.2,
          head: [0.2, -0.3, -0.06],
        }, t);
        P0(laras, 3.1, -1.2, -0.55, { mouth: "flat", emosi: "sedihDalam", alis: "sedih" }, t);
        break;
      }
      case 8: { // papan 3 langkah mentor Ibu (65,6-72)
        if (t < 69.3) P0(ibu, -2.8, -0.8, 0.5, {
          talk: t >= 65.8 ? 1 : 0, mouth: "open", alis: "senang",
          l: [0.62, 0.78, -0.15], r: [-0.42, 0.02, 0.12], head: [0, 0.35, 0],
        }, t);
        else P0(ibu, -2.8, -0.8, 0.5, { mouth: "grin", alis: "senang" }, t);
        if (t < 69.3) pelukJaket(roy, 1.0, 0, -0.3, t, { mouth: "flat", emosi: "sedihDalam" });
        else cheer(roy, 1.0, 0, -0.2, t, 0.5);
        P0(laras, 3.0, -0.7, -0.55, { mouth: "grin" }, t);
        break;
      }
      case 9: { // payoff jam 12: Ayah pulang di gerbang, peluk
        keramaianBelakang(keramaian, t);
        cheer(ibu, -2.8, -0.5, 0.55, t, 0.9);
        if (u < 4.2) pelukJaket(roy, 0, 0.65, 0.05, t, { mouth: "flat", emosi: "takutDitinggal", tear: true });
        else if (u < 5.4) P0(roy, 0, 0.65, 0.05, { mouth: "o", alis: "kaget", head: [-0.15, 0, 0] }, t);
        else cheer(roy, 0, 0.65, 0.05, t, 0.4);
        // Ayah masuk lewat gerbang latar, berhenti 1,85 m dari Roy
        // (pelukan gestur tangan terbuka, kepala/badan tidak masuk).
        if (u > 3.4) jalanKe(ayah, 5.4, 1.85, 0.45, u - 3.4, t, 2.2);
        if (u > 5.6) P0(ayah, 1.85, 0.45, -0.45, { // tiba + bicara + tangan terbuka ke Roy
          mouth: t < 79.7 ? "open" : "grin", talk: t >= 77.6 && t < 79.7 ? 1 : 0,
          emosi: "bahagiaHaru", lean: 0.12,
          l: [0.5, 0.4, 0.3], r: [-0.25, 0.4, 0.45], head: [0.14, -0.2, 0],
        }, t);
        P0(laras, -4.4, 0.1, 0.65, { ekspresi: "maluMerona", p: [-4.4, Math.abs(Math.sin(t * 6 + 1.2)) * 0.1, 0.1], l: [0.5, 0.7, 0.2], r: [-0.5, 0.7, 0.2] }, t);
        cheer(bimo, 4.6, -1.6, -0.6, t, 2.0);
        cheer(sinta, -1.3, -1.9, 0.3, t, 2.8);
        break;
      }
      case 10: { // penutup kelompok + CTA loop keramaian
        keramaianBelakang(keramaian, t);
        // Barisan penutup jarak pusat 1,18 m + stagger kedalaman
        // 0,85 m (jarak nyata 1,45 m): kepala tidak saling masuk
        // seperti barisan lama 0,7 m.
        const row: [Aktor, number, number][] = [
          [nenek, -2.5, -0.85], [ibu, -1.25, -0.85], [ayah, 0, -0.85], [sinta, 1.25, -0.85], [bimo, 2.5, -0.85],
          [roy, -0.65, 0.55], [laras, 0.65, 0.55],
        ];
        row.forEach(([a, x, z], i) => {
          if (a === bimo) P0(bimo, x, z, 0.1, { ekspresi: "tertawa", p: [x, Math.abs(Math.sin(t * 6 + 2)) * 0.12, z], l: [0.55, 0.85, 0.12], r: [-0.55, 0.85, 0.12] }, t);
          else if (a === roy && t >= 81.8 && t < 84.5) talk(roy, x, z, 0.05, t, { mouth: "grin", emosi: "bahagiaHaru" });
          else if (a === laras && t >= 85.0 && t < 87.4) talk(laras, x, z, 0.15, t, { mouth: "grin" });
          else cheer(a, x, z, Math.sin(i * 2.1) * 0.16, t, i * 1.3);
        });
        break;
      }
    }

    // Kamera selalu terarah penuh ke pembicara/emosi shot ini.
    const shot = SHOT_PEMBICARA.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOT_PEMBICARA[SHOT_PEMBICARA.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    const vh = lerp(shot.vh[0], shot.vh[1], ease); // push-in halus
    let targetX = shot.x;
    if (shot.siapa === "ayah masuk tracking") {
      // ikuti Ayah berjalan masuk gerbang sampai berhenti bicara
      const k = smooth(clamp((t - 75.4) / 2.2));
      targetX = lerp(5.4, 1.85, k);
    }
    const look = new THREE.Vector3(targetX, shot.hy - 0.18 * vh, shot.z);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180)); // FOV 23
    camera.position.set(
      look.x + Math.sin(shot.yaw) * jarak + Math.sin(t * 0.6) * 0.015,
      look.y + 0.1 + Math.sin(t * 0.8) * 0.01,
      look.z + Math.cos(shot.yaw) * jarak,
    );
    camera.lookAt(look);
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

  // ===== AUDIT JARAK AMAN SEMUA ADEGAN (wajib sebelum render) =====
  // Posisi pemeran + kotak objek/latar/perabot per beat dicek
  // validasiJarakAmanAdegan(): antar karakter, karakter-objek,
  // objek-objek. Ada tembus = THROW, render ditolak.
  const pagarLatar = { nama: "pagar+rumah latar", x: 0, z: -6.8, lebar: 18, dalam: 0.3 };
  const spandukKiri = { nama: "tiang spanduk kiri", x: -2.9, z: -5.4, lebar: 0.15, dalam: 0.15 };
  const spandukKanan = { nama: "tiang spanduk kanan", x: 2.9, z: -5.4, lebar: 0.15, dalam: 0.15 };
  const dinding = { nama: "dinding interior", x: 0, z: -3.8, lebar: 19, dalam: 0.3 };
  validasiJarakAmanAdegan("beat0 keramaian hook",
    [{ nama: "laras", x: -2.5, z: 0.2 }, { nama: "bimo", x: -4.1, z: -0.9 }, { nama: "sinta", x: 3.3, z: -0.7 }, { nama: "raka", x: 4.7, z: 0.5 }, { nama: "roy", x: 0, z: 0.9 }],
    [{ nama: "mobil impian", x: -4.6, z: -2.4, lebar: 2.6, dalam: 1.15 }, pagarLatar, spandukKiri, spandukKanan]);
  validasiJarakAmanAdegan("beat1 foto diturunkan",
    [{ nama: "ibu", x: -2.75, z: -3.05 }, { nama: "roy", x: 0.4, z: 0.3 }, { nama: "laras", x: 2.7, z: -0.6 }],
    [{ nama: "foto keluarga", x: -1.55, z: -3.55, lebar: 1.7, dalam: 0.1 }, { nama: "sofa", x: 1.8, z: -2.75, lebar: 3.25, dalam: 0.9 }, { nama: "meja", x: 1.7, z: -1.55, lebar: 1.8, dalam: 0.9 }, dinding]);
  validasiJarakAmanAdegan("beat2 warung",
    [{ nama: "ibu", x: -2.5, z: -0.5 }, { nama: "roy", x: 0.2, z: 0.55 }, { nama: "laras", x: 2.7, z: -0.4 }, { nama: "nenek", x: -4.3, z: 0.7 }],
    [{ nama: "gerobak warung", x: -0.9, z: -2.2, lebar: 2.3, dalam: 1.1 }, pagarLatar, spandukKiri, spandukKanan]);
  validasiJarakAmanAdegan("beat3 hujan tabungan",
    [{ nama: "laras", x: -1.9, z: 0.1 }, { nama: "roy", x: 0.8, z: 0.65 }, { nama: "bimo", x: 3.3, z: -0.7 }],
    [{ nama: "tas tabungan", x: 0.8, z: 1.32, lebar: 0.66, dalam: 0.3 }, pagarLatar],
    [{ a: "roy", b: "tas tabungan", alasan: "telapak Roy di permukaan atas tas melindungi dari hujan" }]);
  validasiJarakAmanAdegan("beat4 terminal",
    [{ nama: "bimo", x: -2.4, z: 0 }, { nama: "roy", x: 0.3, z: 0.7 }, { nama: "sinta", x: 2.9, z: -0.6 }],
    [{ nama: "mobil terminal", x: 4.2, z: -2.8, lebar: 2.6, dalam: 1.15 }, pagarLatar, spandukKiri, spandukKanan]);
  validasiJarakAmanAdegan("beat5 kamar tas+jaket",
    [{ nama: "roy", x: -0.5, z: 0.4 }, { nama: "laras", x: 2.8, z: -0.7 }],
    [{ nama: "kasur kamar", x: -2.6, z: -2.0, lebar: 1.7, dalam: 2.7 }, { nama: "tas di lantai", x: -2.6, z: -0.15, lebar: 0.66, dalam: 0.3 }, dinding]);
  validasiJarakAmanAdegan("beat6 patungan",
    [{ nama: "laras", x: -2.0, z: 0.1 }, { nama: "roy", x: 0.6, z: 0.65 }, { nama: "bimo", x: 2.9, z: -0.6 }, { nama: "sinta", x: -4.0, z: -0.9 }, { nama: "ibu", x: 4.5, z: 0.3 }, { nama: "nenek", x: 1.8, z: 1.5 }],
    [pagarLatar, spandukKiri, spandukKanan]);
  validasiJarakAmanAdegan("beat7 kasur teriak tersedu dipeluk ibu",
    [{ nama: "roy", x: -0.58, z: -0.42 }, { nama: "ibu", x: 0.58, z: -0.42 }, { nama: "laras", x: 3.1, z: -1.2 }],
    [{ nama: "kasur lebar", x: 0, z: -1.75, lebar: 2.8, dalam: 2.7 }, { nama: "sofa", x: 3.6, z: -2.6, lebar: 2.45, dalam: 0.9 }, { nama: "foto keluarga", x: -1.6, z: -3.55, lebar: 1.7, dalam: 0.1 }, dinding],
    [
      { a: "roy", b: "ibu", min: 1.12, alasan: "duduk samping rapat di kasur, Ibu mengelus permukaan kepala/bahu Roy" },
      { a: "roy", b: "kasur lebar", alasan: "Roy duduk di atas kasur" },
      { a: "ibu", b: "kasur lebar", alasan: "Ibu duduk di atas kasur" },
    ]);
  validasiJarakAmanAdegan("beat8 papan langkah",
    [{ nama: "ibu", x: -2.8, z: -0.8 }, { nama: "roy", x: 1.0, z: 0 }, { nama: "laras", x: 3.0, z: -0.7 }],
    [{ nama: "papan langkah", x: -1.7, z: -3.52, lebar: 4.4, dalam: 0.15 }, dinding]);
  validasiJarakAmanAdegan("beat9 ayah pulang gerbang",
    [{ nama: "ibu", x: -2.8, z: -0.5 }, { nama: "roy", x: 0, z: 0.65 }, { nama: "ayah", x: 1.85, z: 0.45 }, { nama: "laras", x: -4.4, z: 0.1 }, { nama: "bimo", x: 4.6, z: -1.6 }, { nama: "sinta", x: -1.3, z: -1.9 }],
    [pagarLatar, spandukKiri, spandukKanan]);
  validasiJarakAmanAdegan("beat10 barisan penutup",
    [{ nama: "nenek", x: -2.5, z: -0.85 }, { nama: "ibu", x: -1.25, z: -0.85 }, { nama: "ayah", x: 0, z: -0.85 }, { nama: "sinta", x: 1.25, z: -0.85 }, { nama: "bimo", x: 2.5, z: -0.85 }, { nama: "roy", x: -0.65, z: 0.55 }, { nama: "laras", x: 0.65, z: 0.55 }],
    [pagarLatar, spandukKiri, spandukKanan]);
  // Titik kontak berisiko: tangan Ibu di permukaan kepala Roy,
  // jaket pelukan diberi celah dari dada.
  validasiTanganKontak("tangan ibu mengelus roy", [-0.02, 1.8, -0.22], [-0.58, 1.87, -0.42], 0.53);
  validasiPropertiPelukan("jaket ayah dipeluk roy", 0.5, 0.07);

  update(0);
  return { scene, camera, duration: 88, update, overlay, lines: TB_LINES };
}
