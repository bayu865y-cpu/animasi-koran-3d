// Continuous camera takes for "Koran Besok"
// Framing follows the measured 04_roti_jam_lima numbers: a 3-person MS at
// fov 55 keeps the camera at z <= ~17.5 (clear of the far awnings at
// z >= 20.75); a 4-person MS at fov 55 + a tight group does the same.
// Prop inserts are single-subject CU on the prop at az 25 so no face is
// cropped (no CROP) and no head comes within 0.5 m of the camera.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  koran: [[14.6, 1.06, 6.55], 0.3],
  press_tua: [[14.6, 1.0, 6.2], [1.7, 1.5, 0.9]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'hook opening on the paperboy with tomorrow\'s paper — CU insert on the paper at "besok"',
    keys: [
      K(R.hook, 'paperboy', 'MCU', 14, 7, 42, {push: 1.06, settle: [0.04, 0.4]}),
      K(T('hook', 'besok'), 'prop:koran', 'CU', 25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'tokoh',
    why: 'paperboy throws the papers on his morning round',
    keys: [
      K(R.tokoh, ['paperboy', 'prop:koran'], 'MS', 18, 9, 48, {push: 1.05}),
      K(T('tokoh', 'melempar'), 'paperboy', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'korban1',
    why: 'banker reads "Bank tutup besok" and laughs — then the bank really closes',
    keys: [
      K(R.korban1, 'banker', 'MS', -14, 8, 44, {push: 1.06}),
      K(T('korban1', 'tertawa'), 'banker', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'korban2',
    why: 'grandma reads "Hujan deras besok siang" while hanging the laundry',
    keys: [
      K(R.korban2, 'grandma', 'MS', -16, 8, 44, {push: 1.06}),
      K(T('korban2', 'menjemur'), 'grandma', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'bukti',
    why: 'cop examines the paper: dated tomorrow, ink still wet — CU insert on the paper at "basah"',
    keys: [
      K(R.bukti, ['cop', 'paperboy'], 'MS', 16, 9, 44, {push: 1.06}),
      K(T('bukti', 'basah,'), 'prop:koran', 'CU', 25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'selidik',
    why: 'cop stakes out the print shop at midnight waiting for the printer',
    keys: [
      K(R.selidik, ['cop', 'prop:press_tua'], 'MS', -20, 8, 48, {push: 1.06}),
      K(T('selidik', 'menunggu'), 'cop', 'MCU', -8, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'temu',
    why: 'at midnight the old press lights up by itself — CU insert on the press at "menyala"',
    keys: [
      K(R.temu, ['cop', 'paperboy'], 'MS', 14, 8, 44, {push: 1.05}),
      K(T('temu', 'menyala'), 'prop:press_tua', 'CU', -25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'the press prints news that WILL happen — CU insert on the paper at the second "terjadi"',
    keys: [
      K(R.penjelasan, ['cop', 'paperboy', 'grandma'], 'MS', -20, 8, 55, {push: 1.06}),
      K(T('penjelasan', 'terjadi', 2), 'prop:koran', 'CU', 25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'end',
    why: 'next morning everyone reads the paper before leaving the house — fov 55 + tight group keeps the camera out of the far cars',
    keys: [
      K(R.end, ['paperboy', 'banker', 'grandma', 'cop'], 'MS', -26, 9, 55, {push: 1.05}),
      K(T('end', 'membacanya'), 'paperboy', 'MCU', 6, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 2.17, a: 0.012, z: 0.012},
  {t: 38.97, a: 0.014, z: 0.014},
  {t: 47.91, a: 0.01, z: 0.01},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
