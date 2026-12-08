// Light story for "Koran Besok": morning (day) for the deliveries and the
// complaints, golden dusk for the midnight stake-out (the engine has no
// night TOD — golden is the darkest outdoor tier), back to day for the
// explanation and the callback morning. Mood peaks at the press lighting
// up by itself ('temu').
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [31.19, 'golden'],
  [43.43, 'day'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** morning mood 0..1 (0 = bright, 1 = deep tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 18.17) return 0.3;
  if (t < 31.19) return 0.45;
  if (t < 43.43) return 0.85;
  if (t < 50.27) return 0.4;
  return 0.25;
};
