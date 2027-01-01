// Anak Orang Kaya Memilih Tinggal — seru dari awal, akhir sulit.
// Pendongeng handal, plot twist sebab-akibat, Ayah tidak mudah luluh.
// Anti-tembus karakter/objek/latar + sorot kamera, duduk/berlutut
// kontak pas, objek tangan ke tangan, tanpa gigi, mata love hanya
// happy ending, piano pelan momen tertentu sesuai dialog.
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, smooth, sph } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar, validasiCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree } from "./motor-rumah";
import { hipYDudukTempel, validasiDudukPantatTempel, validasiJarakAmanAdegan, validasiObjekDipegang, validasiPoseKontakPas, validasiSorotKameraAntiTembus } from "./jarak-aman";

export interface AkLine { start: number; dur: number; speaker: string; text: string }
export const AK_LINES: AkLine[] = [
  { start: 0.5, dur: 1.986, speaker: "roy", text: "Alya, mau tidak kamu jadi istriku?" },
  { start: 2.766, dur: 1.932, speaker: "ayah", text: "Kamu terlambat. Besok Alya menikah." },
  { start: 4.978, dur: 3.855, speaker: "roy", text: "Pagi ini aku melamar pacarku. Tiga detik kemudian bapaknya datang... bawa calon suaminya." },
  { start: 9.113, dur: 1.336, speaker: "dimas", text: "Om, ini cincinnya." },
  { start: 10.729, dur: 2.095, speaker: "alya", text: "Ayah, aku tidak mau menikah sama Dimas!" },
  { start: 13.774, dur: 3.937, speaker: "ayah", text: "Tanah warteg ini sewa dari perusahaan saya. Besok digusur. Kecuali kamu menjauh dari Alya." },
  { start: 17.991, dur: 1.715, speaker: "ibu", text: "Pak, warteg ini hidup kami..." },
  { start: 19.986, dur: 3.07, speaker: "roy", text: "Jadi saya harus memilih, Pak? Warteg Ibu saya... atau Alya?" },
  { start: 23.336, dur: 2.311, speaker: "alya", text: "Roy, jangan pilih aku kalau Ibu yang jadi korban." },
  { start: 26.597, dur: 2.907, speaker: "alya", text: "Pagi itu aku kabur. Di rumah, hidupku sudah diatur orang lain." },
  { start: 29.784, dur: 1.878, speaker: "sopir", text: "Non Alya, saya antar sampai sini saja ya." },
  { start: 31.942, dur: 2.691, speaker: "roy", text: "Maaf, Mbak, nasi bungkusnya hampir ikut jatuh cinta." },
  { start: 34.913, dur: 1.688, speaker: "alya", text: "Kalau jatuh, aku yang bayar semua." },
  { start: 36.881, dur: 2.745, speaker: "roy", text: "Sejak itu, tiap pagi dia datang. Bukan buat nasi... katanya." },
  { start: 39.906, dur: 2.826, speaker: "roy", text: "Ini bukan emas. Cuma tali... tapi kubuat sendiri." },
  { start: 43.012, dur: 2.718, speaker: "alya", text: "Justru itu. Yang mahal bisa dibeli, yang dibuat tidak." },
  { start: 46.68, dur: 2.988, speaker: "buwarteg", text: "Roy ini kalau ada yang tidak bisa bayar, tetap dikasih makan." },
  { start: 49.948, dur: 1.336, speaker: "nenek", text: "Nak Roy, terima kasih ya." },
  { start: 51.564, dur: 3.151, speaker: "alya", text: "Di rumahku semua serba ada. Di sini... semua serba cukup." },
  { start: 55.665, dur: 2.826, speaker: "ayah", text: "Ambil ini. Tinggalkan Alya. Hutang warteg ibumu juga ada di situ." },
  { start: 58.771, dur: 2.718, speaker: "roy", text: "Kalau saya ambil, saya jadi orang yang tidak pantas buat Alya." },
  { start: 61.769, dur: 2.366, speaker: "ibu", text: "Hutang itu sudah lunas, Pak. Dari tabungan Roy." },
  { start: 64.415, dur: 2.013, speaker: "ayah", text: "Hutang lunas bukan berarti tanah ini milikmu." },
  { start: 67.378, dur: 3.314, speaker: "buwarteg", text: "Pak, saya yang mengasuh Alya kecil. Dulu dia menangis tiap diatur." },
  { start: 70.972, dur: 1.688, speaker: "alya", text: "Bu... Ibu masih ingat aku?" },
  { start: 72.94, dur: 3.693, speaker: "sopir", text: "Maaf, Pak. Tiap pagi saya yang antar Non Alya ke sini. Saya takut Non celaka." },
  { start: 76.913, dur: 2.338, speaker: "ayah", text: "Kamu saya pecat. Alya, pulang. Sekarang." },
  { start: 79.531, dur: 1.959, speaker: "alya", text: "Roy... jaga sampai aku kembali." },
  { start: 81.77, dur: 2.284, speaker: "roy", text: "Aku jaga. Seperti aku menjaga warteg Ibu." },
  { start: 84.334, dur: 2.772, speaker: "roy", text: "Hari itu warteg tetap buka. Kursinya saja yang kosong." },
  { start: 88.056, dur: 3.828, speaker: "dimas", text: "Roy, maaf. Pernikahan besok saya batalkan. Saya juga dijodohkan paksa." },
  { start: 92.164, dur: 2.203, speaker: "sinta", text: "Kami sudah memilih. Seperti Alya." },
  { start: 94.647, dur: 2.799, speaker: "roy", text: "Aku kira selesai. Ternyata bapak Alya belum selesai." },
  { start: 97.726, dur: 3.937, speaker: "pengawal", text: "Pesan Bapak: pernikahan batal bukan berarti kamu pantas. Non Alya dikirim ke luar negeri." },
  { start: 101.943, dur: 1.282, speaker: "roy", text: "Dikirim... kapan?" },
  { start: 103.505, dur: 2.068, speaker: "pengawal", text: "Lusa. Tanah warteg tetap dilelang besok." },
  { start: 106.523, dur: 1.472, speaker: "pembeli", text: "Motornya saya rawat, Mas Roy." },
  { start: 108.275, dur: 2.42, speaker: "roy", text: "Pergi dulu ya. Aku jemput lagi kalau warteg selamat." },
  { start: 110.975, dur: 1.363, speaker: "ibu", text: "Roy, istirahat dulu, Nak." },
  { start: 112.618, dur: 1.715, speaker: "roy", text: "Sebentar lagi, Bu. Lelangnya besok." },
  { start: 114.613, dur: 2.203, speaker: "bimo", text: "Dulu kami dikasih makan. Sekarang giliran kami." },
  { start: 117.096, dur: 2.311, speaker: "nenek", text: "Sedikit, Nak Roy. Tapi dari hati." },
  { start: 119.687, dur: 2.42, speaker: "roy", text: "Kurang sedikit lagi, Bu. Tanah ini tidak boleh hilang." },
  { start: 123.057, dur: 4.018, speaker: "alya", text: "Di rumahku semua serba ada. Tapi yang kuinginkan cuma satu: memilih sendiri." },
  { start: 127.355, dur: 4.18, speaker: "sopir", text: "Ini dari Non Alya, Mas. Tas mahalnya dijual. Gelang emas Ibunya tidak boleh dijual, katanya." },
  { start: 131.815, dur: 2.718, speaker: "roy", text: "Saya catat sebagai pinjaman. Saya kembalikan. Janji." },
  { start: 134.813, dur: 3.151, speaker: "buwarteg", text: "Anak itu berjuang dari dalam rumahnya, Roy. Kamu jangan kalah." },
  { start: 138.914, dur: 2.176, speaker: "alya", text: "Roy, bawa aku pergi. Besok aku dikirim." },
  { start: 141.37, dur: 4.695, speaker: "roy", text: "Tidak. Aku tidak mau mencuri anak orang. Aku antar kamu pulang, dan aku melamar baik-baik." },
  { start: 146.345, dur: 2.988, speaker: "roy", text: "Saya tidak mau mencuri anak Bapak. Saya mau melamar baik-baik." },
  { start: 150.283, dur: 2.176, speaker: "satpam", text: "Mas, pulang saja. Bapak tidak akan keluar." },
  { start: 152.739, dur: 2.122, speaker: "roy", text: "Kalau saya pulang, saya sama seperti yang Bapak kira." },
  { start: 155.141, dur: 3.747, speaker: "roy", text: "Malam itu aku tidak melamar siapa-siapa. Aku cuma membuktikan aku tidak pergi." },
  { start: 159.838, dur: 1.038, speaker: "ayah", text: "Kamu masih di sini." },
  { start: 161.156, dur: 4.803, speaker: "roy", text: "Saya janji tidak pergi, Pak. Tanah warteg sudah lunas. Ini buktinya. Dan ini gelang tali titipan Alya." },
  { start: 166.239, dur: 3.124, speaker: "ayah", text: "Dulu istri saya juga memberi saya gelang tali. Waktu saya tidak punya apa-apa." },
  { start: 169.643, dur: 4.018, speaker: "ayah", text: "Masuk. Lamar anak saya di depan keluarga. Kalau Alya bilang mau, saya tidak menghalangi lagi." },
  { start: 173.941, dur: 2.068, speaker: "roy", text: "Alya, mau tidak kamu jadi istriku?" },
  { start: 176.289, dur: 3.259, speaker: "alya", text: "Mau, Roy. Kali ini aku yang memilih, dan aku memilih kamu." },
  { start: 179.828, dur: 2.366, speaker: "ayah", text: "Jaga anak saya. Seperti kamu menjaga warteg ibumu." },
  { start: 182.474, dur: 0.876, speaker: "ibu", text: "Terima kasih, Pak." },
  { start: 184.3, dur: 1.688, speaker: "alya", text: "Besok aku bantu jualan ya, Roy." },
  { start: 186.268, dur: 2.122, speaker: "roy", text: "Boleh. Gelang talinya jangan dilepas lagi." },
  { start: 188.67, dur: 3.232, speaker: "roy", text: "Menurut kalian, cinta itu soal harta atau soal tidak pergi? Komentar ya." }
];
export const AK_BEATS = AK_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "lamaran-anakkaya" }));
export const AK_DUR = 193.3;
// batas adegan (indeks dialog pertama tiap adegan)
const SCENE_START = [0, 5, 9, 16, 19, 23, 30, 36, 43, 47, 50, 53, 61];
const sceneOf = (t: number) => {
  let li = 0; AK_LINES.forEach((l, i) => { if (t >= l.start - 0.4) li = i; });
  let s = 0; SCENE_START.forEach((v, i) => { if (li >= v) s = i; });
  return { li, s };
};

export function createLamaranAnakKaya() {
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
  const kursiY = 0.58;

  // ---------- SET warteg + jalan ----------
  const warteg = new THREE.Group(); scene.add(warteg);
  const matahari = sph(3.2, mat("#f6c99a", 0.5, "#f0b98a", 0.9), 0, 5.0, 34, warteg, 24);
  matahari.scale.z = 0.25; matahari.visible = false;
  {
    const g = mesh(new THREE.PlaneGeometry(90, 60), mat("#82ba82", 0.95), 0, -0.06, 0, warteg, false);
    g.rotation.x = -Math.PI / 2;
    box(44, 0.06, 3.8, mat("#9aa0a8", 0.92), 0, 0, 3.1, warteg);
    box(44, 0.08, 1.2, mat("#d8cfc0", 0.9), 0, 0.02, 1.25, warteg);
    // warteg kiri: dinding, atap, etalase kaca, bangku panjang rendah
    box(6.6, 4.6, 0.4, mat("#f2e2c4", 0.9), -4.6, 2.3, -3.2, warteg);
    const at = box(7.2, 0.22, 3.0, mat("#a86a5c", 0.85), -4.6, 4.85, -2.3, warteg); at.rotation.x = 0.12;
    box(3.6, 1.5, 0.9, mat("#9ec8e8", 0.3), -5.4, 1.55, -2.2, warteg); // etalase
    box(3.8, 0.14, 1.05, mat("#8a6242", 0.85), -5.4, 2.36, -2.2, warteg);
    box(3.8, 0.8, 0.95, mat("#b98a5e", 0.85), -5.4, 0.4, -2.2, warteg);
    box(1.4, 2.7, 0.16, mat("#7a5638", 0.8), -1.9, 1.35, -3.0, warteg); // pintu
    box(4.6, 0.16, 0.72, mat("#8a6242", 0.85), -2.6, 0.5, -1.28, warteg); // bangku top 0,58
    [-4.6, -0.6].forEach((x) => box(0.16, 0.5, 0.6, mat("#3a3f48", 0.7), x, 0.25, -1.25, warteg));
    box(2.2, 0.12, 0.9, mat("#b98a5e", 0.85), -2.6, 0.95, -2.15, warteg); // meja warteg
    [-3.55, -1.65].forEach((x) => box(0.12, 0.95, 0.12, mat("#7a5638", 0.85), x, 0.48, -2.15, warteg));
    // rumah kanan belakang
    box(5.6, 4.8, 0.4, mat("#e8f0e2", 0.9), 6.8, 2.4, -3.6, warteg);
    const at2 = box(6.2, 0.3, 2.2, mat("#7a9a6a", 0.85), 6.8, 5.0, -3.1, warteg); at2.rotation.x = 0.14;
    [5.4, 8.2].forEach((x) => { box(1.05, 1.35, 0.12, mat("#fdf6ec", 0.7), x, 2.9, -3.38, warteg); box(0.9, 1.2, 0.14, mat("#9ec8e8", 0.3), x, 2.9, -3.36, warteg); });
    [[-11, -4, 1.15], [11.5, -4, 1.1], [-13, 5, 1], [13, 5, 1.05]].forEach(([x, z, s], i) => {
      const p = bubbleTree(s, i * 7 + 3); p.position.set(x, 0, z); warteg.add(p);
    });
    [[-8.2, 0.2], [0.6, -0.4], [9.4, 0.2]].forEach(([x, z], i) =>
      sph(0.42, mat(i % 2 ? "#f2a7c3" : "#7ac74f", 0.9), x, 0.32, z, warteg, 12));
  }
  // mobil mewah (depan->samping saat datang, parkir jalan tengah kanan)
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
    mobil.position.set(6.4, 0, 3.2); mobil.rotation.y = -0.35;
  }
  // motor Roy (dijual adegan 8)
  const motor = new THREE.Group(); scene.add(motor);
  {
    [[-0.85], [0.85]].forEach(([x]) => { const w = cyl(0.4, 0.4, 0.16, mat("#22262e", 0.8), x, 0.4, 0, motor, 18); w.rotation.x = Math.PI / 2; });
    box(1.5, 0.42, 0.5, mat("#2563c9", 0.5), 0, 0.78, 0, motor);
    box(0.95, 0.18, 0.55, mat("#22262e", 0.8), -0.25, 1.05, 0, motor);
    cyl(0.05, 0.05, 0.9, mat("#c8ccd4", 0.4), 0.85, 1.05, 0, motor, 8).rotation.z = 0.5;
    motor.position.set(-6.8, 0, 1.6); motor.rotation.y = 0.4;
  }
  // ---------- SET gerbang rumah besar ----------
  const gerbang = new THREE.Group(); scene.add(gerbang);
  {
    const g = mesh(new THREE.PlaneGeometry(90, 60), mat("#6a9a72", 0.95), 0, -0.06, 0, gerbang, false);
    g.rotation.x = -Math.PI / 2;
    box(44, 0.06, 3.8, mat("#8a949e", 0.92), 0, 0, 3.4, gerbang);
    box(9, 6.4, 0.5, mat("#f2e6d0", 0.9), 0, 3.2, -6.5, gerbang); // rumah besar
    const at = box(9.8, 0.4, 2.6, mat("#8a5a4a", 0.85), 0, 6.7, -5.9, gerbang); at.rotation.x = 0.14;
    [-3, 0, 3].forEach((x) => { box(1.3, 1.8, 0.14, mat("#fdf6ec", 0.7), x, 3.8, -6.22, gerbang); box(1.12, 1.62, 0.16, mat("#f6d878", 0.35, "#f0c858", 0.55), x, 3.8, -6.2, gerbang); });
    // pagar + gerbang besi tengah (bisa dibuka: dua daun)
    [-5.4, 5.4].forEach((x) => { box(6.4, 0.12, 0.1, mat("#3a3f48", 0.6), x, 1.7, -1.2, gerbang); box(6.4, 0.12, 0.1, mat("#3a3f48", 0.6), x, 0.5, -1.2, gerbang); });
    for (let i = 0; i < 22; i++) { const x = -8.4 + i * 0.8; if (Math.abs(x) > 2.3) box(0.09, 1.9, 0.09, mat("#3a3f48", 0.6), x, 0.95, -1.2, gerbang); }
    [-2.35, 2.35].forEach((x) => box(0.42, 2.5, 0.42, mat("#d8cfc0", 0.9), x, 1.25, -1.2, gerbang));
    // pos satpam kiri + bangku pos
    box(1.9, 2.6, 1.9, mat("#e8dcc4", 0.9), -4.6, 1.3, 0.4, gerbang);
    box(2.2, 0.18, 2.2, mat("#a86a5c", 0.85), -4.6, 2.72, 0.4, gerbang);
    box(1.15, 0.16, 0.72, mat("#8a6242", 0.85), -2.9, 0.5, 0.9, gerbang);
    [-0.48, 0.48].forEach((dx) => box(0.12, 0.5, 0.6, mat("#3a3f48", 0.7), -2.9 + dx, 0.25, 0.95, gerbang));
    const lampu = sph(0.22, mat("#f6d878", 0.4, "#f0c858", 0.8), -4.6, 2.35, 1.45, gerbang, 12); void lampu;
    [[-10, -3, 1.15], [10, -3, 1.1]].forEach(([x, z, s], i) => { const p = bubbleTree(s, i * 5 + 6); p.position.set(x, 0, z); gerbang.add(p); });
  }
  const daunKiri = new THREE.Group(); daunKiri.position.set(-2.15, 0, -1.2); gerbang.add(daunKiri);
  const daunKanan = new THREE.Group(); daunKanan.position.set(2.15, 0, -1.2); gerbang.add(daunKanan);
  [daunKiri, daunKanan].forEach((d, di) => {
    const sgn = di === 0 ? 1 : -1;
    box(2.1, 0.12, 0.08, mat("#2e3a4a", 0.55), sgn * 1.05, 1.7, 0, d);
    box(2.1, 0.12, 0.08, mat("#2e3a4a", 0.55), sgn * 1.05, 0.5, 0, d);
    for (let i = 0; i < 5; i++) box(0.08, 1.9, 0.08, mat("#2e3a4a", 0.55), sgn * (0.25 + i * 0.42), 0.95, 0, d);
  });
  // hujan gerimis lembut
  const NP = 260, rainPos = new Float32Array(NP * 3);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: "#cfe8f8", size: 0.07, transparent: true, opacity: 0.6, depthWrite: false }));
  rain.frustumCulled = false; scene.add(rain);

  // ---------- PROPERTI dipegang pas ----------
  const gelang = mesh(new THREE.TorusGeometry(0.12, 0.035, 10, 24), mat("#f28ab2", 0.6), 0, -5, 0, scene);
  const gelangEmas = mesh(new THREE.TorusGeometry(0.12, 0.032, 10, 24), mat("#f6c453", 0.35), 0, -5, 0, scene);
  const kotakCincin = new THREE.Group(); scene.add(kotakCincin);
  box(0.42, 0.22, 0.42, mat("#8a2f5e", 0.6), 0, 0, 0, kotakCincin);
  box(0.44, 0.08, 0.44, mat("#f6c453", 0.45), 0, 0.14, 0, kotakCincin);
  const kertas = box(0.55, 0.04, 0.75, mat("#ffffff", 0.9), 0, -5, 0, scene); // surat/amplop/bukti
  const amplop = box(0.6, 0.1, 0.42, mat("#f6e8c8", 0.85), 0, -5, 0, scene);
  const nasi = new THREE.Group(); scene.add(nasi);
  box(0.42, 0.3, 0.42, mat("#c8a878", 0.9), 0, 0, 0, nasi);
  sph(0.2, mat("#ffffff", 0.9), 0, 0.18, 0, nasi, 12);
  const kaleng = cyl(0.3, 0.3, 0.55, mat("#57b2a8", 0.6), 0, -5, 0, scene, 16);
  const buku = new THREE.Group(); scene.add(buku);
  box(0.6, 0.1, 0.8, mat("#57b2a8", 0.7), 0, 0, 0, buku);
  box(0.54, 0.05, 0.74, mat("#ffffff", 0.9), 0, 0.06, 0, buku);
  const tas = box(0.52, 0.62, 0.26, mat("#c9a7e8", 0.8), 0, -5, 0, scene);
  const payung = new THREE.Group(); scene.add(payung);
  mesh(new THREE.ConeGeometry(1.5, 0.55, 20, 1, true), mat("#57b2a8", 0.7), 0, 0, 0, payung);
  cyl(0.035, 0.035, 1.7, mat("#3a3f48", 0.6), 0, -0.85, 0, payung, 8);
  const gelas = new THREE.Group(); scene.add(gelas);
  cyl(0.11, 0.09, 0.24, mat("#ffffff", 0.5), 0, 0, 0, gelas, 14);
  cyl(0.1, 0.1, 0.03, mat("#8a5a3a", 0.6), 0, 0.1, 0, gelas, 14);
  const seserahan = new THREE.Group(); scene.add(seserahan);
  box(0.95, 0.62, 0.75, mat("#f2a7c3", 0.75), 0, 0, 0, seserahan);
  box(0.99, 0.12, 0.79, mat("#ffffff", 0.7), 0, 0.36, 0, seserahan);
  seserahan.scale.setScalar(0.72);
  const props = [gelang, gelangEmas, kotakCincin, kertas, amplop, nasi, kaleng, buku, tas, payung, gelas, seserahan];

  // ---------- CAST anti-kembar look segar ----------
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 21, motif: 9, outfit: "navy" },
    { nama: "alya", id: 47, motif: 23, outfit: "kebayaC" },
    { nama: "ayah", id: 71, motif: 35, outfit: "jacket" },
    { nama: "dimas", id: 153, motif: 14, outfit: "plaid" },
    { nama: "sinta", id: 175, motif: 27, outfit: "kebayaC" },
    { nama: "ibu", id: 103, motif: 48, outfit: "kebayaM" },
    { nama: "buwarteg", id: 138, motif: 60, outfit: "mustard" },
    { nama: "nenek", id: 168, motif: 41, outfit: "kebayaM" },
    { nama: "sopir", id: 193, motif: 31, outfit: "jacket" },
    { nama: "pengawal1", id: 26, motif: 3, outfit: "navy" },
    { nama: "pengawal2", id: 91, motif: 18, outfit: "navy" },
    { nama: "bimo", id: 85, motif: 52, outfit: "mustard" },
    { nama: "pembeli", id: 116, motif: 44, outfit: "brown" },
    { nama: "satpam", id: 196, motif: 57, outfit: "jacket" },
  ]);
  castAnti[0].spec.hairStyle = "curtain";
  castAnti[1].spec.hairStyle = "waves";
  castAnti[1].spec.hair = "#4a2d1a";
  castAnti[2].spec.hairStyle = "gray";
  castAnti[2].spec.hair = "#5d5558";
  castAnti[4].spec.hairStyle = "bob";
  castAnti[5].spec.hairStyle = "sanggul";
  castAnti[6].spec.hairStyle = "hijab";
  castAnti[7].spec.hairStyle = "bun";
  castAnti[8].spec.hairStyle = "short";
  castAnti[13].spec.hairStyle = "crew";
  validasiCastAntiKembar(castAnti);
  interface Aktor { c: Character; motif: number; nama: string }
  const aktor: Record<string, Aktor> = {};
  castAnti.forEach((ca) => { const c = new Character(ca.spec); scene.add(c.root); aktor[ca.nama] = { c, motif: ca.motif!, nama: ca.nama }; });
  const all = Object.values(aktor);
  const FEMALE = new Set(["alya", "sinta", "ibu", "buwarteg", "nenek"]);
  const LAYER: Record<string, Pose["layer"]> = { roy: "jaketDenim", alya: "cardigan", ayah: "jas", dimas: "jas", sinta: "cardigan", ibu: "none", buwarteg: "none", nenek: "cardigan", sopir: "none", pengawal1: "jas", pengawal2: "jas", bimo: "hoodie", pembeli: "none", satpam: "none" };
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
  const berlutut = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) =>
    P0(a, x, z, ry, { p: [x, 0, z], hipY: 0.58, lf: [0.2, 0.075, 0.55], rf: [-0.2, 0.075, -0.45],
      lean: 0.08, l: [0.34, 0.3, 0.55], r: [-0.34, 0.3, 0.55], ...extra }, t);
  const jalan = (a: Aktor, x: number, z: number, ry: number, t: number, extra: Partial<Pose> = {}) => {
    const s = Math.sin(t * 5.4);
    P0(a, x, z, ry, { p: [x, Math.abs(Math.cos(t * 5.4)) * 0.05, z],
      lf: [0.18, 0.08 + Math.max(0, s) * 0.14, s * 0.36], rf: [-0.18, 0.08 + Math.max(0, -s) * 0.14, -s * 0.36],
      l: [0.44, 0, -s * 0.28], r: [-0.44, 0, s * 0.28], lean: 0.07, ...extra }, t);
  };

  // Penempatan per adegan: [x, z, ry, pose]
  type Place = [number, number, number, string];
  const PLACE: Record<number, Record<string, Place>> = {
    0: { roy: [-0.7, -0.35, -0.55, "lutut"], alya: [-2.1, -1.2, 0.5, "duduk"], ayah: [1.9, 0.5, -0.35, "diri"], dimas: [3.7, 0.35, -0.4, "diri"], pengawal1: [3.1, -1.5, -0.3, "diri"], pengawal2: [1.3, -1.7, -0.2, "diri"], sopir: [5.3, 1.7, -0.6, "diri"], ibu: [-4.3, -0.5, 0.45, "diri"] },
    1: { roy: [-0.7, -0.35, 0.35, "diri"], alya: [-2.1, -1.2, 0.5, "duduk"], ayah: [1.9, 0.5, -0.35, "diri"], dimas: [3.7, 0.35, -0.4, "diri"], pengawal1: [3.1, -1.5, -0.3, "diri"], pengawal2: [1.3, -1.7, -0.2, "diri"], ibu: [-4.3, -0.5, 0.45, "diri"] },
    2: { roy: [-1.3, 0.2, 0.6, "diri"], alya: [1.1, 0.2, -0.6, "diri"], sopir: [3.9, 1.7, -0.7, "diri"] },
    3: { roy: [-1.5, -0.2, 0.45, "diri"], alya: [-2.9, -1.2, 0.35, "duduk"], buwarteg: [-4.6, -0.4, 0.5, "diri"], nenek: [0.4, 0.5, -0.5, "diri"], bimo: [2.2, -0.6, -0.4, "diri"] },
    4: { roy: [-0.7, -0.35, 0.35, "diri"], alya: [-2.1, -1.2, 0.5, "duduk"], ayah: [1.9, 0.5, -0.35, "diri"], pengawal1: [3.1, -1.5, -0.3, "diri"], pengawal2: [1.3, -1.7, -0.2, "diri"], ibu: [-4.3, -0.5, 0.45, "diri"] },
    5: { roy: [-0.7, -0.35, 0.35, "diri"], alya: [-2.1, -1.2, 0.5, "duduk"], ayah: [1.9, 0.5, -0.35, "diri"], buwarteg: [-4.0, 0.7, 0.5, "diri"], sopir: [4.1, 1.2, -0.6, "diri"], pengawal1: [3.1, -1.5, -0.3, "diri"], ibu: [-4.3, -1.6, 0.45, "diri"] },
    6: { roy: [-1.2, -0.2, 0.45, "diri"], dimas: [1.6, 0.4, -0.5, "diri"], sinta: [3.1, 0.4, -0.55, "diri"], pengawal1: [4.8, -0.8, -0.5, "diri"], ibu: [-3.4, -0.8, 0.4, "diri"] },
    7: { roy: [-1.6, 0.3, 0.4, "diri"], pembeli: [-4.3, 1.3, 0.7, "diri"], ibu: [-3.6, -0.9, 0.45, "diri"], bimo: [0.6, 0.7, -0.45, "diri"], nenek: [2.3, 0.5, -0.55, "diri"], buwarteg: [-4.6, -1.8, 0.4, "diri"] },
    8: { alya: [-2.1, -1.2, 0.3, "duduk"], roy: [-0.5, -0.2, 0.4, "diri"], sopir: [1.8, 0.6, -0.5, "diri"], buwarteg: [-4.0, 0.6, 0.5, "diri"] },
    9: { roy: [-0.9, 0.5, 0.5, "diri"], alya: [0.9, 0.5, -0.5, "diri"], ayah: [2.9, -0.4, -0.45, "diri"], pengawal1: [4.5, -0.9, -0.5, "diri"] },
    10: { roy: [-2.9, 0.9, 0.3, "duduk"], satpam: [-4.6, 1.9, 0.65, "diri"] },
    11: { roy: [-1.5, 0.6, 0.45, "diri"], ayah: [1.7, 0.3, -0.45, "diri"], alya: [3.3, -0.5, -0.55, "diri"], ibu: [-3.6, -0.6, 0.45, "diri"], buwarteg: [-3.5, 1.1, 0.5, "diri"], sopir: [4.9, 0.9, -0.6, "diri"], dimas: [5.2, -1.4, -0.55, "diri"], sinta: [3.9, -1.7, -0.5, "diri"] },
    12: { roy: [-3.3, -1.2, 0.3, "duduk"], alya: [-1.9, -1.2, -0.3, "duduk"], ibu: [-4.8, 0.6, 0.5, "diri"], bimo: [0.2, 0.4, -0.4, "diri"], nenek: [1.9, 0.6, -0.5, "diri"] },
  };
  const SAD = new Set([1, 5, 6, 8, 22, 26, 27, 29, 34, 42, 47, 52]);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const camVelP = new THREE.Vector3(), camVelL = new THREE.Vector3();
  let camShot = -1, camLastT = -1;

  const update = (t: number) => {
    const { li, s } = sceneOf(t);
    const line = AK_LINES[li];
    const night = s === 9 || s === 10;
    warteg.visible = s !== 9 && s !== 10 && s !== 11;
    gerbang.visible = s === 9 || s === 10 || s === 11;
    mobil.visible = s === 0 || s === 1 || s === 4 || s === 5 || s === 2;
    mobil.position.set(s === 2 ? 6.8 : 6.4, 0, s === 2 ? 3.4 : 3.2);
    motor.visible = s === 7;
    matahari.visible = s === 12;
    rain.visible = night;
    if (night) for (let i = 0; i < NP; i++) {
      rainPos[i * 3] = -8 + ((i * 37) % 160) / 10;
      rainPos[i * 3 + 1] = 0.4 + ((i * 53 + Math.floor(t * 110)) % 420) / 100;
      rainPos[i * 3 + 2] = -1 + ((i * 29) % 70) / 10;
    }
    if (night) rainGeo.attributes.position.needsUpdate = true;
    (scene.background as THREE.Color).set(night ? "#7ea6c8" : s === 12 ? "#f2d8c0" : s === 2 ? "#d8ecf6" : "#cfe4f2");
    sun.intensity = night ? 1.15 : s === 12 ? 1.3 : 1.75;
    // gerbang tertutup adegan 9-10, dibuka Ayah adegan 11 sesudah dialog 56
    const buka = s === 11 ? smooth(clamp((t - (AK_LINES[56].start + AK_LINES[56].dur)) / 1.6)) : 0;
    daunKiri.rotation.y = -buka * 1.15; daunKanan.rotation.y = buka * 1.15;
    all.forEach((a) => { a.c.root.visible = false; });
    props.forEach((p) => { p.visible = false; });

    const place = PLACE[s];
    for (const [nama, [x, z, ry, pose]] of Object.entries(place)) {
      const a = aktor[nama];
      const speaking = line.speaker === nama || (nama === "pengawal1" && line.speaker === "pengawal");
      const extra: Partial<Pose> = {
        talk: speaking ? 1 : 0, mouth: speaking ? "open" : "smile",
        head: [SAD.has(li) && (nama === "roy" || nama === "alya") ? 0.22 : 0.04, Math.sin(t * 1.1 + x) * 0.12, 0],
      };
      if (nama === "roy" && (li === 0 || li === 57)) Object.assign(extra, { emosi: "bahagiaHaru", l: [0.34, 0.34, 0.58], r: [-0.34, 0.34, 0.58] });
      if (nama === "alya" && li === 12) extra.ekspresi = "maluMerona";
      if (nama === "alya" && (li === 4 || li === 58)) Object.assign(extra, { emosi: "bahagiaHaru", tear: li === 58, l: [0.55, 0.3, 0.5] });
      if (nama === "ayah" && (s === 0 || s === 1 || s === 4 || s === 5)) extra.ekspresi = "galak";
      if (nama === "roy" && SAD.has(li)) Object.assign(extra, { emosi: "sedihDalam", tear: li === 29 || li === 52 });
      if (s === 12 && (nama === "roy" || nama === "alya")) extra.ekspresi = "jatuhCinta";
      if (pose === "duduk") duduk(a, x, z, ry, t, extra);
      else if (pose === "lutut" || (s === 11 && nama === "roy" && li >= 57)) berlutut(a, x, z, ry, t, extra);
      else if (s === 7 && nama === "roy" && li === 37) jalan(a, x, z, ry, t, extra);
      else P0(a, x, z, ry, extra, t);
    }
    // properti di tangan / permukaan nyata per adegan
    const show = (p: THREE.Object3D, x: number, y: number, z: number, rx = 0, rz = 0) => {
      p.visible = true; p.position.set(x, y, z); p.rotation.set(rx, 0, rz);
    };
    if (s === 0) { show(gelang, -0.7, 1.02, 0.28, 1.2); show(kotakCincin, 3.7, 1.22, 0.85); show(kertas, 1.3, 1.2, -1.15, -0.4); }
    if (s === 1) { show(kertas, 1.9, 1.25, 1.05, -0.4); show(gelang, -1.55, 1.05, -0.75, 1.2); }
    if (s === 2) { show(nasi, -0.75, 1.18, 0.68); show(gelang, li >= 14 ? 0.55 : -0.75, 1.22, 0.68, 1.2); show(gelangEmas, 1.1, 1.05, 0.75, 1.2); show(tas, 1.75, 0.31, 0.85); }
    if (s === 3) { show(nasi, li === 17 ? 0.4 : -0.95, 1.18, li === 17 ? 0.95 : 0.3); show(gelang, -2.35, 1.02, -0.7, 1.2); }
    if (s === 4) { show(amplop, li === 21 ? -4.3 : 1.15, 1.22, li === 21 ? 0.05 : 0.95, -0.3); show(kertas, li === 21 ? -3.7 : 1.9, 1.25, li === 21 ? 0.1 : 1.05, -0.4); show(gelangEmas, 1.55, 1.02, 0.95, 1.2); }
    if (s === 5) { show(gelang, li >= 27 ? -1.25 : -1.55, 1.15, li >= 27 ? 0.15 : -0.7, 1.2); show(tas, -1.35, 0.31, -0.55); }
    if (s === 6) { show(kertas, 4.8, 1.22, -0.25, -0.4); }
    if (s === 7) { show(kaleng, -2.6, 1.32, -2.15); show(nasi, -1.05, 1.18, 0.8); show(gelang, -2.6, 1.02, -1.7, 1.2); }
    if (s === 8) { show(nasi, -2.1, 1.08, -0.65); show(tas, 1.8, 1.05, 1.15); show(buku, -0.5, 1.2, 0.35, -0.4); show(kertas, 1.25, 1.22, 1.05, -0.4); }
    if (s === 9) { show(payung, 0, 2.62, 0.95); (payung as THREE.Group).rotation.z = 0.1; show(gelang, -0.9, 1.18, 1.05, 1.2); }
    if (s === 10) { show(gelas, li === 50 ? -3.75 : -2.9, 1.05, li === 50 ? 1.55 : 1.45); show(gelang, -2.9, 1.02, 1.4, 1.2); show(seserahan, -2.05, 0.35, 1.5); show(kertas, -2.05, 0.72, 1.5, -0.2); }
    if (s === 11) { show(gelang, li >= 57 ? 2.55 : -0.95, 1.15, li >= 57 ? 0.05 : 1.1, 1.2); show(gelangEmas, 1.35, 1.02, 0.85, 1.2); show(kertas, -0.95, 1.22, 1.1, -0.4); show(seserahan, -2.3, 0.35, 1.2); }
    if (s === 12) { show(gelang, -2.6, 1.05, -0.68, 1.2); show(gelas, -3.3, 1.12, -2.15); show(nasi, -2.6, 1.12, -2.15); }

    // ---------- KAMERA penuh ke pembicara, wajah utuh ----------
    const spkNama = line.speaker === "pengawal" ? "pengawal1" : line.speaker;
    const sp = li === 63 ? [-2.6, -1.2, 0, "duduk"] as Place : (place[spkNama] ?? place.roy);
    const wide = li === SCENE_START[s] || li === 63;
    const vh = wide ? 5.4 : 3.35;
    const yaw = sp[0] < 0 ? 0.28 : -0.28;
    const lookT = new THREE.Vector3(sp[0], 2.0 - 0.16 * vh, sp[1]);
    const jarak = vh / (2 * Math.tan((23 / 2) * Math.PI / 180));
    const posT = new THREE.Vector3(lookT.x + Math.sin(yaw) * jarak, lookT.y + 0.12, lookT.z + Math.cos(yaw) * jarak);
    // jangan tembus karena sorot kamera: bukan subjek di koridor disembunyikan dari close-up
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
    const line = AK_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.4);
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
    { nama: "alya bangku warteg", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, true), female: true, footY: 0.075 },
    { nama: "roy bangku pos", permukaanKursiY: kursiY, rootY: 0, hipY: hipYDudukTempel(kursiY, false), female: false, footY: 0.075 },
  ]);
  validasiPoseKontakPas([
    { nama: "roy berlutut lamaran", pose: "jongkok", permukaanY: 0, hipY: 0.58, female: false, footY: 0.075, footZ: 0.55, tepiDepanZ: 0.28 },
    { nama: "roy duduk bangku pos", pose: "duduk", permukaanY: kursiY, hipY: hipYDudukTempel(kursiY, false), female: false, footY: 0.075, footZ: 0.6, tepiDepanZ: 0.28 },
  ]);
  validasiObjekDipegang("gelang tali lamaran", [-0.7, 1.02, 0.28], [-0.7, 1.02, 0.28], 0.17);
  validasiObjekDipegang("kotak cincin Dimas", [3.7, 1.22, 0.85], [3.7, 1.22, 0.85], 0.22);
  const sampel = AK_LINES.map((l, i) => {
    const t = l.start + l.dur / 2;
    update(t);
    const { s } = sceneOf(t);
    const spkNama = l.speaker === "pengawal" ? "pengawal1" : l.speaker;
    const sp = PLACE[s][spkNama] ?? PLACE[s].roy;
    return {
      t, shot: `line-${i}`, vh: i === SCENE_START[s] || i === 63 ? 5.4 : 3.35,
      kamera: [camera.position.x, camera.position.y, camera.position.z] as [number, number, number],
      target: [sp[0], 1.6, sp[1]] as [number, number, number],
      subjek: [spkNama],
      aktorTerlihat: all.filter((a) => a.c.root.visible).map((a) => ({ nama: a.nama, x: a.c.root.position.x, z: a.c.root.position.z })),
    };
  });
  validasiSorotKameraAntiTembus("Anak Orang Kaya", sampel);
  for (const sm of sampel) {
    validasiJarakAmanAdegan(`sampel t=${sm.t.toFixed(1)}`, sm.aktorTerlihat, [], [
      { a: "roy", b: "alya", min: 1.12, alasan: "lamaran/berhadapan rapat dinyatakan" },
      { a: "dimas", b: "sinta", min: 1.12, alasan: "pasangan pegangan tangan dinyatakan" },
    ]);
  }
  camShot = -1; camLastT = -1;
  update(0);
  return { scene, camera, duration: AK_DUR, update, overlay, lines: AK_LINES };
}
