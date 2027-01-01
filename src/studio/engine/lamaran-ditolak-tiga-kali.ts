
// Ditolak Tiga Kali, Ternyata Bukan Aku — romantis alur KerjaBae
// versi orisinal, plot twist nine 2027-01-01. Roy duduk teras,
// rombongan Maya lewat, Roy kaget+pede akan dilamar, flashback
// ditolak 3x, ternyata yang dilamar tetangga Sinta, Maya hanya
// pendamping pengantin, kali ini Maya datang SENDIRI ke rumah Roy.
// SOUL penjiwaan, GERAKAN jalan/duduk/jongkok/berlutut kontak pas,
// objek dipegang tangan ke tangan dilarang melayang, anti-tembus,
// tanpa gigi, blush hanya malu, mata love hanya happy ending,
// piano pelan momen tertentu sesuai dialog, kamera bersih wajah utuh.
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph, tube } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { hipYDudukTempel, validasiDudukPantatTempel, validasiJarakAmanAdegan, validasiObjekDipegang, validasiPoseKontakPas, validasiTanganKontak } from "./jarak-aman";

export interface DtLine { start: number; dur: number; speaker: string; text: string }
export const DT_LINES: DtLine[] = [
  { start: 0.5, dur: 4.775, speaker: "roy", text: "Maya...? Tiga kali aku ditolak Maya. Pagi ini dia lewat depan rumahku bawa keluarga dan seserahan..." },
  { start: 5.525, dur: 5.369, speaker: "roy", text: "Tunggu... seserahan, kotak cincin, keluarga Maya semua datang... Ini pasti buat aku. Akhirnya Maya melamar aku!" },
  { start: 11.144, dur: 1.885, speaker: "maya", text: "Pak, rumahnya yang sebelah sana, kan?" },
  { start: 13.279, dur: 2.087, speaker: "ayah", text: "Iya, Nak. Pelan-pelan, jangan sampai salah." },
  { start: 16.516, dur: 3.623, speaker: "roy", text: "Maya, bunga ini buat kamu. Aku serius, aku mau kita lebih dari teman." },
  { start: 20.389, dur: 2.135, speaker: "maya", text: "Maaf, Roy... aku belum siap." },
  { start: 22.774, dur: 2.454, speaker: "roy", text: "Penolakan pertama. Bunganya tetap kubawa pulang." },
  { start: 25.978, dur: 4.464, speaker: "roy", text: "Kamu kehujanan terus, biar aku saja yang basah. Maya, kasih aku kesempatan sekali lagi." },
  { start: 30.692, dur: 3.153, speaker: "maya", text: "Roy... kita teman saja ya. Aku takut menyakiti kamu." },
  { start: 34.095, dur: 3.359, speaker: "roy", text: "Penolakan kedua. Payungnya tetap kupegang sampai dia naik bus." },
  { start: 38.204, dur: 3.304, speaker: "roy", text: "Aku sudah kerja, sudah nabung. Maya, mau tidak kamu jadi istriku?" },
  { start: 41.758, dur: 2.104, speaker: "maya", text: "Jangan sekarang, Roy. Maaf... aku pergi dulu." },
  { start: 44.113, dur: 3.063, speaker: "roy", text: "Penolakan ketiga. Kursi di sebelahku kosong lagi." },
  { start: 48.226, dur: 5.209, speaker: "roy", text: "Sejak itu aku kerja lebih keras. Tiga bunga kering ini kusimpan, bukan buat sedih... buat bukti aku pernah berani." },
  { start: 53.685, dur: 1.793, speaker: "bimo", text: "Roy, masih disimpan juga bunga itu?" },
  { start: 55.728, dur: 2.996, speaker: "roy", text: "Biar aku ingat, Bimo. Berani itu tidak pernah sia-sia." },
  { start: 59.574, dur: 3.182, speaker: "roy", text: "Sebentar, aku ganti baju dulu ya. Masa dilamar pakai kaus tidur." },
  { start: 63.006, dur: 1.941, speaker: "maya", text: "Roy? Kamu... mau ke mana?" },
  { start: 65.197, dur: 2.852, speaker: "roy", text: "Tenang, Maya. Aku sudah siap dari tiga penolakan yang lalu." },
  { start: 68.299, dur: 4.319, speaker: "ayah", text: "Nak Roy, rumah Sinta sebelah mana ya? Kami mau melamar Sinta, Maya ini pendamping pengantinnya." },
  { start: 72.868, dur: 2.443, speaker: "burt", text: "Sebelah sini, Pak! Rumah Sinta yang pagarnya hijau!" },
  { start: 75.562, dur: 2.464, speaker: "dimas", text: "Maaf ya, Roy, kami salah berhenti di depan rumahmu." },
  { start: 78.275, dur: 2.197, speaker: "roy", text: "Oh... sebelah, Pak. Biar saya antar." },
  { start: 81.822, dur: 2.484, speaker: "bimo", text: "Roy... maaf, aku tidak jadi ketawa." },
  { start: 84.556, dur: 2.382, speaker: "ibu", text: "Yang sabar ya, Nak. Ibu tahu rasanya." },
  { start: 87.188, dur: 3.299, speaker: "roy", text: "Tidak apa-apa, Bu. Yang dilamar tetangga, yang deg-degan aku." },
  { start: 91.337, dur: 2.282, speaker: "sopir", text: "Mas Roy, seserahan yang ini berat, biar saya saja." },
  { start: 93.869, dur: 3.478, speaker: "roy", text: "Tidak apa-apa, Pak, saya bantu. Hari bahagia orang jangan sampai kurang tangan." },
  { start: 97.597, dur: 1.594, speaker: "pengawal", text: "Kotak cincinnya, Mas Dimas." },
  { start: 99.442, dur: 2.303, speaker: "dimas", text: "Sinta, mau tidak kamu jadi istriku?" },
  { start: 101.994, dur: 1.91, speaker: "sinta", text: "Mau, Dimas. Aku terima." },
  { start: 105.054, dur: 2.382, speaker: "maya", text: "Roy... bunga kering ini... masih kamu simpan?" },
  { start: 107.686, dur: 2.259, speaker: "roy", text: "Tiga-tiganya. Satu buat tiap penolakan." },
  { start: 110.195, dur: 4.828, speaker: "maya", text: "Aku menolak bukan karena tidak cinta, Roy. Aku takut... takut tidak bisa membahagiakan kamu." },
  { start: 115.272, dur: 3.245, speaker: "roy", text: "Tidak apa-apa, Maya. Aku pulang dulu. Selamat buat Sinta ya." },
  { start: 120.068, dur: 1.96, speaker: "roy", text: "Maya...? Kamu datang sendiri?" },
  { start: 122.278, dur: 4.839, speaker: "maya", text: "Iya, Roy. Kali ini aku datang sendiri ke rumahmu. Bukan rombongan, bukan pendamping pengantin." },
  { start: 127.367, dur: 5.126, speaker: "maya", text: "Yang dilamar memang bukan kamu. Tapi yang aku cari dari tadi... kamu. Kali ini jangan ditolak ya?" },
  { start: 132.743, dur: 3.461, speaker: "roy", text: "Tiga kali ditolak, sekali salah alamat... hatiku tetap di sini." },
  { start: 136.455, dur: 1.179, speaker: "ibu", text: "Akhirnya, Nak..." },
  { start: 138.684, dur: 2.227, speaker: "maya", text: "Besok aku datang lagi ya, Roy. Sendiri juga." },
  { start: 141.16, dur: 2.044, speaker: "roy", text: "Siap. Kaus tidurnya kuganti dari sekarang." },
  { start: 143.454, dur: 3.159, speaker: "roy", text: "Menurut kalian, salah alamat itu musibah atau jodoh? Komentar ya." }
];
export const DT_BEATS = DT_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-ditolak" }));
export const DT_DUR = 148;

export function createLamaranDitolak() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#cfe4f2");
  scene.fog = new THREE.Fog("#d8eaf4", 36, 95);
  scene.add(new THREE.HemisphereLight("#eaf4ff", "#8aa87e", 1.12));
  const sun = new THREE.DirectionalLight("#ffedd2", 1.75);
  sun.position.set(8, 15, 11); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 0.5, far: 70 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.65); fill.position.set(-10, 8, 13); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 260);

  // ---------- SET dua rumah ----------
  const rumah = new THREE.Group(); scene.add(rumah);
  const matahari = sph(3.4, mat("#f6c99a", 0.5, "#f0b98a", 0.9), 0, 5.2, 34, rumah, 24);
  matahari.scale.z = 0.25; matahari.visible = false;
  const kursiY = 0.58;
  const buatRumah = (cx: number, dinding: string, atap: string, pagar: string) => {
    const g = new THREE.Group(); g.position.set(cx, 0, 0); rumah.add(g);
    box(6.4, 5.2, 0.5, mat(dinding, 0.9), 0, 2.6, -3.4, g);
    const a = box(7.0, 0.35, 2.4, mat(atap, 0.85), 0, 5.45, -2.9, g); a.rotation.x = 0.14;
    box(5.6, 0.18, 2.2, mat("#d8cfc0", 0.92), 0, 0.09, -1.9, g); // lantai teras
    const at = box(6.0, 0.16, 2.6, mat(atap, 0.85), 0, 3.55, -2.1, g); at.rotation.x = 0.1;
    [-2.7, 2.7].forEach((x) => cyl(0.09, 0.09, 3.5, mat("#fdf6ec", 0.7), x, 1.75, -1.05, g, 10));
    box(1.5, 2.7, 0.16, mat("#7a5638", 0.8), -1.4, 1.35, -3.1, g);
    [1.2, 2.3].forEach((x) => { box(1.05, 1.35, 0.12, mat("#fdf6ec", 0.7), x, 2.9, -3.12, g); box(0.9, 1.2, 0.14, mat("#9ec8e8", 0.3), x, 2.9, -3.1, g); });
    // pagar depan dengan celah gerbang tengah
    [-2.15, 2.15].forEach((x) => { box(2.3, 0.1, 0.08, mat(pagar, 0.65), x, 1.02, 0.55, g); box(2.3, 0.1, 0.08, mat(pagar, 0.65), x, 0.45, 0.55, g); });
    for (let i = 0; i < 9; i++) { const x = -3.1 + i * 0.78; if (Math.abs(x) > 0.85) box(0.09, 1.1, 0.09, mat(pagar, 0.65), x, 0.55, 0.55, g); }
    return g;
  };
  buatRumah(-4.4, "#f2e2c4", "#a86a5c", "#57b2a8");
  buatRumah(4.4, "#e8f0e2", "#7a9a6a", "#4e9a5a"); // pagar hijau Sinta
  {
    const rumput = mesh(new THREE.PlaneGeometry(90, 60), mat("#82ba82", 0.95), 0, -0.06, 0, rumah, false);
    rumput.rotation.x = -Math.PI / 2;
    box(44, 0.06, 3.6, mat("#9aa0a8", 0.92), 0, 0, 2.7, rumah); // jalan
    box(44, 0.08, 1.1, mat("#d8cfc0", 0.9), 0, 0.02, 0.95, rumah);
    [[-11, -4, 1.15], [11, -4, 1.1], [-14, 5, 1], [14, 5, 1.05]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 7 + 2); p.position.set(x, 0, z); rumah.add(p);
    });
    [[-7.8, 0.2], [-1.2, 0.1], [1.4, 0.1], [7.8, 0.2]].forEach(([x, z], i) =>
      sph(0.42, mat(i % 2 ? "#f2a7c3" : "#7ac74f", 0.9), x, 0.32, z, rumah, 12));
  }
  const kursi = (parent: THREE.Group, x: number, z: number, warna = "#8a6242") => {
    box(1.15, 0.16, 0.72, mat(warna, 0.85), x, 0.5, z - 0.08, parent); // top 0,58 tepi depan z+0,28
    box(1.15, 1.15, 0.16, mat(warna, 0.85), x, 1.15, z - 0.48, parent);
    [-0.48, 0.48].forEach((dx) => box(0.12, 0.5, 0.6, mat("#3a3f48", 0.7), x + dx, 0.25, z - 0.05, parent));
  };
  kursi(rumah, -5.0, -1.7); kursi(rumah, -3.55, -1.7);
  kursi(rumah, 4.4, -1.7, "#7a9a6a"); kursi(rumah, 5.85, -1.7, "#7a9a6a");
  box(0.95, 0.1, 0.8, mat("#b98a5e", 0.85), -4.28, 0.78, -1.55, rumah);
  box(0.12, 0.78, 0.12, mat("#8a6242", 0.85), -4.28, 0.39, -1.55, rumah);
  box(2.6, 0.12, 1.0, mat("#b98a5e", 0.85), 4.9, 0.72, -0.65, rumah); // meja seserahan
  [-1.1, 1.1].forEach((dx) => box(0.12, 0.72, 0.12, mat("#8a6242", 0.85), 4.9 + dx, 0.36, -0.65, rumah));

  // ---------- SET kafe / hujan / taman / kerja ----------
  const kafe = new THREE.Group(); scene.add(kafe);
  {
    box(14, 0.14, 7, mat("#d8c49a", 0.92), 0, -0.07, 0.5, kafe);
    box(14, 5.6, 0.24, mat("#f6ecd8", 0.9), 0, 2.8, -2.6, kafe);
    [-4, 0, 4].forEach((x) => { box(2.2, 2.0, 0.12, mat("#fdf6ec", 0.7), x, 3.1, -2.44, kafe); box(2.0, 1.8, 0.14, mat("#bfe0f2", 0.35), x, 3.1, -2.42, kafe); });
    cyl(0.95, 0.95, 0.1, mat("#ffffff", 0.7), 0, 0.92, 0, kafe, 24);
    cyl(0.08, 0.08, 0.92, mat("#8a6242", 0.8), 0, 0.46, 0, kafe, 10);
    kursi(kafe, -1.55, 0, "#a87a52"); kursi(kafe, 1.55, 0, "#a87a52");
    const p = bubbleTree(0.9, 11); p.position.set(-5.2, 0, -1.4); kafe.add(p);
  }
  const hujan = new THREE.Group(); scene.add(hujan);
  const NP = 260, rainPos = new Float32Array(NP * 3);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#cfe8f8", size: 0.07, transparent: true, opacity: 0.65, depthWrite: false }));
  rain.frustumCulled = false; hujan.add(rain);
  {
    const r = mesh(new THREE.PlaneGeometry(60, 40), mat("#7aa87e", 0.95), 0, -0.06, 0, hujan, false); r.rotation.x = -Math.PI / 2;
    box(30, 0.06, 3.4, mat("#8a949e", 0.92), 0, 0, 2.4, hujan);
    [-2.6, 2.6].forEach((x) => cyl(0.07, 0.07, 3.2, mat("#57b2a8", 0.6), x, 1.6, -1.9, hujan, 10));
    const a = box(6.2, 0.16, 2.0, mat("#3a9a8a", 0.7), 0, 3.3, -1.7, hujan); a.rotation.x = 0.1;
    box(5.2, 0.14, 0.6, mat("#8a6242", 0.8), 0, 0.62, -1.9, hujan);
    const p = bubbleTree(1.05, 5); p.position.set(7.5, 0, -3); hujan.add(p);
  }
  const taman = new THREE.Group(); scene.add(taman);
  {
    const r = mesh(new THREE.PlaneGeometry(70, 44), mat("#82ba82", 0.95), 0, -0.06, 0, taman, false); r.rotation.x = -Math.PI / 2;
    box(3.6, 0.16, 0.72, mat("#8a6242", 0.8), 0, 0.5, -0.08, taman);
    box(3.6, 0.14, 0.16, mat("#7a5638", 0.8), 0, 1.28, -0.52, taman);
    box(3.6, 0.14, 0.16, mat("#7a5638", 0.8), 0, 0.95, -0.52, taman);
    [-1.55, 1.55].forEach((x) => box(0.16, 0.58, 0.8, mat("#3a3f48", 0.7), x, 0.29, 0, taman));
    [[-6, -4, 1.2], [6.5, -4, 1.1], [-9, 2, 1], [9, 2, 1.05]].forEach(([x, z, s], i) => { const p = bubbleTree(s, i * 3 + 8); p.position.set(x, 0, z); taman.add(p); });
    [[-3.2, 0.6], [3.4, 0.6], [-2.4, -1.6], [2.6, -1.6]].forEach(([x, z], i) => sph(0.45, mat(i % 2 ? "#f2a7c3" : "#7ac74f", 0.9), x, 0.34, z, taman, 12));
  }
  const kerja = new THREE.Group(); scene.add(kerja);
  {
    box(14, 0.14, 7, mat("#c8b898", 0.92), 0, -0.07, 0.5, kerja);
    box(14, 5.4, 0.24, mat("#e8dcc4", 0.9), 0, 2.7, -2.6, kerja);
    box(3.4, 0.14, 1.2, mat("#8a6242", 0.85), -1.2, 0.95, -0.4, kerja);
    [-1.5, 1.5].forEach((dx) => box(0.14, 0.95, 0.14, mat("#7a5638", 0.85), -1.2 + dx, 0.48, -0.4, kerja));
    box(1.3, 0.9, 0.9, mat("#a87a52", 0.85), 2.2, 0.45, -0.6, kerja);
    box(1.1, 0.75, 0.8, mat("#b98a5e", 0.85), 2.25, 1.28, -0.6, kerja);
    kursi(kerja, -1.2, 0.55, "#a87a52");
    cyl(0.5, 0.5, 0.18, mat("#3a3f48", 0.8), -4.4, 0.5, -1.2, kerja, 18).rotation.x = Math.PI / 2;
  }

  // ---------- PROPERTI dipegang pas ----------
  const buatBuket = (kering = false) => {
    const g = new THREE.Group(); scene.add(g);
    cyl(0.05, 0.14, 0.55, mat(kering ? "#c8a878" : "#7ac74f", 0.8), 0, -0.2, 0, g, 10);
    [[0, 0.18, 0], [-0.18, 0.08, 0.08], [0.18, 0.08, 0.08], [-0.1, 0.3, -0.05], [0.12, 0.32, -0.04]].forEach(([x, y, z], i) =>
      sph(0.14, mat(kering ? ["#d8b878", "#c89858", "#e2c488"][i % 3] : ["#f28ab2", "#f6c453", "#e86a92"][i % 3], 0.7), x, y, z, g, 12));
    return g;
  };
  const buket = buatBuket(); buket.scale.setScalar(0.78); const bungaKering = buatBuket(true);
  const gelas = new THREE.Group(); scene.add(gelas);
  cyl(0.11, 0.09, 0.24, mat("#ffffff", 0.5), 0, 0, 0, gelas, 14);
  cyl(0.1, 0.1, 0.03, mat("#8a5a3a", 0.6), 0, 0.1, 0, gelas, 14);
  const payung = new THREE.Group(); scene.add(payung);
  {
    const k = mesh(new THREE.ConeGeometry(1.55, 0.55, 20, 1, true), mat("#57b2a8", 0.7), 0, 0, 0, payung);
    void k; cyl(0.035, 0.035, 1.7, mat("#3a3f48", 0.6), 0, -0.85, 0, payung, 8);
  }
  const kotakCincin = new THREE.Group(); scene.add(kotakCincin);
  box(0.42, 0.22, 0.42, mat("#8a2f5e", 0.6), 0, 0, 0, kotakCincin);
  box(0.44, 0.08, 0.44, mat("#f6c453", 0.45), 0, 0.14, 0, kotakCincin);
  const seserahan: THREE.Group[] = [];
  ["#f2a7c3", "#a8c8e8", "#f6c453"].forEach((c) => {
    const g = new THREE.Group(); scene.add(g);
    box(0.95, 0.62, 0.75, mat(c, 0.75), 0, 0, 0, g);
    box(0.99, 0.12, 0.79, mat("#ffffff", 0.7), 0, 0.36, 0, g);
    seserahan.push(g);
  });
  const buku = new THREE.Group(); scene.add(buku);
  box(0.6, 0.1, 0.8, mat("#57b2a8", 0.7), 0, 0, 0, buku);
  box(0.54, 0.05, 0.74, mat("#ffffff", 0.9), 0, 0.06, 0, buku);
  const tas = box(0.52, 0.62, 0.26, mat("#c9a7e8", 0.8), 0, -5, 0, scene);

  // ---------- CAST anti-kembar, look segar ----------
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 12, motif: 9, outfit: "navy" },
    { nama: "maya", id: 44, motif: 23, outfit: "kebayaC" },
    { nama: "ayah", id: 68, motif: 35, outfit: "jacket" },
    { nama: "ibuMaya", id: 105, motif: 41, outfit: "kebayaM" },
    { nama: "dimas", id: 150, motif: 14, outfit: "plaid" },
    { nama: "sinta", id: 172, motif: 27, outfit: "kebayaC" },
    { nama: "ibu", id: 100, motif: 48, outfit: "kebayaM" },
    { nama: "bimo", id: 82, motif: 52, outfit: "mustard" },
    { nama: "burt", id: 135, motif: 60, outfit: "mustard" },
    { nama: "pengawal1", id: 18, motif: 3, outfit: "navy" },
    { nama: "pengawal2", id: 88, motif: 18, outfit: "navy" },
    { nama: "sopir", id: 190, motif: 31, outfit: "jacket" },
  ]);
  castAnti[0].spec.hairStyle = "curtain";
  castAnti[1].spec.hairStyle = "waves";
  castAnti[5].spec.hairStyle = "bunTinggi";
  validasiCastAntiKembar(castAnti);
  interface Aktor { c: Character; motif: number; nama: string }
  const aktor: Record<string, Aktor> = {};
  castAnti.forEach((ca) => { const c = new Character(ca.spec); scene.add(c.root); aktor[ca.nama] = { c, motif: ca.motif!, nama: ca.nama }; });
  const all = Object.values(aktor);
  const FEMALE = new Set(["maya", "ibuMaya", "sinta", "ibu", "burt"]);
  const LAYER: Record<string, Pose["layer"]> = { roy: "hoodie", maya: "cardigan", ayah: "jas", ibuMaya: "cardigan", dimas: "sweaterVest", sinta: "cardigan", ibu: "none", bimo: "jaketDenim", burt: "cardigan", pengawal1: "jas", pengawal2: "jas", sopir: "none" };
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.root.visible = true;
    a.c.pose({ layer: LAYER[a.nama] ?? "none", p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2 + x) * 0.035, 0.08], r: [-0.44, -0.02 + Math.cos(t * 2 + z) * 0.035, 0.08],
      mouth: "smile", ...extra }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const duduk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, { p: [x, 0, z], hipY: hipYDudukTempel(kursiY, FEMALE.has(a.nama)),
      lf: [0.17, 0.075, 0.6], rf: [-0.17, 0.075, 0.6],
      l: [0.34, 0.1, 0.38], r: [-0.34, 0.1, 0.38], lean: 0.06, ...extra }, t);
  const talk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, { talk: 1, mouth: "open", alis: "senang",
      l: [0.48, 0.28 + Math.sin(t * 3.2) * 0.08, 0.32], r: [-0.42, 0.04 + Math.cos(t * 2.7) * 0.06, 0.24],
      lean: 0.05, head: [Math.sin(t * 2.2) * 0.04, Math.sin(t * 1.25) * 0.09, 0], ...extra }, t);
  const talkDuduk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    duduk(a, x, z, ry, t, { talk: 1, mouth: "open", alis: "senang",
      l: [0.46, 0.3 + Math.sin(t * 3.2) * 0.07, 0.4], r: [-0.36, 0.12, 0.38], ...extra });
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.4);
    P0(a, x, z, ry, { p: [x, Math.abs(Math.cos(t * 5.4)) * 0.05, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.14, s * 0.36], rf: [-0.18, 0.08 + Math.max(0, -s) * 0.14, -s * 0.36],
      l: [0.44, 0, -s * 0.28], r: [-0.44, 0, s * 0.28], lean: 0.07, ...extra }, t);
  };
  const bawaDua = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    jalan(a, x, z, ry, t, { l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5], ...extra });

  // rombongan: posisi relatif pemimpin Maya
  const rombongan = (leadX: number, t: number, jalanTerus: boolean, extraMaya: Partial<Pose> = {}) => {
    const f = jalanTerus ? jalan : (a: Aktor, x: number, z: number, ry: number, tt: number, e: Partial<Pose> = {}) => P0(a, x, z, ry, e, tt);
    f(aktor.maya, leadX, 1.7, 1.25, t, { mouth: "grin", l: [0.34, 0.2, 0.48], r: [-0.34, 0.2, 0.48], head: [0.04, -0.4, 0], ...extraMaya });
    buket.position.set(leadX + 0.42, 1.18, 1.78); buket.rotation.set(0.2, 0, 0.15); buket.visible = true;
    f(aktor.ayah, leadX - 1.5, 2.35, 1.25, t, { mouth: "smile" });
    f(aktor.ibuMaya, leadX - 1.5, 1.05, 1.25, t, { mouth: "grin" });
    f(aktor.dimas, leadX - 3.0, 1.7, 1.25, t, { mouth: "grin", head: [0, 0.2, 0] });
    bawaDua(aktor.pengawal1, leadX - 4.5, 2.35, 1.25, t, { ekspresi: "tekad" });
    kotakCincin.position.set(leadX - 4.08, 1.22, 2.42); kotakCincin.visible = true;
    bawaDua(aktor.pengawal2, leadX - 4.5, 1.05, 1.25, t, { ekspresi: "tekad" });
    seserahan[0].position.set(leadX - 4.05, 1.25, 1.12); seserahan[0].visible = true;
    bawaDua(aktor.sopir, leadX - 6.0, 1.7, 1.25, t, {});
    seserahan[1].position.set(leadX - 5.55, 1.25, 1.78); seserahan[1].visible = true;
    seserahan[2].position.set(leadX - 3.0, 1.25, 2.5); seserahan[2].visible = false;
  };

  interface Shot { t0: number; t1: number; x: number; hy: number; z: number; vh: [number, number]; yaw: number }
  const S = (t0: number, t1: number, x: number, z: number, yaw = 0.15, hy = 1.95, vh: [number, number] = [2.6, 2.4]): Shot => ({ t0, t1, x, hy, z, vh, yaw });
  const W = (t0: number, t1: number, x: number, z: number, yaw = 0.05, vh: [number, number] = [6.2, 5.8]): Shot => S(t0, t1, x, z, yaw, 2.0, vh);
  const SHOTS: Shot[] = [
    W(0, 2.2, -4.2, 0.2, 0.15, [5.4, 5.0]), S(2.2, 5.53, -5.0, -1.7, 0.25), S(5.53, 11.14, -5.0, -1.7, 0.1, 1.95, [2.3, 2.05]),
    S(11.14, 13.28, -3.4, 1.7, -0.7), S(13.28, 16.52, -4.9, 2.35, -0.7),
    S(16.52, 20.39, -1.55, 0, 0.55), S(20.39, 22.77, 1.55, 0, -0.55), S(22.77, 25.98, -1.55, 0, 0.4),
    S(25.98, 30.69, -0.85, 0.2, 0.45), S(30.69, 34.09, 0.85, 0.2, -0.45), S(34.09, 38.2, -0.85, 0.2, 0.35),
    S(38.2, 41.76, -0.9, 0, 0.4), S(41.76, 44.11, 1.1, 0.2, -0.5), W(44.11, 48.23, 0, 0, 0.05, [4.6, 4.2]),
    S(48.23, 53.69, -1.2, 0.55, 0.3), S(53.69, 55.73, 0.6, 0.6, -0.5), S(55.73, 59.57, -1.2, 0.55, 0.25),
    S(59.57, 63.01, -5.0, -1.7, 0.35), S(63.01, 65.2, -2.6, 1.7, -0.65), S(65.2, 68.3, -5.0, -1.7, 0.35),
    S(68.3, 72.87, -4.1, 2.35, -0.65), S(72.87, 75.56, 2.6, 0.9, 0.5), S(75.56, 78.28, -5.6, 1.7, -0.6),
    S(78.28, 81.82, -5.0, -1.7, -0.68, 1.95, [2.4, 2.15]), W(81.82, 84.56, 0, 0.6),
    S(84.56, 87.19, -3.55, -1.7, -0.3), S(87.19, 91.34, -5.0, -1.7, 0.2),
    S(91.34, 93.87, -6.2, 1.7, -0.5), W(93.87, 97.6, -3.0, 0.6, 0.1, [5.6, 5.2]),
    S(97.6, 99.44, 2.4, 1.2, -0.4), S(99.44, 101.99, 4.4, -0.5, 0.35), S(101.99, 105.05, 4.4, -1.7, -0.25),
    S(105.05, 107.69, 3.9, 0.55, -0.45), S(107.69, 110.19, 2.7, 0.15, 0.55),
    S(110.19, 115.27, 3.9, 0.55, -0.45), W(115.27, 120.07, 0, 0.4),
    W(120.07, 122.28, 1.7, 0.9, 0.05, [6.4, 6.0]), S(122.28, 127.37, -3.2, 1.2, -0.55),
    S(127.37, 132.74, -4.3, -0.6, 0.45, 1.95, [2.4, 2.15]), S(132.74, 136.45, -5.0, -1.2, 0.3),
    S(136.45, 138.68, -5.9, -2.4, 0.4), S(138.68, 141.16, -3.55, -1.7, -0.35),
    S(141.16, 143.45, -5.0, -1.7, 0.3), S(143.45, 148.01, -4.3, -1.7, 0.08, 1.9, [3.9, 3.6]),
  ];
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShotT0 = -1, camLastT = -1;

  const update = (t: number) => {
    const flash = t >= 16.52 && t < 59.57;
    rumah.visible = !flash; kafe.visible = t >= 16.52 && t < 25.98;
    hujan.visible = t >= 25.98 && t < 38.2; taman.visible = t >= 38.2 && t < 48.23;
    kerja.visible = t >= 48.23 && t < 59.57;
    matahari.visible = t >= 138.68;
    (scene.background as THREE.Color).set(t >= 25.98 && t < 38.2 ? "#a8c4dc" : t >= 120.07 ? "#f2d8c0" : "#cfe4f2");
    sun.intensity = t >= 25.98 && t < 38.2 ? 1.25 : t >= 138.68 ? 1.3 : 1.75;
    all.forEach((a) => { a.c.root.visible = false; });
    buket.visible = false; bungaKering.visible = false; gelas.visible = false;
    payung.visible = false; kotakCincin.visible = false; buku.visible = false; tas.visible = false;
    seserahan.forEach((s) => { s.visible = false; });

    if (t < 16.52) { // HOOK teras, rombongan lewat, Roy kaget lalu pede
      const lead = lerp(-10.5, -2.6, smooth(clamp(t / 15)));
      rombongan(lead, t, true);
      const pede = t >= 5.53;
      duduk(aktor.roy, -5.0, -1.7, 0.3, t, {
        ekspresi: pede ? "sombong" : "kaget", emosi: pede ? undefined : undefined,
        mouth: pede ? "grin" : "o", talk: 1,
        head: [pede ? -0.08 : 0.05, -0.45, 0], lean: pede ? -0.04 : 0.1,
        l: [0.52, pede ? 0.45 : 0.35, 0.42], r: [-0.3, 0.3, 0.45],
      });
      gelas.visible = true; gelas.position.set(-4.42, 1.28, -1.28); // di tangan Roy, berhenti
      if (t >= 11.14) { // Maya/Ayah bicara sambil lewat
        P0(aktor.maya, lead, 1.7, 0.6, { talk: 1, mouth: "open", l: [0.34, 0.2, 0.48], r: [-0.34, 0.2, 0.48], head: [0.04, -0.5, 0] }, t);
        if (t >= 13.28) P0(aktor.ayah, lead - 1.5, 2.35, 0.6, { talk: 1, mouth: "open" }, t);
      }
    } else if (t < 25.98) { // flashback kafe
      duduk(aktor.roy, -1.55, 0, 0.75, t, { talk: t < 20.39 ? 1 : 0, mouth: t < 20.39 ? "open" : "flat",
        ekspresi: t >= 22.77 ? "sedih" : undefined, head: [t >= 22.77 ? 0.3 : 0.05, -0.4, 0],
        l: [0.55, 0.32, 0.55], r: [-0.2, 0.3, 0.5] });
      duduk(aktor.maya, 1.55, 0, -0.75, t, { talk: t >= 20.39 && t < 22.77 ? 1 : 0,
        mouth: t >= 20.39 && t < 22.77 ? "open" : "smile", head: [0.22, 0.35, 0.05],
        l: [0.3, 0.12, 0.42], r: [-0.3, 0.12, 0.42] });
      buket.visible = true;
      const u = smooth(clamp((t - 20.39) / 1.6));
      buket.position.set(lerp(-0.75, -0.25, u), lerp(1.25, 1.12, u), 0.35); // tangan Roy -> meja
      buket.rotation.set(0.5, 0, 0.3);
      tas.visible = true; tas.position.set(1.55, 0.78, 0.45);
    } else if (t < 38.2) { // flashback hujan payung
      for (let i = 0; i < NP; i++) {
        rainPos[i * 3] = -7 + ((i * 37) % 140) / 10;
        rainPos[i * 3 + 1] = 0.4 + ((i * 53 + Math.floor(t * 110)) % 420) / 100;
        rainPos[i * 3 + 2] = -1.5 + ((i * 29) % 60) / 10;
      }
      rainGeo.attributes.position.needsUpdate = true;
      P0(aktor.roy, -0.85, 0.2, 0.55, { talk: t < 30.69 || t >= 34.09 ? 1 : 0, mouth: "open",
        ekspresi: t >= 34.09 ? "sedih" : undefined, head: [0.08, -0.4, 0],
        l: [0.55, 0.95, 0.35], r: [-0.42, 0.1, 0.25], lean: 0.1 }, t);
      P0(aktor.maya, 0.85, 0.2, -0.55, { talk: t >= 30.69 && t < 34.09 ? 1 : 0, mouth: t >= 30.69 && t < 34.09 ? "open" : "smile",
        head: [0.28, 0.35, 0.05], l: [0.32, 0.28, 0.45], r: [-0.32, 0.28, 0.45] }, t);
      payung.visible = true; payung.position.set(-0.3, 2.78, 0.35); payung.rotation.z = 0.18;
      buku.visible = true; buku.position.set(0.85, 1.28, 0.68); buku.rotation.set(-0.5, -0.4, 0);
    } else if (t < 48.23) { // flashback taman kursi kosong
      duduk(aktor.roy, -0.9, 0, 0.35, t, { talk: t < 41.76 || t >= 44.11 ? 1 : 0, mouth: "open",
        emosi: t >= 44.11 ? "sedihDalam" : undefined, tear: t >= 44.11,
        head: [t >= 44.11 ? 0.35 : 0.05, -0.35, 0], l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5] });
      kotakCincin.visible = true; kotakCincin.position.set(-0.9, 1.05, 0.55);
      if (t < 44.11) P0(aktor.maya, 1.1, 0.2, -0.6, { talk: t >= 41.76 ? 1 : 0, mouth: t >= 41.76 ? "open" : "smile",
        head: [0.25, 0.35, 0.05], l: [0.32, 0.15, 0.4], r: [-0.32, 0.15, 0.4] }, t);
      else { const u = smooth(clamp((t - 44.11) / 2.6)); jalan(aktor.maya, lerp(1.1, 5.2, u), 0.2, 1.3, t, { head: [0.2, -0.3, 0.05] }); }
    } else if (t < 59.57) { // Roy berubah kerja + bunga kering di buku
      duduk(aktor.roy, -1.2, 0.55, 0.25, t, { talk: t < 53.69 || t >= 55.73 ? 1 : 0, mouth: "open",
        ekspresi: "tekad", head: [0.3, -0.15, 0], l: [0.42, 0.35, 0.55], r: [-0.42, 0.35, 0.55] });
      if (t >= 53.69) P0(aktor.bimo, 0.6, 0.6, -0.55, { talk: t < 55.73 ? 1 : 0, mouth: "open", ekspresi: "tertawa", head: [0.05, -0.4, 0] }, t);
      buku.visible = true; buku.position.set(-1.2, 1.08, 0.15); buku.rotation.set(-0.7, 0.15, 0);
      bungaKering.visible = true; bungaKering.position.set(-1.2, 1.35, 0.2); bungaKering.rotation.set(1.25, 0, 0.2); bungaKering.scale.setScalar(0.8);
    } else if (t < 68.3) { // kembali teras jual mahal
      rombongan(-2.6, t, false);
      const berdiri = smooth(clamp((t - 59.57) / 1.2));
      if (berdiri < 1) duduk(aktor.roy, -5.0, -1.7, 0.3, t, { ekspresi: "sombong", mouth: "grin", talk: 1, head: [-0.08, -0.4, 0] });
      else talk(aktor.roy, -5.0, -1.7, 0.35, t, { ekspresi: "sombong", mouth: "grin", head: [-0.08, -0.4, 0], l: [0.55, 0.5, 0.35] });
      gelas.visible = true; gelas.position.set(-4.28, 0.95, -1.55); // di meja
      if (t < 63.01 || t >= 65.2) { // close-up Roy: rombongan di luar frame, jangan menghalangi kamera
        [aktor.maya, aktor.ayah, aktor.ibuMaya, aktor.dimas, aktor.pengawal1, aktor.pengawal2, aktor.sopir].forEach((a) => { a.c.root.visible = false; });
        buket.visible = false; kotakCincin.visible = false; seserahan.forEach((x) => { x.visible = false; });
      }
      if (t >= 63.01) P0(aktor.maya, -2.6, 1.7, -0.5, { talk: t < 65.2 ? 1 : 0, mouth: "o", ekspresi: "kaget",
        l: [0.34, 0.2, 0.48], r: [-0.34, 0.2, 0.48], head: [0.05, -0.45, 0] }, t);
      buket.position.set(-2.18, 1.18, 1.78);
    } else if (t < 81.82) { // PLOT TWIST
      const lead = t < 78.28 ? -2.6 : lerp(-2.6, 3.4, smooth(clamp((t - 78.28) / 3.2)));
      rombongan(lead, t, t >= 78.28);
      if (t < 72.87) P0(aktor.ayah, -4.1, 2.35, -0.45, { talk: 1, mouth: "open", head: [0.05, -0.45, 0] }, t);
      if (t >= 72.87 && t < 75.56) { P0(aktor.burt, 2.6, 0.9, -0.5, { talk: 1, mouth: "open", l: [0.62, 0.72, 0.3], ekspresi: "tertawa" }, t); }
      if (t >= 75.56 && t < 78.28) P0(aktor.dimas, -5.6, 1.7, -0.4, { talk: 1, mouth: "open", head: [0.22, -0.3, 0] }, t);
      const jatuh = t >= 68.3;
      P0(aktor.roy, -5.0, -1.7, 0.35, { talk: t >= 78.28 ? 1 : 0, mouth: t >= 78.28 ? "open" : "o",
        ekspresi: jatuh ? "sedih" : "kaget", emosi: t >= 78.28 ? "sedihDalam" : undefined, tear: t >= 78.28,
        head: [t >= 78.28 ? 0.35 : 0.05, -0.4, 0], lean: 0.12, l: [0.42, -0.05, 0.2], r: [-0.42, -0.05, 0.2] }, t);
      P0(aktor.maya, lead, 1.7, t < 78.28 ? -0.5 : 1.25, { mouth: "smile", head: [0.3, -0.4, 0.05],
        l: [0.34, 0.2, 0.48], r: [-0.34, 0.2, 0.48] }, t);
      buket.position.set(lead + 0.42, 1.18, 1.78);
    } else if (t < 91.34) { // emosi jatuh teras, rombongan di Sinta
      rombongan(3.4, t, false);
      duduk(aktor.roy, -5.0, -1.7, 0.25, t, { talk: t >= 87.19 ? 1 : 0, mouth: t >= 87.19 ? "open" : "flat",
        emosi: "sedihDalam", tear: true, head: [0.38, -0.2, 0.04], lean: 0.14 });
      P0(aktor.bimo, -6.6, 0.4, 0.6, { talk: t < 84.56 ? 1 : 0, mouth: "open", ekspresi: t < 84.56 ? "tertawa" : "sedih", head: [0.15, 0.4, 0] }, t);
      if (t >= 84.56) P0(aktor.ibu, -3.55, -1.9, -0.35, { talk: t < 87.19 ? 1 : 0, mouth: "open", ekspresi: "sedih",
        l: [0.72, 0.62, 0.32], head: [0.16, -0.4, 0] }, t); // elus bahu Roy kontak
    } else if (t < 105.05) { // Roy antar seserahan, lamaran Sinta
      // rombongan sudah di teras Sinta
      P0(aktor.ayah, 2.2, 0.6, 0.4, {}, t); P0(aktor.ibuMaya, 2.2, -0.7, 0.4, { mouth: "grin" }, t);
      P0(aktor.pengawal2, 1.2, 1.6, 0.6, { ekspresi: "tekad" }, t);
      seserahan[0].visible = true; seserahan[0].position.set(4.15, 1.1, -0.65);
      seserahan[2].visible = true; seserahan[2].position.set(5.65, 1.1, -0.65);
      duduk(aktor.sinta, 4.4, -1.7, 0.15, t, { talk: t >= 101.99 ? 1 : 0, mouth: t >= 101.99 ? "open" : "grin",
        emosi: t >= 101.99 ? "bahagiaHaru" : undefined, tear: t >= 101.99, head: [0.08, -0.25, 0.04],
        l: [0.34, 0.22, 0.48], r: [-0.34, 0.22, 0.48] });
      P0(aktor.maya, 5.85, -1.2, -0.4, { mouth: "grin", head: [0.05, -0.45, 0.04],
        l: [0.34, 0.2, 0.48], r: [-0.34, 0.2, 0.48] }, t);
      buket.visible = true; buket.position.set(5.5, 1.18, -0.85); buket.rotation.set(0.2, 0, -0.15);
      if (t < 93.87) { // sopir serahkan seserahan ke Roy tangan ke tangan
        bawaDua(aktor.sopir, -7.4, 1.7, 0.7, t, { talk: 1, mouth: "open" });
        P0(aktor.roy, -6.2, 1.2, -0.6, { talk: 0, mouth: "smile", l: [0.5, 0.25, 0.5], r: [-0.5, 0.25, 0.5] }, t);
        seserahan[1].visible = true; seserahan[1].position.set(-6.8, 1.25, 1.55);
      } else if (t < 97.6) { // Roy bawa jalan ke Sinta, letakkan di meja
        const u = smooth(clamp((t - 93.87) / 3.4));
        const rx = lerp(-6.2, 3.2, u), rz = lerp(1.2, 0.15, u);
        bawaDua(aktor.roy, rx, rz, 1.15, t, { talk: 1, mouth: "open", ekspresi: "tekad" });
        seserahan[1].visible = true; seserahan[1].position.set(rx + 0.48, 1.25, rz + 0.18);
        P0(aktor.sopir, -7.4, 1.7, 0.7, { mouth: "grin" }, t);
      } else {
        P0(aktor.roy, 3.2, 0.15, 0.5, { mouth: "grin", head: [0.05, 0.4, 0] }, t);
        seserahan[1].visible = true; seserahan[1].position.set(4.9, 1.1, -0.65);
        P0(aktor.sopir, -7.4, 1.7, 0.7, {}, t);
      }
      if (t < 99.44) { // pengawal serahkan kotak cincin ke Dimas
        bawaDua(aktor.pengawal1, 1.6, 2.2, 0.8, t, { talk: t >= 97.6 ? 1 : 0, mouth: "open", ekspresi: "tekad" });
        P0(aktor.dimas, 2.8, 1.6, -0.6, { l: [0.5, 0.25, 0.5], r: [-0.5, 0.25, 0.5], mouth: "grin" }, t);
        kotakCincin.visible = true; kotakCincin.position.set(2.2, 1.22, 1.95);
      } else { // Dimas berlutut melamar, lutut kontak lantai
        P0(aktor.pengawal1, 1.6, 2.2, 0.8, { ekspresi: "tekad" }, t);
        P0(aktor.dimas, 4.4, -0.35, 0.1, { p: [4.4, 0, -0.35], hipY: 0.58, talk: t < 101.99 ? 1 : 0, mouth: "open",
          emosi: "bahagiaHaru", head: [0.02, -0.1, 0], lean: 0.08,
          lf: [0.2, 0.075, 0.55], rf: [-0.2, 0.075, -0.45],
          l: [0.34, 0.3, 0.55], r: [-0.34, 0.3, 0.55] }, t);
        kotakCincin.visible = true; kotakCincin.position.set(4.4, 1.05, 0.28);
      }
    } else if (t < 120.07) { // bunga kering jatuh, Maya jongkok pungut, Roy pulang
      P0(aktor.ayah, 2.2, 0.6, 0.4, {}, t); P0(aktor.ibuMaya, 2.2, -0.7, 0.4, { mouth: "grin" }, t);
      duduk(aktor.sinta, 4.4, -1.7, 0.15, t, { mouth: "grin", emosi: "bahagiaHaru" });
      P0(aktor.dimas, 5.85, -1.7, -0.3, { mouth: "grin", l: [0.6, 0.3, 0.3] }, t);
      seserahan[0].visible = true; seserahan[0].position.set(4.15, 1.1, -0.65);
      seserahan[1].visible = true; seserahan[1].position.set(4.9, 1.1, -0.65);
      seserahan[2].visible = true; seserahan[2].position.set(5.65, 1.1, -0.65);
      buku.visible = true; buku.position.set(3.15, 0.1, 0.75); buku.rotation.set(0.15, 0.4, 0);
      if (t < 107.69) { // Maya melihat, jalan mendekat, jongkok pungut
        const u = smooth(clamp((t - 105.05) / 1.4));
        if (u < 1) jalan(aktor.maya, lerp(5.85, 3.9, u), lerp(-1.2, 0.55, u), -1.1, t, { talk: 1, mouth: "open", ekspresi: "kaget" });
        else P0(aktor.maya, 3.9, 0.55, -0.7, { p: [3.9, 0, 0.55], hipY: 0.55, talk: 1, mouth: "open", ekspresi: "kaget",
          lf: [0.3, 0.075, 0.42], rf: [-0.3, 0.075, 0.42], lean: 0.35, head: [0.45, -0.3, 0.04],
          l: [0.45, -0.25, 0.55], r: [-0.2, -0.1, 0.45] }, t); // jongkok pas, tangan ke bunga di lantai
        bungaKering.visible = true; bungaKering.position.set(3.45, 0.32, 0.85); bungaKering.rotation.set(1.3, 0, 0.4); bungaKering.scale.setScalar(0.8);
        P0(aktor.roy, 2.7, 0.15, 0.7, { mouth: "flat", ekspresi: "sedih", head: [0.25, 0.4, 0] }, t);
      } else if (t < 115.27) { // berhadapan tatapan lama
        P0(aktor.maya, 3.9, 0.55, -0.65, { talk: t >= 110.19 ? 1 : 0, mouth: t >= 110.19 ? "open" : "smile",
          emosi: "bahagiaHaru", tear: t >= 110.19, head: [0.12, -0.45, 0.04],
          l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5] }, t);
        bungaKering.visible = true; bungaKering.position.set(3.52, 1.22, 0.85); bungaKering.rotation.set(0.25, 0, 0.15);
        P0(aktor.roy, 2.7, 0.15, 0.65, { talk: t >= 107.69 && t < 110.19 ? 1 : 0, mouth: "open",
          emosi: "bahagiaHaru", tear: true, head: [0.1, 0.45, 0] }, t);
      } else { // Roy pamit jalan pulang sendiri, Maya menatap
        const u = smooth(clamp((t - 115.27) / 4.2));
        jalan(aktor.roy, lerp(2.7, -4.6, u), lerp(0.15, 0.9, u), -1.25, t, { talk: 1, mouth: "open",
          emosi: "sedihDalam", tear: true, head: [0.2, 0.45, 0] });
        P0(aktor.maya, 3.9, 0.55, -0.85, { emosi: "bahagiaHaru", tear: true, mouth: "flat", head: [0.12, -0.55, 0.04],
          l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5] }, t);
        bungaKering.visible = true; bungaKering.position.set(3.52, 1.22, 0.85);
      }
    } else if (t < 138.68) { // Maya datang SENDIRI ke rumah Roy
      duduk(aktor.roy, -5.0, -1.7, 0.25, t, { ekspresi: t >= 120.07 ? "kaget" : "sedih", mouth: "o", head: [0.05, -0.5, 0] });
      buku.visible = true; buku.position.set(-5.0, 0.82, -1.15); buku.rotation.set(-0.4, 0.1, 0);
      if (t < 122.28) { // jalan kosong, Maya sendiri dari kanan
        const u = smooth(clamp((t - 120.07) / 2.1));
        jalan(aktor.maya, lerp(3.9, -1.2, u), 1.55, -1.3, t, { emosi: "bahagiaHaru", tear: true, mouth: "smile",
          l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5], head: [0.08, -0.5, 0.04] });
        bungaKering.visible = true; bungaKering.position.set(lerp(3.9, -1.2, u) - 0.42, 1.22, 1.62);
      } else if (t < 127.37) { // Roy kaget, Maya bicara di pagar
        P0(aktor.roy, -5.0, -1.7, 0.3, { talk: t < 122.28 + 2 ? 1 : 0, mouth: "open", ekspresi: "kaget", head: [0.02, -0.45, 0], lean: 0.08 }, t);
        const u = smooth(clamp((t - 122.28) / 2.2));
        if (u < 1) jalan(aktor.maya, lerp(-1.2, -3.2, u), lerp(1.55, 0.35, u), -1.0, t, { talk: 1, mouth: "open", emosi: "bahagiaHaru", tear: true, l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5] });
        else P0(aktor.maya, -3.2, 0.35, -0.65, { talk: 1, mouth: "open", emosi: "bahagiaHaru", tear: true, head: [0.06, -0.45, 0.04], l: [0.34, 0.22, 0.5], r: [-0.34, 0.22, 0.5] }, t);
        bungaKering.visible = true; bungaKering.position.set(lerp(-1.62, -3.58, u), 1.22, lerp(1.62, 0.55, u));
      } else { // berhadapan teras, bunga tangan ke tangan, pegangan tangan
        const u = smooth(clamp((t - 127.37) / 2.0));
        const mx = lerp(-3.2, -3.55, u), mz = lerp(0.35, -1.15, u);
        if (u < 1) jalan(aktor.maya, mx, mz, -0.9, t, { talk: 1, mouth: "open", emosi: "bahagiaHaru", tear: true, l: [0.4, 0.25, 0.52], r: [-0.3, 0.22, 0.5] });
        else P0(aktor.maya, -3.55, -1.15, -0.7, { talk: t < 132.74 ? 1 : 0, mouth: "open", emosi: "bahagiaHaru", tear: true,
          ekspresi: t >= 132.74 ? "maluMerona" : undefined, head: [0.08, -0.5, 0.04],
          l: [0.55, 0.3, 0.52], r: [-0.25, 0.22, 0.5] }, t);
        P0(aktor.roy, -5.0, -1.2, 0.7, { talk: t >= 132.74 && t < 136.45 ? 1 : 0, mouth: "open",
          emosi: "bahagiaHaru", tear: true, head: [0.06, 0.5, 0],
          l: [0.55, 0.3, 0.52], r: [-0.4, 0.1, 0.3] }, t);
        bungaKering.visible = true;
        const v = smooth(clamp((t - 130.5) / 1.8)); // Maya -> titik temu -> Roy
        bungaKering.position.set(lerp(mx - 0.38, -4.62, v), 1.24, lerp(mz + 0.25, -0.95, v));
        bungaKering.rotation.set(0.25, 0, 0.15);
        if (t >= 136.45) P0(aktor.ibu, -5.9, -2.4, 0.45, { talk: 1, mouth: "open", emosi: "bahagiaHaru", tear: true, ekspresi: "tertawa", l: [0.5, 0.55, 0.3] }, t);
      }
    } else { // HAPPY ENDING teras sunset, mata love hanya di sini
      duduk(aktor.roy, -5.0, -1.7, 0.3, t, { ekspresi: "jatuhCinta", mouth: t >= 141.16 ? "open" : "grin",
        talk: t >= 141.16 ? 1 : 0, head: [0, t >= 143.45 ? 0.1 : -0.55, 0], l: [0.68, 0.16, 0.35] });
      duduk(aktor.maya, -3.55, -1.7, -0.3, t, { ekspresi: "jatuhCinta", mouth: t < 141.16 ? "open" : "grin",
        talk: t < 141.16 ? 1 : 0, head: [0.05, 0.55, 0.04], r: [-0.68, 0.16, 0.35] });
      bungaKering.visible = true; bungaKering.position.set(-4.28, 0.95, -1.5); bungaKering.rotation.set(1.2, 0, 0.3); bungaKering.scale.setScalar(0.8);
      gelas.visible = true; gelas.position.set(-4.55, 0.95, -1.75);
    }

    // ---------- KAMERA ----------
    const shot = SHOTS.find((sh) => t >= sh.t0 && t < sh.t1) ?? SHOTS[SHOTS.length - 1];
    const su = clamp((t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0));
    const ease = su * su * (3 - 2 * su);
    const vh = lerp(shot.vh[0], shot.vh[1], ease);
    const lookT = new THREE.Vector3(shot.x, shot.hy - 0.16 * vh, shot.z);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(
      lookT.x + Math.sin(shot.yaw) * jarak + Math.sin(t * 0.55) * 0.012,
      lookT.y + 0.12 + Math.sin(t * 0.75) * 0.008,
      lookT.z + Math.cos(shot.yaw) * jarak);
    if (camShotT0 !== shot.t0 || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0); camShotT0 = shot.t0;
    } else {
      const dt = Math.max(0.001, t - camLastT);
      const springV = (cur: THREE.Vector3, vel: THREE.Vector3, tgt: THREE.Vector3, k: number, zeta: number) => {
        const c = 2 * zeta * Math.sqrt(k), h = dt / 3;
        for (let i = 0; i < 3; i++) { vel.addScaledVector(tgt.clone().sub(cur), k * h).addScaledVector(vel, -c * h); cur.addScaledVector(vel, h); }
      };
      springV(camPos, camVelP, posT, 26, 0.86); springV(camLook, camVelL, lookT, 38, 0.88);
    }
    camLastT = t; camera.position.copy(camPos); camera.lookAt(camLook);
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: Wd, height: H } = c.canvas;
    c.clearRect(0, 0, Wd, H);
    const vg = c.createRadialGradient(Wd / 2, H * 0.42, H * 0.3, Wd / 2, H * 0.5, H * 0.8);
    vg.addColorStop(0, "rgba(255,244,220,0.06)"); vg.addColorStop(1, "rgba(20,45,85,0.16)");
    c.fillStyle = vg; c.fillRect(0, 0, Wd, H);
    c.save(); c.font = "800 32px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(8,20,45,0.85)"; c.shadowBlur = 6; c.shadowOffsetY = 2;
    c.lineJoin = "round"; c.lineWidth = 5; c.strokeStyle = "rgba(8,20,45,0.55)";
    c.strokeText("Dunia Bloxe", Wd / 2, H / 2);
    c.fillStyle = "rgba(255,255,255,0.62)"; c.fillText("Dunia Bloxe", Wd / 2, H / 2); c.restore();
    const line = DT_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.4);
    if (!line) return;
    const words = line.text.split(" "); const size = 41;
    c.font = `800 ${size}px Arial, sans-serif`; c.textAlign = "left"; c.textBaseline = "middle";
    const maxW = Wd * 0.88, spaceW = c.measureText(" ").width;
    const lines: string[][] = [[]]; let lineW = 0;
    for (const w of words) { const ww = c.measureText(w).width;
      if (lineW + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lineW = 0; }
      lines[lines.length - 1].push(w); lineW += ww + spaceW; }
    const active = Math.floor(clamp((time - line.start) / line.dur) * words.length);
    const y0 = H - (lines.length * size * 1.3 + 56); let idx = 0;
    lines.forEach((ln, li) => {
      const totalW = ln.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (ln.length - 1);
      let x = (Wd - totalW) / 2; const y = y0 + li * size * 1.3;
      for (const w of ln) { const ww = c.measureText(w).width;
        c.lineWidth = 8; c.lineJoin = "round"; c.strokeStyle = "rgba(0,0,0,.88)"; c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff"; c.fillText(w, x, y);
        x += ww + spaceW; idx++; }
    });
  };

  // audit cek dulu sebelum eksekusi
  validasiJarakAmanAdegan("teras Roy Maya berhadapan", [{ nama: "roy", x: -5.0, z: -1.2 }, { nama: "maya", x: -3.55, z: -1.15 }]);
  validasiJarakAmanAdegan("lamaran Sinta", [{ nama: "sinta", x: 4.4, z: -1.7 }, { nama: "dimas", x: 4.4, z: -0.35 }, { nama: "maya", x: 5.85, z: -1.2 }]);
  validasiDudukPantatTempel([
    { nama: "roy kursi teras", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, false), female: false, footY: 0.075 },
    { nama: "maya kursi teras", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, true), female: true, footY: 0.075 },
    { nama: "sinta kursi lamaran", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, true), female: true, footY: 0.075 },
  ]);
  validasiPoseKontakPas([
    { nama: "roy duduk teras", pose: "duduk", permukaanY: kursiY, hipY: hipYDudukTempel(kursiY, false), female: false, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
    { nama: "maya jongkok pungut", pose: "jongkok", permukaanY: 0, hipY: 0.55, female: true, footY: 0.075, footZ: 0.42, tepiDepanZ: 0.28 },
    { nama: "dimas berlutut", pose: "jongkok", permukaanY: 0, hipY: 0.58, female: false, footY: 0.075, footZ: 0.55, tepiDepanZ: 0.28 },
  ]);
  validasiObjekDipegang("bunga kering titik temu", [-4.28, 1.24, -1.05], [-4.28, 1.24, -1.05], 0.14);
  validasiObjekDipegang("kotak cincin Dimas", [4.4, 1.05, 0.28], [4.4, 1.05, 0.28], 0.22);
  validasiTanganKontak("pegangan tangan Roy Maya", [-4.32, 1.05, -1.0], [-4.2, 1.05, -1.0], 0.13);

  update(0);
  return { scene, camera, duration: DT_DUR, update, overlay, lines: DT_LINES };
}
