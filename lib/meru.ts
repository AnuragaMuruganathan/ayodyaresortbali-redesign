/* The tiered meru roof from the Ayodya logo, as a clip-path that widens until it clears the frame.
   Both polygons share the same points, so the tiers stay crisp all the way through. */
const right: [number, number][] = [
  [50.6, 6], [52, 18], [61, 29], [61, 31.5], [55, 31.5], [55, 37], [71, 50], [71, 53],
  [62, 53], [62, 59], [84, 75], [84, 79], [75, 79], [75, 100],
];
const open = right.map(([x, y], i): [number, number] => [+(x + 50).toFixed(1), i ? y : -2]);
const build = (r: [number, number][]) => {
  const l = [...r].reverse().map(([x, y]) => [+(100 - x).toFixed(1), y]);
  return `polygon(${[...r, ...l].map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
};
export const MERU = build(right);
export const OPEN = build(open);
