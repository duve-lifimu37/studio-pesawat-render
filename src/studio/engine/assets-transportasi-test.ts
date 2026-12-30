// ============================================================
// KLIP UJI TRANSPORTASI + PINTU + AKSI — SKILL ADEGAN LAMARAN
// 49 detik vertikal 720x1280: naik pesawat duduk kabin, interior
// pesawat, naik kapal dek + kabin, mobil buka-tutup pintu, interior
// mobil jalan belok 360°, bus pintu lipat + pegangan gantung,
// interior kereta kursi berhadapan, parade sepeda/becak/angkot/
// truk, gerbang + pintu rumah dipegang, ngintip jendela, membungkuk,
// pegang HP scroll/telepon/selfie.
// Full film tanpa tulisan adegan, tanpa musik latar (efek saja).
// Disalin ke repo render src/studio/engine/assets-transportasi-test.ts
// untuk uji GitHub Actions mode=transportasi.
// ============================================================
import * as THREE from "three";
import { box, clamp, cyl, lerp, mat, mesh, sky, smooth, sph, tube } from "../original/util";
import { bubbleTree } from "./motor-rumah";
import { makeProfesi, poseBerhentiProfesi, poseIdleProfesi, poseJalanProfesi } from "./assets-profesi";
import type { StudioActor } from "./character";
import {
  V3, headingAktor, makeBarangLantai, makeHP, makeJendelaNgintip, makePintu,
  poseHP, poseMembungkuk, poseNgintip, posePegangPintu, poseTangan, resetPose,
} from "./assets-aksi";
import {
  dudukkan, ikutiJalur, makeAngkot, makeBecak, makeBus, makeJalanKurva,
  makeKapal, makeKereta, makeMobil, makePesawat, makeRel, makeSepeda,
  makeTruk, poseKayuh,
} from "./assets-transportasi";

export interface TransportasiTest {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  duration: number;
  update: (t: number) => void;
}

interface Shot {
  mulai: number;
  durasi: number;
  grup: THREE.Group;
  bg: string;
  fov: number;
  camDari: [number, number, number];
  camKe: [number, number, number];
  lihatDari: [number, number, number];
  lihatKe: [number, number, number];
  animasi: (u: number, t: number) => void;
}

const fase = (u: number, a: number, b: number) => smooth(clamp((u - a) / (b - a)));

export function createTransportasiTest(): TransportasiTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.55));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(9, 15, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 0.5, far: 80 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.65);
  fill.position.set(-7, 6, 12);
  scene.add(fill);

  const langit = () => sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 60, 0, 17);
  const tanah = (grup: THREE.Group, warna = "#7ab86a", y = -0.02) => {
    const p = mesh(new THREE.PlaneGeometry(90, 60), mat(warna, 0.98), 0, y, -6, grup, false);
    p.rotation.x = -Math.PI / 2;
    p.receiveShadow = true;
    return p;
  };
  const aktor = (grup: THREE.Group, nama: string, varian = 0, skala = 0.85) => {
    const { actor } = makeProfesi(nama, varian, { tanpaTool: true, tanpaRansel: true });
    actor.root.scale.setScalar(skala);
    grup.add(actor.root);
    return actor;
  };
  /** Jalan normal 360° dari A ke B (kepala/badan/kaki searah). */
  const jalan = (a: StudioActor, dari: THREE.Vector3, ke: THREE.Vector3, k: number, faseAwal = 0) => {
    const pos = dari.clone().lerp(ke, k);
    a.root.position.copy(pos);
    a.root.rotation.y = headingAktor(ke.x - dari.x, ke.z - dari.z);
    poseJalanProfesi(a, faseAwal + dari.distanceTo(ke) * k / 0.5);
  };
  const diam = (a: StudioActor, pos: THREE.Vector3, rotY: number, t: number, lambai = false) => {
    a.root.position.copy(pos);
    a.root.rotation.y = rotY;
    poseBerhentiProfesi(a);
    poseIdleProfesi(a, t, pos.x, lambai);
  };

  const shots: Shot[] = [];
  let jam = 0;
  const tambah = (s: Omit<Shot, "mulai">) => {
    shots.push({ ...s, mulai: jam });
    jam += s.durasi;
    s.grup.visible = false;
    scene.add(s.grup);
  };

  // ---- 1) Pesawat: naik tangga, pegang tuas pintu, masuk ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#b8c4cc");
    box(30, 0.04, 9, mat("#9aa6b0", 0.95), 0, 0.01, 1.5, grup);
    const pesawat = makePesawat();
    grup.add(pesawat.root);
    const penumpang = aktor(grup, "Siswi SMA", 1, 0.8);
    const pramugari = aktor(grup, "Pramugari", 0, 0.8);
    const pintu = pesawat.pintu[0];
    tambah({
      durasi: 4.2, grup, bg: "#8ac8f2", fov: 52,
      camDari: [8.6, 3.6, 12.5], camKe: [5.6, 3.1, 10.2],
      lihatDari: [1.2, 2.3, 0.6], lihatKe: [2.6, 2.4, 0.8],
      animasi: (u, t) => {
        pesawat.update(0, 0, t);
        // pramugari menyambut di atas tangga dekat pintu
        diam(pramugari, V3(4.75, 0, 3.35), -0.5, t, u > 0.6 && u < 2.6);
        if (u < 1.1) {
          pintu.setOpen(0);
          jalan(penumpang, V3(7.2, 0, 5.6), V3(3.35, 0, 4.35), fase(u, 0, 1.1));
        } else if (u < 2.3) {
          // naik tangga sambil pegang pegangan tangga
          const k = fase(u, 1.1, 2.3);
          const pos = V3(3.35, 0, 4.35).lerp(V3(3.3, 1.5, 2.5), k);
          penumpang.root.position.copy(pos);
          penumpang.root.rotation.y = Math.PI;
          poseJalanProfesi(penumpang, k * 9);
          poseTangan(penumpang, 1, V3(3.3 + 0.58, pos.y + 1.35, pos.z - 0.15));
        } else if (u < 3.1) {
          // pegang tuas pintu pesawat, tarik membuka
          const k = fase(u, 2.3, 3.1);
          penumpang.root.position.set(lerp(3.3, 2.95, k), 1.5, lerp(2.5, 2.62, k));
          penumpang.root.rotation.y = Math.PI + k * 0.5;
          poseBerhentiProfesi(penumpang);
          pintu.setOpen(k * 0.95);
          posePegangPintu(penumpang, pintu, "luar", 1);
          poseTangan(penumpang, 0, V3(2.55, 2.75, 2.5));
        } else {
          // melangkah masuk kabin, pintu ditutup lagi rapat
          const k = fase(u, 3.1, 4.0);
          penumpang.root.position.set(lerp(2.95, 3.25, k), 1.52, lerp(2.62, 0.9, k));
          penumpang.root.rotation.y = Math.PI;
          if (k < 0.75) poseJalanProfesi(penumpang, 9 + k * 5);
          else { poseBerhentiProfesi(penumpang); penumpang.face("happy"); }
          pintu.setOpen(0.95 * (1 - fase(u, 3.55, 4.15)));
          if (u < 3.7) posePegangPintu(penumpang, pintu, "dalam", 1);
        }
      },
    });
  }

  // ---- 2) Interior pesawat: kabin, ngintip jendela bulat, HP, kokpit ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#b8c4cc");
    const pesawat = makePesawat();
    pesawat.setCutaway(true);
    grup.add(pesawat.root);
    const pilot = aktor(grup, "Pilot", 0, 0.66);
    dudukkan(pilot, pesawat, 0, { tangan: "setir", sabuk: true });
    const ngintip = aktor(grup, "Siswa SMA", 2, 0.66);
    dudukkan(ngintip, pesawat, 2, { tangan: "sandar", sabuk: true });
    const mainHP = aktor(grup, "Siswi SMA", 3, 0.66);
    dudukkan(mainHP, pesawat, 8, { tangan: "bebas", sabuk: true });
    const hp = makeHP(mainHP, "#7a4a8a");
    const pramugari = aktor(grup, "Pramugari", 1, 0.72);
    tambah({
      durasi: 3.6, grup, bg: "#a8d4f2", fov: 54,
      camDari: [6.6, 3.7, 8.8], camKe: [4.0, 3.35, 7.4],
      lihatDari: [-0.6, 2.4, 0], lihatKe: [-0.2, 2.35, 0],
      animasi: (u, t) => {
        pesawat.update(u * 3, 0.7, t);
        // pilot pegang yoke, sesekali menoleh
        dudukkan(pilot, pesawat, 0, { tangan: "setir", sabuk: true, pandang: [Math.sin(t * 0.8) * 0.3, 0] });
        // penumpang ngintip jendela bulat, tangan di sandaran lengan
        dudukkan(ngintip, pesawat, 2, { tangan: "sandar", sabuk: true });
        ngintip.head.rotation.y = 0.78;
        ngintip.head.rotation.z = 0.3;
        ngintip.face("wow");
        // penumpang lain pegang HP scroll di kursi
        dudukkan(mainHP, pesawat, 8, { tangan: "bebas", sabuk: true });
        poseHP(mainHP, hp, "scroll", t);
        // pramugari berjalan di lorong kabin
        const k = fase(u, 0.3, 3.3);
        jalan(pramugari, V3(-2.6, 1.52, 0), V3(2.3, 1.52, 0), k, 2);
        if (u > 3.3) diam(pramugari, V3(2.3, 1.52, 0), 0.4, t, true);
      },
    });
  }

  // ---- 3) Kapal: naik tangga dek, pegang pagar, pintu kabin, duduk di kabin ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const laut = mesh(new THREE.PlaneGeometry(90, 60), mat("#3a8ab8", 0.55), 0, -0.12, -8, grup, false);
    laut.rotation.x = -Math.PI / 2;
    box(16, 0.5, 5.5, mat("#c8b898", 0.95), -1, 0.05, 6.4, grup); // dermaga
    const kapal = makeKapal();
    grup.add(kapal.root);
    const nakhoda = aktor(grup, "Nakhoda", 0, 0.66);
    dudukkan(nakhoda, kapal, 0, { tangan: "setir" });
    const tamu = aktor(grup, "Pengusaha", 2, 0.8);
    const pintu = kapal.pintu[0];
    tambah({
      durasi: 4.4, grup, bg: "#8ac8f2", fov: 52,
      camDari: [-7.8, 4.2, 13.5], camKe: [-3.4, 3.6, 11.2],
      lihatDari: [-1.6, 2.4, 0.8], lihatKe: [-0.6, 2.5, 0.6],
      animasi: (u, t) => {
        kapal.update(0, 0.25, t);
        dudukkan(nakhoda, kapal, 0, { tangan: "setir", pandang: [Math.sin(t * 0.7) * 0.35, 0] });
        if (u < 1.0) {
          kapal.setCutaway(false);
          pintu.setOpen(0);
          jalan(tamu, V3(-7.4, 0.3, 5.4), V3(-4.25, 0.3, 4.35), fase(u, 0, 1.0));
        } else if (u < 2.0) {
          const k = fase(u, 1.0, 2.0);
          const pos = V3(-4.25, 0.3, 4.35).lerp(V3(-4.2, 1.84, 2.35), k);
          tamu.root.position.copy(pos);
          tamu.root.rotation.y = Math.PI;
          poseJalanProfesi(tamu, k * 8);
          poseTangan(tamu, 1, V3(-4.2 + 0.58, pos.y + 1.35, pos.z - 0.1));
        } else if (u < 2.9) {
          // jalan di dek pegang pagar, menuju pintu kabin
          const k = fase(u, 2.0, 2.9);
          jalan(tamu, V3(-4.2, 1.84, 2.1), V3(0.62, 1.84, 2.25), k, 8);
          poseTangan(tamu, 1, V3(tamu.root.position.x + 0.25, 2.85, 1.72));
        } else if (u < 3.6) {
          // pegang gagang pintu kabin, buka, melangkah masuk
          const k = fase(u, 2.9, 3.6);
          pintu.setOpen(fase(u, 2.95, 3.45));
          tamu.root.position.set(lerp(0.62, 0.55, k), 1.84, lerp(2.25, 1.15, k));
          tamu.root.rotation.y = Math.PI;
          if (k < 0.45) { poseBerhentiProfesi(tamu); posePegangPintu(tamu, pintu, "luar", 1); }
          else poseJalanProfesi(tamu, 14 + k * 4);
        } else {
          // interior kabin terlihat: duduk di tepi tempat tidur, lambai
          kapal.setCutaway(true);
          pintu.setOpen(1 - fase(u, 3.6, 4.1) * 0.85);
          dudukkan(tamu, kapal, 3, { tangan: "sandar" });
          tamu.head.rotation.y = -0.5;
          tamu.face("happy");
        }
      },
    });
  }

  // ---- 4) Mobil: pegang handle, buka pintu, masuk, tutup dari dalam ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup);
    box(26, 0.04, 5.2, mat("#565a63", 0.95), 0, 0.01, 1.2, grup);
    [-6, 6].forEach((x, i) => {
      const pohon = bubbleTree(1.3, i + 41);
      pohon.position.set(x, 0, -3.4);
      grup.add(pohon);
    });
    const mobil = makeMobil("sedan", "#4a7ab8");
    grup.add(mobil.root);
    const sopir = aktor(grup, "Sopir", 0, 0.72);
    const pintu = mobil.pintu[0]; // pintu depan sisi kamera
    tambah({
      durasi: 4.4, grup, bg: "#8ac8f2", fov: 52,
      camDari: [4.4, 2.5, 8.6], camKe: [2.6, 2.1, 7.0],
      lihatDari: [0.2, 1.15, 0.4], lihatKe: [0.35, 1.1, 0.4],
      animasi: (u, t) => {
        mobil.update(0, 0, t);
        if (u < 1.0) {
          pintu.setOpen(0);
          sopir.root.scale.setScalar(0.72);
          jalan(sopir, V3(3.6, 0, 3.4), V3(0.15, 0, 1.62), fase(u, 0, 1.0));
        } else if (u < 1.9) {
          // tangan memegang handle, pintu ditarik membuka mengikuti tangan
          const k = fase(u, 1.0, 1.9);
          sopir.root.position.set(lerp(0.15, -0.55, k), 0, lerp(1.62, 1.78, k));
          sopir.root.rotation.y = Math.PI + 0.35 * k;
          poseBerhentiProfesi(sopir);
          pintu.setOpen(k);
          posePegangPintu(sopir, pintu, "luar", 1);
        } else if (u < 2.9) {
          // melangkah masuk, duduk di jok sopir
          const k = fase(u, 1.9, 2.9);
          pintu.setOpen(1);
          sopir.root.scale.setScalar(lerp(0.72, 0.68, k));
          sopir.root.position.set(lerp(-0.55, 0.28, k), lerp(0, -0.19, k), lerp(1.78, 0.48, k));
          sopir.root.rotation.y = lerp(Math.PI + 0.35, Math.PI / 2, k);
          resetPose(sopir);
          sopir.body.rotation.x = -0.06 * k;
          if (k > 0.55) dudukkan(sopir, mobil, 0, { tangan: "bebas" });
          poseTangan(sopir, 1, pintu.handleWorld("dalam"));
        } else if (u < 3.7) {
          // tutup pintu dari dalam, tangan di pegangan dalam
          const k = fase(u, 2.9, 3.7);
          dudukkan(sopir, mobil, 0, { tangan: "bebas" });
          pintu.setOpen(1 - k);
          posePegangPintu(sopir, pintu, "dalam", 1);
          poseTangan(sopir, 0, V3(1.0, 1.3, 0.15));
        } else {
          // sabuk terpasang, dua tangan pegang setang, siap jalan
          pintu.setOpen(0);
          dudukkan(sopir, mobil, 0, { tangan: "setir", sabuk: true });
          sopir.face("happy");
        }
      },
    });
  }

  // ---- 5) Interior mobil jalan belok 360° mengikuti jalan lengkung ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup);
    const titikJalan = [V3(-11, 0, 3.5), V3(-5, 0, 1.2), V3(0.5, 0, 2.6), V3(5.5, 0, 0.4), V3(11, 0, 2.8)];
    const jalanKurva = makeJalanKurva(titikJalan, 3.6);
    grup.add(jalanKurva.grup);
    [[-8, -2.8], [-2, -3.0], [3.5, -2.6], [8.5, -2.8]].forEach(([x, z], i) => {
      const pohon = bubbleTree(1.25, i + 51);
      pohon.position.set(x, 0, z);
      grup.add(pohon);
    });
    const mobil = makeMobil("mpv", "#7ab0a0");
    mobil.setCutaway(true);
    grup.add(mobil.root);
    const sopir = aktor(grup, "Sopir", 1, 0.68);
    const penumpang = aktor(grup, "Siswi SMA", 5, 0.66);
    const hp = makeHP(penumpang, "#2e6a8a");
    // duduk lalu tempel ke mobil supaya ikut jalan+belok
    ikutiJalur(mobil, jalanKurva.kurva, 0.08);
    dudukkan(sopir, mobil, 0, { tangan: "setir", sabuk: true });
    dudukkan(penumpang, mobil, 1, { tangan: "bebas", sabuk: true });
    mobil.root.attach(sopir.root);
    mobil.root.attach(penumpang.root);
    tambah({
      durasi: 4.0, grup, bg: "#8ac8f2", fov: 52,
      camDari: [-6.5, 4.7, 9.8], camKe: [5.0, 4.5, 9.2],
      lihatDari: [-4.5, 1.1, 1.8], lihatKe: [4.2, 1.05, 1.6],
      animasi: (u, t) => {
        const k = fase(u, 0, 4.0);
        const { jarak, belok } = ikutiJalur(mobil, jalanKurva.kurva, lerp(0.08, 0.86, k));
        mobil.update(jarak, 0.85, t, belok);
        mobil.root.updateWorldMatrix(true, true);
        // tangan sopir tetap di grip setang walau setang berputar
        poseTangan(sopir, 0, mobil.setirGrip![0].getWorldPosition(new THREE.Vector3()));
        poseTangan(sopir, 1, mobil.setirGrip![1].getWorldPosition(new THREE.Vector3()));
        sopir.head.rotation.y = belok * 0.45;
        poseHP(penumpang, hp, "scroll", t);
      },
    });
  }

  // ---- 6) Bus: pintu lipat dipegang, naik, duduk + pegangan gantung ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#a8b8a0");
    box(26, 0.04, 5.6, mat("#565a63", 0.95), 0, 0.01, 1.4, grup);
    const bus = makeBus();
    bus.setCutaway(true);
    grup.add(bus.root);
    const sopir = aktor(grup, "Sopir", 3, 0.66);
    dudukkan(sopir, bus, 0, { tangan: "setir" });
    const penumpangDuduk = aktor(grup, "Guru", 1, 0.64);
    dudukkan(penumpangDuduk, bus, 3, { tangan: "pangku" });
    const naik = aktor(grup, "Siswa SMA", 4, 0.8);
    const berdiri = aktor(grup, "Perawat", 2, 0.8);
    const pintu = bus.pintu[0];
    tambah({
      durasi: 4.0, grup, bg: "#8ac8f2", fov: 52,
      camDari: [6.2, 4.6, 10.8], camKe: [3.2, 4.3, 9.4],
      lihatDari: [0.7, 1.55, 0.3], lihatKe: [0.8, 1.5, 0.2],
      animasi: (u, t) => {
        bus.update(0, 0, t);
        dudukkan(sopir, bus, 0, { tangan: "setir", pandang: [Math.sin(t * 0.9) * 0.25, 0] });
        dudukkan(penumpangDuduk, bus, 3, { tangan: "pangku" });
        penumpangDuduk.head.rotation.y = 0.55; // ngintip jendela bus
        // penumpang berdiri pegang gantungan
        berdiri.root.position.set(2.2, 0.7, 0);
        berdiri.root.rotation.y = Math.PI / 2;
        resetPose(berdiri);
        poseTangan(berdiri, 1, bus.pegangan[0]);
        poseTangan(berdiri, 0, V3(2.5, 1.55, -0.35));
        berdiri.body.rotation.z = Math.sin(t * 1.8) * 0.03;
        if (u < 1.0) {
          pintu.setOpen(0);
          jalan(naik, V3(5.8, 0, 4.6), V3(3.2, 0, 2.35), fase(u, 0, 1.0));
        } else if (u < 1.8) {
          const k = fase(u, 1.0, 1.8);
          naik.root.position.set(3.2, 0, lerp(2.35, 2.5, k));
          naik.root.rotation.y = Math.PI;
          poseBerhentiProfesi(naik);
          pintu.setOpen(k);
          posePegangPintu(naik, pintu, "luar", 1);
        } else if (u < 2.9) {
          // naik tangga bus sambil pegang tiang pintu
          const k = fase(u, 1.8, 2.9);
          pintu.setOpen(1);
          const pos = V3(3.2, 0, 2.5).lerp(V3(2.95, 0.7, 0.55), k);
          naik.root.position.copy(pos);
          naik.root.rotation.y = Math.PI;
          poseJalanProfesi(naik, k * 7);
          poseTangan(naik, 1, V3(3.62, pos.y + 1.55, 1.55));
        } else {
          // duduk di kursi bus, pintu lipat menutup
          pintu.setOpen(1 - fase(u, 3.1, 3.9));
          dudukkan(naik, bus, 5, { tangan: "sandar" });
          naik.face("happy");
        }
      },
    });
  }

  // ---- 7) Interior kereta: kursi berhadapan, pintu geser, rak bagasi ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#9ab88a");
    const rel = makeRel(34);
    grup.add(rel);
    box(34, 0.5, 3.2, mat("#c8b898", 0.95), 0, 0.25, 3.6, grup); // peron
    const kereta = makeKereta();
    kereta.setCutaway(true);
    grup.add(kereta.root);
    const masinis = aktor(grup, "Masinis", 0, 0.64);
    const a = aktor(grup, "Siswa SMA", 6, 0.65);
    const b = aktor(grup, "Siswi SMA", 7, 0.65);
    const hp = makeHP(a, "#3a5a3e");
    const berdiri = aktor(grup, "Pramugari", 4, 0.78);
    const pintuGeser = kereta.pintu[0];
    tambah({
      durasi: 4.0, grup, bg: "#8ac8f2", fov: 52,
      camDari: [2.2, 4.8, 11.2], camKe: [0.2, 4.5, 9.8],
      lihatDari: [0.5, 1.95, 0.2], lihatKe: [0.2, 1.9, 0.1],
      animasi: (u, t) => {
        const geserX = lerp(-0.7, 0.9, fase(u, 0, 4.0));
        kereta.root.position.x = geserX;
        kereta.update(geserX + 0.7, 0.55, t);
        dudukkan(masinis, kereta, 0, { tangan: "bebas" });
        poseTangan(masinis, 1, V3(geserX + 7.05, 3.55, 0.55));
        poseTangan(masinis, 0, V3(geserX + 6.9, 3.0, 0.05));
        // dua penumpang berhadapan: satu HP, satu ngintip jendela besar
        dudukkan(a, kereta, 3, { tangan: "bebas" });
        poseHP(a, hp, "duaTangan", t);
        dudukkan(b, kereta, 4, { tangan: "sandar" });
        b.head.rotation.y = -0.72;
        b.head.rotation.z = -0.24;
        b.face("wow");
        // pramugari pegang handle pintu geser, menutupnya
        berdiri.root.position.set(geserX + 3.15, 1.09, 0.75);
        berdiri.root.rotation.y = 0.5;
        resetPose(berdiri);
        pintuGeser.setOpen(1 - fase(u, 0.6, 1.8));
        posePegangPintu(berdiri, pintuGeser, "dalam", 1);
        if (u > 2.0) {
          berdiri.root.position.set(geserX + lerp(3.15, 2.5, fase(u, 2.0, 3.2)), 1.09, 0.1);
          berdiri.root.rotation.y = -Math.PI / 2;
          poseJalanProfesi(berdiri, fase(u, 2.0, 3.2) * 5);
        }
      },
    });
  }

  // ---- 8) Parade sepeda + becak + angkot + truk jalan ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup);
    box(44, 0.04, 7.5, mat("#565a63", 0.95), 0, 0.01, 0.6, grup);
    for (let i = 0; i < 12; i++)
      box(1.3, 0.02, 0.16, mat("#f4ecd2", 0.85), -16 + i * 3, 0.045, 0.6, grup);
    [[-9, -4.6], [0, -4.8], [9, -4.6]].forEach(([x, z], i) => {
      const pohon = bubbleTree(1.3, i + 61);
      pohon.position.set(x, 0, z);
      grup.add(pohon);
    });
    const sepeda = makeSepeda();
    sepeda.root.position.set(-5.6, 0, 2.6);
    grup.add(sepeda.root);
    const pengayuh = aktor(grup, "Siswa SMA", 8, 0.66);
    const becak = makeBecak();
    becak.root.position.set(-2.7, 0, -0.9);
    grup.add(becak.root);
    const tukangBecak = aktor(grup, "Pedagang", 1, 0.66);
    const penumpangBecak = aktor(grup, "Guru", 5, 0.64);
    dudukkan(tukangBecak, becak, 2, { tangan: "setir" });
    dudukkan(penumpangBecak, becak, 0, { tangan: "pegangan", peganganIdx: 0 });
    becak.root.attach(tukangBecak.root);
    becak.root.attach(penumpangBecak.root);
    const angkot = makeAngkot();
    angkot.root.position.set(1.1, 0, 2.9);
    angkot.pintu[2].setOpen(0.85); // pintu geser terbuka
    grup.add(angkot.root);
    const sopirAngkot = aktor(grup, "Sopir", 6, 0.68);
    dudukkan(sopirAngkot, angkot, 0, { tangan: "setir" });
    angkot.root.attach(sopirAngkot.root);
    const truk = makeTruk();
    truk.root.position.set(4.7, 0, -1.6);
    grup.add(truk.root);
    const sopirTruk = aktor(grup, "Kurir", 2, 0.68);
    dudukkan(sopirTruk, truk, 0, { tangan: "setir" });
    truk.root.attach(sopirTruk.root);
    tambah({
      durasi: 4.0, grup, bg: "#8ac8f2", fov: 54,
      camDari: [-3.8, 3.6, 15.5], camKe: [3.8, 3.4, 14.8],
      lihatDari: [-2.6, 1.45, 0.4], lihatKe: [3.9, 1.45, 0.2],
      animasi: (u, t) => {
        const k = fase(u, 0, 4.0);
        sepeda.root.position.x = lerp(-5.6, 0.6, k);
        sepeda.update(k * 8, 0.8, t, Math.sin(u * 1.4) * 0.35);
        poseKayuh(pengayuh, sepeda, t);
        becak.root.position.x = lerp(-2.7, 2.7, k);
        becak.update(k * 6.8, 0.7, t);
        angkot.root.position.x = lerp(1.1, 6.3, k);
        angkot.update(k * 6.4, 0.8, t);
        truk.root.position.x = lerp(4.7, 9.7, k);
        truk.update(k * 5.6, 0.75, t);
        penumpangBecak.head.rotation.y = Math.sin(t * 0.9) * 0.4;
      },
    });
  }

  // ---- 9) Gerbang + pintu rumah: semua dipegang gagangnya ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup);
    // fasad rumah krem + atap + jendela
    box(7.5, 3.6, 0.3, mat("#f2e4c8", 0.92), 0, 1.8, -2.2, grup);
    const atap = box(8.3, 0.22, 2.6, mat("#a87a52", 0.85), 0, 3.95, -1.9, grup);
    atap.rotation.x = 0.32;
    [-2.4, 2.4].forEach((x) => {
      box(1.25, 1.35, 0.12, mat("#f8f4ea", 0.6), x, 2.05, -2.02, grup);
      box(1.05, 1.15, 0.08, mat("#a8d8f0", 0.35, "#7ab0d8", 0.4), x, 2.05, -1.98, grup);
      box(0.07, 1.15, 0.1, mat("#f8f4ea", 0.6), x, 2.05, -1.96, grup);
    });
    box(1.5, 0.12, 1.1, mat("#d8c8a8", 0.9), 0, 0.06, -1.55, grup); // teras
    // bukaan pintu rumah di tengah (gelap hangat di dalam)
    box(1.16, 2.36, 0.1, mat("#6a5138", 0.95), 0, 1.18, -2.32, grup);
    const pintuRumah = makePintu({ lebar: 1.1, tinggi: 2.3, jenis: "panel", warna: "#7a5a3e", arahBuka: 1, sudutMaks: 1.8 });
    pintuRumah.pivot.position.set(-0.55, 0.02, -2.05);
    grup.add(pintuRumah.pivot);
    // pagar + gerbang jeruji di depan
    const pagarGrup = new THREE.Group();
    grup.add(pagarGrup);
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 7; i++)
        cyl(0.035, 0.035, 1.25, mat("#3a6a4e", 0.6), s * (1.15 + i * 0.42), 0.62, 2.6, pagarGrup, 8);
      tube([[s * 1.05, 1.18, 2.6], [s * 3.85, 1.18, 2.6]], 0.04, mat("#3a6a4e", 0.6), pagarGrup, 2);
      box(0.34, 1.55, 0.34, mat("#f2e4c8", 0.9), s * 1.0, 0.77, 2.6, pagarGrup);
      sph(0.17, mat("#fff6dc", 0.4, "#ffe9b8", 0.9), s * 1.0, 1.72, 2.6, pagarGrup, 12);
    });
    const gerbang = makePintu({ lebar: 1.85, tinggi: 1.45, jenis: "gerbang", warna: "#3a6a4e", aksen: "#d8b040", arahBuka: -1, sudutMaks: 1.65, handleY: 0.95 });
    gerbang.pivot.position.set(-0.92, 0.05, 2.6);
    grup.add(gerbang.pivot);
    const tamu = aktor(grup, "Siswa SMA", 9, 0.88);
    tambah({
      durasi: 4.6, grup, bg: "#8ac8f2", fov: 52,
      camDari: [3.8, 2.7, 10.8], camKe: [2.2, 2.4, 8.8],
      lihatDari: [0, 1.5, 0.2], lihatKe: [0, 1.45, -0.6],
      animasi: (u, t) => {
        void t;
        if (u < 0.9) {
          gerbang.setOpen(0); pintuRumah.setOpen(0);
          jalan(tamu, V3(2.8, 0, 5.6), V3(0.55, 0, 3.55), fase(u, 0, 0.9));
        } else if (u < 1.7) {
          // pegang cincin gerbang, tarik membuka, melangkah masuk halaman
          const k = fase(u, 0.9, 1.7);
          gerbang.setOpen(k);
          tamu.root.position.set(lerp(0.55, 0.1, k), 0, lerp(3.55, 2.15, k));
          tamu.root.rotation.y = Math.PI - k * 0.4;
          if (k < 0.6) { poseBerhentiProfesi(tamu); posePegangPintu(tamu, gerbang, "luar", 1); }
          else poseJalanProfesi(tamu, k * 6);
        } else if (u < 2.5) {
          // tutup gerbang lagi dari dalam, lalu jalan ke pintu rumah
          gerbang.setOpen(1 - fase(u, 1.7, 2.15));
          if (u < 2.15) {
            tamu.root.position.set(0.1, 0, 2.15);
            tamu.root.rotation.y = 0.3;
            poseBerhentiProfesi(tamu);
            posePegangPintu(tamu, gerbang, "dalam", 1);
          } else {
            jalan(tamu, V3(0.1, 0, 2.15), V3(0.35, 0, -1.15), fase(u, 2.15, 2.9), 6);
          }
        } else if (u < 3.6) {
          // pegang tuas pintu rumah, dorong membuka
          const k = fase(u, 2.9, 3.6);
          jalan(tamu, V3(0.1, 0, 2.15), V3(0.35, 0, -1.15), 1, 6);
          tamu.root.position.set(0.35, 0, lerp(-1.15, -1.35, k));
          tamu.root.rotation.y = Math.PI;
          poseBerhentiProfesi(tamu);
          pintuRumah.setOpen(k * 0.95);
          posePegangPintu(tamu, pintuRumah, "luar", 1);
        } else {
          // masuk rumah tanpa tembus daun pintu, tutup lagi rapat
          const k = fase(u, 3.6, 4.35);
          tamu.root.position.set(lerp(0.35, 0.1, k), 0, lerp(-1.35, -2.75, k));
          tamu.root.rotation.y = Math.PI;
          if (k < 0.8) poseJalanProfesi(tamu, 12 + k * 5);
          else { poseBerhentiProfesi(tamu); tamu.face("happy"); }
          pintuRumah.setOpen(0.95 * (1 - fase(u, 4.05, 4.55)));
        }
      },
    });
  }

  // ---- 10) Ngintip jendela: tangan di kusen, tirai bergeser ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup);
    const jendela = makeJendelaNgintip();
    jendela.root.position.set(0, 0, -0.6);
    grup.add(jendela.root);
    const atap = box(5.6, 0.2, 2.2, mat("#a87a52", 0.85), 0, 3.85, -0.5, grup);
    atap.rotation.x = 0.3;
    const pengintip = aktor(grup, "Siswa SMA", 11, 0.92);
    const diDalam = aktor(grup, "Siswi SMA", 12, 0.8);
    tambah({
      durasi: 3.4, grup, bg: "#8ac8f2", fov: 52,
      camDari: [3.4, 2.5, 8.2], camKe: [2.1, 2.25, 6.4],
      lihatDari: [0, 1.7, -0.3], lihatKe: [-0.1, 1.75, -0.4],
      animasi: (u, t) => {
        // siluet teman di dalam ruangan hangat, melambai
        diam(diDalam, V3(0.25, 0.55, -1.35), 0.15, t, u > 1.6);
        if (u < 0.9) {
          jendela.setTirai(0.15);
          jalan(pengintip, V3(2.9, 0, 3.6), V3(0.05, 0, 0.85), fase(u, 0, 0.9));
        } else {
          const k = fase(u, 0.9, 1.9);
          pengintip.root.position.set(lerp(0.05, -0.12, k), 0, lerp(0.85, 0.42, k));
          pengintip.root.rotation.y = Math.PI;
          resetPose(pengintip);
          poseNgintip(pengintip, jendela, k, t);
        }
      },
    });
  }

  // ---- 11) Membungkuk: ambil kunci, hormat, ikat tali sepatu ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#a8c898");
    box(9, 0.05, 4.6, mat("#e2d6ba", 0.95), 0, 0.01, 0.4, grup);
    const siswa = aktor(grup, "Siswa SMA", 13, 0.92);
    siswa.root.position.set(-0.9, 0, 0.5);
    siswa.root.rotation.y = 0.55;
    const guru = aktor(grup, "Guru", 2, 0.95);
    const kunci = makeBarangLantai("kunci");
    kunci.position.set(-0.52, 0.03, 1.18);
    grup.add(kunci);
    const buku = makeBarangLantai("buku");
    buku.position.set(1.7, 0.03, 0.9);
    grup.add(buku);
    tambah({
      durasi: 4.2, grup, bg: "#8ac8f2", fov: 52,
      camDari: [2.9, 2.4, 8.4], camKe: [1.8, 2.15, 7.2],
      lihatDari: [0.1, 1.25, 0.4], lihatKe: [0.2, 1.2, 0.4],
      animasi: (u, t) => {
        diam(guru, V3(1.55, 0, -0.5), -0.5, t, false);
        resetPose(siswa);
        if (u < 1.5) {
          // membungkuk ambil kunci di lantai, tangan meraih pas
          const k = Math.sin(fase(u, 0.15, 1.5) * Math.PI);
          siswa.root.position.set(-0.9, 0, 0.5);
          siswa.root.rotation.y = 0.55;
          poseMembungkuk(siswa, k, "ambil", V3(-0.52, 0.06, 1.18), t);
          if (u > 0.95) {
            // kunci terangkat di genggaman
            const tangan = V3(-0.52, 0.06, 1.18).lerp(V3(-0.62, 1.05, 0.95), fase(u, 0.95, 1.5));
            kunci.position.copy(tangan);
          } else kunci.position.set(-0.52, 0.03, 1.18);
          siswa.face(u > 1.2 ? "happy" : "normal");
        } else if (u < 2.7) {
          // hormat membungkuk ke guru
          kunci.position.set(-0.05, 0.95, 0.75); // kunci di genggaman depan badan
          const k = Math.sin(fase(u, 1.6, 2.7) * Math.PI);
          siswa.root.position.set(-0.35, 0, 0.35);
          siswa.root.rotation.y = headingAktor(1.55 + 0.35, -0.5 - 0.35);
          poseMembungkuk(siswa, k, "hormat", undefined, t);
          guru.face("happy");
        } else {
          kunci.position.set(0.85, 0.95, 1.05);
          // membungkuk ikat tali sepatu
          const k = fase(u, 2.85, 3.5) * (1 - fase(u, 3.95, 4.2) * 0.85);
          siswa.root.position.set(0.55, 0, 0.75);
          siswa.root.rotation.y = 0.35;
          poseMembungkuk(siswa, k, "tali", undefined, t);
          siswa.face(u > 3.9 ? "happy" : "normal");
        }
      },
    });
  }

  // ---- 12) Pegang HP: scroll dua tangan, telepon, selfie ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    tanah(grup, "#a8c898");
    box(9, 0.05, 4.6, mat("#e2d6ba", 0.95), 0, 0.01, 0.4, grup);
    [[-3.6, -2.6], [3.6, -2.6]].forEach(([x, z], i) => {
      const pohon = bubbleTree(1.2, i + 71);
      pohon.position.set(x, 0, z);
      grup.add(pohon);
    });
    const siswa = aktor(grup, "Siswi SMA", 14, 0.95);
    siswa.root.position.set(-0.55, 0, 0.6);
    siswa.root.rotation.y = 0.42;
    const hp = makeHP(siswa, "#c86a8a");
    const teman = aktor(grup, "Siswa SMA", 15, 0.92);
    tambah({
      durasi: 4.2, grup, bg: "#8ac8f2", fov: 52,
      camDari: [2.6, 2.3, 7.6], camKe: [1.7, 2.1, 6.6],
      lihatDari: [0.1, 1.45, 0.4], lihatKe: [0.25, 1.5, 0.4],
      animasi: (u, t) => {
        resetPose(siswa);
        siswa.root.position.set(-0.55, 0, 0.6);
        siswa.body.position.y = Math.sin(t * 2.1) * 0.015;
        if (u < 1.5) {
          siswa.root.rotation.y = 2.75; // layar chat terlihat kamera dari belakang-samping
          siswa.root.position.set(-0.35, 0, 0.75);
          poseHP(siswa, hp, u < 0.75 ? "scroll" : "duaTangan", t);
          diam(teman, V3(1.35, 0, 0.2), -0.45, t, false);
        } else if (u < 2.8) {
          siswa.root.rotation.y = 0.85;
          poseHP(siswa, hp, "telepon", t);
          diam(teman, V3(1.35, 0, 0.2), -0.45, t, u > 2.3);
        } else {
          // selfie berdua, lengan terentang, teman melambai
          siswa.root.rotation.y = 0.18;
          poseHP(siswa, hp, "selfie", t);
          teman.root.position.set(0.75, 0, 0.45);
          teman.root.rotation.y = 0.1;
          poseBerhentiProfesi(teman);
          poseIdleProfesi(teman, t, 1.2, true);
        }
      },
    });
  }

  const camera = new THREE.PerspectiveCamera(52, 720 / 1280, 0.1, 400);
  const duration = jam; // 49 detik

  return {
    scene, camera, duration,
    update(t: number) {
      const tt = clamp(t, 0, duration - 0.001);
      const shot = shots.find((s) => tt >= s.mulai && tt < s.mulai + s.durasi) ?? shots[shots.length - 1];
      shots.forEach((s) => (s.grup.visible = s === shot));
      scene.background = new THREE.Color(shot.bg);
      const u = tt - shot.mulai;
      const k = smooth(clamp(u / shot.durasi));
      camera.fov = shot.fov;
      camera.updateProjectionMatrix();
      camera.position.set(
        lerp(shot.camDari[0], shot.camKe[0], k),
        lerp(shot.camDari[1], shot.camKe[1], k),
        lerp(shot.camDari[2], shot.camKe[2], k),
      );
      camera.lookAt(
        lerp(shot.lihatDari[0], shot.lihatKe[0], k),
        lerp(shot.lihatDari[1], shot.lihatKe[1], k),
        lerp(shot.lihatDari[2], shot.lihatKe[2], k),
      );
      shot.animasi(u, tt);
    },
  };
}
