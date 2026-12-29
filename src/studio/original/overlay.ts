import { clamp, smooth } from "./util";

const FONT = "'Segoe UI', 'DejaVu Sans', Verdana, Arial, sans-serif";

function panel(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "rgba(40,90,140,.88)");
  g.addColorStop(1, "rgba(14,30,66,.92)");
  c.beginPath();
  c.moveTo(x + 12, y);
  c.lineTo(x + w, y);
  c.lineTo(x + w, y + h - 12);
  c.lineTo(x + w - 12, y + h);
  c.lineTo(x, y + h);
  c.lineTo(x, y + 12);
  c.closePath();
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = "rgba(150,220,255,.85)";
  c.lineWidth = 2.5;
  c.stroke();
}
function check(c: CanvasRenderingContext2D, x: number, y: number) {
  c.fillStyle = "#35b860";
  c.beginPath();
  c.arc(x, y, 20, 0, 7);
  c.fill();
  c.strokeStyle = "#fff";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(x - 10, y);
  c.lineTo(x - 2, y + 8);
  c.lineTo(x + 11, y - 8);
  c.stroke();
}
function pop(c: CanvasRenderingContext2D, t: number, t0: number, t1: number, cx: number, cy: number, draw: () => void) {
  if (t < t0 || t > t1) return;
  const q = smooth((t - t0) / 0.3);
  c.save();
  c.globalAlpha = q * clamp((t1 - t) / 0.2);
  c.translate(cx, cy);
  c.scale(0.85 + q * 0.15, 0.85 + q * 0.15);
  c.translate(-cx, -cy);
  draw();
  c.restore();
}
function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, max = 700) {
  c.font = `bold ${size}px ${FONT}`;
  c.fillStyle = "#fff";
  c.fillText(s, x, y, max);
}

/** 2D UI layer, drawn in 720×1280 space */
export function drawOverlay(c: CanvasRenderingContext2D, t: number, flash: number, thumbs: { salju?: HTMLCanvasElement; hujan?: HTMLCanvasElement }) {
  c.clearRect(0, 0, 720, 1280);
  if (flash > 0) {
    c.fillStyle = `rgba(226,228,232,${flash})`;
    c.fillRect(0, 0, 720, 1280);
  }
  c.textAlign = "center";
  c.textBaseline = "middle";

  if (t > 4.9 && t < 56.6) {
    c.save();
    c.font = `bold 17px ${FONT}`;
    c.fillStyle = "rgba(255,255,255,.55)";
    (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "3px";
    const left = t < 8.33 || (t > 17.5 && t < 28) || (t > 34 && t < 46);
    c.fillText("DIBUAT DENGAN EZ CREATOR", left ? 240 : 500, 122);
    c.restore();
  }

  const card = (x: number, y: number, label: string, img?: HTMLCanvasElement) => {
    c.save();
    c.translate(x + 86, y + 130);
    c.scale(1.15, 1.15);
    c.translate(-x - 86, -y - 130);
    panel(c, x, y, 172, 260);
    if (img) c.drawImage(img, x + 10, y + 10, 152, 188);
    check(c, x + 140, y + 192);
    text(c, label, x + 86, y + 230, 42, 160);
    c.restore();
  };
  pop(c, t, 46.95, 49.15, 180, 260, () => card(82, 130, "SALJU", thumbs.salju));
  pop(c, t, 47.5, 49.15, 556, 210, () => card(470, 80, "HUJAN", thumbs.hujan));

  pop(c, t, 50.05, 52.15, 470, 190, () => {
    c.save();
    c.translate(58, -14);
    panel(c, 280, 90, 240, 228);
    c.textAlign = "left";
    text(c, "MP4", 350, 132, 50);
    text(c, "HD", 350, 190, 50);
    text(c, "langsung", 346, 240, 30);
    text(c, "jadi", 346, 278, 30);
    c.textAlign = "center";
    c.strokeStyle = "#fff";
    c.lineWidth = 4;
    c.strokeRect(298, 172, 38, 30);
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(304, 187);
    c.lineTo(314, 179);
    c.lineTo(314, 195);
    c.fill();
    c.beginPath();
    c.moveTo(330, 187);
    c.lineTo(320, 179);
    c.lineTo(320, 195);
    c.fill();
    check(c, 480, 286);
    c.restore();
  });

  pop(c, t, 56.3, 99, 360, 230, () => {
    c.save();
    c.translate(0, 45);
    panel(c, 66, 88, 592, 208);
    text(c, "KETIK EZ", 418, 157, 80, 440);
    text(c, "di kolom komentar", 370, 248, 42, 540);
    c.fillStyle = "#ffc94d";
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 16 : 36;
      c.lineTo(146 + Math.cos(a) * r, 184 + Math.sin(a) * r);
    }
    c.fill();
    c.fillStyle = "#1a3050";
    c.beginPath();
    c.arc(146, 186, 8, 0, 7);
    c.fill();
    c.restore();
  });
}
