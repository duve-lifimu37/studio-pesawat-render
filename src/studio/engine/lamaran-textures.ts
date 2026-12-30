import * as THREE from "three";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

export function canvasTex(w: number, h: number, draw: Draw, repeat?: [number, number]) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function petal(g: CanvasRenderingContext2D, x: number, y: number, a: number, len: number, wid: number) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.beginPath();
  g.ellipse(len * 0.6, 0, len * 0.5, wid, 0, 0, Math.PI * 2);
  g.stroke();
  g.restore();
}

function dot(g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string) {
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export const batik = (base: string, line: string, accent: string, repeat: [number, number] = [4, 2]) =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = base;
      g.fillRect(0, 0, 256, 256);
      g.lineWidth = 5;
      const motif = (x: number, y: number) => {
        g.strokeStyle = line;
        for (let i = 0; i < 4; i++) petal(g, x, y, Math.PI / 4 + (i * Math.PI) / 2, 46, 13);
        dot(g, x, y, 7, accent);
      };
      [
        [64, 64],
        [192, 192],
      ].forEach(([x, y]) => motif(x, y));
      [
        [192, 64],
        [64, 192],
      ].forEach(([x, y]) => {
        g.strokeStyle = accent;
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(x, y - 20);
        g.lineTo(x + 18, y + 12);
        g.lineTo(x - 18, y + 12);
        g.closePath();
        g.stroke();
        g.lineWidth = 5;
      });
      for (let i = 0; i < 8; i++) {
        dot(g, i * 32 + 16, 0, 4, line);
        dot(g, i * 32 + 16, 128, 4, line);
        dot(g, 0, i * 32 + 16, 4, line);
        dot(g, 128, i * 32 + 16, 4, line);
      }
    },
    repeat,
  );

export const flowers = (base: string, petalC: string, core: string, repeat: [number, number] = [4, 2]) =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = base;
      g.fillRect(0, 0, 256, 256);
      const star = (x: number, y: number, r: number, c: string) => {
        g.strokeStyle = c;
        g.lineWidth = 6;
        g.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          g.stroke();
        }
        dot(g, x, y, 5, core);
      };
      star(48, 56, 20, petalC);
      star(176, 120, 20, "#e8a9a0");
      star(92, 200, 18, petalC);
      star(220, 228, 14, petalC);
    },
    repeat,
  );

export const jarik = () =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = "#4a2414";
      g.fillRect(0, 0, 256, 256);
      g.save();
      g.translate(128, 128);
      g.rotate(-Math.PI / 4);
      for (let y = -256; y < 256; y += 48) {
        g.fillStyle = "#b87a3c";
        g.fillRect(-256, y, 512, 7);
        g.fillStyle = "#1f0e08";
        g.fillRect(-256, y + 9, 512, 12);
        for (let x = -256; x < 256; x += 24) {
          dot(g, x, y + 34, 5, "#e3b87a");
          dot(g, x + 12, y + 41, 2.5, "#c98a4a");
        }
      }
      g.restore();
    },
    [3, 2],
  );

export const plaid = () =>
  canvasTex(
    128,
    128,
    (g) => {
      g.fillStyle = "#f1dcc4";
      g.fillRect(0, 0, 128, 128);
      g.fillStyle = "rgba(214,98,45,0.65)";
      g.fillRect(0, 0, 128, 44);
      g.fillRect(0, 0, 44, 128);
      g.fillStyle = "rgba(60,50,60,0.55)";
      g.fillRect(0, 80, 128, 8);
      g.fillRect(80, 0, 8, 128);
      g.fillRect(0, 102, 128, 4);
      g.fillRect(102, 0, 4, 128);
    },
    [5, 3],
  );

export const tiles = (base: string, line: string, repeat: [number, number]) =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = base;
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          g.fillStyle = `rgba(255,255,255,${rnd() * 0.14})`;
          g.fillRect(i * 64, j * 64, 64, 64);
        }
      g.strokeStyle = line;
      g.lineWidth = 3;
      for (let i = 0; i <= 4; i++) {
        g.strokeRect(i * 64, -4, 0.1, 264);
        g.strokeRect(-4, i * 64, 264, 0.1);
      }
    },
    repeat,
  );

export const roofTex = () =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = "#b9432f";
      g.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 8; r++)
        for (let c = -1; c < 8; c++) {
          const x = c * 32 + (r % 2) * 16;
          const y = r * 32;
          g.fillStyle = ["#d2553b", "#c84c34", "#dc6143"][(r * 3 + c + 9) % 3];
          g.beginPath();
          g.roundRect(x + 2, y + 2, 28, 34, [0, 0, 14, 14]);
          g.fill();
        }
    },
    [4, 2],
  );

export const noiseWall = (base: string) =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = base;
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1400; i++)
        dot(g, rnd() * 256, rnd() * 256, rnd() * 3, rnd() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(90,50,20,0.035)");
    },
    [3, 3],
  );

export const floralFloor = () =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = "#a9c896";
      g.fillRect(0, 0, 256, 256);
      const fl = (x: number, y: number) => {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          g.fillStyle = "#f4efd2";
          g.beginPath();
          g.ellipse(x + Math.cos(a) * 20, y + Math.sin(a) * 20, 13, 6, a, 0, Math.PI * 2);
          g.fill();
        }
        dot(g, x, y, 9, "#e8c35a");
      };
      fl(64, 64);
      fl(192, 192);
      g.fillStyle = "#93b785";
      for (const [x, y] of [
        [192, 64],
        [64, 192],
      ]) {
        g.save();
        g.translate(x, y);
        g.rotate(Math.PI / 4);
        g.fillRect(-12, -12, 24, 24);
        g.restore();
      }
    },
    [7, 7],
  );

export const rug = () =>
  canvasTex(512, 256, (g) => {
    g.fillStyle = "#a3293a";
    g.fillRect(0, 0, 512, 256);
    g.strokeStyle = "#e9c98d";
    g.lineWidth = 8;
    g.strokeRect(20, 20, 472, 216);
    g.lineWidth = 3;
    g.strokeRect(40, 40, 432, 176);
    for (let x = 70; x < 460; x += 48) for (let y = 70; y < 200; y += 40) dot(g, x, y, 5, "#e9c98d");
  });

export const bedcover = () =>
  canvasTex(
    256,
    256,
    (g) => {
      g.fillStyle = "#d9776a";
      g.fillRect(0, 0, 256, 256);
      const fl = (x: number, y: number, s: number) => {
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          g.fillStyle = "#f8ddcc";
          g.beginPath();
          g.ellipse(x + Math.cos(a) * s, y + Math.sin(a) * s, s * 0.7, s * 0.3, a, 0, Math.PI * 2);
          g.fill();
        }
      };
      fl(60, 70, 18);
      fl(190, 180, 22);
      fl(200, 50, 8);
      fl(70, 200, 8);
    },
    [2, 2],
  );

export function labelTex(w: number, h: number, bg: string, fg: string, lines: string[], size: number) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = fg;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `900 ${size}px Arial, sans-serif`;
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.05));
  });
}

export const glowingTex = () =>
  canvasTex(128, 192, (g) => {
    g.fillStyle = "#e8c4e4";
    g.fillRect(0, 0, 128, 192);
    g.fillStyle = "#4a2a63";
    g.font = "900 24px Arial";
    g.textAlign = "center";
    g.fillText("GLOWING", 64, 34);
    dot(g, 64, 80, 28, "#f8e6d0");
    dot(g, 64, 70, 18, "#3a2418");
    dot(g, 64, 86, 17, "#d89a72");
    g.fillStyle = "#4a2a63";
    g.font = "900 26px Arial";
    g.fillText("KOK", 64, 140);
    g.fillText("DITOLAK", 64, 168);
  });

export const framePic = () =>
  canvasTex(128, 112, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 112);
    gr.addColorStop(0, "#bfe0dc");
    gr.addColorStop(1, "#d7c58c");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 112);
    const p = (x: number, y: number, c: string, r: number) => {
      dot(g, x, y, r, "#6b3f2a");
      g.fillStyle = c;
      g.beginPath();
      g.ellipse(x, y + r * 3, r * 1.4, r * 2.4, 0, 0, Math.PI * 2);
      g.fill();
    };
    p(48, 40, "#8a2440", 14);
    p(84, 52, "#1b7a63", 11);
  });

export const posterTex = () =>
  canvasTex(192, 224, (g) => {
    g.fillStyle = "#f3e7cb";
    g.fillRect(0, 0, 192, 224);
    dot(g, 96, 70, 44, "#1f6b6e");
    g.fillStyle = "#d8a03a";
    g.beginPath();
    g.moveTo(10, 214);
    for (let i = 0; i < 4; i++) {
      g.lineTo(10 + i * 43 + 21, 110);
      g.lineTo(10 + (i + 1) * 43, 170);
    }
    g.lineTo(182, 214);
    g.fill();
  });

export const chatTex = () =>
  canvasTex(360, 640, (g) => {
    g.fillStyle = "#f4f1ea";
    g.fillRect(0, 0, 360, 640);
    g.fillStyle = "#1c7564";
    g.fillRect(0, 0, 360, 90);
    dot(g, 50, 45, 26, "#e9c7a8");
    dot(g, 50, 40, 12, "#3a2418");
    g.fillStyle = "#fff";
    g.fillRect(92, 37, 140, 16);
    g.fillStyle = "#8a857c";
    g.font = "bold 30px Arial";
    g.textAlign = "center";
    g.fillText("Chat kosong", 180, 320);
  });

export const skyTex = (top: string, bottom: string) =>
  canvasTex(16, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, top);
    gr.addColorStop(0.55, bottom);
    gr.addColorStop(1, bottom);
    g.fillStyle = gr;
    g.fillRect(0, 0, 16, 256);
  });

export const deleteTex = () =>
  canvasTex(360, 640, (g) => {
    g.fillStyle = "#6d6a68";
    g.fillRect(0, 0, 360, 640);
    g.fillStyle = "#123f36";
    g.fillRect(0, 0, 360, 90);
    g.fillStyle = "#837f7c";
    for (const [x, y, w] of [[24, 120, 200], [150, 190, 180], [24, 450, 160], [130, 520, 200]]) g.fillRect(x, y, w, 50);
    g.fillStyle = "#fbf9f5";
    g.beginPath();
    g.roundRect(30, 220, 300, 200, 22);
    g.fill();
    g.textAlign = "center";
    g.fillStyle = "#17130f";
    g.font = "900 34px Arial";
    g.fillText("Hapus chat?", 180, 272);
    g.fillStyle = "#77716a";
    g.font = "20px Arial";
    g.fillText("Semua isinya hilang.", 180, 310);
    for (const [x, bg, fg, label] of [[52, "#e7e3db", "#222", "Batal"], [190, "#d63a30", "#fff", "Hapus"]] as const) {
      g.fillStyle = bg;
      g.beginPath();
      g.roundRect(x, 340, 118, 56, 12);
      g.fill();
      g.fillStyle = fg;
      g.font = "bold 24px Arial";
      g.fillText(label, x + 59, 377);
    }
  });
