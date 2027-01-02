// Headless render harness: exposes the Studio Pesawat film engine to Puppeteer.
// Bundled with esbuild in GitHub Actions; runs only inside the CI browser.
// Mode bawaan: Film 88 Detik. Mode "motor": klip uji 16 detik karakter naik
// motor di depan latar rumah (motor-rumah.ts), full film tanpa overlay teks.
import { createFilm, DEFAULT_FILM, type FilmSpec } from "../src/studio/engine/film";
import { createMotorTest } from "../src/studio/engine/motor-rumah";
import { createLamaranRoy, ROY_BEATS } from "../src/studio/engine/lamaran-roy";
import { createLamaranKursi, KURSI_BEATS } from "../src/studio/engine/lamaran-kursi-geser";
import { createLamaranNasi, NASI_BEATS } from "../src/studio/engine/lamaran-nasi-kotak";
import { createLamaranTahunBaru, TB_BEATS } from "../src/studio/engine/lamaran-tahun-baru";
import { createZoomBeraniTest, ZOOM_BEATS } from "../src/studio/engine/zoom-berani-test";
import { createLamaranMesinWaktu, MW_BEATS } from "../src/studio/engine/lamaran-mesin-waktu";
import { createLamaranWahanaAir, WA_BEATS } from "../src/studio/engine/lamaran-wahana-air";
import { createLamaranBecakKereta, BK_BEATS } from "../src/studio/engine/lamaran-becak-kereta";
import { createLamaranBusSenja, BS_BEATS } from "../src/studio/engine/lamaran-bus-senja";
import { createLamaranDitolak, DT_BEATS } from "../src/studio/engine/lamaran-ditolak-tiga-kali";
import { createLamaranAnakKaya, AK_BEATS } from "../src/studio/engine/lamaran-anak-orang-kaya";
import { createLamaranDikira, DK_BEATS } from "../src/studio/engine/lamaran-dikira-anak-kaya";
import { createLamaranFuad, FU_BEATS, fuadFotoSiap } from "../src/studio/engine/lamaran-fuad";
import { createLamaranFuad2, FU2_BEATS } from "../src/studio/engine/lamaran-fuad2";
import { createLamaranFuad3, FU3_BEATS } from "../src/studio/engine/lamaran-fuad3";
// Pustaka efek lamaran: sumber utama di skill adegan_lamaran/assets/efek-pustaka.ts.
import { createEfekParadeTest } from "../src/studio/engine/efek-parade-test";
// Pustaka aset bangunan+50 profesi: sumber utama di skill adegan_lamaran/assets/, disalin ke engine untuk render.
import { createPustakaTest } from "../src/studio/engine/assets-pustaka-test";
// Pustaka motif baju: sumber utama di skill adegan_lamaran/assets/motif-baju.ts.
import { createMotifTest } from "../src/studio/engine/motif-baju-test";
import { createDuniaTest } from "../src/studio/engine/assets-dunia-test";
import { createAntiKembarTest } from "../src/studio/engine/parade-anti-kembar";
import { createPejabatPerwiraTest } from "../src/studio/engine/karakter-pejabat-perwira-test";
import { createJasBiruTest } from "../src/studio/engine/karakter-jas-biru-test";
import { createBertigaTest } from "../src/studio/engine/karakter-bertiga-test";
import { DEFAULT_FRIEND, DEFAULT_HERO, DEFAULT_VILLAIN } from "../src/studio/catalog/looks";
import { professionByName } from "../src/studio/catalog/professions";
import { ideaNumber } from "../src/studio/catalog/stories";
import { renderScore } from "../src/studio/engine/score";
import { FILM_SECONDS } from "../src/studio/catalog/stories";
import { createRenderer } from "../src/components/gl";

const params = new URLSearchParams(location.search);
const MODE = params.get("mode") || "film";
// Ide bawaan render ini: "Satpam Patroli dan Kunci yang Hilang"
// (plot 26, pola referensi kedua). Tokoh: Dodi, Bu Sari, Pak RT.
const LORONG_IDEA = ideaNumber(26, professionByName("Satpam").id, 0);
const idea = Number(params.get("idea") || LORONG_IDEA);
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
const grab = () => {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(gl.canvas, 0, 0, W, H);
  return out.toDataURL("image/jpeg", 0.9).split(",")[1];
};

if (MODE === "pejabat" || MODE === "jasbiru" || MODE === "bertiga") {
  const test = MODE === "bertiga" ? createBertigaTest() : MODE === "jasbiru" ? createJasBiruTest() : createPejabatPerwiraTest();
  const ui = document.createElement("canvas"); ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 }, title: MODE === "bertiga" ? "Bu Kartika Pak Danendra Pak Bagas (uji karakter bertiga)" : MODE === "jasbiru" ? "Pak Arka Jas Biru Dasi Merah (uji karakter)" : "Pak Wira dan Perwira FUAD (uji karakter)", beats: [],
    duration: test.duration,
    frame(t: number): string {
      test.update(t); gl.renderer.render(test.scene, test.camera); test.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H); ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.9).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "antikembar") {
  const test = createAntiKembarTest();
  (window as any).__film = {
    idea: { number: 0 }, title: "Parade Anti-Kembar Lamaran (uji)", beats: [],
    duration: test.duration,
    frame(t: number): string { test.update(t); gl.renderer.render(test.scene, test.camera); return grab(); },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "efek") {
  const film = createEfekParadeTest();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 }, title: "Parade Efek Lamaran Anti-Silau — 26 Efek (Dunia Bloxe)", beats: [],
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.9).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "dunia") {
  const test = createDuniaTest();
  (window as any).__film = {
    idea: { number: 0 }, title: "Dunia + Kendaraan Besar Lamaran (uji)", beats: [],
    duration: test.duration,
    frame(t: number): string { test.update(t); gl.renderer.render(test.scene, test.camera); return grab(); },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "motif") {
  const test = createMotifTest();
  (window as any).__film = {
    idea: { number: 0 },
    title: "Parade Motif Baju Lamaran (uji)",
    beats: [],
    duration: test.duration,
    frame(t: number): string {
      test.update(t);
      gl.renderer.render(test.scene, test.camera);
      return grab();
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "pustaka") {
  const test = createPustakaTest();
  (window as any).__film = {
    idea: { number: 0 },
    title: "Pustaka Aset Lamaran — Bangunan + 50 Profesi (uji)",
    beats: [],
    duration: test.duration,
    frame(t: number): string {
      test.update(t);
      gl.renderer.render(test.scene, test.camera);
      return grab();
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "motor") {
  const test = createMotorTest();
  (window as any).__film = {
    idea: { number: 0 },
    title: "Karakter Naik Motor — Latar Rumah (uji)",
    beats: [],
    duration: test.duration,
    frame(t: number): string {
      test.update(t);
      gl.renderer.render(test.scene, test.camera);
      return grab();
    },
    async makeScore() {
      return { rate: 48000, length: 0, channels: 2, duration: 0 };
    },
    scoreChunk(): string {
      return "";
    },
  };
} else if (MODE === "lamaran-kursi") {
  const film = createLamaranKursi();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Kursi Geser di Rumah Calon Mertua",
    beats: KURSI_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-nasi") {
  const film = createLamaranNasi();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Demo Nasi Kotak",
    beats: NASI_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-tahunbaru") {
  const film = createLamaranTahunBaru();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Tahun Baru Roy — Mau Ayah Pulang",
    beats: TB_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-mesinwaktu") {
  const film = createLamaranMesinWaktu();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Roy Menjemput Nadia — Mesin Waktu 30 Detik",
    beats: MW_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-wahanaair") {
  const film = createLamaranWahanaAir();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Roy Buat Wahana Air di Halaman — Tutorial",
    beats: WA_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-becakkereta") {
  const film = createLamaranBecakKereta();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Roy Ubah Becak Tua Jadi Kereta Mini Keliling Komplek — Tutorial",
    beats: BK_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-bussenja" || MODE === "lamaran-bussenja-awal" || MODE === "lamaran-bussenja-duduk") {
  const film = createLamaranBusSenja();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Roy dan Senja di Bus Sekolah — Sinetron Romantis Sedih",
    beats: BS_BEATS,
    duration: MODE === "lamaran-bussenja-awal" ? 23 : MODE === "lamaran-bussenja-duduk" ? 52.6 : film.duration, // duduk: hanya adegan bus/kasur/bangku salah saja
    frame(t: number): string {
      const SEG: [number, number][] = [[0,23],[27.5,41],[53.1,54.5],[63.5,74.7],[89,92.5]];
      let tt = t;
      if (MODE === "lamaran-bussenja-awal" && t >= 14) tt = t + 31.5;
      if (MODE === "lamaran-bussenja-duduk") { let acc = 0; for (const [a,b] of SEG) { if (t < acc + (b-a)) { tt = a + (t-acc); break; } acc += b-a; } }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, tt);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-ditolak" || MODE === "lamaran-ditolak-fix") {
  const film = createLamaranDitolak();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Ditolak Tiga Kali, Ternyata Bukan Aku — Romantis Plot Twist",
    beats: DT_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, tt);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-anakkaya" || MODE === "lamaran-anakkaya-fix") {
  const film = createLamaranAnakKaya();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Anak Orang Kaya Memilih Tinggal — Romantis Plot Twist",
    beats: AK_BEATS,
    duration: MODE === "lamaran-anakkaya-fix" ? 9.3 : film.duration,
    frame(t: number): string {
      const tt = MODE === "lamaran-anakkaya-fix" ? t + 184 : t;
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, tt);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-dikira" || MODE === "lamaran-dikira-fix") {
  const film = createLamaranDikira();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Dikira Anak Orang Kaya, Ternyata Bukan — Mall Mewah",
    beats: DK_BEATS,
    duration: MODE === "lamaran-dikira-fix" ? 50 : film.duration,
    frame(t: number): string {
      // fix segmen salah saja: shot wide mall tertutup kolom/eskalator/pengunjung
      let tt = t;
      if (MODE === "lamaran-dikira-fix") {
        const SEG: [number, number][] = [[0, 5], [26, 31], [38, 43], [52, 57], [77, 82], [103, 108], [118, 123], [134, 139], [142, 147], [152, 157]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, tt);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-fuad") {
  const film = createLamaranFuad();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "FUAD Ep.1 Lima Cewek Keluar dari Kamar Fuad — Komedi Plot Twist",
    beats: FU_BEATS,
    duration: film.duration,
    frame(t: number): string {
      film.update(t);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
  // tunggu foto bukti pos jaga termuat sebelum render dimulai
  (window as any).__ready = false;
  const cekFoto = () => { if (MODE !== "lamaran-fuad" || fuadFotoSiap()) (window as any).__ready = true; else setTimeout(cekFoto, 50); };
  cekFoto();
} else if (MODE === "lamaran-fuad2") {
  const film = createLamaranFuad2();
  const ui = document.createElement("canvas"); ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = { idea: { number: 0 }, title: "FUAD Ep.2 Itu Pacarku — Komedi Kafe", beats: FU2_BEATS, duration: film.duration,
    frame(t: number): string { film.update(t); gl.renderer.render(film.scene, film.camera); film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.drawImage(gl.canvas, 0, 0, W, H); ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1]; },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; }, scoreChunk(): string { return ""; } };
} else if (MODE === "lamaran-fuad3") {
  const film = createLamaranFuad3();
  const ui = document.createElement("canvas"); ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = { idea: { number: 0 }, title: "FUAD Ep.3 Sopir Pengantin Salah Jemput", beats: FU3_BEATS, duration: film.duration,
    frame(t: number): string { film.update(t); gl.renderer.render(film.scene, film.camera); film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.drawImage(gl.canvas, 0, 0, W, H); ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1]; },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; }, scoreChunk(): string { return ""; } };
} else if (MODE === "zoomberani") {
  const film = createZoomBeraniTest();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Uji Zoom Berani Dracin — Roy Laras (Dunia Bloxe)",
    beats: ZOOM_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.9).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else if (MODE === "lamaran-roy") {
  const film = createLamaranRoy();
  const ui = document.createElement("canvas");
  ui.width = W; ui.height = H;
  const overlay = ui.getContext("2d")!;
  (window as any).__film = {
    idea: { number: 0 },
    title: "Roy Anak SMA — Janji Setelah Lulus",
    beats: ROY_BEATS,
    duration: MODE === "lamaran-ditolak-fix" ? 76.21 : film.duration,
    frame(t: number): string {
      // fix tembus/kamera: hanya segmen salah dirender ulang,
      // adegan pas 38,2-48,23 / 59,57-63,01 / 138,68-148 dipakai ulang
      let tt = t;
      if (MODE === "lamaran-ditolak-fix") {
        const SEG: [number, number][] = [[0, 16.52], [25.98, 38.2], [75.56, 78.28], [93.87, 138.68]];
        let acc = 0;
        for (const [a, b] of SEG) { if (t < acc + (b - a)) { tt = a + (t - acc); break; } acc += b - a; }
      }
      film.update(tt);
      gl.renderer.render(film.scene, film.camera);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() { return { rate: 48000, length: 0, channels: 2, duration: 0 }; },
    scoreChunk(): string { return ""; },
  };
} else {
  const spec: FilmSpec = {
    ...DEFAULT_FILM,
    idea,
    hero: { ...DEFAULT_HERO, name: "Dodi", outfit: "seragam", top: "#2e6fd8", bottom: "#26304a", hat: "polisi", hairStyle: 0, hairColor: 0, skin: 1, tool: "senter" },
    friend: { ...DEFAULT_FRIEND, name: "Bu Sari", outfit: "dress", top: "#f0568a", bottom: "#8a2f5e", hairStyle: 26, hairColor: 1, skin: 0, tool: "none" },
    villain: { ...DEFAULT_VILLAIN, name: "Pak RT", outfit: "kemeja", top: "#2e9a6a", bottom: "#4a4f66", hat: "peci", hairStyle: 4, hairColor: 11, skin: 2, tool: "none", glasses: true, mustache: true },
  };
  const film = createFilm(gl.renderer, spec);
  film.setSize(W, H);
  const ui = document.createElement("canvas");
  ui.width = W;
  ui.height = H;
  const overlay = ui.getContext("2d")!;
  let score: AudioBuffer | null = null;
  (window as any).__film = {
    idea: film.idea,
    title: film.idea.title,
    beats: film.beats.map((b) => ({ caption: b.caption, speaker: b.speaker, line: b.line, action: b.action })),
    duration: FILM_SECONDS,
    frame(t: number): string {
      film.render(t);
      film.overlay(overlay, t);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(gl.canvas, 0, 0, W, H);
      ctx.drawImage(ui, 0, 0, W, H);
      return out.toDataURL("image/jpeg", 0.87).split(",")[1];
    },
    async makeScore() {
      score = await renderScore(film.beats, spec.idea);
      return { rate: score.sampleRate, length: score.length, channels: score.numberOfChannels, duration: score.duration };
    },
    scoreChunk(offset: number, count: number): string {
      if (!score) throw new Error("score not rendered yet");
      const n = Math.min(count, score.length - offset);
      const buf = new Float32Array(n * 2);
      const L = score.getChannelData(0);
      const R = score.numberOfChannels > 1 ? score.getChannelData(1) : L;
      for (let i = 0; i < n; i++) {
        buf[i * 2] = L[offset + i];
        buf[i * 2 + 1] = R[offset + i];
      }
      const bytes = new Uint8Array(buf.buffer);
      let s = "";
      for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
      return btoa(s);
    },
  };
}
if (MODE !== "lamaran-fuad") (window as any).__ready = true;
