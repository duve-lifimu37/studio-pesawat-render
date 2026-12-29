import type { Beat } from "../catalog/stories";
import { FILM_SECONDS, SCENE_SECONDS } from "../catalog/stories";
import { seeded } from "../catalog/looks";

/** Synthesises an original 88 second soundtrack that follows the action of every scene. */
export async function renderScore(beats: Beat[], seed: number): Promise<AudioBuffer> {
  const rate = 24000;
  const ctx = new OfflineAudioContext(2, rate * FILM_SECONDS, rate);
  const master = ctx.createDynamicsCompressor();
  master.connect(ctx.destination);
  const r = seeded(seed + 99);

  const noise = ctx.createBuffer(1, rate * 2, rate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = r() * 2 - 1;

  const tone = (freq: number, at: number, dur: number, gain: number, type: OscillatorType = "triangle", attack = 0.02, pan = 0) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const p = ctx.createStereoPanner();
    o.type = type;
    o.frequency.value = freq;
    p.pan.value = pan;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(p).connect(master);
    o.start(at);
    o.stop(at + dur + 0.05);
    return o;
  };
  const hiss = (at: number, dur: number, gain: number, freq: number, q = 1, type: BiquadFilterType = "bandpass") => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + Math.min(0.3, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    s.connect(f).connect(g).connect(master);
    s.start(at);
    s.stop(at + dur + 0.05);
  };
  const kick = (at: number, gain = 0.5) => {
    const o = tone(120, at, 0.22, gain, "sine", 0.005);
    o.frequency.exponentialRampToValueAtTime(45, at + 0.2);
  };
  const root = 196 * Math.pow(2, Math.floor(r() * 5) / 12);
  const hz = (semi: number) => root * Math.pow(2, semi / 12);

  beats.forEach((b, i) => {
    const t0 = i * SCENE_SECONDS;
    const tense = ["accuse", "crime", "chase", "confront", "investigate", "arrest"].includes(b.action);
    const sad = b.action === "sad" || b.action === "apologize";
    const happy = ["praise", "celebrate", "ending"].includes(b.action);
    const chords = tense ? [[0, 3, 7], [-1, 2, 8], [0, 3, 6], [-2, 3, 7]] : sad ? [[0, 3, 7], [-4, 0, 3], [-7, -4, 0], [-5, -1, 2]] : [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]];
    for (let c = 0; c < 4; c++) {
      const at = t0 + c * 2;
      chords[c].forEach((n, k) => tone(hz(n), at, 2.3, 0.045, "sine", 0.5, (k - 1) * 0.5));
      tone(hz(chords[c][0] - 24), at, 1.9, 0.13, "triangle", 0.05);
    }
    const step = b.action === "chase" ? 0.2 : tense ? 0.4 : sad ? 1.0 : 0.5;
    for (let s = 0, n = 0; s < SCENE_SECONDS - 0.05; s += step, n++) {
      const chord = chords[Math.floor(s / 2)];
      const note = chord[(n * (happy ? 2 : 1)) % 3] + (happy || r() > 0.6 ? 12 : 0);
      tone(hz(note), t0 + s, step * 1.6, sad ? 0.07 : 0.05, tense ? "square" : "triangle", 0.01, Math.sin(n) * 0.6);
    }
    if (b.action === "chase" || happy || b.action === "drive" || b.action === "sell") {
      const beat = b.action === "chase" ? 0.4 : 0.5;
      for (let s = 0; s < SCENE_SECONDS; s += beat) {
        kick(t0 + s, b.action === "chase" ? 0.45 : 0.25);
        hiss(t0 + s + beat / 2, 0.07, 0.06, 6000, 1, "highpass");
      }
    }
    if (b.action === "accuse" || b.action === "investigate") for (let s = 0; s < SCENE_SECONDS; s += 1) { kick(t0 + s, 0.3); kick(t0 + s + 0.22, 0.2); }
    if (b.action === "arrest" || (b.action === "drive" && ["mobilPolisi", "ambulans", "pemadam"].includes(b.vehicle)))
      for (let s = 0; s < 6; s += 0.5) tone(s % 1 ? 660 : 880, t0 + s + 0.5, 0.48, 0.045, "sawtooth", 0.05);
    if (b.action === "praise" || b.action === "celebrate") {
      hiss(t0 + 1, 5.5, 0.07, 1500, 0.6);
      for (let s = 0; s < 50; s++) hiss(t0 + 1 + r() * 5.5, 0.04, 0.09, 2500 + r() * 1500, 2);
    }
    if (b.action === "drive" || b.action === "cabin") {
      const air = ["pesawat", "jetTempur", "helikopter"].includes(b.vehicle);
      const sea = b.vehicle.startsWith("kapal") || b.vehicle === "perahu" || b.vehicle === "speedboat";
      if (sea) for (let s = 0; s < 8; s += 2) hiss(t0 + s, 2.2, 0.12, 500, 0.5, "lowpass");
      else hiss(t0, 7.9, air ? 0.16 : 0.08, air ? 700 : 220, 0.7, "lowpass");
      if (b.vehicle === "helikopter") for (let s = 0; s < 8; s += 0.13) hiss(t0 + s, 0.09, 0.16, 180, 1, "lowpass");
      if (b.vehicle.startsWith("kapal")) { tone(98, t0 + 0.2, 1.6, 0.14, "sawtooth", 0.2); tone(123, t0 + 0.2, 1.6, 0.08, "sawtooth", 0.2); }
    }
    if (b.action === "sell") for (let s = 0.6; s < 3; s += 0.45) tone(1760, t0 + s, 0.3, 0.07, "sine", 0.005);
    if (b.action === "repair" || b.action === "work") for (let s = 0.3; s < 7.5; s += 1.047) { tone(2100, t0 + s, 0.12, 0.05, "square", 0.002); hiss(t0 + s, 0.08, 0.1, 3000, 3); }
    if (b.place.mood === 3) { hiss(t0, 7.9, 0.07, 380, 8); tone(hz(1) / 4, t0, 7.8, 0.08, "sawtooth", 2); }
    hiss(t0, 0.5, 0.08, 900, 0.8); // transition whoosh
  });
  return ctx.startRendering();
}
