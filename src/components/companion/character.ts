// The companion, modelled from primitives: no model file to download.
import * as THREE from "three";

type Vec = [number, number, number];

export interface Pose {
  /** Head turn, in radians. */
  yaw: number;
  pitch: number;
  roll: number;
  /** Iris rotation, in radians. */
  eyeX: number;
  eyeY: number;
  /** 0 open, 1 closed. */
  lids: number;
  brow: number;
  /** 0 closed smile, 1 open smile. */
  grin: number;
  bob: number;
  breathe: number;
  /** 0 hand down, 1 fully raised. */
  wave: number;
}

const SKIN = "#f2bd9c";
const HAIR = ["#4a2f22", "#5e3d2b", "#775039", "#33201a"];
const FRAME = "#1d1a24";
const DENIM = "#6d8cab";
const CREAM = "#e8e0d2";

const soft = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...extra });

function mesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: Vec = [0, 0, 0],
  scale: Vec = [1, 1, 1],
  rotation: Vec = [0, 0, 0],
) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...position);
  m.scale.set(...scale);
  m.rotation.set(...rotation);
  parent.add(m);
  return m;
}

const ball = (r: number, w = 40, h = 30) => new THREE.SphereGeometry(r, w, h);
const curve = (points: Vec[]) => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));

/** A tube whose radius follows `profile(t)`, closed to a point where it returns 0. */
function taper(points: Vec[], radius: number, profile: (t: number) => number, segments = 40, radial = 14) {
  const path = curve(points);
  const geometry = new THREE.TubeGeometry(path, segments, radius, radial, false);
  const position = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const centre = path.getPointAt(i / segments);
    const k = profile(i / segments);
    for (let j = 0; j <= radial; j++) {
      const n = i * (radial + 1) + j;
      v.fromBufferAttribute(position, n).sub(centre).multiplyScalar(k).add(centre);
      position.setXYZ(n, v.x, v.y, v.z);
    }
  }
  geometry.computeVertexNormals();
  return geometry;
}

const lock = (t: number) => Math.sin(Math.PI * (0.12 + t * 0.88)) ** 0.7;
const even = () => 1;

/** Round at the top, narrowing softly to a small chin. */
function headGeometry() {
  const geometry = ball(1, 64, 48);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const low = Math.max(0, -y);
    p.setXYZ(i, x * 0.95 * (1 - 0.3 * low ** 1.7), y * (y < 0 ? 1.07 : 0.98), z * 0.91 * (1 - 0.08 * low ** 2));
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createCharacter() {
  const root = new THREE.Group();
  const skin = soft(SKIN);
  const hair = HAIR.map((c) => soft(c, { roughness: 0.55 }));
  const frame = soft(FRAME, { roughness: 0.3 });
  const denim = soft(DENIM, { roughness: 0.95 });
  const denimDark = soft("#577592", { roughness: 0.95 });
  const cream = soft(CREAM, { roughness: 0.95 });
  const lip = soft("#9b4a46");
  const white = soft("#ffffff", { roughness: 0.25, emissive: "#3a3a3a" });

  /* ---- Body ---- */
  const body = new THREE.Group();
  root.add(body);
  const bust = [[0, -2.75], [1.35, -2.75], [1.38, -2.3], [1.22, -1.75], [0.8, -1.38], [0.42, -1.22], [0, -1.2]];
  const profile = new THREE.SplineCurve(bust.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(48);
  mesh(body, new THREE.LatheGeometry(profile, 48), denim, [0, 0, -0.08], [1.05, 1, 0.72]);
  mesh(body, new THREE.TorusGeometry(0.45, 0.14, 18, 48), cream, [0, -1.34, -0.04], [1.08, 1, 0.95], [Math.PI / 2 - 0.2, 0, 0]);
  mesh(body, ball(0.66), cream, [0, -1.2, -0.5], [1.3, 0.8, 0.7]); // hood
  // Hoodie showing in the V of the open jacket: a front slice of the same bust, widest at the neck.
  const front = new THREE.LatheGeometry(profile, 24, -0.6, 1.2);
  const p = front.attributes.position;
  for (let n = 0; n < p.count; n++) {
    const x = p.getX(n), y = p.getY(n), z = p.getZ(n);
    const r = Math.hypot(x, z);
    const a = Math.atan2(x, z) * THREE.MathUtils.clamp((y + 2.75) / 1.4, 0.3, 1);
    p.setXYZ(n, Math.sin(a) * r, y, Math.cos(a) * r);
  }
  front.computeVertexNormals();
  mesh(body, front, cream, [0, 0, -0.072], [1.06, 1, 0.732]);
  const seam = (side: number) => [[0.56, -1.45], [0.42, -1.75], [0.32, -2.2], [0.26, -2.75]].map(([x, y]): Vec => [side * x, y, y > -1.5 ? 0.45 : y > -1.8 ? 0.74 : 0.87]);
  for (const side of [-1, 1]) {
    mesh(body, taper(seam(side), 0.1, even), denimDark); // jacket edge
    mesh(body, taper([[side * 0.13, -1.5, 0.55], [side * 0.16, -1.82, 0.85], [side * 0.15, -2.15, 0.93]], 0.028, even), soft("#cfc3ae"));
    mesh(body, ball(0.045, 12, 10), soft("#cfc3ae"), [side * 0.15, -2.19, 0.93], [1, 1.6, 1]);
  }
  mesh(body, new THREE.CylinderGeometry(0.27, 0.31, 0.5, 32), skin, [0, -1.05, -0.04]);

  // Mitten hand, only shown while waving
  const hand = new THREE.Group();
  hand.position.set(1.15, -1.75, 0.75);
  hand.visible = false;
  body.add(hand);
  mesh(hand, taper([[0, -0.9, -0.3], [0.1, -0.4, 0], [0.05, 0.05, 0]], 0.26, even), denim);
  mesh(hand, ball(0.25), skin, [0.05, 0.28, 0], [1, 1.15, 0.65]);
  mesh(hand, ball(0.1), skin, [-0.2, 0.22, 0], [1, 1.5, 0.8], [0, 0, 0.6]);

  /* ---- Head ---- */
  const head = new THREE.Group(); // pivots at the top of the neck
  head.position.y = -0.85;
  root.add(head);
  const skull = new THREE.Group();
  skull.position.y = 0.85;
  head.add(skull);
  mesh(skull, headGeometry(), skin);
  for (const side of [-1, 1]) {
    mesh(skull, ball(0.19), skin, [side * 0.95, -0.12, -0.05], [0.6, 1, 0.75]);
  }
  const nose = soft("#eca288");
  mesh(skull, taper([[0, -0.02, 0.83], [0, -0.17, 0.93], [0, -0.3, 0.99]], 0.085, (t) => 0.35 + 0.65 * t), skin);
  mesh(skull, ball(0.105), nose, [0, -0.3, 0.945], [1.05, 0.85, 0.9]);

  /* Eyes: a flattened ball, an iris that rotates over it and a lid cap */
  const iris = soft("#4a2a1a", { roughness: 0.2, emissive: "#120803" });
  const pupil = soft("#140b08", { roughness: 0.2 });
  const glint = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const cap = (r: number, angle: number) => new THREE.SphereGeometry(r, 36, 16, 0, Math.PI * 2, 0, angle).rotateX(Math.PI / 2);
  const eyes = [-1, 1].map((side) => {
    const eye = new THREE.Group();
    eye.position.set(side * 0.35, -0.03, 0.765);
    eye.rotation.y = side * 0.2;
    eye.scale.set(0.9, 0.94, 0.6);
    skull.add(eye);
    mesh(eye, ball(0.215), white);
    const gaze = new THREE.Group();
    eye.add(gaze);
    mesh(gaze, cap(0.2175, 0.6), iris);
    mesh(gaze, cap(0.2195, 0.34), pupil);
    mesh(gaze, ball(0.034, 12, 10), glint, [0.055, 0.062, 0.207], [1, 1, 0.5]);
    mesh(gaze, ball(0.016, 8, 8), glint, [-0.05, -0.045, 0.214], [1, 1, 0.5]);

    const lid = new THREE.Group();
    eye.add(lid);
    mesh(lid, new THREE.SphereGeometry(0.228, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), skin);
    mesh(lid, new THREE.TorusGeometry(0.228, 0.017, 8, 40, Math.PI), pupil, [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
    return { gaze, lid };
  });

  const brows = [-1, 1].map((side) => {
    const brow = new THREE.Group();
    brow.position.set(side * 0.37, 0.31, 0.9);
    skull.add(brow);
    mesh(brow, taper([[-0.19, -0.015, -0.03], [0, 0.045, 0.02], [0.19, -0.015, -0.05]], 0.052, lock), hair[3]);
    return brow;
  });

  const smile = mesh(skull, taper([[-0.17, -0.55, 0.82], [-0.07, -0.585, 0.85], [0.05, -0.59, 0.852], [0.18, -0.535, 0.82]], 0.022, lock), lip);
  const open = new THREE.Group();
  open.position.set(0, -0.54, 0.815);
  open.visible = false;
  skull.add(open);
  const half = new THREE.CircleGeometry(0.15, 32, Math.PI, Math.PI);
  mesh(open, half, new THREE.MeshBasicMaterial({ color: "#5a2224" }), [0, 0, 0.045]);
  mesh(open, new THREE.PlaneGeometry(0.26, 0.04), glint, [0, -0.022, 0.05]);

  const blush = new THREE.MeshBasicMaterial({ color: "#ff7f8f", transparent: true, opacity: 0.28, depthWrite: false });
  for (const side of [-1, 1]) {
    mesh(skull, new THREE.CircleGeometry(0.13, 24), blush, [side * 0.55, -0.34, 0.77], [1, 0.65, 1], [0.28, side * 0.6, 0]);
  }

  /* Glasses */
  const lens = new THREE.MeshStandardMaterial({ color: "#dff6ff", transparent: true, opacity: 0.08, roughness: 0.05, depthWrite: false });
  for (const side of [-1, 1]) {
    const g = new THREE.Group();
    g.position.set(side * 0.385, -0.04, 1.015);
    g.rotation.y = side * 0.14;
    skull.add(g);
    mesh(g, new THREE.TorusGeometry(0.31, 0.022, 16, 64), frame);
    mesh(g, new THREE.CircleGeometry(0.31, 48), lens);
    mesh(skull, taper([[side * 0.69, 0.02, 0.97], [side * 0.93, 0.03, 0.65], [side * 1.01, -0.02, 0.05], [side * 0.97, -0.16, -0.12]], 0.019, even), frame);
  }
  mesh(skull, taper([[-0.085, 0.03, 1.045], [0, 0.09, 1.06], [0.085, 0.03, 1.045]], 0.02, even), frame);

  /* Hair: a cap plus locks swept from one side across the forehead */
  mesh(skull, new THREE.SphereGeometry(1.045, 56, 32, 0, Math.PI * 2, 0, Math.PI * 0.52), hair[0], [0, 0.04, -0.045], [1, 1.02, 0.99], [-0.62, 0, 0]);
  mesh(skull, ball(0.86), hair[3], [0, 0.12, -0.3], [1.12, 1.05, 1]);
  // [radius, root, ..., tip], tone. Pointed tips give the tousled, layered cut.
  const locks: [number, Vec[], number][] = [
    // long fringe swept from the parting toward the viewer's left
    [0.25, [[0.45, 1.0, 0.45], [0.1, 1.15, 0.85], [-0.5, 0.82, 1.04], [-0.94, 0.22, 0.8]], 1],
    [0.2, [[0.42, 0.96, 0.58], [0.05, 0.95, 0.98], [-0.46, 0.6, 1.05], [-0.76, 0.18, 0.95]], 0],
    [0.15, [[0.38, 0.95, 0.68], [0.12, 0.84, 1.0], [-0.18, 0.58, 1.04], [-0.46, 0.3, 1.01]], 2],
    [0.12, [[0.2, 1.0, 0.7], [-0.15, 0.92, 1.02], [-0.55, 0.66, 1.0], [-0.84, 0.54, 0.84]], 2],
    [0.13, [[0.4, 0.98, 0.62], [0.35, 0.78, 0.96], [0.2, 0.6, 1.0], [0.08, 0.44, 0.99]], 0],
    [0.19, [[0.4, 1.02, 0.5], [0.68, 0.92, 0.7], [0.82, 0.62, 0.68], [0.84, 0.28, 0.65]], 1],
    [0.13, [[0.5, 0.95, 0.55], [0.55, 0.75, 0.9], [0.5, 0.6, 0.92], [0.42, 0.46, 0.94]], 3],
    // spiky volume on top
    [0.3, [[0.55, 0.85, 0.15], [0.1, 1.38, 0.3], [-0.5, 1.28, 0.38], [-1.12, 0.92, 0.3]], 0],
    [0.24, [[0.45, 0.95, 0.35], [-0.05, 1.35, 0.6], [-0.6, 1.1, 0.7], [-1.14, 0.55, 0.52]], 1],
    [0.18, [[0.2, 1.1, 0.2], [-0.15, 1.5, 0.25], [-0.5, 1.55, 0.25], [-0.82, 1.5, 0.2]], 2],
    [0.2, [[0.0, 1.05, -0.1], [0.3, 1.42, 0.1], [0.65, 1.38, 0.12], [1.02, 1.12, 0.1]], 1],
    [0.28, [[0.5, 0.85, -0.2], [0.05, 1.35, -0.2], [-0.55, 1.2, -0.15], [-1.18, 0.62, -0.15]], 3],
    [0.24, [[0.1, 1.05, 0.35], [0.65, 1.2, 0.35], [0.98, 0.88, 0.25], [1.2, 0.45, 0.15]], 0],
    [0.14, [[-0.2, 1.15, 0.3], [-0.65, 1.28, 0.05], [-0.98, 1.1, -0.05], [-1.22, 0.98, -0.1]], 2],
    // sides, with wisps over the ears
    [0.22, [[-0.65, 0.88, 0.25], [-1.02, 0.5, 0.3], [-1.05, 0.05, 0.28], [-0.95, -0.36, 0.28]], 3],
    [0.14, [[-0.75, 0.75, 0.45], [-0.96, 0.45, 0.55], [-0.95, 0.15, 0.55], [-0.9, -0.1, 0.52]], 0],
    [0.2, [[0.7, 0.85, 0.2], [1.02, 0.5, 0.22], [1.02, 0.1, 0.2], [0.93, -0.26, 0.24]], 3],
    [0.14, [[-0.85, 0.5, -0.1], [-1.1, 0.2, -0.2], [-1.12, -0.15, -0.3], [-1.16, -0.45, -0.35]], 1],
    [0.14, [[0.85, 0.5, -0.1], [1.1, 0.2, -0.2], [1.08, -0.15, -0.3], [1.14, -0.45, -0.35]], 0],
    // back
    [0.34, [[0.1, 1.1, -0.45], [0.55, 0.55, -0.92], [0.55, -0.1, -0.85], [0.35, -0.6, -0.65]], 3],
    [0.34, [[-0.1, 1.1, -0.45], [-0.6, 0.55, -0.9], [-0.55, -0.1, -0.85], [-0.3, -0.62, -0.65]], 0],
    [0.32, [[0, 1.05, -0.5], [0, 0.55, -1.02], [0.05, -0.05, -0.95], [0, -0.65, -0.68]], 1],
  ];
  // Starts blunt, swells, then narrows to a point.
  const tuft = (t: number) => (t < 0.3 ? 0.6 + 0.4 * Math.sin((t / 0.3) * (Math.PI / 2)) : Math.max(0, 1 - ((t - 0.3) / 0.7) ** 1.6));
  for (const [radius, points, tone] of locks) {
    mesh(skull, taper(points, radius, tuft), hair[tone]);
    // a thin lighter strand riding on each clump breaks up the smooth surface
    const strand = points.map(([x, y, z], i): Vec => (i === 0 ? [x, y, z] : [x * 1.04, y + radius * 0.55, z * 1.05]));
    mesh(skull, taper(strand, radius * 0.3, tuft, 32, 8), hair[(tone + 2) % 4]);
  }

  function pose({ yaw, pitch, roll, eyeX, eyeY, lids, brow, grin, bob, breathe, wave }: Pose) {
    root.position.y = bob;
    head.rotation.set(pitch, yaw, roll);
    body.rotation.y = yaw * 0.18;
    body.scale.set(1 + breathe * 0.008, 1 + breathe * 0.012, 1 + breathe * 0.02);
    for (const eye of eyes) {
      eye.gaze.rotation.set(eyeY, eyeX, 0);
      eye.lid.rotation.x = THREE.MathUtils.lerp(-1.12 + grin * 0.12, Math.PI / 2, lids);
    }
    brows.forEach((b) => (b.position.y = 0.31 + brow * 0.07));
    smile.visible = grin < 0.5;
    open.visible = !smile.visible;
    hand.visible = wave > 0.02;
    hand.position.y = -2.6 + Math.min(1, wave * 1.6) * 1.9;
    hand.rotation.z = -0.15 + Math.sin(wave * 18) * 0.3;
  }

  return { root, pose };
}
