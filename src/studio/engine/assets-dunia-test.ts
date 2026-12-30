// KLIP UJI DUNIA + KENDARAAN BESAR LAMARAN — 48 detik vertikal.
// Bus 20, kereta 8 gerbong rel melengkung, kapal besar 500,
// pesawat 300/90, capung+heli, tempur, roket+tata surya, bulan
// bintang menengadah, ikan habitat, pasar ikan, komplek+hewan,
// demo nasi kotak + antri + emosi. Full film, tanpa musik latar.
import * as THREE from "three";
import { box, clamp, mat, mesh, sky, smooth } from "../original/util";
import { makeProfesi, poseBerhentiProfesi, poseIdleProfesi, poseJalanProfesi } from "./assets-profesi";
import type { StudioActor } from "./character";
import { V3, headingAktor, poseTangan, resetPose } from "./assets-aksi";
import {
  dudukkan, gerak360, makeAngkot, makeBus, makeHeliKecil2, makeHeliPerang8,
  makeJalanKurva, makeKapalBesar500, makeKereta, makeMobil, makePesawatBesar300,
  makePesawatCapung, makePesawatDaerah90, makePesawatTempur, makeRoket5, makeTruk,
} from "./assets-transportasi";
import {
  makeAlam, makeBangunanTambahan, makeHabitatAir, makeHewan, makeKomplekPerumahan,
  makeLangitMalam, makePasarIkan, makeSuasanaKeramaian, makeSuasanaProfesi, makeTataSurya,
} from "./assets-dunia";

export interface DuniaTest { scene: THREE.Scene; camera: THREE.PerspectiveCamera; duration: number; update: (t: number) => void }
interface Shot {
  mulai: number; durasi: number; grup: THREE.Group; bg: string; fov: number;
  camDari: [number, number, number]; camKe: [number, number, number];
  lihatDari: [number, number, number]; lihatKe: [number, number, number];
  animasi: (u: number, t: number) => void;
}
const fase = (u: number, a: number, b: number) => smooth(clamp((u - a) / (b - a)));

export function createDuniaTest(): DuniaTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.6));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(9, 15, 11); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 0.5, far: 90 });
  scene.add(sun);
  scene.add(new THREE.DirectionalLight("#dcefff", 0.65).translateX(-7).translateY(6).translateZ(12));
  const camera = new THREE.PerspectiveCamera(52, 720 / 1280, 0.1, 400);

  const langit = () => sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 60, 0, 17);
  const tanah = (grup: THREE.Group, warna = "#7ab86a", y = -0.02) => {
    const p = mesh(new THREE.PlaneGeometry(120, 80), mat(warna, 0.98), 0, y, -8, grup, false);
    p.rotation.x = -Math.PI / 2; p.receiveShadow = true; return p;
  };
  const aktor = (grup: THREE.Group, nama: string, varian = 0, skala = 0.85) => {
    const { actor } = makeProfesi(nama, varian, { tanpaTool: true, tanpaRansel: true });
    actor.root.scale.setScalar(skala); grup.add(actor.root); return actor;
  };
  const diam = (a: StudioActor, pos: THREE.Vector3, rotY: number, t: number, lambai = false) => {
    a.root.position.copy(pos); a.root.rotation.y = rotY;
    poseBerhentiProfesi(a); poseIdleProfesi(a, t, pos.x, lambai);
  };
  const jalan = (a: StudioActor, dari: THREE.Vector3, ke: THREE.Vector3, k: number) => {
    a.root.position.copy(dari.clone().lerp(ke, k));
    a.root.rotation.y = headingAktor(ke.x - dari.x, ke.z - dari.z);
    poseJalanProfesi(a, dari.distanceTo(ke) * k / 0.5);
  };
  const shots: Shot[] = []; let jam = 0;
  const tambah = (s: Omit<Shot, "mulai">) => { shots.push({ ...s, mulai: jam }); jam += s.durasi; s.grup.visible = false; scene.add(s.grup); };

  // 1) Bus 20 penumpang isi penuh belok 360 jalan menyambung
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#a8b8a0");
    const jalanKurva = makeJalanKurva([V3(-16, 0, 6), V3(-6, 0, -2), V3(4, 0, 3), V3(14, 0, -4)], 4.6);
    grup.add(jalanKurva.grup);
    const bus = makeBus(); bus.setCutaway(true); grup.add(bus.root);
    const penumpang: StudioActor[] = [];
    const profesi = ["Guru", "Perawat", "Siswa SMA", "Siswi SMA", "Pedagang"];
    for (let i = 0; i < 21; i++) penumpang.push(aktor(grup, i === 0 ? "Sopir" : profesi[i % 5], i, 0.62));
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 54,
      camDari: [7, 5.5, 15], camKe: [2, 4.8, 13], lihatDari: [0, 1.8, 0], lihatKe: [0, 1.8, 0],
      animasi: (u, t) => {
        gerak360(bus, jalanKurva.kurva, 0.18 + fase(u, 0, 4) * 0.55, t, 0.85);
        penumpang.forEach((a, i) => dudukkan(a, bus, i, { tangan: i === 0 ? "setir" : "pangku" }));
      },
    });
  }
  // 2) Kereta 8 gerbong x30 mengikuti rel melengkung
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#9ab88a");
    const relKurva = makeJalanKurva([V3(-30, 0, 10), V3(-12, 0, -6), V3(8, 0, 4), V3(28, 0, -8)], 3.2);
    grup.add(relKurva.grup);
    const kereta = makeKereta(); grup.add(kereta.root);
    const masinis = aktor(grup, "Masinis", 0, 0.62);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 50,
      camDari: [16, 10, 30], camKe: [6, 8, 27], lihatDari: [-4, 2, 0], lihatKe: [-6, 2, 0],
      animasi: (u, t) => {
        gerak360(kereta, relKurva.kurva, 0.55 + fase(u, 0, 4) * 0.3, t, 0.9);
        dudukkan(masinis, kereta, 0, { tangan: "bebas" });
      },
    });
  }
  // 3) Kapal besar 500: 1 tingkat isi contoh + kapal utuh berlayar belok
  {
    const grup = new THREE.Group(); grup.add(langit());
    const laut = mesh(new THREE.PlaneGeometry(140, 90), mat("#3a8ab8", 0.5), 0, -0.25, -10, grup, false);
    laut.rotation.x = -Math.PI / 2;
    const kapal = makeKapalBesar500(); kapal.setCutaway(true); grup.add(kapal.root);
    const nakhoda = aktor(grup, "Nakhoda", 0, 0.66);
    const contoh: StudioActor[] = [];
    for (let i = 0; i < 16; i++) contoh.push(aktor(grup, ["Guru", "Perawat", "Pedagang", "Siswa SMA"][i % 4], i + 2, 0.58));
    const kurva = makeJalanKurva([V3(-14, 0, 4), V3(-4, 0, -4), V3(8, 0, 2), V3(18, 0, -5)], 6);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 52,
      camDari: [13, 9, 27], camKe: [7, 7.5, 24], lihatDari: [0, 6, 0], lihatKe: [0, 6, 0],
      animasi: (u, t) => {
        gerak360(kapal, kurva.kurva, 0.25 + fase(u, 0, 4) * 0.4, t, 0.7);
        dudukkan(nakhoda, kapal, 0, { tangan: "bebas" });
        contoh.forEach((a, i) => dudukkan(a, kapal, 1 + i * 6, { tangan: "pangku" }));
      },
    });
  }
  // 4) Pesawat besar 300 kabin + pesawat daerah 90 terbang belok
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#b8c4cc");
    const besar = makePesawatBesar300(); besar.setCutaway(true); besar.root.scale.setScalar(0.55); grup.add(besar.root);
    const daerah = makePesawatDaerah90(); daerah.root.scale.setScalar(0.55); grup.add(daerah.root);
    const pilot = aktor(grup, "Pilot", 0, 0.6);
    const penumpang: StudioActor[] = [];
    for (let i = 0; i < 12; i++) penumpang.push(aktor(grup, ["Siswa SMA", "Siswi SMA", "Guru", "Perawat"][i % 4], i + 1, 0.55));
    const kurva = makeJalanKurva([V3(-15, 5, -6), V3(-4, 7, 2), V3(8, 6, -3), V3(17, 8, 3)], 3);
    tambah({
      durasi: 4, grup, bg: "#a8d4f2", fov: 52,
      camDari: [10, 6, 22], camKe: [4, 5.5, 20], lihatDari: [0, 3.4, 0], lihatKe: [0, 3.4, 0],
      animasi: (u, t) => {
        gerak360(besar, kurva.kurva, 0.2 + fase(u, 0, 4) * 0.45, t, 0.9);
        gerak360(daerah, kurva.kurva, 0.05 + fase(u, 0, 4) * 0.45, t, 0.9);
        daerah.root.position.y += 4.5; daerah.root.position.z -= 7;
        dudukkan(pilot, besar, 0, { tangan: "bebas" });
        penumpang.forEach((a, i) => dudukkan(a, besar, 2 + i * 3, { tangan: "pangku" }));
      },
    });
  }
  // 5) Capung 2 + heli kecil 2 + heli perang 8 tentara
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup);
    const capung = makePesawatCapung(); grup.add(capung.root);
    const heli = makeHeliKecil2(); grup.add(heli.root);
    const perang = makeHeliPerang8(); perang.setCutaway(true); grup.add(perang.root);
    const tentara: StudioActor[] = [];
    for (let i = 0; i < 8; i++) tentara.push(aktor(grup, "Tentara", i, 0.58));
    const kurva = makeJalanKurva([V3(-13, 3.5, 3), V3(-4, 5, -3), V3(6, 4.2, 2), V3(15, 6, -3)], 3);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 54,
      camDari: [8, 5, 17], camKe: [3, 4.6, 15], lihatDari: [0, 3.2, 0], lihatKe: [0, 3.2, 0],
      animasi: (u, t) => {
        const k = fase(u, 0, 4);
        gerak360(capung, kurva.kurva, 0.12 + k * 0.55, t, 0.9); capung.root.position.y += 2.2;
        gerak360(heli, kurva.kurva, 0.3 + k * 0.5, t, 0.85); heli.root.position.y += 4.6; heli.root.position.z -= 5;
        gerak360(perang, kurva.kurva, 0.45 + k * 0.42, t, 0.8); perang.root.position.z += 3.5;
        tentara.forEach((a, i) => dudukkan(a, perang, 2 + i, { tangan: "pangku" }));
      },
    });
  }
  // 6) Pesawat tempur close-up desain + manuver miring
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#a8b8c0");
    const tempur = makePesawatTempur(); grup.add(tempur.root);
    const pilot = aktor(grup, "Pilot", 2, 0.62);
    const kurva = makeJalanKurva([V3(-14, 4, 4), V3(-4, 6, -4), V3(7, 5, 3), V3(16, 7, -3)], 3);
    tambah({
      durasi: 4, grup, bg: "#a8d4f2", fov: 50,
      camDari: [7.5, 4.6, 13.5], camKe: [3.5, 4.2, 12], lihatDari: [0, 3.4, 0], lihatKe: [0, 3.4, 0],
      animasi: (u, t) => {
        gerak360(tempur, kurva.kurva, 0.15 + fase(u, 0, 4) * 0.6, t, 1);
        dudukkan(pilot, tempur, 0, { tangan: "bebas" });
      },
    });
  }
  // 7) Roket 5 astronaut meluncur + tata surya planet mengorbit
  {
    const grup = new THREE.Group();
    grup.background = null;
    const tata = makeTataSurya(); tata.grup.scale.setScalar(0.62); tata.grup.position.set(0, 7, -16); grup.add(tata.grup);
    const roket = makeRoket5(); roket.root.scale.setScalar(0.72); grup.add(roket.root);
    const astronaut: StudioActor[] = [];
    for (let i = 0; i < 5; i++) astronaut.push(aktor(grup, "Astronaut", i, 0.55));
    tambah({
      durasi: 4, grup, bg: "#2e4a7e", fov: 54,
      camDari: [8, 7, 19], camKe: [4, 8.5, 17], lihatDari: [0, 7, -4], lihatKe: [0, 8, -4],
      animasi: (u, t) => {
        tata.update(t);
        const k = fase(u, 0.4, 3.8);
        roket.root.position.set(-4 + k * 7, -2 + k * 9, 2);
        roket.root.rotation.z = -k * 0.5;
        roket.update(k * 30, u < 0.4 ? 0.15 : 1, t, Math.sin(t) * 0.4);
        astronaut.forEach((a, i) => dudukkan(a, roket, i, { tangan: "pangku" }));
      },
    });
  }
  // 8) Malam: menengadah bulan bintang (low-angle)
  {
    const grup = new THREE.Group();
    const malam = makeLangitMalam(); grup.add(malam.grup);
    tanah(grup, "#4e6e5e");
    const rumah = makeBangunanTambahan("balai warga"); rumah.scale.setScalar(0.7); rumah.position.set(-6.5, 0, -6); grup.add(rumah);
    const a = aktor(grup, "Siswa SMA", 1, 0.95);
    const b = aktor(grup, "Siswi SMA", 2, 0.92);
    tambah({
      durasi: 4, grup, bg: "#33507e", fov: 56,
      camDari: [2.6, 1.15, 7.5], camKe: [1.6, 1.5, 6.4], lihatDari: [1.5, 6.5, -8], lihatKe: [2.5, 8, -10],
      animasi: (u, t) => {
        malam.update(t);
        diam(a, V3(-0.8, 0, 1.5), 2.75, t);
        diam(b, V3(0.85, 0, 1.7), 2.95, t, u > 2.2);
        // menengadah: kepala naik bertahap, tangan menunjuk bulan
        const k = fase(u, 0.5, 1.6);
        a.head.rotation.x = -0.62 * k; b.head.rotation.x = -0.58 * k;
        poseTangan(a, 1, V3(1.9, 2.6, -0.5));
        if (u > 2.6) { a.face("wow"); b.face("happy"); }
      },
    });
  }
  // 9) Ikan per habitat: selokan, sungai, pantai berganti
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup);
    const habitats = ["selokan kecil", "sungai", "pantai"].map((h) => {
      const hab = makeHabitatAir(h); grup.add(hab.grup); return hab;
    });
    const pemancing = makeSuasanaProfesi("Pemancing"); pemancing.scale.setScalar(0.8); pemancing.position.set(3.5, 0.1, 4.5); grup.add(pemancing);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 54,
      camDari: [6, 5.5, 14], camKe: [2, 4.8, 12.5], lihatDari: [0, 0.4, 0], lihatKe: [0, 0.4, 0],
      animasi: (u, t) => {
        habitats.forEach((h, i) => { h.grup.visible = Math.floor(u / 1.34) === i; h.update(t); });
        const upd = pemancing.userData.updateIkan as ((tt: number) => void) | undefined;
        if (upd) upd(t);
      },
    });
  }
  // 10) Pasar ikan: penjual-pembeli tawar-menawar
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#c8c0ae");
    grup.add(makePasarIkan());
    const penjual = aktor(grup, "Pedagang Ikan", 0, 0.9);
    const pembeli = aktor(grup, "Ibu Rumah Tangga", 1, 0.88);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 54,
      camDari: [6.5, 4.6, 13], camKe: [3, 4.2, 11.5], lihatDari: [0, 1.3, 0], lihatKe: [0, 1.3, 0],
      animasi: (u, t) => {
        diam(penjual, V3(-2, 0, -1.4), 0.5, t, u > 1 && u < 2.4);
        jalan(pembeli, V3(4.5, 0, 5.5), V3(-0.9, 0, 0.4), fase(u, 0, 1.6));
        if (u >= 1.6) {
          diam(pembeli, V3(-0.9, 0, 0.4), -2.6, t);
          poseTangan(pembeli, 1, V3(-1.7, 1.35, -0.5)); // pegang ikan di lapak es
          pembeli.face(u > 3 ? "happy" : "neutral");
          penjual.face(u > 3 ? "happy" : "neutral");
        }
      },
    });
  }
  // 11) Komplek perumahan + alam + hewan + bangunan pemerintahan
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup);
    const komplek = makeKomplekPerumahan(8); komplek.scale.setScalar(0.62); grup.add(komplek);
    const alam = makeAlam("gunung"); alam.scale.setScalar(0.85); alam.position.set(-13, 0, -17); grup.add(alam);
    const masjid = makeBangunanTambahan("masjid"); masjid.scale.setScalar(0.62); masjid.position.set(13.5, 0, -13); grup.add(masjid);
    const hewan = ["Kucing", "Anjing", "Ayam", "Kambing", "Sapi", "Burung", "Kupu-kupu"].map((n, i) => {
      const h = makeHewan(n); h.grup.position.set(-6 + i * 2.1, 0.1, 6.5 - (i % 2) * 1.6); grup.add(h.grup); return h;
    });
    const satpam = aktor(grup, "Satpam", 0, 0.9);
    const mobil = makeMobil("sedan"); mobil.root.scale.setScalar(0.8); grup.add(mobil.root);
    const angkot = makeAngkot(); angkot.root.scale.setScalar(0.8); grup.add(angkot.root);
    const truk = makeTruk(); truk.root.scale.setScalar(0.8); grup.add(truk.root);
    const kurva = makeJalanKurva([V3(-15, 0.1, 0), V3(-5, 0.1, 1.5), V3(6, 0.1, -1.5), V3(15, 0.1, 0)], 4);
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 52,
      camDari: [10, 8, 24], camKe: [4, 7, 22], lihatDari: [0, 2.2, -2], lihatKe: [0, 2.2, -2],
      animasi: (u, t) => {
        hewan.forEach((h, i) => h.update(t + i, 1));
        jalan(satpam, V3(-9, 0, 3.4), V3(7, 0, 3.4), fase(u, 0, 4));
        gerak360(mobil, kurva.kurva, 0.15 + fase(u, 0, 4) * 0.55, t, 0.8);
        gerak360(angkot, kurva.kurva, 0.02 + fase(u, 0, 4) * 0.55, t, 0.75); angkot.root.position.z += 2.6;
        gerak360(truk, kurva.kurva, 0.55 + fase(u, 0, 4) * 0.4, t, 0.7); truk.root.position.z -= 2.6;
      },
    });
  }
  // 12) Suasana: demo nasi kotak, antri beras/gas/BPJS, streamer+guru, emosi
  {
    const grup = new THREE.Group(); grup.add(langit()); tanah(grup, "#c8c0ae");
    const suasana = (["demo damai", "antri beras", "antri gas LPG", "antri BPJS"] as const).map((j) => {
      const s = makeSuasanaKeramaian(j); grup.add(s); return s;
    });
    const streamer = makeSuasanaProfesi("Streamer"); streamer.scale.setScalar(0.85); streamer.position.set(-8.5, 0, 5.5); grup.add(streamer);
    const guru = makeSuasanaProfesi("Guru"); guru.scale.setScalar(0.85); guru.position.set(8.5, 0, 5.5); grup.add(guru);
    const kerumunan: StudioActor[] = [];
    const profesi = ["Guru", "Perawat", "Pedagang", "Siswa SMA", "Siswi SMA", "Petani", "Polisi", "Ibu Rumah Tangga"];
    for (let i = 0; i < 14; i++) kerumunan.push(aktor(grup, profesi[i % profesi.length], i, 0.88));
    tambah({
      durasi: 4, grup, bg: "#8ac8f2", fov: 54,
      camDari: [7, 5.5, 16], camKe: [3, 5, 14.5], lihatDari: [0, 1.8, 0], lihatKe: [0, 1.8, 0],
      animasi: (u, t) => {
        suasana.forEach((s, i) => { s.visible = Math.floor(u) === i; });
        streamer.visible = guru.visible = u >= 3;
        kerumunan.forEach((a, i) => {
          const baris = Math.floor(i / 7), kolom = i % 7;
          const pos = V3(-6 + kolom * 2 + Math.sin(t * 1.6 + i) * 0.08, 0, 2.6 + baris * 2.1);
          diam(a, pos, Math.PI + Math.sin(t + i) * 0.16, t + i, i % 4 === 0);
          // emosi berganti bertahap: lelah/sabar -> senang dapat
          a.face(u < 1.4 ? "neutral" : u < 2.8 ? "wow" : "happy");
          if (u >= 3 && i % 3 === 0) a.root.position.y = Math.abs(Math.sin(t * 5 + i)) * 0.16; // lompat senang
        });
      },
    });
  }

  const duration = jam;
  return {
    scene, camera, duration,
    update(t: number) {
      const tt = clamp(t, 0, duration - 0.001);
      const shot = shots.find((s) => tt >= s.mulai && tt < s.mulai + s.durasi) ?? shots[shots.length - 1];
      shots.forEach((s) => { s.grup.visible = s === shot; });
      scene.background = new THREE.Color(shot.bg);
      camera.fov = shot.fov; camera.updateProjectionMatrix();
      const u = tt - shot.mulai;
      const k = smooth(clamp(u / shot.durasi));
      camera.position.set(
        shot.camDari[0] + (shot.camKe[0] - shot.camDari[0]) * k,
        shot.camDari[1] + (shot.camKe[1] - shot.camDari[1]) * k,
        shot.camDari[2] + (shot.camKe[2] - shot.camDari[2]) * k,
      );
      camera.lookAt(
        shot.lihatDari[0] + (shot.lihatKe[0] - shot.lihatDari[0]) * k,
        shot.lihatDari[1] + (shot.lihatKe[1] - shot.lihatDari[1]) * k,
        shot.lihatDari[2] + (shot.lihatKe[2] - shot.lihatDari[2]) * k,
      );
      shot.animasi(u, tt);
    },
  };
}
