// Imperative pieces of the shot: the handgun, SVG flashes and the debris canvas.
export type Track = (
  element: Element,
  frames: Keyframe[],
  start: number,
  duration: number,
  easing?: string,
) => void;

export const createSvg = (parent: Element, tag: string, attributes: Record<string, string | number> = {}) => {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  parent.append(element);
  return element;
};

const gunMarkup = `
<svg viewBox="0 0 360 230" class="h-full w-full overflow-visible drop-shadow-2xl">
  <g data-slide>
    <path fill="#f2f0ec" stroke="#0a0a0a" stroke-width="3" d="M30 52L56 40H330L346 52V92L318 104H40L30 92Z"/>
    <path fill="#0a0a0a" d="M56 32h18v10H56zM318 32h14v10h-14zM96 40h206v7H96zM170 56h96v14h-96z"/>
    <path stroke="#0a0a0a" stroke-width="5" d="M52 58l-8 38M66 58l-8 38M80 58l-8 38M94 58l-8 38"/>
    <path fill="#e10b2a" d="M150 82h168l-10 10H150z"/>
  </g>
  <path fill="#1c1c1c" stroke="#f2f0ec" stroke-width="3" d="M40 104H300L292 124H196C196 160 176 166 140 162L130 150 112 220 46 214 62 134 34 112Z"/>
  <path fill="none" stroke="#f2f0ec" stroke-width="7" d="M138 120C136 142 144 154 160 152"/>
  <path fill="none" stroke="#e10b2a" stroke-width="4" d="M74 142l44 6M70 158l45 6M66 174l46 6M62 190l46 6"/>
</svg>`;

const MUZZLE = { x: 346, y: 70 };
const PIVOT = { x: 90, y: 150 };

/** Brings the handgun in, aimed at the target, and returns where its muzzle ends up. */
export function aimGun(host: HTMLElement, target: { x: number; y: number }, width: number, height: number, track: Track) {
  const fromLeft = target.x > width * 0.45;
  const direction = fromLeft ? 1 : -1; // mirrored when it points left
  const scale = Math.max(0.55, Math.min(1.15, width / 1100));
  const pivot = { x: width * (fromLeft ? 0.14 : 0.86), y: height * 0.8 };
  const angle = Math.atan2(target.y - pivot.y, Math.abs(target.x - pivot.x));
  const reach = { x: (MUZZLE.x - PIVOT.x) * scale, y: (MUZZLE.y - PIVOT.y) * scale };

  host.innerHTML = gunMarkup;
  host.style.transformOrigin = `${PIVOT.x}px ${PIVOT.y}px`;
  const pose = (back = 0, kick = 0, drop = 0) =>
    `translate(${pivot.x - PIVOT.x - direction * back}px, ${pivot.y - PIVOT.y + drop}px) scale(${direction * scale}, ${scale}) rotate(${angle - kick}rad)`;

  track(host, [
    { opacity: 0, transform: pose(220, -0.5, 260) },
    { opacity: 1, transform: pose(-12, 0.04), offset: 0.8 },
    { opacity: 1, transform: pose() },
  ], 180, 340, "cubic-bezier(.2,.9,.3,1)");

  const body = host.querySelector("svg")!;
  track(host.querySelector("[data-slide]")!, [
    { transform: "none" },
    { transform: "translateX(-46px)", offset: 0.3 },
    { transform: "none" },
  ], 600, 170);
  track(body, [
    { translate: "0 0", rotate: "0deg" },
    { translate: "-34px -8px", rotate: "-13deg", offset: 0.25 },
    { translate: "0 0", rotate: "0deg" },
  ], 600, 300, "ease-out");
  track(body, [{ opacity: 1 }, { opacity: 0 }], 900, 220); // leaves once the card breaks

  return {
    x: pivot.x + direction * (reach.x * Math.cos(angle) - reach.y * Math.sin(angle)),
    y: pivot.y + reach.x * Math.sin(angle) + reach.y * Math.cos(angle),
  };
}

/** Hard-edged starburst, used for the muzzle and the impact. */
export function burst(fx: Element, at: { x: number; y: number }, start: number, duration: number, track: Track) {
  const points = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const radius = i % 2 ? 18 : 46 + (i % 4) * 22;
    return `${Math.cos(angle) * radius},${Math.sin(angle) * radius}`;
  }).join(" ");
  const group = createSvg(fx, "g", { transform: `translate(${at.x} ${at.y})` });
  const star = createSvg(group, "polygon", { points, fill: "#fff", stroke: "#e10b2a", "stroke-width": 8 });
  track(star, [
    { opacity: 0, scale: 0.2 },
    { opacity: 1, scale: 1, offset: 0.35 },
    { opacity: 0, scale: 1.4 },
  ], start, duration);
}

/** One-shot debris. Stops itself after 600 ms; the returned function stops it early. */
export function debris(canvas: HTMLCanvasElement, x: number, y: number, count: number) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ratio = Math.min(2, window.devicePixelRatio);
  const { clientWidth: width, clientHeight: height } = canvas;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const bits = Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 250 + Math.random() * 900;
    return {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 150,
      size: 2 + Math.random() * 5,
      color: i % 3 === 0 ? "#e10b2a" : "#f2f0ec",
    };
  });

  const begin = performance.now();
  let frame = 0;
  const draw = (now: number) => {
    const t = Math.max(0, now - begin) / 1000;
    context.clearRect(0, 0, width, height);
    if (t > 0.6) return;
    context.globalAlpha = 1 - t / 0.6;
    for (const bit of bits) {
      const px = x + bit.vx * t * (1 - t * 0.5);
      const py = y + bit.vy * t * (1 - t * 0.5) + 700 * t * t;
      context.strokeStyle = bit.color;
      context.lineWidth = bit.size;
      context.beginPath();
      context.moveTo(px, py);
      context.lineTo(px - bit.vx * 0.012, py - bit.vy * 0.012); // streak as motion blur
      context.stroke();
    }
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
  };
}
