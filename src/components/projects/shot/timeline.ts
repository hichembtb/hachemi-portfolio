// The shot sequence: lock, draw, fire, freeze, shatter, develop, and its rewind.
import { aimGun, burst, createSvg, debris, type Track } from "./effects";
import { fracture, resample, type Point, type Shard } from "./fracture";
import { sounds } from "./sound";

const DURATION = 1900;
const REWIND = 750;

export interface ShotElements {
  dim: HTMLElement;
  ghost: HTMLElement;
  stage: HTMLElement;
  shards: HTMLElement;
  fx: SVGSVGElement;
  gun: HTMLElement;
  canvas: HTMLCanvasElement;
  dossier: HTMLElement;
  flyers: HTMLElement;
}

export interface ShotOptions {
  card: HTMLElement;
  /** Pointer position, or null for a keyboard activation. */
  aim: { x: number; y: number } | null;
  touch: boolean;
  /** Multiplies every time: below 1 is quicker. */
  pace: number;
  elements: ShotElements;
  onSettle: () => void;
}

/** The card plus any artwork that breaks out of it. */
function boundsOf(card: HTMLElement) {
  const rects = [card, ...card.querySelectorAll("img")].map((el) => el.getBoundingClientRect());
  const left = Math.min(...rects.map((r) => r.left));
  const top = Math.min(...rects.map((r) => r.top));
  return {
    left,
    top,
    width: Math.max(...rects.map((r) => r.right)) - left,
    height: Math.max(...rects.map((r) => r.bottom)) - top,
  };
}

/** An inert copy that keeps the hover and focus offsets the card has right now. */
function snapshot(card: HTMLElement) {
  const clone = card.cloneNode(true) as HTMLElement;
  const originals = [card, ...card.querySelectorAll<HTMLElement>("*")];
  const copies = [clone, ...clone.querySelectorAll<HTMLElement>("*")];
  copies.forEach((copy, i) => {
    const { translate, rotate, scale } = getComputedStyle(originals[i]);
    Object.assign(copy.style, { translate, rotate, scale, transition: "none" });
    copy.removeAttribute("id");
  });
  clone.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
  clone.style.translate = "none"; // its position already includes the lift
  clone.inert = true;
  return clone;
}

export function playShot({ card, aim, touch, pace, elements, onSettle }: ShotOptions) {
  const { dim, ghost, stage, shards: shardHost, fx, gun, canvas, dossier, flyers } = elements;
  const total = DURATION * pace;
  const animations: Animation[] = [];
  const timers: number[] = [];
  let stopDebris = () => {};
  let settled = false;

  // Every animation spans the whole timeline (delay + duration + endDelay), so
  // skipping is finish() and rewinding is a negative playbackRate, all in sync.
  const track: Track = (element, frames, start, duration, easing = "linear") => {
    animations.push(
      element.animate(frames, {
        delay: start * pace,
        duration: duration * pace,
        endDelay: Math.max(0, total - (start + duration) * pace),
        easing,
        fill: "both",
      }),
    );
  };
  const later = (time: number, run: () => void) => timers.push(window.setTimeout(run, time * pace));

  const width = stage.clientWidth;
  const height = window.innerHeight;
  const rect = card.getBoundingClientRect();
  const bounds = boundsOf(card);
  const template = snapshot(card);

  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
  const target = {
    x: clamp(aim?.x ?? rect.left + rect.width / 2, rect.left + 40, rect.right - 40),
    y: clamp(aim?.y ?? rect.top + rect.height / 2, Math.max(rect.top, 0) + 40, Math.min(rect.bottom, height) - 40),
  };
  const x = target.x - bounds.left;
  const y = target.y - bounds.top;
  const { shards, near, edge } = fracture(bounds.width, bounds.height, x, y, touch ? 4 : 8);

  /* Lock: dim and reticle */
  track(dim, [{ opacity: 0 }, { opacity: 0.88, offset: 0.5 }, { opacity: 1 }], 0, 1300);
  const reticle = createSvg(fx, "g", { transform: `translate(${target.x} ${target.y})`, fill: "none", stroke: "#e10b2a", "stroke-width": 3 });
  const sight = createSvg(reticle, "g");
  createSvg(sight, "circle", { r: 30 });
  createSvg(sight, "path", { d: "M-46 0h28M18 0h28M0-46v28M0 18v28" });
  track(sight, [
    { opacity: 0, scale: 3, rotate: "-90deg" },
    { opacity: 1, scale: 1, rotate: "0deg", offset: 0.35 },
    { opacity: 1, scale: 0.82, rotate: "0deg", offset: 0.9 },
    { opacity: 0, scale: 0.4, rotate: "0deg" },
  ], 0, 680, "ease-out");

  /* The card, pre-cut: it looks whole until impact */
  for (const shard of shards) {
    const piece = document.createElement("div");
    piece.className = "absolute will-change-transform";
    // grown by a fraction of a pixel so no hairline shows before the break
    const outline = shard.points.map(([px, py]) => {
      const d = Math.hypot(px - shard.cx, py - shard.cy) || 1;
      return `${px + ((px - shard.cx) / d) * 0.7}px ${py + ((py - shard.cy) / d) * 0.7}px`;
    });
    Object.assign(piece.style, {
      left: `${bounds.left}px`,
      top: `${bounds.top}px`,
      width: `${bounds.width}px`,
      height: `${bounds.height}px`,
      clipPath: `polygon(${outline.join(",")})`,
      transformOrigin: `${shard.cx}px ${shard.cy}px`,
    });

    const copy = template.cloneNode(true) as HTMLElement;
    copy.inert = true;
    Object.assign(copy.style, {
      position: "absolute",
      margin: "0",
      left: `${rect.left - bounds.left}px`,
      top: `${rect.top - bounds.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    const poster = document.createElement("div");
    poster.className = "absolute inset-0 z-30 bg-signal mix-blend-multiply";
    copy.append(poster);
    piece.append(copy);
    shardHost.append(piece);

    /* Freeze: the card becomes a red poster */
    track(poster, [{ opacity: 0 }, { opacity: 0.92, offset: 0.08 }, { opacity: 0.92, offset: 0.8 }, { opacity: 0.35 }], 680, 420);

    /* Shatter: a slow crawl first, then momentum and gravity */
    const dx = shard.cx - x;
    const dy = shard.cy - y;
    const distance = Math.hypot(dx, dy) || 1;
    const push = (shard.ring ? 0.9 : 1.8) * (touch ? 0.8 : 1);
    const mx = (dx / distance) * (distance * push + 90);
    const my = (dy / distance) * (distance * push + 90);
    const z = shard.ring ? 160 + (distance % 240) : 420 + (distance % 200);
    const axis = `${-dy / distance}, ${dx / distance}, ${(dx % 7) / 14}`;
    const spin = (shard.ring ? 55 : 160) * (dx > 0 ? 1 : -1);
    track(piece, [
      { transform: "translate3d(0,0,0) rotate3d(0,0,1,0deg)", opacity: 1 },
      { transform: `translate3d(${dx * 0.05}px, ${dy * 0.05}px, 12px) rotate3d(${axis}, ${spin * 0.05}deg)`, opacity: 1, offset: 0.22 },
      { transform: `translate3d(${mx * 0.7}px, ${my * 0.7}px, ${z * 0.7}px) rotate3d(${axis}, ${spin * 0.7}deg)`, opacity: 0.9, offset: 0.65 },
      { transform: `translate3d(${mx}px, ${my + 260}px, ${z}px) rotate3d(${axis}, ${spin}deg)`, opacity: 0 },
    ], 720, 900, "cubic-bezier(.25,.1,.35,1)");
  }

  /* Fire: a handgun on pointer devices, a round from the bottom edge on touch */
  let origin = { x: width / 2, y: height + 20 };
  if (!touch) {
    origin = aimGun(gun, target, width, height, track);
    burst(fx, origin, 600, 140, track);
  }
  const length = Math.hypot(target.x - origin.x, target.y - origin.y);
  for (const [color, thickness, lag] of [["#e10b2a", 10, 14], ["#fff", 3, 0]] as const) {
    const tracer = createSvg(fx, "line", {
      x1: origin.x, y1: origin.y, x2: target.x, y2: target.y,
      stroke: color, "stroke-width": thickness, "stroke-linecap": "round",
      "stroke-dasharray": `${length * 0.4} ${length * 3}`,
    });
    track(tracer, [
      { strokeDashoffset: length * 0.4, opacity: 1 },
      { strokeDashoffset: -length, opacity: 1, offset: 0.99 },
      { strokeDashoffset: -length, opacity: 0 },
    ], 610 + lag, 90);
  }

  /* Impact: hole, cracks along the real shard edges, shockwave */
  burst(fx, target, 680, 190, track);
  const hole = createSvg(createSvg(fx, "g", { transform: `translate(${target.x} ${target.y})` }), "polygon", {
    points: "0,-19 6,-8 18,-9 10,1 17,13 3,9 -4,20 -8,7 -20,6 -10,-3 -15,-15 -4,-9",
    fill: "#0a0a0a", stroke: "#fff", "stroke-width": 2,
  });
  track(hole, [
    { opacity: 0, scale: 0 },
    { opacity: 1, scale: 1.6, offset: 0.1 },
    { opacity: 1, scale: 1, offset: 0.7 },
    { opacity: 0, scale: 1 },
  ], 680, 340);

  const cracks: Point[][] = [...edge.map((end, i): Point[] => [[x, y], near[i], end]), [...near, near[0]]];
  for (const crack of cracks) {
    const line = createSvg(fx, "polyline", {
      points: crack.map(([px, py]) => `${px + bounds.left},${py + bounds.top}`).join(" "),
      fill: "none", stroke: "#fff", "stroke-width": 1.5, pathLength: 1, "stroke-dasharray": "1 1",
    });
    track(line, [
      { strokeDashoffset: 1, opacity: 1 },
      { strokeDashoffset: 0, opacity: 1, offset: 0.45 },
      { strokeDashoffset: 0, opacity: 1, offset: 0.8 },
      { strokeDashoffset: 0, opacity: 0 },
    ], 690, 300);
  }

  const ring = createSvg(fx, "circle", { cx: target.x, cy: target.y, r: 40, fill: "none", stroke: "#fff", "stroke-width": 3, "vector-effect": "non-scaling-stroke" });
  (ring as SVGElement).style.transformOrigin = `${target.x}px ${target.y}px`;
  track(ring, [{ opacity: 0, scale: 0.2 }, { opacity: 0.9, scale: 1, offset: 0.1 }, { opacity: 0, scale: touch ? 8 : 14 }], 880, 420, "ease-out");
  if (!touch) {
    const shake = [0, 14, -11, 8, -5, 2, 0].map((v, i) => ({ translate: `${v}px ${i % 2 ? -v * 0.6 : v * 0.4}px` }));
    track(stage, shake, 890, 260);
  }
  track(ghost, [{ opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, offset: 0.2 }, { opacity: 1, scale: 1.04, offset: 0.7 }, { opacity: 0, scale: 1.12 }], 800, 720);

  /* Develop: the dossier rises and shards become its screenshots */
  track(dossier, [{ opacity: 0 }, { opacity: 1 }], 1240, 160);
  const title = dossier.querySelector("[data-shot-title]");
  if (title) track(title, [{ translate: "0 105%" }, { translate: "0 0" }], 1300, 450, "cubic-bezier(.16,1,.3,1)");
  dossier.querySelectorAll("[data-shot-rise]").forEach((block, i) => {
    track(block, [{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], 1380 + Math.min(i, 3) * 70, 300, "ease-out");
  });
  develop(shards.filter((shard) => shard.ring === 1));

  function develop(candidates: Shard[]) {
    const frames = [...dossier.querySelectorAll<HTMLElement>("[data-shot-frame]")];
    const chosen = [...candidates]
      .sort((a, b) => b.points.length - a.points.length)
      .slice(0, frames.length)
      .sort((a, b) => a.cx - b.cx);
    const polygon = (points: Point[]) => `polygon(${points.map(([px, py]) => `${px.toFixed(1)}% ${py.toFixed(1)}%`).join(",")})`;

    frames.forEach((frame, i) => {
      const shard = chosen[i];
      const to = frame.getBoundingClientRect();
      const image = frame.querySelector("img");
      if (!shard || !image || !to.width || to.top > height) return;

      const xs = shard.points.map((p) => p[0]);
      const ys = shard.points.map((p) => p[1]);
      const left = Math.min(...xs);
      const top = Math.min(...ys);
      const w = Math.max(...xs) - left;
      const h = Math.max(...ys) - top;
      const from = resample(shard.points.map(([px, py]): Point => [((px - left) / w) * 100, ((py - top) / h) * 100]), 16);
      // start the rectangle at the point nearest the shard's first one
      const square = resample([[0, 0], [100, 0], [100, 100], [0, 100]], 16);
      const gap = (p: Point) => Math.hypot(p[0] - from[0][0], p[1] - from[0][1]);
      const first = square.reduce((best, p, n) => (gap(p) < gap(square[best]) ? n : best), 0);

      const flyer = document.createElement("div");
      flyer.className = "absolute origin-top-left overflow-hidden bg-paper";
      Object.assign(flyer.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
      const copy = image.cloneNode() as HTMLImageElement;
      copy.loading = "eager";
      flyer.append(copy);
      flyers.append(flyer);

      track(flyer, [
        { opacity: 0, clipPath: polygon(from), transform: `translate(${bounds.left + left - to.left}px, ${bounds.top + top - to.top}px) scale(${w / to.width}, ${h / to.height})` },
        { opacity: 1, offset: 0.15 },
        { opacity: 1, clipPath: polygon([...square.slice(first), ...square.slice(0, first)]), transform: "none" },
      ], 1180 + i * 60, 560, "cubic-bezier(.7,0,.2,1)");
      track(frame, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 0, 1740 + i * 60);
    });
  }

  card.style.visibility = "hidden";
  sounds.lock();
  later(600, sounds.fire);
  later(680, () => (stopDebris = debris(canvas, target.x, target.y, touch ? 28 : 60)));
  later(900, sounds.shatter);

  const showEffects = (visible: boolean) => {
    stage.style.display = flyers.style.display = visible ? "" : "none";
  };

  const stopTimers = () => {
    timers.forEach(clearTimeout);
    stopDebris();
  };

  /** Jump to the resting state: dossier readable, effects out of the way. */
  const settle = () => {
    if (settled) return;
    settled = true;
    stopTimers();
    animations.forEach((animation) => animation.finish());
    showEffects(false); // kept for the rewind
    onSettle();
  };

  Promise.all(animations.map((animation) => animation.finished)).then(settle, () => {});

  return {
    settle,
    /** Plays everything backwards. Resolves false if the card has moved since. */
    async rewind() {
      settle();
      const now = card.getBoundingClientRect();
      const moved = Math.abs(now.left - rect.left) > 24 || Math.abs(now.top - rect.top) > 24 || Math.abs(now.width - rect.width) > 2;
      if (moved) return false;

      dossier.scrollTop = 0;
      showEffects(true);
      sounds.rewind();
      animations.forEach((animation) => {
        animation.playbackRate = -total / REWIND;
        animation.play();
      });
      // The timeout covers a hidden tab, where animations may never finish.
      await Promise.race([
        Promise.all(animations.map((animation) => animation.finished)).catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, REWIND + 300)),
      ]);
      return true;
    },
    destroy() {
      settled = true;
      stopTimers();
      animations.forEach((animation) => animation.cancel());
      shardHost.replaceChildren();
      fx.replaceChildren();
      flyers.replaceChildren();
      gun.replaceChildren();
      showEffects(true);
      card.style.visibility = "";
    },
  };
}
