// ============================================================
// KLIP UJI ZOOM BERANI ALA DRACIN SINEMATIK — SKILL LAMARAN
// Bukti koreksi nine 2026-12-30 film Tahun Baru "zoomnya tanggung
// kurang deket, eps selanjutnya lebih berani zoom ala dracin
// sinematic" + watermark kecil "Dunia Bloxe" di TENGAH frame semi
// transparan. 19,6 detik 720x1280 30fps, mode render "zoomberani".
// Shot: hook wajah besar -> over-shoulder -> reaction close-up ->
// extreme close-up Roy -> extreme close-up Laras -> push-in
// dramatis cincin -> wide singkat tempat lain -> medium close-up.
// FOV 23, visibleHeight sesuai assets/camera-settings.ts.
// Latar lembut sederhana + fog + vignette/glow overlay (mesin tanpa
// DOF/bokeh sungguhan). Anti-kembar, suara standar Muse beda
// pemeran, subtitle karaoke saja, tanpa musik latar.
// ============================================================
import * as THREE from "three";
import { box, clamp, mat, mesh, sky, smooth } from "../original/util";
import { Character, type Pose } from "./lamaran-character";
import { pilihCastAntiKembar } from "./karakter200";
import { applyMotifBaju } from "./motif-baju";
import { bubbleTree, makeRumah } from "./motor-rumah";
import { CAMERA_SETTINGS, WATERMARK_CHANNEL, jarakKamera, presetVisibleHeight, type CamPresetName } from "./camera-settings";

export interface ZoomLine { start: number; dur: number; speaker: string; text: string }
export const ZOOM_LINES: ZoomLine[] = [
  { start: 0.12, dur: 2.479, speaker: "roy", text: "Laras… cincin lamarannya hilang!" },
  { start: 2.72, dur: 2.394, speaker: "laras", text: "Hilang di mana, Roy? Coba ingat-ingat!" },
  { start: 5.22, dur: 2.153, speaker: "sinta", text: "Di saku jaketmu kemarin, Roy!" },
  { start: 7.42, dur: 2.8, speaker: "roy", text: "Saku… iya! Ketemu, di saku!" },
  { start: 10.12, dur: 3.167, speaker: "laras", text: "Roy… jangan bikin jantungku copot." },
  { start: 13.12, dur: 2.903, speaker: "roy", text: "Laras, maukah kamu jadi pendampingku?" },
  { start: 17.22, dur: 2.225, speaker: "laras", text: "Mau! Tapi jangan hilang lagi ya!" },
];
export const ZOOM_BEATS = ZOOM_LINES.map((l) => ({ caption: "", speaker: l.speaker, line: l.text, action: "zoomberani" }));
export const ZOOM_DURATION = 19.6;
type V3 = [number, number, number];
const HEAD_Y = 1.99; // hipY 0,9 + kepala 1,09

function setHalaman(wall: string, seed: number, karpet: string) {
  const g = new THREE.Group();
  const tanah = mesh(new THREE.CylinderGeometry(14, 14, 0.12, 40), mat("#cfe3c8", 0.95), 0, -0.06, 0, g, false);
  tanah.receiveShadow = true;
  const kar = mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.05, 36), mat(karpet, 0.9), 0, 0.025, 0.2, g, false);
  kar.receiveShadow = true;
  const rumah = makeRumah({ wall, gateX: 2.8, seed });
  rumah.position.set(-1.5, 0, -10.5); g.add(rumah); // jauh + fog = latar lembut
  [[-6.5, -5, 1.35], [6.8, -5.5, 1.5], [-8, 0.5, 1.1], [8.2, 0, 1.15]].forEach(([x, z, s], i) => {
    const p = bubbleTree(s, seed + i * 3); p.position.set(x, 0, z); g.add(p);
  });
  // bunga lembut tepi karpet (bokeh-ish warna pastel, tidak tajam ramai)
  const cols = ["#f2a7c3", "#a7c8f2", "#c9a7e8", "#f6d8a7"];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    mesh(new THREE.SphereGeometry(0.09 + (i % 3) * 0.025, 10, 8),
      mat(cols[i % 4], 0.6, cols[i % 4], 0.25), Math.cos(a) * 3.15, 0.16, 0.2 + Math.sin(a) * 3.15, g, false);
  }
  return g;
}

export function createZoomBeraniTest() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#a8d4f2");
  scene.fog = new THREE.Fog("#cfe8f8", 8, 26); // latar jauh melunak
  scene.add(new THREE.HemisphereLight("#e8f4ff", "#8a9a7a", 1.5));
  const sun = new THREE.DirectionalLight("#fff4e0", 2.6);
  sun.position.set(6, 12, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 0.5, far: 50 });
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#eaf6ff", 0.85); fill.position.set(-6, 5, 10); scene.add(fill); // wajah bersih mengkilap
  const camera = new THREE.PerspectiveCamera(CAMERA_SETTINGS.fovDeg, 720 / 1280, 0.05, 200);
  scene.add(sky("#4a9ad8", "#a8d4f2", "#eaf6fc", "#ffffffcc", 40, 0, 5));
  const setA = setHalaman("#f2e4c8", 4, "#b8d4e8"); scene.add(setA);      // halaman rumah
  const setB = setHalaman("#d8e8ee", 9, "#e8c8d8"); scene.add(setB);      // tempat lain: taman teras

  interface Aktor { c: Character; motif: number }
  const castAnti = pilihCastAntiKembar([
    { nama: "roy", id: 3, motif: 2, outfit: "green" },
    { nama: "laras", id: 33, motif: 13, outfit: "kebayaG" },
    { nama: "sinta", id: 41, motif: 14, outfit: "kebayaC" },
    { nama: "ibu", id: 103, motif: 16, outfit: "kebayaM" },
  ]);
  const mk = (i: number): Aktor => {
    const c = new Character(castAnti[i].spec); scene.add(c.root);
    return { c, motif: castAnti[i].motif! };
  };
  const [roy, laras, sinta, ibu] = castAnti.map((_, i) => mk(i));
  const all = [roy, laras, sinta, ibu];

  const LAYER = new Map<Aktor, Pose["layer"]>([[roy, "hoodie"], [laras, "cardigan"], [sinta, "sweaterVest"], [ibu, "jas"]]);
  const P0 = (a: Aktor, x: number, z: number, ry: number, extra: Partial<Pose>, t: number) => {
    a.c.root.visible = true;
    a.c.pose({
      layer: LAYER.get(a) ?? "none",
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

  // kamera dari preset: look titik wajah, jarak dari visibleHeight FOV23
  const cam = (look: V3, preset: CamPresetName, u: number, yawDeg: number, pitchDeg = 3) => {
    const vh = presetVisibleHeight(preset, clamp(u));
    const d = jarakKamera(vh);
    const yaw = (yawDeg * Math.PI) / 180, pitch = (pitchDeg * Math.PI) / 180;
    camera.position.set(
      look[0] + Math.sin(yaw) * Math.cos(pitch) * d + Math.sin(u * 9) * 0.012,
      look[1] + Math.sin(pitch) * d,
      look[2] + Math.cos(yaw) * Math.cos(pitch) * d,
    );
    camera.lookAt(look[0], look[1], look[2]);
  };

  const update = (t: number) => {
    all.forEach((a) => (a.c.root.visible = false));
    const tempatB = t >= 15.8;
    setA.visible = !tempatB; setB.visible = tempatB;

    if (t < 2.6) { // HOOK wajah Roy besar memenuhi frame
      talk(roy, 0, 0, 0.06, t, { ekspresi: "gugupBerkeringat", mouth: "o", alis: "kaget", hidung: "kembang",
        l: [0.52, 0.55, 0.3], r: [-0.52, 0.55, 0.3], head: [-0.06, Math.sin(t * 2.4) * 0.12, 0.04] });
      P0(laras, 1.15, -0.7, -0.5, { mouth: "o", alis: "kaget" }, t);
      cam([0, HEAD_Y - 0.08, 0], "hookCloseUp", t / 2.6, 4);
    } else if (t < 5.1) { // OVER-SHOULDER: punggung/bahu Roy tepi frame, wajah Laras besar
      P0(roy, -0.78, 1.05, Math.PI - 0.35, { mouth: "flat", alis: "sedih", head: [0.14, 0.2, 0] }, t);
      talk(laras, 0.32, -0.55, -0.28, t, { mouth: "o", alis: "kaget", hidung: "kembang" });
      cam([0.32, HEAD_Y - 0.1, -0.55], "overShoulder", (t - 2.6) / 2.5, -13);
    } else if (t < 7.3) { // REACTION close-up Sinta (+Ibu tepi frame)
      talk(sinta, 0.1, -0.2, 0.1, t, { ekspresi: "kaget", mouth: "grin", alis: "senang", r: [-0.55, 0.62, 0.25] });
      P0(ibu, -1.05, -0.75, 0.45, { mouth: "smile", alis: "senang" }, t);
      cam([0.1, HEAD_Y - 0.08, -0.2], "reactionCloseUp", (t - 5.1) / 2.2, 7);
    } else if (t < 10.0) { // EXTREME Roy mata/alis/hidung/bibir: sadar -> senang
      const u = (t - 7.3) / 2.7;
      talk(roy, 0, 0, 0.05, t, {
        mouth: u < 0.35 ? "o" : "grin", alis: u < 0.35 ? "kaget" : "senang",
        hidung: u < 0.35 ? "cium" : "kembang", emosi: u >= 0.35 ? "bahagiaHaru" : undefined,
        l: [0.3, 0.18, 0.42], r: [-0.3, 0.18, 0.42], head: [0.1 - u * 0.16, Math.sin(t * 1.6) * 0.07, 0.03],
      });
      cam([0, HEAD_Y - 0.02, 0], "extremeCloseUp", u, -4, 2);
    } else if (t < 13.0) { // EXTREME Laras malu/haru, alis+bibir main
      const u = (t - 10.0) / 3.0;
      talk(laras, 0, 0, -0.05, t, {
        ekspresi: "maluMerona", mouth: "smile", alis: "sedih", hidung: "kerut", emosi: "malu",
        l: [0.26, 0.34, 0.4], r: [-0.26, 0.34, 0.4],
        head: [0.16 - u * 0.1, Math.sin(t * 1.3) * 0.09, 0.06],
      });
      cam([0, HEAD_Y - 0.02, 0], "extremeCloseUp", u, 5, 2);
    } else if (t < 15.8) { // PUSH-IN dramatis Roy pegang cincin pas di tangan
      const u = (t - 13.0) / 2.8;
      talk(roy, -0.25, 0, 0.3, t, { mouth: "grin", alis: "senang", hold: "ring",
        l: [0.34, 0.42, 0.46], r: [-0.1, 0.3, 0.4], head: [0.02, 0.18, 0] });
      P0(laras, 0.95, -0.65, -0.55, { mouth: "o", alis: "kaget", emosi: "malu",
        l: [0.26, 0.36, 0.4], r: [-0.26, 0.36, 0.4] }, t);
      cam([-0.1, HEAD_Y - 0.18, 0], "pushInDialog", smooth(u), 8);
    } else if (t < 17.1) { // WIDE singkat 1,3 dtk tempat lain, lalu potong
      const row: [Aktor, number, number][] = [[ibu, -1.9, -0.5], [laras, -0.65, 0.1], [roy, 0.65, 0.1], [sinta, 1.9, -0.5]];
      row.forEach(([a, x, z], i) => P0(a, x, z, Math.sin(i * 2) * 0.15, {
        p: [x, Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.12, z], mouth: "grin", alis: "kaget",
        l: [0.55, 0.85, 0.12], r: [-0.55, 0.85, 0.12],
      }, t));
      cam([0, 1.55, 0], "wideEstablishing", (t - 15.8) / 1.3, 16, 12);
    } else { // MEDIUM CLOSE-UP penutup dua wajah besar
      talk(laras, 0.42, -0.15, -0.3, t, { ekspresi: "jatuhCinta", mouth: "grin", alis: "senang", emosi: "bahagiaHaru" });
      P0(roy, -0.62, 0.25, 0.42, { mouth: "grin", alis: "senang", hold: "ring",
        l: [0.34, 0.42, 0.46], r: [-0.42, 0.05, 0.2] }, t);
      cam([-0.05, HEAD_Y - 0.15, 0], "mediumDialog", (t - 17.1) / 2.5, -6);
    }
  };

  const overlay = (c: CanvasRenderingContext2D, time: number) => {
    const { width: W, height: H } = c.canvas;
    c.clearRect(0, 0, W, H);
    // vignette + glow sinematik halus (pengganti DOF latar lembut)
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.28, W / 2, H * 0.5, H * 0.78);
    vg.addColorStop(0, "rgba(255,250,235,0.10)");
    vg.addColorStop(0.65, "rgba(30,60,100,0)");
    vg.addColorStop(1, "rgba(25,50,90,0.20)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    // watermark kecil Dunia Bloxe di TENGAH, semi transparan halus
    c.save();
    c.font = `700 ${WATERMARK_CHANNEL.ukuranPx720}px Arial, sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "rgba(20,40,70,0.45)"; c.shadowBlur = 5; c.shadowOffsetY = 1;
    c.fillStyle = `rgba(255,255,255,${WATERMARK_CHANNEL.alpha})`;
    c.fillText(WATERMARK_CHANNEL.teks, W / 2, H / 2);
    c.restore();
    // subtitle karaoke saja
    const line = ZOOM_LINES.find((l) => time >= l.start - 0.05 && time <= l.start + l.dur + 0.4);
    if (!line) return;
    const words = line.text.split(" ");
    const size = 42;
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

  update(0);
  return { scene, camera, duration: ZOOM_DURATION, update, overlay, lines: ZOOM_LINES };
}
