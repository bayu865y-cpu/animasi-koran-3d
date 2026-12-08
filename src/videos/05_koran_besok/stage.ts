// Staging for "Koran Besok"
// Action centred on the newspaper office (THE OKLAHOMA NEWS, x 9.6..14.4):
// the press stands on the sidewalk at x 13.0, clear of the StreetClock at
// x 10.6 and the lamp post at x 15.75. The bank (FIRST NATIONAL BANK,
// x 19.4..25.4) hosts 'korban1' at x 22.4; grandma's porch is neutral
// ground at x 2.0 in front of the grocery. Cars parked far from the
// action (x -20 and 32) so they never block the camera.
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

const PRESS: [number, number, number] = [14.6, 1.0, 6.2];
const NEWS_X = 14.6;
const BANK_X = 22.4;

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];

  K.push(
    {p: [-20.0, 0, 10.2], ry: Math.PI, col: '#2f4f6a'},
    {p: [32.0, 0, 10.2], ry: Math.PI, col: '#a8443a'}
  );

  // Story clock: 06:00 (jam enam pagi) for the whole video.
  const clockHours = 6.0;

  switch (s.name) {
    case 'hook': {
      P.push({
        who: 'paperboy',
        p: [NEWS_X, 0, 7.5],
        ...seq(lf, [[0, 'present', 'surprised'], [45, 'point', 'smug']]),
        gaze: PRESS,
      });
      break;
    }
    case 'tokoh': {
      P.push({
        who: 'paperboy',
        p: [NEWS_X, 0, 7.5],
        ...seq(lf, [[0, 'walk', 'neutral'], [Math.max(0, Math.min(200, W('tokoh', 'melempar'))), 'push', 'happy']]),
        gaze: [11.0, 0.9, 7.7],
      });
      break;
    }
    case 'korban1': {
      P.push({
        who: 'banker',
        p: [BANK_X, 0, 7.5],
        ...seq(lf, [[0, 'think', 'smug'], [Math.max(0, Math.min(200, W('korban1', 'tertawa'))), 'lookSide', 'shock']]),
        gaze: [BANK_X, 1.0, 6.2],
      });
      break;
    }
    case 'korban2': {
      P.push({
        who: 'grandma',
        p: [2.0, 0, 7.5],
        ...seq(lf, [[0, 'present', 'happy'], [Math.max(0, Math.min(200, W('korban2', 'menjemur'))), 'lookSide', 'surprised']]),
        gaze: [2.0, 1.0, 6.4],
      });
      break;
    }
    case 'bukti': {
      P.push({
        who: 'cop',
        p: [NEWS_X, 0, 7.7],
        ...seq(lf, [[0, 'think', 'suspicious'], [60, 'lookSide', 'confused']]),
        gaze: PRESS,
      });
      P.push({
        who: 'paperboy',
        p: [NEWS_X - 0.7, 0, 7.7],
        ...seq(lf, [[0, 'shrug', 'worried'], [55, 'lookSide', 'worried']]),
        gaze: PRESS,
      });
      break;
    }
    case 'selidik': {
      P.push({
        who: 'cop',
        p: [NEWS_X - 0.7, 0, 7.0],
        ...seq(lf, [[0, 'lookSide', 'suspicious'], [50, 'think', 'suspicious']]),
        gaze: PRESS,
      });
      break;
    }
    case 'temu': {
      // W() already returns the LOCAL frame inside the shot; do NOT subtract SHOT_START again.
      const wGlow = Math.max(0, Math.min(200, W('temu', 'menyala')));
      P.push({
        who: 'cop',
        p: [NEWS_X - 0.7, 0, 7.0],
        ...seq(lf, [[0, 'lookSide', 'surprised'], [wGlow + 30, 'point', 'surprised']]),
        gaze: PRESS,
      });
      P.push({
        who: 'paperboy',
        p: [NEWS_X, 0, 7.6],
        ...seq(lf, [[0, 'shrug', 'surprised'], [wGlow + 50, 'point', 'shock']]),
        gaze: PRESS,
      });
      break;
    }
    case 'penjelasan': {
      P.push({
        who: 'cop',
        p: [NEWS_X - 0.4, 0, 7.5],
        ...seq(lf, [[0, 'present', 'surprised'], [60, 'present', 'confused']]),
        gaze: PRESS,
      });
      P.push({
        who: 'paperboy',
        p: [NEWS_X - 0.7, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: PRESS,
      });
      P.push({
        who: 'grandma',
        p: [NEWS_X - 2.0, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: PRESS,
      });
      break;
    }
    case 'end': {
      P.push({
        who: 'paperboy',
        p: [NEWS_X, 0, 7.5],
        ...seq(lf, [[0, 'wink', 'happy'], [50, 'present', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [NEWS_X - 0.7, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: 'cam',
      });
      P.push({
        who: 'grandma',
        p: [NEWS_X - 2.2, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [NEWS_X + 0.6, 0, 7.8],
        act: 'wink',
        expr: 'happy',
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: clockHours,
    nStoryCars: K.length,
  };
}
