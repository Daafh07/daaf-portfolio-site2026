// The stretches of line between the drawings: from where one drawing ends to where the next begins.
export type Point = { x: number; y: number };
export type Box = { left: number; top: number; right: number; bottom: number };

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * A smooth line through all points, written as the curves an svg path knows. It is a Catmull-Rom curve that
 * takes the distance between the points into account (centripetal): without that, a short step next to a long
 * one makes the line overshoot and fold into a little hook.
 */
export function through(points: Point[]) {
  const n = (value: number) => value.toFixed(1);
  const step = (a: Point, b: Point) => Math.max(0.01, Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)));
  let d = `M${n(points[0].x)} ${n(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i];
    const to = points[i + 1];
    const before = points[i - 1] ?? from;
    const after = points[i + 2] ?? to;
    const [s0, s1, s2] = [step(before, from), step(from, to), step(to, after)];
    const lean = (axis: "x" | "y") => {
      const first = before === from ? from[axis] + (to[axis] - from[axis]) / 3
        : (s0 * s0 * to[axis] - s1 * s1 * before[axis] + (2 * s0 * s0 + 3 * s0 * s1 + s1 * s1) * from[axis]) / (3 * s0 * (s0 + s1));
      const second = after === to ? to[axis] - (to[axis] - from[axis]) / 3
        : (s2 * s2 * from[axis] - s1 * s1 * after[axis] + (2 * s2 * s2 + 3 * s2 * s1 + s1 * s1) * to[axis]) / (3 * s2 * (s2 + s1));
      return [first, second];
    };
    const [x1, x2] = lean("x");
    const [y1, y2] = lean("y");
    d += `C${n(x1)} ${n(y1)} ${n(x2)} ${n(y2)} ${n(to.x)} ${n(to.y)}`;
  }
  return d;
}

/** A little loop, as if the pen had a moment to spare. `way` is 1 when the line runs to the right, -1 to the left. */
export function loop(center: Point, radius: number, way: 1 | -1): Point[] {
  // Once round from the bottom and a bit further, slightly wider than high, like the loops in the drawings.
  const turn = Array.from({ length: 9 }, (_, i) => {
    const angle = Math.PI / 2 - (i / 8) * Math.PI * 2;
    return { x: center.x + way * Math.cos(angle) * radius * 1.08 + way * (i - 4) * radius * 0.07, y: center.y + Math.sin(angle) * radius };
  });
  return [{ x: center.x - way * radius * 1.9, y: center.y + radius * 0.72 }, ...turn, { x: center.x + way * radius * 2.1, y: center.y + radius * 0.7 }];
}

/** The two ends of a stretch, each with the point it runs through so that it joins the drawing without a kink. */
export type Ends = { from: Point; out: Point; into: Point; to: Point };

/**
 * Wide screens: down along the drawing, across in the space between two stops, and down to the next one.
 * `space` is that empty strip.
 */
export function across({ from, out, into, to }: Ends, exit: number, entry: number, space: { top: number; bottom: number }, withLoop: boolean) {
  const way = entry > exit ? 1 : -1;
  const middle = (space.top + space.bottom) / 2;
  const radius = Math.min(26, (space.bottom - space.top) / 5);
  return through([
    from,
    out,
    { x: exit, y: mix(out.y, space.top, 0.6) },
    { x: mix(exit, entry, 0.12), y: middle - radius * 0.6 },
    ...(withLoop && Math.abs(entry - exit) > 230 ? loop({ x: mix(exit, entry, 0.5), y: middle }, radius, way) : [{ x: mix(exit, entry, 0.5), y: middle }]),
    { x: mix(exit, entry, 0.88), y: middle + radius * 0.9 },
    { x: entry, y: mix(space.bottom, into.y, 0.5) },
    into,
    to,
  ]);
}

/** Phones: down the edge of the screen, past the text, and across just above the next drawing. */
export function along({ from, out, into, to }: Ends, exit: number, entry: number, space: { top: number; bottom: number }) {
  const middle = (space.top + space.bottom) / 2;
  const sway = exit < 100 ? 3 : -3; // back towards the middle, so the curve stays on the screen
  const crossing = Math.abs(entry - exit) > 40;
  return through([
    from,
    out,
    { x: exit, y: out.y + 30 },
    { x: exit + sway, y: mix(out.y + 30, space.top, 0.5) },
    { x: exit + sway, y: space.top - 14 },
    ...(crossing ? [{ x: mix(exit, entry, 0.5), y: middle }] : []),
    { x: entry + (entry < 100 ? 4 : -4), y: space.bottom + 10 },
    ...(into.y > space.bottom + 90 ? [{ x: entry + 2, y: mix(space.bottom, into.y, 0.6) }] : []),
    into,
    to,
  ]);
}
