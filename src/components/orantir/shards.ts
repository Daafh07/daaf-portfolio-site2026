// How the dark page breaks: spokes run out from the point of impact, two uneven rings cross them, and
// the pieces in between are the shards. All coordinates are percentages of the screen, so the
// same break fits a phone and a desktop. The numbers are "random" but always the same, so the server
// and the browser draw the same shards.

type Point = [number, number];
export type Shard = {
  /** The box around the shard, in % of the screen. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** The outline inside that box, in % of the box. */
  outline: string;
  /** Which way it flies (a direction of length 1), how fast, how it turns, and how long it hangs on. */
  dx: number;
  dy: number;
  speed: number;
  spin: number;
  tiltX: number;
  tiltY: number;
  wait: number;
};

/** Where the D hits, in % of the screen. */
export const IMPACT: Point = [50, 50];
const SPOKES = 10;
const RINGS = [0, 13, 38, 120]; // how far the rings lie from the impact; the last one is off the screen

// A fixed pseudo-random number between 0 and 1 for every place it is asked for.
const random = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const round = (value: number) => Math.round(value * 100) / 100;

// The corner where a spoke and a ring meet, pushed about a little.
const corner = (spoke: number, ring: number): Point => {
  if (ring === 0) return IMPACT;
  const s = spoke % SPOKES;
  const last = ring === RINGS.length - 1;
  const angle = ((s + (random(s + ring * 17) - 0.5) * (last ? 0.3 : 0.62)) / SPOKES) * Math.PI * 2;
  const radius = RINGS[ring] * (last ? 1 : 0.72 + random(s * 3 + ring * 31) * 0.62);
  return [IMPACT[0] + Math.cos(angle) * radius, IMPACT[1] + Math.sin(angle) * radius];
};

// Cuts off what sticks out of the screen, one edge after the other (Sutherland-Hodgman).
function clip(points: Point[]): Point[] {
  const edges: { axis: 0 | 1; at: number; keep: 1 | -1 }[] = [
    { axis: 0, at: 0, keep: 1 },
    { axis: 0, at: 100, keep: -1 },
    { axis: 1, at: 0, keep: 1 },
    { axis: 1, at: 100, keep: -1 },
  ];
  return edges.reduce<Point[]>((polygon, { axis, at, keep }) => {
    const inside = (point: Point) => (point[axis] - at) * keep >= 0;
    return polygon.flatMap((point, i) => {
      const previous = polygon[(i + polygon.length - 1) % polygon.length];
      const t = (at - previous[axis]) / (point[axis] - previous[axis]);
      const crossing: Point = [previous[0] + (point[0] - previous[0]) * t, previous[1] + (point[1] - previous[1]) * t];
      if (inside(point)) return inside(previous) ? [point] : [crossing, point];
      return inside(previous) ? [crossing] : [];
    });
  }, points);
}

function toShard(points: Point[], ring: number, seed: number): Shard {
  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  const [width, height] = [Math.max(...xs) - left, Math.max(...ys) - top];
  const x = xs.reduce((sum, value) => sum + value, 0) / xs.length - IMPACT[0];
  const y = ys.reduce((sum, value) => sum + value, 0) / ys.length - IMPACT[1];
  const length = Math.hypot(x, y) || 1;
  return {
    left: round(left),
    top: round(top),
    width: round(width),
    height: round(height),
    outline: points.map(([px, py]) => `${round(((px - left) / width) * 100)},${round(((py - top) / height) * 100)}`).join(" "),
    dx: round(x / length),
    dy: round(y / length),
    speed: round(0.75 + random(seed + 5) * 0.6),
    spin: round((random(seed + 11) - 0.5) * 90),
    tiltX: round((random(seed + 23) - 0.5) * 150),
    tiltY: round((random(seed + 37) - 0.5) * 150),
    wait: round((ring - 1) * 0.14 + random(seed + 41) * 0.12),
  };
}

export const SHARDS: Shard[] = [1, 2, 3].flatMap((ring) =>
  Array.from({ length: SPOKES }, (_, spoke) => {
    const inner = ring === 1 ? [corner(0, 0)] : [corner(spoke, ring - 1), corner(spoke + 1, ring - 1)];
    const points = clip([...inner, corner(spoke + 1, ring), corner(spoke, ring)]);
    return points.length > 2 ? [toShard(points, ring, ring * 50 + spoke)] : [];
  }).flat(),
);
