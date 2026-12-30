// ============================================================
// KLIP UJI PARADE ANTI-KEMBAR — SKILL ADEGAN LAMARAN
// Bukti aturan nine 2026-12-30: satu adegan/film dilarang rambut,
// skin, gigi-ketawa, mimik, motif kembar. Cast dipilih WAJIB lewat
// pilihCastAntiKembar (assert gagal keras bila kembar, termasuk
// alis+hidung unik dan rambut perempuan campur panjang+sanggul).
// 20 detik, 5 adegan x 6 pemeran, akting alis/hidung berganti emosi
// tiap detik, adegan terakhir close-up zoom wajah.
// ============================================================
import * as THREE from "three";
import { mat, mesh, sky } from "../original/util";
import { Character } from "./lamaran-character";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { applyMotifBaju } from "./motif-baju";
import { pilihCastAntiKembar } from "./karakter200";

export interface AntiKembarTest { scene: THREE.Scene; camera: THREE.PerspectiveCamera; duration: number; update: (t: number) => void }

// Cast masuk akal gender/umur (jangan sembarangan): muda ganteng/cantik,
// tua uban/sanggul/hijab berwibawa.
const ADEGAN: { nama: string; id: number; motif: number }[][] = [
  [{nama:"Raka",id:7,motif:2},{nama:"Sinta",id:41,motif:13},{nama:"Ibu",id:103,motif:16},{nama:"Bapak",id:65,motif:37},{nama:"Nenek",id:135,motif:64},{nama:"Teman",id:83,motif:19}],
  [{nama:"Hero",id:2,motif:5},{nama:"Girl",id:34,motif:14},{nama:"Papa",id:62,motif:28},{nama:"Mom",id:98,motif:17},{nama:"Sis",id:171,motif:15},{nama:"Cousin",id:151,motif:59}],
  [{nama:"Friend",id:80,motif:25},{nama:"Sis2",id:168,motif:18},{nama:"MC",id:116,motif:40},{nama:"Aunt",id:132,motif:65},{nama:"Hero2",id:11,motif:9},{nama:"Girl2",id:47,motif:21}],
  [{nama:"Cousin2",id:158,motif:33},{nama:"Girl3",id:52,motif:24},{nama:"Uncle",id:189,motif:44},{nama:"Mom2",id:107,motif:30},{nama:"Friend2",id:90,motif:48},{nama:"Sis3",id:178,motif:52}],
  [{nama:"Hero3",id:16,motif:1},{nama:"Girl4",id:57,motif:12},{nama:"Papa2",id:71,motif:38},{nama:"Aunt2",id:140,motif:64},{nama:"Friend3",id:94,motif:55},{nama:"Sis4",id:182,motif:60}],
];

export function createAntiKembarTest(): AntiKembarTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8ac8f2");
  scene.add(new THREE.HemisphereLight("#dff0ff", "#8a7a5e", 1.55));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.5);
  sun.position.set(8, 14, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 0.5, far: 60 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.65); fill.position.set(-7, 6, 12); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(32, 720 / 1280, 0.1, 200);
  scene.add(sky("#3a8ad8", "#8ac8f2", "#e4f2fc", "#ffffffcc", 50, 0, 9));
  const rumah = makeRumah({ seed: 4 }); rumah.position.set(0, 0, -7.5); scene.add(rumah);
  for (const [x, z, s] of [[-5.4,-3.4,1.25],[5.6,-3.8,1.4],[-6.4,0.6,1.0],[6.6,0.4,1.05]] as const) {
    const pohon = bubbleTree(s, x * 3); pohon.position.set(x, 0, z); scene.add(pohon);
  }
  const tanah = mesh(new THREE.CylinderGeometry(11, 11, 0.12, 40), mat("#d8cbb2", 0.95), 0, -0.06, 0);
  tanah.receiveShadow = true; scene.add(tanah);
  const karpet = mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.05, 40), mat("#b8d4e8", 0.9), 0, 0.025, 0.4);
  karpet.receiveShadow = true; scene.add(karpet);

  const grupAdegan = ADEGAN.map((pilihan, ai) => {
    const cast = pilihCastAntiKembar(pilihan); // assert anti-kembar di sini
    const grup = new THREE.Group(); grup.visible = false; scene.add(grup);
    const aktor = cast.map((c, i) => {
      const ch = new Character(c.spec); grup.add(ch.root);
      return { c: ch, motif: c.motif!, x: -2.85 + i * 1.14, z: i % 2 ? 1.15 : 0.1, fase: i * 1.31 + ai * 2.2 };
    });
    return { grup, aktor };
  });

  const DUR = 4;
  return {
    scene, camera, duration: DUR * ADEGAN.length,
    update(t: number) {
      const ai = Math.min(ADEGAN.length - 1, Math.floor(t / DUR));
      const u = (t - ai * DUR) / DUR;
      grupAdegan.forEach((g, i) => { g.grup.visible = i === ai; });
      for (const [i, a] of grupAdegan[ai].aktor.entries()) {
        const masuk = Math.min(1, Math.max(0, (u * DUR - i * 0.22) / 0.7));
        const e = 1 - Math.pow(1 - masuk, 3);
        a.c.pose({
          p: [a.x, Math.abs(Math.sin(t * 2.6 + a.fase)) * 0.045 * e, a.z + (1 - e) * 2.6],
          ry: Math.sin(t * 0.8 + a.fase) * 0.14,
          head: [0, Math.sin(t * 0.9 + a.fase) * 0.18, Math.sin(t * 1.4 + a.fase) * 0.05],
          l: i % 3 === 1 ? [0.52, 0.72 + Math.sin(t * 6 + a.fase) * 0.09, 0.12] : [0.44, -0.02 + Math.sin(t * 2.2 + a.fase) * 0.05, 0.1],
          r: [-0.44, -0.02 + Math.cos(t * 2.2 + a.fase) * 0.05, 0.1],
          mouth: ai === ADEGAN.length - 1 && i === 0 ? "flat" : i % 2 ? "grin" : "smile",
          // akting alis+hidung berganti tiap detik, beda fase tiap pemeran
          alis: (["kaget", "marah", "sedih", "curiga", "senang"] as const)[(Math.floor(u * DUR) + i) % 5],
          hidung: (["kembang", "kembang", "netral", "cium", "kerut"] as const)[(Math.floor(u * DUR) + i) % 5],
        }, t);
        applyMotifBaju(a.c, a.motif);
      }
      const geser = Math.sin(u * Math.PI);
      if (ai === ADEGAN.length - 1) { camera.position.set(Math.sin(u * Math.PI * 2) * 0.35, 2.0 - geser * 0.08, 10.6 - geser * 1.4); camera.lookAt(0, 1.35, 0.6); }
      else { camera.position.set(Math.sin(u * Math.PI * 2) * 0.5, 2.2 - geser * 0.15, 13.6 - geser * 1.8); camera.lookAt(0, 1.2, 0.3); }
    },
  };
}
