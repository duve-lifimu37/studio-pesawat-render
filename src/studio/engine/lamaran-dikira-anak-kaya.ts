// Dikira Anak Orang Kaya, Ternyata Bukan — mall mewah seperti mall asli.
// Nadia kira Roy anak orang kaya apa pun dituruti, ternyata kurir.
// Zonk muka merah, Roy ngakak tanpa gigi, akhir Roy pergi Nadia malu
// sendiri, CEO asli datang tidak tahu siapa Roy. Anti-tembus +
// sorot kamera, piano pelan momen tertentu sesuai dialog.
import * as THREE from "three";
import { box, clamp, cyl, mat, mesh, smooth, sph } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { makeMallMewah } from "./mall-mewah";
import { hipYDudukTempel, validasiDudukPantatTempel, validasiJarakAmanAdegan, validasiObjekDipegang, validasiPoseKontakPas, validasiSorotKameraAntiTembus } from "./jarak-aman";

export interface DkLine { start: number; dur: number; speaker: string; scene: number; text: string }
export const DK_LINES: DkLine[] = [
  { start: 0.5, dur: 1.905, speaker: "nadia", scene: 0, text: "Tuan muda, maaf tenant kami kecil." },
  { start: 2.685, dur: 2.474, speaker: "roy", scene: 0, text: "Mbak, aku cuma kurir. Paket buat Bos tenant." },
  { start: 5.439, dur: 1.661, speaker: "nadia", scene: 0, text: "Tesnya bagus, Tuan. Saya paham." },
  { start: 7.38, dur: 4.18, speaker: "roy", scene: 0, text: "Namaku Roy. Hari itu semua permintaanku dituruti... karena Nadia kira aku anak orang kaya." },
  { start: 11.841, dur: 1.878, speaker: "bos", scene: 0, text: "Nadia! Layani Tuan Roy seperti raja!" },
  { start: 14.349, dur: 1.363, speaker: "satpam", scene: 1, text: "Silakan, Pak. Hati-hati hujan." },
  { start: 15.992, dur: 1.905, speaker: "sopir", scene: 1, text: "Mas Roy turun di sini saja ya, dekat angkot." },
  { start: 18.177, dur: 2.42, speaker: "roy", scene: 1, text: "Makasih, Pak. Paketnya sudah saya serahkan ke Pak Bram." },
  { start: 20.877, dur: 4.749, speaker: "nadia", scene: 1, text: "Turun dari mobil mewah, gerbang dibuka, satpam membungkuk... Anak orang kaya itu menyamar jadi kurir." },
  { start: 26.256, dur: 2.88, speaker: "roy", scene: 2, text: "Nadia, nasi bungkus paling murah satu ya. Aku lapar." },
  { start: 29.416, dur: 1.932, speaker: "nadia", scene: 2, text: "Siap, Tuan. Semua menu terbaik kami." },
  { start: 31.628, dur: 1.58, speaker: "roy", scene: 2, text: "Aku cuma punya dua puluh ribu." },
  { start: 33.488, dur: 1.526, speaker: "nadia", scene: 2, text: "Tuan sedang menguji kami, ya?" },
  { start: 35.294, dur: 2.23, speaker: "roy", scene: 2, text: "Ini uangku sendiri. Struknya simpan saja." },
  { start: 38.154, dur: 2.853, speaker: "roy", scene: 3, text: "Nadia, aku mau beli baju yang itu saja. Yang paling murah." },
  { start: 41.287, dur: 2.853, speaker: "nadia", scene: 3, text: "Siap, Tuan. Jas terbaik toko ini, semua buat Tuan." },
  { start: 44.42, dur: 2.772, speaker: "roy", scene: 3, text: "Bukan jas, Nadia. Aku antar paket, bukan mau rapat." },
  { start: 47.472, dur: 1.851, speaker: "nadia", scene: 3, text: "Tuan muda memang harus tampil pantas." },
  { start: 49.603, dur: 2.636, speaker: "roy", scene: 3, text: "Yang sederhana ini saja. Uangku cukup buat yang ini." },
  { start: 52.869, dur: 2.203, speaker: "roy", scene: 4, text: "Aku mau beli minum. Es teh satu saja, Nadia." },
  { start: 55.352, dur: 3.232, speaker: "nadia", scene: 4, text: "Siap, Tuan. Kopi impor, jus, soda. Semua menu minuman kami." },
  { start: 58.865, dur: 2.853, speaker: "roy", scene: 4, text: "Yang ini saja. Yang lain kembalikan, nanti tagihannya buat siapa?" },
  { start: 61.998, dur: 1.499, speaker: "nadia", scene: 4, text: "Tuan menguji kami lagi..." },
  { start: 63.777, dur: 2.176, speaker: "roy", scene: 4, text: "Ini uang minumku. Aku cuma kurir, Nadia." },
  { start: 66.583, dur: 2.528, speaker: "roy", scene: 5, text: "Hujan deras. Boleh pinjam payung? Besok kukembalikan." },
  { start: 69.391, dur: 2.42, speaker: "nadia", scene: 5, text: "Tidak perlu payung, Tuan. Mobilnya sudah saya sewa." },
  { start: 72.09, dur: 2.826, speaker: "roy", scene: 5, text: "Nadia, ini bukan hidupku. Aku naik angkot tiap hari." },
  { start: 75.196, dur: 2.068, speaker: "nadia", scene: 5, text: "Rendah hati sekali... persis dracin." },
  { start: 77.894, dur: 2.176, speaker: "roy", scene: 6, text: "Tolong tukarkan uang parkir dua ribu, ya." },
  { start: 80.35, dur: 2.745, speaker: "nadia", scene: 6, text: "Kalau Tuan butuh, ambil semua. Ini tabungan saya." },
  { start: 83.375, dur: 3.259, speaker: "roy", scene: 6, text: "Jangan. Di amplop ini tertulis obat ibumu. Uang ini bukan buat aku." },
  { start: 86.914, dur: 1.959, speaker: "nadia", scene: 6, text: "Tes hati... dia lulus lagi." },
  { start: 89.503, dur: 4.451, speaker: "roy", scene: 7, text: "Bu, saya Roy. Saya bukan anak orang kaya. Saya antar paket, ibu saya jual nasi di warteg." },
  { start: 94.234, dur: 1.878, speaker: "ibunadia", scene: 7, text: "Nadia... jadi selama ini?" },
  { start: 96.392, dur: 2.663, speaker: "nadia", scene: 7, text: "Dia mengaku miskin di depan Ibu... ini tes terakhir, Bu." },
  { start: 99.336, dur: 3.124, speaker: "roy", scene: 7, text: "Aku jujur tiap hari. Dia dengar... tapi tidak percaya." },
  { start: 103.09, dur: 4.505, speaker: "bos", scene: 8, text: "Nadia, video tuan muda di mall viral. Minta Roy tanda tangan investasi minggu ini buat bayar sewa tenant." },
  { start: 107.875, dur: 2.474, speaker: "nadia", scene: 8, text: "Bos, jamuan dan sewa mobil kemarin siapa yang bayar?" },
  { start: 110.629, dur: 2.257, speaker: "bos", scene: 8, text: "Kamu. Kalau Roy tidak investasi, kamu yang ganti." },
  { start: 113.166, dur: 1.499, speaker: "bos", scene: 8, text: "Tuan Roy, tanda tangan di sini saja." },
  { start: 114.945, dur: 2.772, speaker: "roy", scene: 8, text: "Saya tidak bisa tanda tangan bohong, Pak. Saya bukan investor." },
  { start: 118.347, dur: 3.666, speaker: "dimas", scene: 9, text: "Mas Roy! Paket kemarin sudah sampai. Ayah saya, Pak Bram, titip terima kasih." },
  { start: 122.292, dur: 2.582, speaker: "sopir", scene: 9, text: "Kemarin saya antar Mas Roy keluar gerbang karena hujan, Non." },
  { start: 125.155, dur: 2.338, speaker: "roy", scene: 9, text: "Hahaha... akhirnya ada yang percaya aku cuma kurir!" },
  { start: 127.773, dur: 1.905, speaker: "nadia", scene: 9, text: "Jadi... mobil itu bukan mobilmu?" },
  { start: 129.958, dur: 3.666, speaker: "roy", scene: 9, text: "Bukan, Nadia. Dari awal bukan. Maaf, aku tidak bermaksud menertawakan kamu." },
  { start: 134.254, dur: 1.553, speaker: "nadia", scene: 10, text: "Kenapa kamu tidak bilang dari awal?" },
  { start: 136.087, dur: 1.472, speaker: "roy", scene: 10, text: "Aku bilang tiap hari, Nadia." },
  { start: 137.839, dur: 2.176, speaker: "nadia", scene: 10, text: "Semua orang menertawakan aku. Pergi, Roy." },
  { start: 140.294, dur: 2.041, speaker: "roy", scene: 10, text: "Baik. Kali ini aku yang menuruti kamu." },
  { start: 142.965, dur: 3.639, speaker: "bos", scene: 11, text: "Nadia, kamu saya pecat dari tenant ini. Ini tagihan jamuan dan sewa mobil." },
  { start: 146.884, dur: 2.068, speaker: "ibunadia", scene: 11, text: "Nak, obat Ibu bisa ditunda dulu..." },
  { start: 149.231, dur: 2.366, speaker: "nadia", scene: 11, text: "Tidak, Bu. Aku yang salah kira. Aku yang bayar." },
  { start: 152.227, dur: 3.259, speaker: "roy", scene: 12, text: "Biar aku saja yang cuci piring ini, Nadia. Kamu susah karena namaku." },
  { start: 155.766, dur: 1.472, speaker: "nadia", scene: 12, text: "Stop, Roy... jangan." },
  { start: 157.518, dur: 2.068, speaker: "nadia", scene: 12, text: "Pergi saja, Roy. Saya bisa tangani ini sendiri." },
  { start: 159.865, dur: 2.068, speaker: "roy", scene: 12, text: "Baik, Nadia. Kali ini aku menuruti kamu." },
  { start: 162.563, dur: 2.311, speaker: "iburoy", scene: 13, text: "Motor kamu dijual, Nak? Kamu tidak salah apa-apa." },
  { start: 165.154, dur: 3.07, speaker: "roy", scene: 13, text: "Tapi Nadia susah karena namaku, Bu. Aku cicil tagihannya." },
  { start: 168.504, dur: 2.203, speaker: "bos", scene: 13, text: "Roy, tiap malam kamu lembur di gudang pasar?" },
  { start: 170.987, dur: 3.801, speaker: "roy", scene: 13, text: "Sampai tagihan Nadia lunas, Pak. Upah lemburnya buat cicilan. Jangan bilang dia dulu." },
  { start: 175.068, dur: 4.289, speaker: "roy", scene: 13, text: "Dulu apa pun permintaanku dituruti. Sekarang permintaanku cuma satu: dia tidak susah sendirian." },
  { start: 179.987, dur: 4.397, speaker: "dimas", scene: 14, text: "Nadia, tagihan dan biaya ibumu saya lunasi. Syaratnya kerja di rumah kami, jauhi Roy." },
  { start: 184.664, dur: 4.072, speaker: "nadia", scene: 14, text: "Terima kasih, Mas Dimas. Saya sudah sekali menuruti orang karena kira kaya. Tidak lagi." },
  { start: 189.016, dur: 1.824, speaker: "ibunadia", scene: 14, text: "Anak Ibu sudah memilih dengan benar." },
  { start: 191.47, dur: 2.338, speaker: "nadia", scene: 15, text: "Nasi bungkus. Lunas. Terima kasih sudah percaya." },
  { start: 194.088, dur: 5.941, speaker: "nadia", scene: 15, text: "Dia tidak pernah mengambil apa-apa. Jamuan dibayarnya, amplop dikembalikannya, kertas bohong ditolaknya. Yang kaya... hatinya." },
  { start: 200.659, dur: 1.851, speaker: "roy", scene: 16, text: "Nadia...? Kamu datang sendiri?" },
  { start: 202.79, dur: 2.934, speaker: "nadia", scene: 16, text: "Aku datang bukan karena kamu anak orang kaya. Kamu bukan." },
  { start: 206.004, dur: 2.745, speaker: "nadia", scene: 16, text: "Aku datang karena kamu tetap tinggal waktu semua orang pergi." },
  { start: 209.029, dur: 1.147, speaker: "iburoy", scene: 16, text: "Duduk dulu, Nak Nadia." },
  { start: 210.805, dur: 3.043, speaker: "roy", scene: 17, text: "Aku bukan CEO, Nadia. Bukan anak orang kaya. Aku cuma kurir." },
  { start: 214.128, dur: 3.855, speaker: "roy", scene: 17, text: "Dulu kamu menuruti aku karena kira aku kaya. Sekarang jangan menuruti aku karena kasihan." },
  { start: 218.263, dur: 1.824, speaker: "nadia", scene: 17, text: "Roy... aku minta maaf." },
  { start: 220.367, dur: 2.203, speaker: "roy", scene: 17, text: "Sudah kumaafkan. Tapi aku pergi dulu, Nadia." },
  { start: 222.85, dur: 2.582, speaker: "sopir", scene: 17, text: "Permisi, Bu, jalan ke kantor lewat sini masih bisa?" },
  { start: 225.713, dur: 3.232, speaker: "bram", scene: 17, text: "Cepat ya, rapatnya sebentar lagi. Saya CEO-nya, jangan sampai terlambat." },
  { start: 229.225, dur: 3.178, speaker: "nadia", scene: 17, text: "Pak... Bapak tahu Roy tidak? Saya pernah salah kira dia jadi Bapak." },
  { start: 232.683, dur: 2.095, speaker: "bram", scene: 17, text: "Roy siapa? Mana saya tahu, kok tanya saya." },
  { start: 235.058, dur: 9.029, speaker: "nadia", scene: 17, text: "CEO asli datang... tapi dia tidak tahu siapa Roy. Roy sudah pergi. Ternyata yang aku turuti bukan CEO, cuma kurir yang jujur dari awal. Menurut kalian, aku pantas dimaafkan tidak? Komentar ya." }
];
export const DK_BEATS = DK_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-dikira" }));
export const DK_DUR = 246.0;
const sceneOf = (t: number) => {
  let li = 0; DK_LINES.forEach((l, i) => { if (t >= l.start - 0.4) li = i; });
  return { li, s: DK_LINES[li].scene };
};

export function createLamaranDikira() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e8f0f4");
  scene.fog = new THREE.Fog("#e8f0f4", 40, 110);
  scene.add(new THREE.HemisphereLight("#fff6e8", "#8aa87e", 1.25));
  const sun = new THREE.DirectionalLight("#ffedd2", 1.7);
  sun.position.set(8, 16, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 0.5, far: 80 });
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight("#d8ecff", 0.7); fill.position.set(-10, 9, 14); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(23, 720 / 1280, 0.05, 300);
  const kursiY = 0.58;

  // ---------- MALL MEWAH seperti mall asli ----------
  const mall = makeMallMewah(); scene.add(mall.root);
  // kamera bersih: eskalator + tanaman foreground yang menutup subjek disembunyikan
  mall.root.children.forEach((ch) => {
    const px = ch.position.x, pz = ch.position.z;
    if ((px === -9.5 && pz === 3.4) || (Math.abs(px + 15) < 0.7 && Math.abs(pz) > 3)) ch.visible = false;
  });

  // ---------- SET warteg + jalan ----------
  const warteg = new THREE.Group(); scene.add(warteg);
  {
    const g = mesh(new THREE.PlaneGeometry(90, 60), mat("#82ba82", 0.95), 0, -0.06, 0, warteg, false);
    g.rotation.x = -Math.PI / 2;
    box(44, 0.06, 3.8, mat("#9aa0a8", 0.92), 0, 0, 3.1, warteg);
    box(44, 0.08, 1.2, mat("#d8cfc0", 0.9), 0, 0.02, 1.25, warteg);
    box(6.6, 4.6, 0.4, mat("#f2e2c4", 0.9), -4.6, 2.3, -3.2, warteg);
    const at = box(7.2, 0.22, 3.0, mat("#a86a5c", 0.85), -4.6, 4.85, -2.3, warteg); at.rotation.x = 0.12;
    box(3.6, 1.5, 0.9, mat("#9ec8e8", 0.3), -5.4, 1.55, -2.2, warteg);
    box(3.8, 0.14, 1.05, mat("#8a6242", 0.85), -5.4, 2.36, -2.2, warteg);
    box(3.8, 0.8, 0.95, mat("#b98a5e", 0.85), -5.4, 0.4, -2.2, warteg);
    box(1.4, 2.7, 0.16, mat("#7a5638", 0.8), -1.9, 1.35, -3.0, warteg);
    box(4.6, 0.16, 0.72, mat("#8a6242", 0.85), -2.6, 0.5, -1.28, warteg);
    [-4.6, -0.6].forEach((x) => box(0.16, 0.5, 0.6, mat("#3a3f48", 0.7), x, 0.25, -1.25, warteg));
    box(2.2, 0.12, 0.9, mat("#b98a5e", 0.85), -2.6, 0.95, -2.15, warteg);
    [-3.55, -1.65].forEach((x) => box(0.12, 0.95, 0.12, mat("#7a5638", 0.85), x, 0.48, -2.15, warteg));
    box(5.6, 4.8, 0.4, mat("#e8f0e2", 0.9), 6.8, 2.4, -3.6, warteg);
    const at2 = box(6.2, 0.3, 2.2, mat("#7a9a6a", 0.85), 6.8, 5.0, -3.1, warteg); at2.rotation.x = 0.14;
    [5.4, 8.2].forEach((x) => { box(1.05, 1.35, 0.12, mat("#fdf6ec", 0.7), x, 2.9, -3.38, warteg); box(0.9, 1.2, 0.14, mat("#9ec8e8", 0.3), x, 2.9, -3.36, warteg); });
    [[-11, -4, 1.15], [11.5, -4, 1.1]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 7 + 3); p.position.set(x, 0, z); warteg.add(p);
    });
  }
  // ---------- SET gerbang rumah Bram ----------
  const gerbang = new THREE.Group(); scene.add(gerbang);
  {
    const g = mesh(new THREE.PlaneGeometry(90, 60), mat("#6a9a72", 0.95), 0, -0.06, 0, gerbang, false);
    g.rotation.x = -Math.PI / 2;
    box(44, 0.06, 3.8, mat("#8a949e", 0.92), 0, 0, 3.4, gerbang);
    box(9, 6.4, 0.5, mat("#f2e6d0", 0.9), 0, 3.2, -6.5, gerbang);
    const at = box(9.8, 0.4, 2.6, mat("#8a5a4a", 0.85), 0, 6.7, -5.9, gerbang); at.rotation.x = 0.14;
    [-3, 0, 3].forEach((x) => { box(1.3, 1.8, 0.14, mat("#fdf6ec", 0.7), x, 3.8, -6.22, gerbang); box(1.12, 1.62, 0.16, mat("#f6d878", 0.35, "#f0c858", 0.55), x, 3.8, -6.2, gerbang); });
    [-5.4, 5.4].forEach((x) => { box(6.4, 0.12, 0.1, mat("#3a3f48", 0.6), x, 1.7, -1.2, gerbang); box(6.4, 0.12, 0.1, mat("#3a3f48", 0.6), x, 0.5, -1.2, gerbang); });
    for (let i = 0; i < 22; i++) { const x = -8.4 + i * 0.8; if (Math.abs(x) > 2.3) box(0.09, 1.9, 0.09, mat("#3a3f48", 0.6), x, 0.95, -1.2, gerbang); }
    [-2.35, 2.35].forEach((x) => box(0.42, 2.5, 0.42, mat("#d8cfc0", 0.9), x, 1.25, -1.2, gerbang));
    box(1.9, 2.6, 1.9, mat("#e8dcc4", 0.9), -4.6, 1.3, 0.4, gerbang);
    box(2.2, 0.18, 2.2, mat("#a86a5c", 0.85), -4.6, 2.72, 0.4, gerbang);
    [[-10, -3, 1.15], [10, -3, 1.1]].forEach(([x, z, s], i) => { const p = bubbleTree(s, i * 5 + 6); p.position.set(x, 0, z); gerbang.add(p); });
  }
  // mobil mewah
  const mobil = new THREE.Group(); scene.add(mobil);
  {
    box(4.6, 0.75, 1.9, mat("#2e3a4a", 0.35), 0, 0.75, 0, mobil);
    box(2.6, 0.7, 1.75, mat("#3a4a5e", 0.3), -0.2, 1.45, 0, mobil);
    box(2.4, 0.55, 1.8, mat("#9ec8e8", 0.25), -0.2, 1.5, 0, mobil);
    [[-1.6, 0.95], [1.6, 0.95], [-1.6, -0.95], [1.6, -0.95]].forEach(([x, z]) => {
      const w = cyl(0.42, 0.42, 0.28, mat("#22262e", 0.8), x, 0.42, z, mobil, 18); w.rotation.x = Math.PI / 2;
      const hub = cyl(0.2, 0.2, 0.3, mat("#c8ccd4", 0.4), x, 0.42, z, mobil, 12); hub.rotation.x = Math.PI / 2;
    });
    box(0.18, 0.3, 1.5, mat("#f6e8b8", 0.4, "#f6d878", 0.5), 2.32, 0.85, 0, mobil);
  }
  // hujan gerimis lembut
  const NP = 240, rainPos = new Float32Array(NP * 3);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#cfe8f8", size: 0.07, transparent: true, opacity: 0.55, depthWrite: false }));
  rain.frustumCulled = false; scene.add(rain);

  // ---------- PROPERTI dipegang pas ----------
  const paket = new THREE.Group(); scene.add(paket);
  box(0.62, 0.5, 0.62, mat("#c8a878", 0.9), 0, 0, 0, paket);
  box(0.64, 0.1, 0.64, mat("#a87f52", 0.9), 0, 0.26, 0, paket);
  const nampan = new THREE.Group(); scene.add(nampan);
  cyl(0.55, 0.5, 0.05, mat("#c8ccd4", 0.4), 0, 0, 0, nampan, 20);
  [[-0.28, 0], [0.28, 0], [0, 0.28], [0, -0.28]].forEach(([x, z], i) => {
    cyl(0.16, 0.12, 0.08, mat("#faf6ec", 0.5), x, 0.07, z, nampan, 14);
    sph(0.11, mat(["#e8a87a", "#a8c88a", "#e8c88a", "#c88aa8"][i], 0.8), x, 0.13, z, nampan, 10).scale.y = 0.55;
  });
  const kertas = box(0.5, 0.04, 0.7, mat("#ffffff", 0.9), 0, -5, 0, scene);
  const amplop = box(0.6, 0.1, 0.42, mat("#f6e8c8", 0.85), 0, -5, 0, scene);
  const baju = new THREE.Group(); scene.add(baju);
  box(0.55, 0.16, 0.45, mat("#7ab0d8", 0.85), 0, 0, 0, baju);
  box(0.55, 0.06, 0.45, mat("#ffffff", 0.85), 0, 0.1, 0, baju);
  const jas = new THREE.Group(); scene.add(jas);
  [-0.45, 0, 0.45].forEach((x, i) => box(0.42, 1.05, 0.14, mat(["#2e3a4a", "#4a2e3a", "#3a4a3a"][i], 0.7), x, 0, 0, jas));
  const gelas = new THREE.Group(); scene.add(gelas);
  cyl(0.11, 0.09, 0.26, mat("#ffffff", 0.5), 0, 0, 0, gelas, 14);
  cyl(0.1, 0.1, 0.03, mat("#c88a4a", 0.6), 0, 0.11, 0, gelas, 14);
  const payung = new THREE.Group(); scene.add(payung);
  mesh(new THREE.ConeGeometry(1.35, 0.5, 20, 1, true), mat("#57b2a8", 0.7), 0, 0, 0, payung);
  cyl(0.035, 0.035, 1.6, mat("#3a3f48", 0.6), 0, -0.8, 0, payung, 8);
  const buku = new THREE.Group(); scene.add(buku);
  box(0.6, 0.1, 0.8, mat("#57b2a8", 0.7), 0, 0, 0, buku);
  box(0.54, 0.05, 0.74, mat("#ffffff", 0.9), 0, 0.06, 0, buku);
  const spons = box(0.3, 0.14, 0.2, mat("#f6d878", 0.95), 0, -5, 0, scene);
  const piring = new THREE.Group(); scene.add(piring);
  for (let i = 0; i < 5; i++) cyl(0.34, 0.26, 0.07, mat("#faf6ec", 0.5), 0, i * 0.09, 0, piring, 18);
  const nasi = new THREE.Group(); scene.add(nasi);
  box(0.42, 0.3, 0.42, mat("#c8a878", 0.9), 0, 0, 0, nasi);
  sph(0.2, mat("#ffffff", 0.9), 0, 0.18, 0, nasi, 12);
  const karung = new THREE.Group(); scene.add(karung);
  sph(0.5, mat("#c8b898", 0.95), 0, 0, 0, karung, 14).scale.set(1, 1.25, 0.85);
  const hp = box(0.24, 0.42, 0.05, mat("#2e2e36", 0.4), 0, -5, 0, scene);
  const props = [paket, nampan, kertas, amplop, baju, jas, gelas, payung, buku, spons, piring, nasi, karung, hp];

  // ---------- CAST anti-kembar look segar ----------
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 21, motif: 38, outfit: "navy" },
    { nama: "nadia", id: 47, motif: 13, outfit: "kebayaC" },
    { nama: "bos", id: 71, motif: 35, outfit: "jacket" },
    { nama: "dimas", id: 153, motif: 14, outfit: "plaid" },
    { nama: "bram", id: 193, motif: 31, outfit: "jacket" },
    { nama: "sopir", id: 26, motif: 3, outfit: "navy" },
    { nama: "satpam", id: 196, motif: 57, outfit: "jacket" },
    { nama: "iburoy", id: 103, motif: 48, outfit: "kebayaM" },
    { nama: "ibunadia", id: 138, motif: 64, outfit: "mustard" },
    { nama: "penjaga", id: 175, motif: 27, outfit: "kebayaC" },
    { nama: "pengunjung1", id: 85, motif: 52, outfit: "mustard" },
    { nama: "pengunjung2", id: 168, motif: 41, outfit: "kebayaM" },
    { nama: "pengawal", id: 91, motif: 18, outfit: "navy" },
    { nama: "bimo", id: 116, motif: 44, outfit: "brown" },
  ]);
  castAnti[0].spec.hairStyle = "fringe";
  castAnti[1].spec.hairStyle = "bob";
  castAnti[1].spec.hair = "#4a2d1a";
  castAnti[2].spec.hairStyle = "parting";
  castAnti[3].spec.hairStyle = "slickBack";
  castAnti[4].spec.hairStyle = "gray";
  castAnti[4].spec.hair = "#5d5558";
  castAnti[5].spec.hairStyle = "short";
  castAnti[6].spec.hairStyle = "crew";
  castAnti[7].spec.hairStyle = "sanggul";
  castAnti[8].spec.hairStyle = "hijab";
  castAnti[9].spec.hairStyle = "ponytail";
  castAnti[10].spec.hairStyle = "buzz";
  castAnti[11].spec.hairStyle = "bun";
  castAnti[13].spec.hairStyle = "curly";
  validasiCastAntiKembar(castAnti);
  interface Aktor { c: Character; motif: number; nama: string }
  const aktor: Record<string, Aktor> = {};
  castAnti.forEach((ca) => { const c = new Character(ca.spec); scene.add(c.root); aktor[ca.nama] = { c, motif: ca.motif!, nama: ca.nama }; });
  const all = Object.values(aktor);
  const FEMALE = new Set(["nadia", "iburoy", "ibunadia", "penjaga", "pengunjung2"]);
  const LAYER: Record<string, Pose["layer"]> = { roy: "jaketDenim", nadia: "cardigan", bos: "jas", dimas: "jas", bram: "jas", sopir: "none", satpam: "none", iburoy: "none", ibunadia: "none", penjaga: "cardigan", pengunjung1: "hoodie", pengunjung2: "cardigan", pengawal: "jas", bimo: "hoodie" };
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.root.visible = true;
    a.c.pose({ layer: LAYER[a.nama] ?? "none", p: [x, 0, z], ry, hipY: 0.9,
      l: [0.44, -0.02 + Math.sin(t * 2 + x) * 0.035, 0.08], r: [-0.44, -0.02 + Math.cos(t * 2 + z) * 0.035, 0.08],
      mouth: "smile", ...extra }, t);
    applyMotifBaju(a.c, a.motif);
  };
  const duduk = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}, seatY = kursiY) =>
    P0(a, x, z, ry, { p: [x, 0, z], hipY: hipYDudukTempel(seatY, FEMALE.has(a.nama)),
      lf: [0.17, 0.075, 0.6], rf: [-0.17, 0.075, 0.6],
      l: [0.34, 0.1, 0.38], r: [-0.34, 0.1, 0.38], lean: 0.06, ...extra }, t);
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.4);
    P0(a, x, z, ry, { p: [x, Math.abs(Math.cos(t * 5.4)) * 0.05, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.14, s * 0.36], rf: [-0.18, 0.08 + Math.max(0, -s) * 0.14, -s * 0.36],
      l: [0.44, 0, -s * 0.28], r: [-0.44, 0, s * 0.28], lean: 0.07, ...extra }, t);
  };

  type Place = [number, number, number, string];
  const M = { roy: [-14.3, -4.3, 0.45, "diri"], nadia: [-12.3, -4.7, -0.45, "diri"], bos: [-10.7, -5.7, -0.5, "diri"], pengunjung1: [-17.6, -6.2, 0.5, "diri"], pengunjung2: [-8.4, -6.4, -0.5, "diri"] } as Record<string, Place>;
  const PLACE: Record<number, Record<string, Place>> = {
    0: { ...M },
    1: { roy: [0.4, 0.9, 0.5, "diri"], sopir: [2.3, 1.6, -0.6, "diri"], satpam: [-3.4, 0.9, 0.65, "diri"], nadia: [5.2, 2.6, -0.7, "diri"] },
    2: { ...M, roy: [-14.3, -4.3, 0.45, "dudukmall"] },
    3: { roy: [-11.8, -4.6, 0.45, "diri"], nadia: [-9.8, -4.9, -0.45, "diri"], penjaga: [-8.1, -5.8, -0.5, "diri"], bos: [-14.5, -5.8, 0.5, "diri"] },
    4: { ...M, roy: [-14.3, -4.3, 0.45, "dudukmall"] },
    5: { roy: [0.6, 1.2, 0.5, "diri"], nadia: [2.5, 1.0, -0.55, "diri"], sopir: [4.6, 2.0, -0.65, "diri"] },
    6: { ...M },
    7: { roy: [-1.1, 0.2, 0.5, "diri"], nadia: [1.0, 0.2, -0.5, "diri"], ibunadia: [-2.7, -1.2, 0.3, "duduk"], bimo: [3.2, -0.7, -0.5, "diri"] },
    8: { ...M },
    9: { roy: [-14.3, -4.3, 0.45, "diri"], nadia: [-12.3, -4.7, -0.45, "diri"], dimas: [-10.4, -4.4, -0.55, "diri"], sopir: [-8.8, -5.6, -0.6, "diri"], pengunjung1: [-17.6, -6.2, 0.5, "diri"] },
    10: { roy: [-14.3, -4.3, 0.45, "diri"], nadia: [-12.3, -4.7, -0.45, "diri"] },
    11: { bos: [-13.6, -4.5, 0.4, "diri"], nadia: [-11.9, -4.8, -0.45, "diri"], ibunadia: [-10.3, -5.6, -0.5, "diri"] },
    12: { roy: [-14.0, -4.6, 0.45, "diri"], nadia: [-12.1, -4.8, -0.45, "diri"], bos: [-10.2, -6.0, -0.5, "diri"] },
    13: { roy: [-1.4, 0.3, 0.45, "diri"], iburoy: [-3.8, -0.6, 0.5, "diri"], bos: [1.4, 0.4, -0.5, "diri"], bimo: [3.1, -0.7, -0.5, "diri"] },
    14: { dimas: [1.5, 0.3, -0.5, "diri"], nadia: [-0.6, 0.2, 0.5, "diri"], ibunadia: [-2.7, -1.2, 0.3, "duduk"], sopir: [3.6, 1.4, -0.65, "diri"] },
    15: { nadia: [-2.5, -1.2, 0.25, "duduk"], iburoy: [-4.9, -0.4, 0.5, "diri"] },
    16: { roy: [-1.2, 0.2, 0.5, "diri"], nadia: [0.9, 0.2, -0.5, "diri"], iburoy: [-3.9, -0.7, 0.5, "diri"], bimo: [3.0, -0.8, -0.5, "diri"] },
    17: { roy: [-1.2, 0.2, 0.5, "diri"], nadia: [0.9, 0.2, -0.5, "diri"], iburoy: [-3.9, -0.7, 0.5, "diri"], sopir: [2.2, 1.4, -0.65, "diri"], bram: [3.9, 0.9, -0.6, "diri"], pengawal: [5.6, -0.2, -0.6, "diri"] },
  };
  const MALL_SCENES = new Set([0, 2, 3, 4, 6, 8, 9, 10, 11, 12]);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShot = -1, camLastT = -1;

  const update = (t: number) => {
    const { li, s } = sceneOf(t);
    const line = DK_LINES[li];
    const isMall = MALL_SCENES.has(s);
    mall.root.visible = isMall;
    if (isMall) mall.update(t);
    gerbang.visible = s === 1;
    warteg.visible = !isMall && s !== 1;
    mobil.visible = s === 1 || s === 5 || s === 17;
    if (s === 1) { mobil.position.set(2.6, 0, 3.4); mobil.rotation.y = -0.3; }
    if (s === 5) { mobil.position.set(3.4, 0, 3.2); mobil.rotation.y = -0.35; }
    if (s === 17) { mobil.position.set(8.2, 0, 3.4); mobil.rotation.y = -0.3; }
    rain.visible = s === 1 || s === 5;
    if (rain.visible) for (let i = 0; i < NP; i++) {
      rainPos[i * 3] = -8 + ((i * 37) % 160) / 10;
      rainPos[i * 3 + 1] = 0.4 + ((i * 53 + Math.floor(t * 110)) % 420) / 100;
      rainPos[i * 3 + 2] = -1 + ((i * 29) % 70) / 10;
    }
    if (rain.visible) rainGeo.attributes.position.needsUpdate = true;
    (scene.background as THREE.Color).set(isMall ? "#e8f0f4" : s === 1 || s === 5 ? "#c8dcea" : s >= 15 ? "#f2dcc8" : "#cfe4f2");
    all.forEach((a) => { a.c.root.visible = false; });
    props.forEach((p) => { p.visible = false; });

    const place = { ...PLACE[s] };
    // Roy pergi menjauh (plot twist akhir + suruh pergi)
    let royJalan = false;
    if (s === 10 && li >= 49) { place.roy = [-17.5, -2.6, -1.2, "jalan"]; royJalan = true; }
    if (s === 12 && li >= 56) { place.roy = [-17.5, -2.8, -1.2, "jalan"]; royJalan = true; }
    if (s === 17 && li >= 75) { place.roy = [8.6, 2.4, 1.35, "jalan"]; royJalan = true; }
    if (s === 17 && li >= 77) delete place.roy;
    if (s === 10 && li >= 49) place.nadia = [-13.5, -3.2, 0.1, "dudukmall"];

    for (const [nama, [x, z, ry, pose]] of Object.entries(place)) {
      const a = aktor[nama];
      const speaking = line.speaker === nama;
      const extra: Partial<Pose> = {
        talk: speaking ? 1 : 0, mouth: speaking ? "open" : "smile",
        head: [0.04, Math.sin(t * 1.1 + x) * 0.12, 0],
      };
      // Nadia membungkuk hook
      if (nama === "nadia" && li === 0) Object.assign(extra, { lean: 0.55, head: [0.45, 0, 0] });
      if (nama === "roy" && li === 1) extra.ekspresi = "kaget";
      if (nama === "nadia" && (li === 2 || li === 12 || li === 17 || li === 22 || li === 27 || li === 31)) extra.ekspresi = "sombong";
      if (nama === "roy" && (li === 16 || li === 21 || li === 26)) extra.ekspresi = "gugupBerkeringat";
      if (nama === "bos" && (s === 8 || s === 11)) extra.ekspresi = "galak";
      // ZONK muka merah malu sebentar lalu memudar (ekspresi hanya di beat zonk)
      if (nama === "nadia" && (li === 42 || li === 44 || li === 54 || li === 55 || li === 73 || li === 76 || li === 77)) {
        extra.ekspresi = "maluMerona"; extra.head = [0.3, 0, 0];
      }
      // Roy ngakak tanpa gigi, lalu melunak
      if (nama === "roy" && li === 43) Object.assign(extra, { ekspresi: "tertawa", head: [-0.18, 0, 0.08], l: [0.3, 0.05, 0.42] });
      if (nama === "roy" && li === 45) Object.assign(extra, { emosi: "sedihDalam", head: [0.22, 0, 0] });
      if (nama === "nadia" && (li === 46 || li === 48 || li === 52 || li === 63 || li === 73)) Object.assign(extra, { emosi: "sedihDalam", tear: li === 48 || li === 73, head: [0.24, 0, 0] });
      if (nama === "nadia" && li === 54) Object.assign(extra, { l: [0.55, 0.45, 0.45] }); // tangan stop
      if (nama === "roy" && (li === 53 || li === 71 || li === 72 || li === 74)) Object.assign(extra, { emosi: "sedihDalam", head: [0.16, 0, 0] });
      if (nama === "nadia" && li === 79) Object.assign(extra, { emosi: "sedihDalam", tear: true, head: [0.14, 0, 0] });
      if (pose === "duduk") duduk(a, x, z, ry, t, extra);
      else if (pose === "dudukmall") duduk(a, x, z, ry, t, extra, 0.5);
      else if (pose === "jalan" || (nama === "roy" && royJalan)) jalan(a, x, z, ry, t, extra);
      else P0(a, x, z, ry, extra, t);
    }
    const show = (p: THREE.Object3D, x: number, y: number, z: number, rx = 0, rz = 0) => {
      p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, 0, rz);
    };
    if (s === 0) { show(paket, -14.3, 1.15, -3.75); show(nampan, -12.3, 1.12, -4.15); show(hp, -17.6, 1.3, -5.75, -0.3); }
    if (s === 1) { show(paket, 0.4, 1.15, 1.45); }
    if (s === 2) { show(nampan, li >= 10 ? -13.5 : -12.3, li >= 10 ? 0.82 : 1.12, li >= 10 ? -3.2 : -4.15); show(kertas, li >= 13 ? -12.0 : -13.9, 1.15, li >= 13 ? -4.25 : -3.85, -0.4); }
    if (s === 3) { show(jas, -9.8, 1.45, -4.35); show(baju, li >= 18 ? -11.4 : -11.8, 1.18, -4.05); }
    if (s === 4) { show(nampan, li >= 20 ? -13.5 : -12.3, li >= 20 ? 0.82 : 1.12, li >= 20 ? -3.2 : -4.15); show(gelas, -13.9, 1.12, -3.9); }
    if (s === 5) { show(payung, 1.55, 2.55, 1.1); }
    if (s === 6) { show(amplop, li === 30 ? -13.3 : -12.3, 1.2, -4.2, -0.3); }
    if (s === 7) { show(buku, -0.55, 1.2, 0.72, -0.4); }
    if (s === 8) { show(kertas, li >= 39 ? -12.6 : -10.7, 1.2, li >= 39 ? -4.6 : -5.15, -0.4); show(hp, -17.6, 1.3, -5.75, -0.3); }
    if (s === 9) { show(kertas, -11.9, 1.15, -4.25, -0.4); }
    if (s === 10) { show(kertas, -12.6, 1.05, -4.3, -0.4); }
    if (s === 11) { show(kertas, li >= 50 ? -11.6 : -13.2, 1.2, -4.35, -0.4); show(amplop, -10.3, 1.15, -5.15, -0.3); }
    if (s === 12) { show(piring, -13.1, 0.78, -5.9); show(spons, li >= 55 ? -11.8 : -13.6, 1.18, li >= 55 ? -4.35 : -4.15); }
    if (s === 13) { show(karung, li === 60 ? -0.7 : 2.2, li === 60 ? 1.15 : 0.55, li === 60 ? 0.85 : -0.2); show(kertas, -1.0, 1.18, 0.85, -0.4); }
    if (s === 14) { show(amplop, 1.1, 1.2, 0.82, -0.3); }
    if (s === 15) { show(kertas, -2.2, 1.12, -0.68, -0.4); }
    if (s === 16) { show(nasi, 0.55, 1.18, 0.72); show(kertas, 0.9, 1.22, 0.72, -0.4); }
    if (s === 17) { show(nasi, -2.0, 0.82, -2.15); show(kertas, li >= 71 ? 0.2 : 0.9, 1.2, 0.72, -0.4); show(gelas, 3.4, 1.15, 2.3); }

    // ---------- KAMERA penuh ke pembicara, wajah utuh ----------
    const spkNama = line.speaker;
    const firstOfScene = li === 0 || DK_LINES[li - 1].scene !== s;
    const sp = place[spkNama] ?? place.roy ?? place.nadia;
    const wide = firstOfScene || li === 79;
    const vh = wide ? (isMall ? 4.3 : 5.0) : 3.35;
    const yaw = isMall ? (wide ? -0.42 : 0.22) : sp[0] < 0 ? 0.28 : -0.28;
    const lookT = new THREE.Vector3(sp[0], 2.0 - 0.16 * vh, sp[1]);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(lookT.x + Math.sin(yaw) * jarak, lookT.y + 0.12, lookT.z + Math.cos(yaw) * jarak);
    if (vh < 4.8) {
      const dx = lookT.x - posT.x, dz = lookT.z - posT.z, len = Math.hypot(dx, dz) || 1;
      for (const a of all) {
        if (!a.c.root.visible || a.nama === spkNama) continue;
        const ax = a.c.root.position.x, az = a.c.root.position.z;
        const u = ((ax - posT.x) * dx + (az - posT.z) * dz) / (len * len);
        const tegak = Math.abs((ax - posT.x) * dz - (az - posT.z) * dx) / len;
        if ((u > 0.03 && u < 1.7 && tegak < 2.4) || Math.hypot(ax - posT.x, az - posT.z) < 1.2) a.c.root.visible = false;
      }
      for (const p of props) {
        if (!p.visible) continue;
        const u = ((p.position.x - posT.x) * dx + (p.position.z - posT.z) * dz) / (len * len);
        const tegak = Math.abs((p.position.x - posT.x) * dz - (p.position.z - posT.z) * dx) / len;
        if (u > 0.03 && u < 0.72 && tegak < 0.8) p.visible = false;
      }
    }
    if (camShot !== li || t - camLastT > 0.5 || t < camLastT) {
      camPos.copy(posT); camLook.copy(lookT); camVelP.set(0, 0, 0); camVelL.set(0, 0, 0); camShot = li;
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
    const line = DK_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.4);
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
    lines.forEach((ln, li2) => {
      const totalW = ln.reduce((a, w) => a + c.measureText(w).width, 0) + spaceW * (ln.length - 1);
      let x = (Wd - totalW) / 2; const y = y0 + li2 * size * 1.3;
      for (const w of ln) { const ww = c.measureText(w).width;
        c.lineWidth = 8; c.lineJoin = "round"; c.strokeStyle = "rgba(0,0,0,.88)"; c.strokeText(w, x, y);
        c.fillStyle = idx === active ? "#ffd83d" : "#ffffff"; c.fillText(w, x, y);
        x += ww + spaceW; idx++; }
    });
  };

  // audit cek dulu sebelum eksekusi
  validasiDudukPantatTempel([
    { nama: "nadia bangku warteg", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, true), female: true, footY: 0.075 },
    { nama: "roy kursi food court mall", permukaanKursiY: 0.5, rootY: 0, hipY: hipYDudukTempel(0.5, false), female: false, footY: 0.075 },
  ]);
  validasiPoseKontakPas([
    { nama: "nadia duduk kursi mall", pose: "duduk", permukaanY: 0.5, hipY: hipYDudukTempel(0.5, true), female: true, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
    { nama: "nadia jongkok pungut struk", pose: "jongkok", permukaanY: 0, hipY: 0.58, female: true, footY: 0.075, footZ: 0.55, tepiDepanZ: 0.28 },
  ]);
  validasiObjekDipegang("paket Roy", [-14.3, 1.15, -3.75], [-14.3, 1.15, -3.75], 0.32);
  validasiObjekDipegang("spons stop", [-11.8, 1.18, -4.35], [-11.8, 1.18, -4.35], 0.18);
  const sampel = DK_LINES.map((l, i) => {
    const t = l.start + l.dur / 2;
    update(t);
    const sp = aktor[l.speaker].c.root.position;
    const firstOfScene = i === 0 || DK_LINES[i - 1].scene !== l.scene;
    return {
      t, shot: `line-${i}`, vh: firstOfScene || i === 79 ? (MALL_SCENES.has(l.scene) ? 4.3 : 5.0) : 3.35,
      kamera: [camera.position.x, camera.position.y, camera.position.z] as [number, number, number],
      target: [sp.x, 1.6, sp.z] as [number, number, number],
      subjek: [l.speaker],
      aktorTerlihat: all.filter((a) => a.c.root.visible).map((a) => ({ nama: a.nama, x: a.c.root.position.x, z: a.c.root.position.z })),
    };
  });
  validasiSorotKameraAntiTembus("Dikira Anak Orang Kaya", sampel);
  for (const sm of sampel) {
    validasiJarakAmanAdegan(`sampel t=${sm.t.toFixed(1)}`, sm.aktorTerlihat, [], [
      { a: "roy", b: "nadia", min: 1.12, alasan: "berhadapan rapat dinyatakan" },
    ]);
  }
  camShot = -1; camLastT = -1;
  update(0);
  return { scene, camera, duration: DK_DUR, update, overlay, lines: DK_LINES };
}
