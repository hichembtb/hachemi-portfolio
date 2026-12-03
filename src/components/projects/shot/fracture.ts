export type Point = [number, number];

export interface Shard {
  points: Point[];
  /** 0 touches the impact point, 1 reaches the edge. */
  ring: 0 | 1;
  cx: number;
  cy: number;
}

// Small deterministic jitter, so a given click point always breaks the same way.
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const TURN = Math.PI * 2;
const normalize = (angle: number) => ((angle % TURN) + TURN) % TURN;

/** Radial fracture of a width × height rectangle around (x, y): two shards per ray. */
export function fracture(width: number, height: number, x: number, y: number, rays: number) {
  const random = seeded(Math.abs(Math.round(x * 31 + y * 17)) + 1);
  const angles = Array.from({ length: rays }, (_, i) => ((i + 0.15 + random() * 0.7) / rays) * TURN);

  const edge = angles.map((angle): Point => {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const length = Math.min(dx > 0 ? (width - x) / dx : -x / dx, dy > 0 ? (height - y) / dy : -y / dy);
    return [x + dx * length, y + dy * length];
  });
  const near = edge.map(([ex, ey]): Point => {
    const radius = Math.min(width, height) * (0.16 + random() * 0.14);
    const k = Math.min(0.55, radius / Math.hypot(ex - x, ey - y));
    return [x + (ex - x) * k, y + (ey - y) * k];
  });
  const corners = ([[0, 0], [width, 0], [width, height], [0, height]] as Point[]).map((point) => ({
    point,
    angle: Math.atan2(point[1] - y, point[0] - x),
  }));

  const shard = (ring: 0 | 1, points: Point[]): Shard => ({
    ring,
    points,
    cx: points.reduce((sum, p) => sum + p[0], 0) / points.length,
    cy: points.reduce((sum, p) => sum + p[1], 0) / points.length,
  });

  const shards = angles.flatMap((angle, i) => {
    const j = (i + 1) % rays;
    const span = normalize(angles[j] - angle);
    const between = corners
      .map((corner) => ({ point: corner.point, offset: normalize(corner.angle - angle) }))
      .filter((corner) => corner.offset < span)
      .sort((a, b) => a.offset - b.offset)
      .map((corner) => corner.point);

    return [
      shard(0, [[x, y], near[i], near[j]]),
      shard(1, [near[i], edge[i], ...between, edge[j], near[j]]),
    ];
  });

  return { shards, near, edge };
}

/** Exactly `count` points walking a polygon's outline, so two outlines can morph. */
export function resample(points: Point[], count: number): Point[] {
  const sides = points.map((from, i) => {
    const to = points[(i + 1) % points.length];
    return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) };
  });
  const total = sides.reduce((sum, side) => sum + side.length, 0);

  return Array.from({ length: count }, (_, k): Point => {
    let distance = (k / count) * total;
    let i = 0;
    while (i < sides.length - 1 && distance > sides[i].length) distance -= sides[i++].length;
    const { from, to, length } = sides[i];
    const t = length ? distance / length : 0;
    return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
  });
}
