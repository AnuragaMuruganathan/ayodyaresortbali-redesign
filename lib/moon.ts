/* Moon phase for a night in Bali (UTC+8), from the main terms of the lunar theory in Meeus,
   Astronomical Algorithms, ch. 48. Elongation runs 0 new, 90 first quarter, 180 full, 270 last quarter. */
const R = Math.PI / 180;
const elongation = (ms: number) => {
  const T = (ms / 86400000 + 2440587.5 - 2451545) / 36525;
  const D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, A = 134.9633964 + 477198.8675055 * T;
  const e = D + 6.289 * Math.sin(A * R) - 2.1 * Math.sin(M * R) + 1.274 * Math.sin((2 * D - A) * R)
    + .658 * Math.sin(2 * D * R) + .214 * Math.sin(2 * A * R) + .11 * Math.sin(D * R);
  return ((e % 360) + 360) % 360;
};

export const FRAMES = 30;
export function moon(day: string) {
  const start = Date.parse(`${day}T00:00:00+08:00`);
  const a = elongation(start), b = elongation(start + 86400000), e = elongation(start + 22 * 3600000);
  return {
    frame: Math.round((e / 360) * FRAMES) % FRAMES,
    lit: (1 - Math.cos(e * R)) / 2,
    event: a < 180 && b >= 180 ? "Full moon" : a > b ? "New moon" : "",
  };
}
