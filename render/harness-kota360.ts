// Harness render khusus uji Kota 360 skill adegan_lamaran.
// Sumber aset: ~/workspace/custom-skills/adegan_lamaran/assets/assets-kota360.ts
// (disalin ke src/studio/engine/). File terpisah supaya tidak mengubah
// harness film Roy / pustaka / motif yang sedang berjalan.
import { createKota360Test } from "../src/studio/engine/assets-kota360";
import { createRenderer } from "../src/components/gl";

const W = 720;
const H = 1280;
const host = document.getElementById("stage")!;
host.style.width = `${W}px`;
host.style.height = `${H}px`;
const gl = createRenderer(host);
gl.renderer.setSize(W, H, false);

const out = document.createElement("canvas");
out.width = W;
out.height = H;
const ctx = out.getContext("2d")!;
const test = createKota360Test();

(window as any).__film = {
  idea: { number: 0 },
  title: "Kota 360 Lamaran — Jalan + Motor + Peta Menyambung + Komplek (uji)",
  beats: [],
  duration: test.duration,
  frame(t: number): string {
    test.update(t);
    gl.renderer.render(test.scene, test.camera);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(gl.canvas, 0, 0, W, H);
    return out.toDataURL("image/jpeg", 0.9).split(",")[1];
  },
  async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
  scoreChunk(): string { return ""; },
};
(window as any).__ready = true;
