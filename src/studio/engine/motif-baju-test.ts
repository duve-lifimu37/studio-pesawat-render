// ============================================================
// KLIP UJI PARADE MOTIF BAJU — SKILL ADEGAN LAMARAN (sumber utama)
// 24 detik vertikal: 6 adegan x 6 pemeran ASLI lamaran, motif baju
// SEMUA BERBEDA dalam satu adegan (30 dari 65 motif diperlihatkan),
// rambut/skin/outfit berganti-ganti. Full film tanpa tulisan adegan,
// tanpa musik latar. Disalin ke repo render
// src/studio/engine/motif-baju-test.ts, mode=motif.
// ============================================================
import * as THREE from "three";
import { mat, mesh, sky } from "../original/util";
import { Character, type Spec } from "./lamaran-character";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { applyMotifBaju, MOTIF_BAJU } from "./motif-baju";
import { karakter200, specKarakter200 } from "./karakter200";

export interface MotifTest {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  duration: number;
  update: (t: number) => void;
}

// Pemeran ASLI skill lamaran persis makeCast (skin+rambut sudah bagus,
// jangan redesign): hero/girl/papa/friend/mom/mc/aunt/cousin/sis/uncle.
// Satu-satunya penyesuaian: freckles hero dimatikan (wajah bersih
// tanpa jerawat), look asli tidak diubah.
// Kelompok variasi pemeran asli (jangan tertukar umur/gender):
// laki-laki muda: hero(0) friend(3) cousin(7);
// laki-laki tua: papa uban+kacamata+kumis(2) mc kumis+peci(5) uncle peci(9);
// perempuan muda: girl rambut panjang(1) sis sanggul muda(8);
// perempuan tua: mom sanggul(4) aunt hijab(6).
// Nomor katalog 200 (hero1-30 girl31-60 papa61-76 friend77-96
// mom97-112 mc113-128 aunt129-144 cousin145-164 sis165-184
// uncle185-200), mayoritas ganteng/cantik muda, tua berwibawa.
const PEMERAN_PER_ADEGAN: number[][] = [
  [1, 31, 61, 97, 77, 129],
  [145, 165, 113, 129, 2, 32],
  [77, 31, 185, 97, 145, 165],
  [3, 165, 62, 130, 78, 33],
  [146, 34, 114, 98, 4, 166],
  [5, 35, 65, 133, 149, 169], // close-up ganteng/cantik + tua berwibawa
];
const PEMERAN_ASLI: Spec[] = [
  { skin: "#d98a57", hair: "#17131a", hairStyle: "swoop", outfit: "green", freckles: false },
  { skin: "#eaa878", hair: "#1b1114", hairStyle: "long", outfit: "kebayaG", female: true, pins: true, scale: 0.98 },
  { skin: "#bd7046", hair: "#5d5558", hairStyle: "gray", outfit: "maroon", glasses: true, mustache: true, scale: 1.04 },
  { skin: "#bd7147", hair: "#2d1812", hairStyle: "curly", outfit: "plaid" },
  { skin: "#c27a4e", hair: "#1c1215", hairStyle: "bun", outfit: "kebayaM", female: true, scale: 0.97 },
  { skin: "#b86e44", hair: "#1b1214", hairStyle: "curly", outfit: "brown", mustache: true, peci: true },
  { skin: "#d28c5c", hair: "#222", hairStyle: "hijab", outfit: "mustard", female: true, scale: 0.95 },
  { skin: "#c98052", hair: "#19131a", hairStyle: "curly", outfit: "navy", scale: 0.94 },
  { skin: "#d4905f", hair: "#24151a", hairStyle: "bun", outfit: "kebayaC", female: true, scale: 0.95 },
  { skin: "#b06a42", hair: "#1b1214", hairStyle: "short", outfit: "brown", peci: true },
];
// Outfit disesuaikan: cowok celana panjang, cewek rok/kebaya —
// tidak ada lagi karakter tanpa celana/rok (kaki tembus pandang).
const OUTFIT_COWOK = ["green", "plaid", "navy", "jacket", "maroon", "brown"];
const OUTFIT_CEWEK = ["kebayaG", "kebayaM", "mustard", "kebayaC"];
// 30 motif pilihan diperlihatkan, dikelompokkan per adegan (semua beda)
const ADEGAN: number[][] = [
  [1, 13, 25, 37, 49, 64],   // mega mendung, floral, flanel, denim, tribal, hijab bunga
  [2, 14, 26, 38, 50, 65],   // parang, monstera, gingham, corduroy, kente, hijab geo
  [5, 15, 27, 39, 51, 22],   // songket, sakura, houndstooth, rajut, ankara, hawaii
  [3, 16, 28, 40, 52, 23],   // kawung, dress floral, argyle, renda, aztec, ceri
  [12, 17, 29, 41, 53, 60],  // brokat, liberty, chevron, velvet, nordik, streetwear
  [4, 18, 30, 42, 54, 64],   // close-up wajah pemeran asli lamaran, bersih tanpa jerawat
];

export function createMotifTest(): MotifTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.55));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(8, 14, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 0.5, far: 60 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.65);
  fill.position.set(-7, 6, 12);
  scene.add(fill);
  const camera = new THREE.PerspectiveCamera(55, 720 / 1280, 0.1, 200);

  // latar terang: langit, rumah, pohon bulat, halaman paving
  scene.add(sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 50, 0, 9));
  const rumah = makeRumah({ seed: 4 });
  rumah.position.set(0, 0, -7.5);
  scene.add(rumah);
  for (const [x, z, s] of [[-5.4, -3.4, 1.25], [5.6, -3.8, 1.4], [-6.4, 0.6, 1.0], [6.6, 0.4, 1.05]] as const) {
    const pohon = bubbleTree(s, x * 3);
    pohon.position.set(x, 0, z);
    scene.add(pohon);
  }
  const tanah = mesh(new THREE.CylinderGeometry(11, 11, 0.12, 40), mat("#d8cbb2", 0.95), 0, -0.06, 0);
  tanah.receiveShadow = true;
  scene.add(tanah);
  const karpet = mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.05, 40), mat("#b8d4e8", 0.9), 0, 0.025, 0.4);
  karpet.receiveShadow = true;
  scene.add(karpet);

  interface Aktor { c: Character; motif: number; x: number; z: number; fase: number }
  const grupAdegan: { grup: THREE.Group; aktor: Aktor[] }[] = ADEGAN.map((motifs, ai) => {
    const grup = new THREE.Group();
    grup.visible = false;
    scene.add(grup);
    const aktor = motifs.map((motif, i) => {
      const cewek = i % 2 === 1;
      const hijab = MOTIF_BAJU[motif - 1].target === "hijab";
      // Pemeran asli lamaran bergilir; motif hijab memakai aunt (hijab asli).
      const katalog = hijab ? karakter200(129) : karakter200(PEMERAN_PER_ADEGAN[ai][i]);
      const cewekAsli = !!katalog.spec.female;
      const c = new Character(specKarakter200(katalog.id, {
        outfit: cewekAsli
          ? OUTFIT_CEWEK[(i + ai) % OUTFIT_CEWEK.length]
          : OUTFIT_COWOK[(i + ai) % OUTFIT_COWOK.length],
      }));
      const x = -2.85 + i * 1.14;
      const z = i % 2 ? 1.15 : 0.1;
      grup.add(c.root);
      return { c, motif, x, z, fase: i * 1.31 + ai * 2.2 };
    });
    // penjaga aturan: motif dalam satu adegan tidak boleh ada yang sama
    if (new Set(motifs).size !== motifs.length) throw new Error("Motif adegan harus berbeda semua");
    return { grup, aktor };
  });

  const DURASI_ADEGAN = 4;
  return {
    scene, camera, duration: DURASI_ADEGAN * ADEGAN.length,
    update(t: number) {
      const ai = Math.min(ADEGAN.length - 1, Math.floor(t / DURASI_ADEGAN));
      const u = (t - ai * DURASI_ADEGAN) / DURASI_ADEGAN;
      grupAdegan.forEach((g, i) => { g.grup.visible = i === ai; });
      for (const [i, a] of grupAdegan[ai].aktor.entries()) {
        const masuk = Math.min(1, Math.max(0, (u * DURASI_ADEGAN - i * 0.22) / 0.7));
        const e = 1 - Math.pow(1 - masuk, 3);
        const lambai = i % 3 === 1;
        a.c.pose({
          p: [a.x, Math.abs(Math.sin(t * 2.6 + a.fase)) * 0.045 * e, a.z + (1 - e) * 2.6],
          ry: Math.sin(t * 0.8 + a.fase) * 0.16,
          head: [0, Math.sin(t * 0.9 + a.fase) * 0.22, Math.sin(t * 1.4 + a.fase) * 0.05],
          l: lambai
            ? [0.52, 0.72 + Math.sin(t * 6 + a.fase) * 0.09, 0.12]
            : [0.44, -0.02 + Math.sin(t * 2.2 + a.fase) * 0.05, 0.1],
          r: [-0.44, -0.02 + Math.cos(t * 2.2 + a.fase) * 0.05, 0.1],
          mouth: i % 2 ? "grin" : "smile",
        }, t);
        applyMotifBaju(a.c, a.motif);
      }
      const geser = Math.sin(u * Math.PI);
      if (ai === ADEGAN.length - 1) {
        // adegan terakhir: close-up wajah pemeran asli lamaran
        camera.position.set(Math.sin(u * Math.PI * 2) * 0.5, 2.0 - geser * 0.15, 8.6 - geser * 0.9);
        camera.lookAt(0, 1.3, 0.6);
      } else {
        camera.position.set(Math.sin(u * Math.PI * 2) * 0.7, 2.5 - geser * 0.25, 15.6 - geser * 1.4);
        camera.lookAt(0, 0.95, 0.3);
      }
    },
  };
}
