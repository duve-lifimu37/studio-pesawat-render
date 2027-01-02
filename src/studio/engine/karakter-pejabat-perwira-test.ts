// Klip uji singkat Pak Wira + Perwira Brama dari file skill.
// Jalan berdua tegap ke arah kamera, latar terang, wajah utuh.
import * as THREE from "three";
import { box, mat, mesh, sky } from "../original/util";
import { makePakWira, makePerwiraBrama, poseJalanPejabatPerwira } from "./karakter-pejabat-perwira";
import { bubbleTree } from "./motor-rumah";

export interface PejabatTest {
  scene: THREE.Scene; camera: THREE.PerspectiveCamera; duration: number;
  update: (t: number) => void; overlay: (c: CanvasRenderingContext2D, t: number) => void;
}

export function createPejabatPerwiraTest(): PejabatTest {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#9fd0f2");
  scene.add(new THREE.HemisphereLight("#e8f4ff", "#8a7a5e", 1.6));
  const sun = new THREE.DirectionalLight("#fff2dc", 2.6);
  sun.position.set(7, 13, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 55 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#dcefff", 0.7); fill.position.set(-6, 5, 11); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(40, 720 / 1280, 0.1, 200);
  scene.add(sky("#3a8ad8", "#8ac8f2", "#e8f4fc", "#ffffffcc", 46, 0, 7));

  // Lapangan/apron terang + gedung jauh + pohon di sisi, koridor tengah bebas.
  const tanah = mesh(new THREE.CylinderGeometry(16, 16, 0.12, 48), mat("#cfd6d8", 0.95), 0, -0.06, -3);
  tanah.receiveShadow = true; scene.add(tanah);
  box(3.4, 0.04, 22, mat("#e8e2d2", 0.9), 0, 0.02, -3, scene).receiveShadow = true;
  for (const sx of [-1, 1]) {
    box(0.14, 0.05, 22, mat("#7fb2d9", 0.8), sx * 1.85, 0.03, -3, scene);
    const gedung = new THREE.Group(); gedung.position.set(sx * 7.5, 0, -11); scene.add(gedung);
    box(5.5, 4.6, 1.2, mat("#e9eef2", 0.85), 0, 2.3, 0, gedung);
    box(5.9, 0.35, 1.5, mat("#8fb8d8", 0.8), 0, 4.75, 0, gedung);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
      box(0.85, 1.0, 0.08, mat("#9fd0ee", 0.35), -1.9 + i * 1.27, 1.5 + j * 1.7, 0.64, gedung);
    for (const [z, s] of [[-6, 1.15], [-1.5, 0.95], [3, 1.05]] as const) {
      const pohon = bubbleTree(s, sx * 10 + z); pohon.position.set(sx * 4.6, 0, z); scene.add(pohon);
    }
  }

  const wira = makePakWira(); scene.add(wira.root);
  const brama = makePerwiraBrama(); scene.add(brama.root);

  return {
    scene, camera, duration: 10,
    update(t: number) {
      const u = Math.min(1, t / 10);
      const z = -2.6 + u * 3.1; // jalan mendekat, tetap utuh dalam frame
      poseJalanPejabatPerwira(wira, brama, t, [0, 0, z], 0);
      const push = t < 6 ? t / 6 : 1;
      camera.position.set(Math.sin(t * 0.45) * 0.35, 2.05 - push * 0.12, 8.6 - push * 1.5);
      camera.lookAt(0, 1.28, z * 0.55);
    },
    overlay(c: CanvasRenderingContext2D) {
      c.save();
      c.font = "700 32px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.globalAlpha = 0.62; c.lineWidth = 6; c.strokeStyle = "rgba(20,30,45,0.85)";
      c.strokeText("DUNIA BLOXE", 360, 640);
      c.fillStyle = "#ffffff"; c.fillText("DUNIA BLOXE", 360, 640);
      c.restore();
    },
  };
}
