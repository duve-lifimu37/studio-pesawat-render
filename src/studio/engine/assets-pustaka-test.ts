// ============================================================
// KLIP UJI PUSTAKA ASET — SKILL ADEGAN LAMARAN (sumber utama)
// 29,5 detik vertikal: bangunan bergantian + pintu apartemen dibuka
// karakter masuk tanpa tembus + barisan profesi berseragam.
// Full film tanpa tulisan adegan, tanpa musik latar.
// Disalin ke repo render src/studio/engine/assets-pustaka-test.ts
// untuk uji GitHub Actions mode=pustaka.
// ============================================================
import * as THREE from "three";
import { clamp, lerp, mat, mesh, sky, smooth } from "../original/util";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { makeMotorBiruBerpenumpang } from "./assets-motor";
import {
  makeApartemen, makeGedungKantorKaca, makeHotelMewah, makeInteriorKantor,
  makeInteriorMewah, makePabrik, makeRumahMewah, makeSekolah,
} from "./assets-bangunan";
import {
  makeProfesi, poseBerhentiProfesi, poseIdleProfesi, poseJalanProfesi,
} from "./assets-profesi";
import type { StudioActor } from "./character";

export interface PustakaTest {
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

export function createPustakaTest(): PustakaTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.5));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(9, 15, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 0.5, far: 70 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.65);
  fill.position.set(-7, 6, 12);
  scene.add(fill);

  const langit = () => sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 60, 0, 11);
  const aktor = (grup: THREE.Group, nama: string, x: number, z: number, rotY = 0, skala = 1) => {
    const { actor } = makeProfesi(nama);
    actor.root.position.set(x, 0, z);
    actor.root.rotation.y = rotY;
    actor.root.scale.multiplyScalar(skala);
    grup.add(actor.root);
    return actor;
  };
  const idle = (list: StudioActor[], lambaiIdx: number[] = []) => (u: number, t: number) => {
    void u;
    list.forEach((a, i) => poseIdleProfesi(a, t, i * 1.37, lambaiIdx.includes(i)));
  };

  const shots: Shot[] = [];
  let jam = 0;
  const tambah = (s: Omit<Shot, "mulai">) => {
    shots.push({ ...s, mulai: jam });
    jam += s.durasi;
    s.grup.visible = false;
    scene.add(s.grup);
  };

  // ---- 1) Sekolah SMA + siswa/siswi/guru ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const sekolah = makeSekolah();
    grup.add(sekolah.root);
    const siswa = aktor(grup, "Siswa SMA", -1.7, 5.6, 0.25);
    const siswi = aktor(grup, "Siswi SMA", 0.15, 6.1, -0.15);
    const guru = aktor(grup, "Guru", 1.95, 5.4, -0.35);
    tambah({
      durasi: 3, grup, bg: "#8ac8f2", fov: 52,
      camDari: [-3.4, 3.4, 16.5], camKe: [2.6, 2.9, 14.2],
      lihatDari: [-0.6, 2.6, -4], lihatKe: [0.4, 2.4, -2],
      animasi: (u, t) => { sekolah.update(t); idle([siswa, siswi, guru], [1])(u, t); },
    });
  }

  // ---- 2) Rumah mewah, pintu utama dibuka ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const rumah = makeRumahMewah({ gaya: 0 });
    grup.add(rumah.root);
    const pengusaha = aktor(grup, "Pengusaha", -0.95, 6.4, 0.3);
    const penyanyi = aktor(grup, "Penyanyi", 0.55, 6.9, -0.2);
    tambah({
      durasi: 2.5, grup, bg: "#8ac8f2", fov: 52,
      camDari: [4.6, 3.6, 17.5], camKe: [1.2, 3.0, 14.6],
      lihatDari: [0.6, 3.0, -3], lihatKe: [0, 2.7, -1],
      animasi: (u, t) => {
        rumah.pintu[0]?.setOpen(smooth(clamp((u - 0.35) / 0.9)) * 0.92);
        idle([pengusaha, penyanyi], [1])(u, t);
      },
    });
  }

  // ---- 3) Interior ruang tamu megah ----
  {
    const grup = new THREE.Group();
    const interior = makeInteriorMewah(0);
    grup.add(interior.root);
    const pengusaha = aktor(grup, "Pengusaha", -2.5, 2.35, 0.35);
    const pelayan = aktor(grup, "Pelayan", 0.9, 2.5, -0.3);
    tambah({
      durasi: 2.5, grup, bg: "#f2e6d2", fov: 55,
      camDari: [-2.2, 2.9, 10.6], camKe: [0.6, 2.6, 8.9],
      lihatDari: [-0.8, 2.2, -1], lihatKe: [-0.2, 2.1, -1],
      animasi: (u, t) => { interior.update(t); idle([pengusaha, pelayan])(u, t); },
    });
  }

  // ---- 4) Interior kantor ----
  {
    const grup = new THREE.Group();
    const kantor = makeInteriorKantor(0);
    grup.add(kantor.root);
    const bankir = aktor(grup, "Bankir", -1.75, 2.9, 0.3);
    const programmer = aktor(grup, "Programmer", 0.35, 3.25, -0.1);
    const kasir = aktor(grup, "Kasir", 2.25, 2.85, -0.4);
    tambah({
      durasi: 2.5, grup, bg: "#e8eef4", fov: 55,
      camDari: [3.1, 3.0, 10.8], camKe: [0.4, 2.7, 9.2],
      lihatDari: [0.6, 1.9, -1], lihatKe: [0.1, 1.85, -1],
      animasi: idle([bankir, programmer, kasir], [2]),
    });
  }

  // ---- 5) Apartemen: pintu dibuka, karakter masuk tanpa tembus ----
  {
    const grup = new THREE.Group();
    const apartemen = makeApartemen({ gaya: 0 });
    grup.add(apartemen.root);
    apartemen.pintu[0].setOpen(0.5);   // kamar biru laut terlihat
    apartemen.pintu[3].setOpen(0.34);  // kamar lavender terlihat
    const penghuni = (() => {
      const { actor } = makeProfesi("Programmer", 0, { tanpaTool: true, rambutOverride: 15 });
      actor.root.position.set(-1.5, 0, 1.75);
      actor.root.rotation.y = Math.PI / 2;
      grup.add(actor.root);
      return actor;
    })();
    const targetX = apartemen.kamarX[2]; // kamar hijau segar
    tambah({
      durasi: 4.5, grup, bg: "#f2ead8", fov: 54,
      camDari: [-1.7, 2.75, 9.4], camKe: [1.55, 2.45, 7.6],
      lihatDari: [-0.4, 1.55, -0.6], lihatKe: [1.7, 1.5, -1.1],
      animasi: (u, t) => {
        const a = penghuni;
        if (u < 0.35) {
          a.root.position.set(-1.5, 0, 1.75);
          a.root.rotation.y = Math.PI / 2;
          poseIdleProfesi(a, t, 0.4, false);
        } else if (u < 2.15) {
          const k = smooth(clamp((u - 0.35) / 1.8));
          const x = lerp(-1.5, targetX, k);
          a.root.position.set(x, 0, 1.75);
          a.root.rotation.y = Math.PI / 2;
          poseJalanProfesi(a, (x + 1.5) / 0.52);
        } else if (u < 2.75) {
          const k = smooth(clamp((u - 2.15) / 0.6));
          a.root.position.set(targetX, 0, lerp(1.75, 1.05, k));
          a.root.rotation.y = lerp(Math.PI / 2, Math.PI, k);
          poseBerhentiProfesi(a);
          poseIdleProfesi(a, t, 0.4, false);
          apartemen.pintu[2].setOpen(smooth(clamp((u - 2.3) / 0.75)));
        } else if (u < 3.95) {
          apartemen.pintu[2].setOpen(1);
          const k = smooth(clamp((u - 2.75) / 1.2));
          const z = lerp(1.05, -1.95, k);
          a.root.position.set(targetX, 0, z);
          a.root.rotation.y = Math.PI;
          poseJalanProfesi(a, (1.05 - z) / 0.52 + 6.3);
        } else {
          const k = smooth(clamp((u - 3.95) / 0.45));
          a.root.position.set(targetX, 0, -1.95);
          a.root.rotation.y = lerp(Math.PI, Math.PI * 2, k);
          poseBerhentiProfesi(a);
          poseIdleProfesi(a, t, 0.4, k > 0.6);
          apartemen.pintu[2].setOpen(1 - k * 0.72);
        }
      },
    });
  }

  // ---- 6) Gedung kantor kaca + lobi + parkiran ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const gedung = makeGedungKantorKaca({ gaya: 0 });
    grup.add(gedung.root);
    const pengacara = aktor(grup, "Pengacara", -2.3, 6.3, 0.3);
    const arsitek = aktor(grup, "Arsitek", -0.45, 6.8, -0.15);
    tambah({
      durasi: 2.5, grup, bg: "#8ac8f2", fov: 54,
      camDari: [5.4, 4.2, 19.5], camKe: [1.6, 3.4, 16.4],
      lihatDari: [-0.6, 4.6, -4], lihatKe: [-1.2, 4.0, -3],
      animasi: (u, t) => { gedung.update(t); idle([pengacara, arsitek], [1])(u, t); },
    });
  }

  // ---- 7) Pabrik cerobong asap ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const pabrik = makePabrik({ gaya: 0 });
    grup.add(pabrik.root);
    const insinyur = aktor(grup, "Insinyur", -2.1, 5.9, 0.3);
    const satpam = aktor(grup, "Satpam", -0.25, 6.4, -0.2);
    tambah({
      durasi: 2.5, grup, bg: "#8ac8f2", fov: 54,
      camDari: [-5.6, 4.0, 19.0], camKe: [-1.4, 3.4, 16.2],
      lihatDari: [0.4, 3.6, -4], lihatKe: [0.8, 3.2, -3],
      animasi: (u, t) => { pabrik.update(t); idle([insinyur, satpam])(u, t); },
    });
  }

  // ---- 8) Hotel mewah parkiran luas ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const hotel = makeHotelMewah({ gaya: 0 });
    grup.add(hotel.root);
    const pramugari = aktor(grup, "Pramugari", -1.65, 8.6, 0.25);
    const pilot = aktor(grup, "Pilot", 0.4, 9.1, -0.15);
    const pelayan = aktor(grup, "Pelayan", 2.35, 8.5, -0.4);
    tambah({
      durasi: 2.5, grup, bg: "#8ac8f2", fov: 54,
      camDari: [6.4, 4.4, 22.5], camKe: [2.2, 3.6, 18.6],
      lihatDari: [0.4, 4.4, -5], lihatKe: [0, 3.9, -4],
      animasi: (u, t) => {
        hotel.pintu[0]?.setOpen(smooth(clamp((u - 0.4) / 0.9)) * 0.85);
        idle([pramugari, pilot, pelayan], [0])(u, t);
      },
    });
  }


  // ---- 9) Motor BIRU, cara bermotor yang baik ----
  {
    const grup = new THREE.Group();
    grup.add(langit());
    const rumput = mesh(new THREE.PlaneGeometry(60, 30), mat("#69b45e", 0.95), 0, -0.03, -4, grup, false);
    rumput.rotation.x = -Math.PI / 2;
    const jalan = mesh(new THREE.PlaneGeometry(60, 4.6), mat("#565a63", 0.92), 0, 0, 1.4, grup, false);
    jalan.rotation.x = -Math.PI / 2;
    for (let x = -24; x < 24; x += 2.4) {
      const garis = mesh(new THREE.PlaneGeometry(1.15, 0.16), mat("#f4ecd2", 0.85), x, 0.015, 1.4, grup, false);
      garis.rotation.x = -Math.PI / 2;
    }
    [-13.5, -4.5, 4.5, 13.5].forEach((x, i) => {
      const rumah = makeRumah({ wall: ["#f0e3c8", "#e8f0e2", "#f6e8d8", "#eef0e4"][i], seed: i });
      rumah.position.set(x, 0, -5.6);
      grup.add(rumah);
      const pohon = bubbleTree(1.25, i + 31);
      pohon.position.set(x + 4.2, 0, -2.7);
      grup.add(pohon);
    });
    const { motor } = makeMotorBiruBerpenumpang("Siswa SMA", "Siswi SMA", 1);
    const kendaraan = new THREE.Group();
    kendaraan.add(motor.root);
    kendaraan.position.set(-5.2, 0, 1.4);
    grup.add(kendaraan);
    tambah({
      durasi: 3, grup, bg: "#8ac8f2", fov: 50,
      camDari: [-4.4, 2.1, 8.8], camKe: [2.6, 1.95, 8.2],
      lihatDari: [-4.6, 1.25, 0.8], lihatKe: [2.4, 1.2, 0.8],
      animasi: (u, t) => {
        const k = smooth(clamp(u / 3));
        const x = lerp(-5.2, 3.1, k);
        kendaraan.position.x = x;
        kendaraan.position.y = Math.abs(Math.sin(t * 9)) * 0.012;
        motor.update(x + 5.2, 0.85, t);
      },
    });
  }

  // ---- 10 & 11) Barisan profesi berseragam ----
  const barisan = (namaList: string[], lambai: number[]) => {
    const grup = new THREE.Group();
    grup.add(langit());
    const tanah = mesh(new THREE.PlaneGeometry(40, 26), mat("#8ac47e", 0.95), 0, -0.02, 1, grup, false);
    tanah.rotation.x = -Math.PI / 2;
    const plaza = mesh(new THREE.PlaneGeometry(11.5, 5.4), mat("#e2d6ba", 0.95), 0, 0.01, 0.6, grup, false);
    plaza.rotation.x = -Math.PI / 2;
    const latar = makeGedungKantorKaca({ gaya: 1 });
    latar.root.scale.setScalar(0.52);
    latar.root.position.set(0, 0, -13.5);
    grup.add(latar.root);
    [-5.6, 5.6].forEach((x, i) => {
      const pohon = bubbleTree(1.3, i + 21);
      pohon.position.set(x, 0, -2.6);
      grup.add(pohon);
    });
    const list = namaList.map((nama, i) => aktor(grup, nama, -3.25 + i * 1.3, (i % 2) * 0.35, (i - 2.5) * 0.07));
    tambah({
      durasi: 2, grup, bg: "#8ac8f2", fov: 50,
      camDari: [-1.4, 2.5, 9.6], camKe: [0.7, 2.3, 8.8],
      lihatDari: [-0.3, 1.55, 0], lihatKe: [0.25, 1.5, 0],
      animasi: (u, t) => { latar.update(t); idle(list, lambai)(u, t); },
    });
  };
  barisan(["Dokter", "Petani", "Polisi", "Pemadam Kebakaran", "Koki", "Guru"], [0, 2, 5]);
  barisan(["Perawat", "Nelayan", "Tentara", "Siswa SMA", "Siswi SMA", "Marinir"], [0, 3, 4, 5]);

  const camera = new THREE.PerspectiveCamera(52, 720 / 1280, 0.1, 400);
  const duration = jam; // 29,5 detik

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
