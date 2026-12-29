import * as THREE from "three";

/** A renderer with its own canvas inside `host`; `release` frees the WebGL context. */
export function createRenderer(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 h-full w-full object-contain";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.72; // terang enak ditonton, tidak gelap (aturan user)
  host.prepend(canvas);
  return {
    renderer,
    canvas,
    release() {
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
