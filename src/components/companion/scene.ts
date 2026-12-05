import * as THREE from "three";
import { createCharacter } from "./character";
import type { Mood } from "./events";

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;
const IDLE_AFTER = 3500;

export type CompanionScene = NonNullable<ReturnType<typeof createCompanion>>;

/** Renders the companion into `host`. Returns null when WebGL is unavailable. */
export function createCompanion(host: HTMLElement, onLost: () => void) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  canvas.addEventListener("webglcontextlost", onLost);
  host.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 50);
  camera.position.set(0, -0.2, 11.2);
  camera.lookAt(0, -0.28, 0);

  scene.add(new THREE.HemisphereLight("#fff8ee", "#d9b6b0", 1.9));
  const key = new THREE.DirectionalLight("#fff1e0", 1.5);
  key.position.set(-3, 4, 5);
  const rim = new THREE.DirectionalLight("#ff9ec4", 1.3);
  rim.position.set(4, 1.5, -2);
  const fill = new THREE.DirectionalLight("#ffe3d3", 0.55);
  fill.position.set(1.5, -1.5, 4);
  scene.add(key, rim, fill);

  const character = createCharacter();
  scene.add(character.root);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = { yaw: 0, pitch: 0, eyeX: 0, eyeY: 0, roll: 0, brow: 0, grin: 0 };
  let pointer: { x: number; y: number } | null = null;
  let override: { x: number; y: number; until: number } | null = null;
  let mood: { name: Mood | null; from: number; until: number } = { name: null, from: 0, until: 0 };
  let blinkAt = performance.now() + 1500;
  let active = performance.now();
  let tilt = 0;
  let frame = 0;
  let last = 0;
  let sleeper = 0;

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    wake();
  };

  function render(now: number) {
    frame = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000) || 0.016;
    last = now;

    let tx = 0, ty = 0;
    const focus = override && now < override.until ? override : pointer;
    if (focus && !still.matches) {
      const rect = host.getBoundingClientRect();
      // Smaller characters move less.
      const range = rect.width < 160 ? 0.65 : 1;
      tx = clamp((focus.x - (rect.left + rect.width / 2)) / 700, -1, 1) * range;
      ty = clamp((focus.y - (rect.top + rect.height * 0.4)) / 600, -1, 1) * range;
    }

    const moodOn = now < mood.until ? mood.name : null;
    const progress = moodOn ? (now - mood.from) / (mood.until - mood.from) : 0;
    const goal = {
      yaw: tx * 0.55,
      pitch: ty * 0.3,
      eyeX: tx * 0.34,
      eyeY: ty * 0.24,
      roll: moodOn === "puzzled" ? 0.2 : moodOn === "wave" ? -0.12 : tilt,
      brow: moodOn === "surprised" ? 1.2 : moodOn === "puzzled" ? 0.6 : moodOn === "happy" ? 0.5 : 0,
      grin: moodOn === "happy" || moodOn === "wave" || moodOn === "surprised" ? 1 : 0,
    };
    // Eyes lead, the head trails behind.
    for (const k of Object.keys(state) as (keyof typeof state)[]) {
      const speed = k === "eyeX" || k === "eyeY" ? 14 : k === "yaw" || k === "pitch" ? 4.5 : 9;
      state[k] = still.matches ? goal[k] : damp(state[k], goal[k], speed, dt);
    }

    let lids = 0;
    const since = now - blinkAt;
    if (since > 0 && !still.matches) {
      lids = Math.sin(Math.PI * Math.min(1, since / 160));
      if (since > 160) blinkAt = now + 2200 + Math.random() * 3500;
    }
    const resting = now - active > IDLE_AFTER && !moodOn && since <= 0;
    const hop = moodOn === "happy" && !still.matches ? Math.abs(Math.sin(progress * Math.PI * 2)) * 0.12 * (1 - progress) : 0;

    character.pose({
      ...state,
      lids,
      bob: hop,
      breathe: resting || still.matches ? 0 : Math.sin(now / 650),
      wave: moodOn === "wave" ? Math.sin(Math.PI * progress) : 0,
    });
    renderer.render(scene, camera);

    // At rest the loop stops; a timer wakes it for the next blink.
    clearTimeout(sleeper);
    if (!resting && !still.matches) frame = requestAnimationFrame(render);
    else if (!still.matches) {
      sleeper = window.setTimeout(() => {
        tilt = (Math.random() - 0.5) * 0.12;
        last = 0;
        if (!frame && !document.hidden) frame = requestAnimationFrame(render);
      }, Math.max(100, blinkAt - now));
    } else if (moodOn) sleeper = window.setTimeout(wake, mood.until - now + 20);
  }

  function wake() {
    active = performance.now();
    clearTimeout(sleeper);
    if (!frame && !document.hidden) {
      last = 0;
      frame = requestAnimationFrame(render);
    }
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer = { x: event.clientX, y: event.clientY };
    wake();
  };
  const onTap = (event: PointerEvent) => {
    if (event.pointerType !== "touch") return;
    override = { x: event.clientX, y: event.clientY, until: performance.now() + 1400 };
    wake();
  };
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      clearTimeout(sleeper);
      frame = 0;
    } else wake();
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onTap, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  return {
    lookAt(element: Element, ms = 1500) {
      const rect = element.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      override = { x, y, until: performance.now() + ms };
      wake();
    },
    react(name: Mood, ms = 1200) {
      if (still.matches) return;
      const from = performance.now();
      mood = { name, from, until: from + ms };
      wake();
    },
    destroy() {
      cancelAnimationFrame(frame);
      clearTimeout(sleeper);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onTap);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      });
      canvas.removeEventListener("webglcontextlost", onLost);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
