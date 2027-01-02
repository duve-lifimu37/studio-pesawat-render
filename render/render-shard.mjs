// Render one shard of the film inside GitHub Actions.
// Env: SHARD (0..SHARDS-1), SHARDS (default 5), IDEA (default: studio default),
//      FPS (30), CHROME_BIN (path to Chrome/Chromium).
// Output: out/segment-<shard>.mp4 (video only), and shard 0 also writes
//         out/score.f32 + out/beats.json for the merge job.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SHARD = Number(process.env.SHARD || 0);
const SHARDS = Number(process.env.SHARDS || 5);
const FPS = Number(process.env.FPS || 30);
const MODE = process.env.MODE || "film";
const DURATION = MODE === "pejabat" || MODE === "jasbiru" ? 10 : MODE === "motor" ? 16 : MODE === "pustaka" ? 29.5 : MODE === "motif" ? 24 : MODE === "dunia" ? 48 : MODE === "antikembar" ? 20 : MODE === "efek" ? 83.2 : MODE === "lamaran-fuad" || MODE === "lamaran-fuad2" || MODE === "lamaran-fuad3" ? 95 : MODE === "lamaran-mesinwaktu" ? 92 : MODE === "lamaran-ditolak" ? 148 : MODE === "lamaran-dikira" ? 246 : MODE === "lamaran-dikira-fix" ? 50 : MODE === "lamaran-anakkaya" ? 193.3 : MODE === "lamaran-anakkaya-fix" ? 9.3 : MODE === "lamaran-ditolak-fix" ? 76.21 : MODE === "lamaran-bussenja" || MODE === "lamaran-bussenja-awal" ? 92.5 : 88;
const TOTAL = FPS * DURATION;
const per = Math.ceil(TOTAL / SHARDS);
const start = SHARD * per;
const end = Math.min(TOTAL, start + per);
const idea = process.env.IDEA || "";
const chromeBin = process.env.CHROME_BIN || "/usr/bin/google-chrome";

console.log(`shard ${SHARD}/${SHARDS}: frames ${start}..${end - 1} of ${TOTAL} @${FPS}fps, cpus=${(await import("node:os")).cpus().length}`);
const t0 = Date.now();

const browser = await puppeteer.launch({
  executablePath: chromeBin,
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--autoplay-policy=no-user-gesture-required",
    "--window-size=760,1340",
  ],
});
const page = await browser.newPage();
await page.setViewport({ width: 760, height: 1340 });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
page.on("console", (m) => { if (m.type() === "error") console.log("[console]", m.text()); });

const qs = new URLSearchParams();
if (MODE !== "film") qs.set("mode", MODE);
if (idea) qs.set("idea", idea);
const url = "file://" + path.join(here, "index.html") + (qs.toString() ? `?${qs}` : "");
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForFunction(() => window.__ready === true, { timeout: 60000 });
const info = await page.evaluate(() => ({ number: window.__film.idea.number, title: window.__film.title, beats: window.__film.beats.length }));
console.log("film:", JSON.stringify(info));

fs.mkdirSync("out", { recursive: true });
fs.mkdirSync("frames", { recursive: true });

// Shard 0 also extracts the soundtrack + dialogue beats for the merge job.
if (SHARD === 0) {
  const beats = await page.evaluate(() => window.__film.beats);
  fs.writeFileSync("out/beats.json", JSON.stringify({ idea: info.number, title: info.title, mode: MODE, beats }, null, 2));
  if (MODE === "pejabat" || MODE === "jasbiru" || MODE === "motor" || MODE === "pustaka" || MODE === "motif" || MODE === "dunia" || MODE === "antikembar" || MODE === "efek") {
    fs.writeFileSync("out/score.f32", Buffer.alloc(0));
    fs.writeFileSync("out/score.json", JSON.stringify({ rate: 48000, length: 0, channels: 2, duration: 0 }));
    console.log(`mode ${MODE}: tanpa skor/dialog, efek bunyi dibuat di merge`);
  } else {
  const meta = await page.evaluate(() => window.__film.makeScore());
  console.log("score:", JSON.stringify(meta));
  const fd = fs.openSync("out/score.f32", "w");
  const CHUNK = meta.rate * 4;
  for (let off = 0; off < meta.length; off += CHUNK) {
    const b64 = await page.evaluate((o, c) => window.__film.scoreChunk(o, c), off, CHUNK);
    fs.writeSync(fd, Buffer.from(b64, "base64"));
  }
  fs.closeSync(fd);
  fs.writeFileSync("out/score.json", JSON.stringify(meta));
  console.log("score written:", fs.statSync("out/score.f32").size, "bytes");
  }
}

for (let i = start; i < end; i++) {
  const t = i / FPS;
  const b64 = await page.evaluate((tt) => window.__film.frame(tt), t);
  fs.writeFileSync(path.join("frames", `frame-${String(i - start).padStart(5, "0")}.jpg`), Buffer.from(b64, "base64"));
  if ((i - start) % 100 === 0) console.log(`frame ${i}/${TOTAL} elapsed=${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
console.log(`frames done: ${end - start} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);

// Encode this shard's segment (identical codec params across shards for concat).
execFileSync("ffmpeg", [
  "-y", "-framerate", String(FPS), "-i", "frames/frame-%05d.jpg",
  "-c:v", "libx264", "-preset", "medium", "-crf", "19",
  "-pix_fmt", "yuv420p", "-r", String(FPS),
  "-video_track_timescale", "30000",
  `out/segment-${SHARD}.mp4`,
], { stdio: "inherit" });
console.log(`segment-${SHARD}.mp4:`, fs.statSync(`out/segment-${SHARD}.mp4`).size, "bytes, total", ((Date.now() - t0) / 1000).toFixed(0) + "s");
