// Set & hero props for "Koran Besok"
// NEW props (kit additions, same flat-toon style): PressProp (old printing
// press in front of THE OKLAHOMA NEWS — flywheel spins and the body glows
// in 'temu' when it prints by itself, a fresh sheet slides out of the
// output slot and stays out in 'penjelasan' / 'end'), NewspaperProp (folded
// newspaper with headline lines on the output tray + a bundle of papers
// by the door). Staged at x 13.0 (press) in front of the NEWS unit
// (x 9.6..14.4), clear of the StreetClock at x 10.6 and the lamp at x 15.75.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const PressProp: React.FC<{f: number; shotName: string}> = ({f, shotName}) => {
  const sh = shotAt(f);
  const lf = sh.lf;
  const printing = shotName === 'temu';
  const cooling = shotName === 'penjelasan' || shotName === 'end';
  const glow = printing ? 0.35 + 0.25 * Math.sin(f * 0.3) : cooling ? 0.15 : 0;
  const spin = printing ? lf * 0.15 : cooling ? lf * 0.02 : 0;
  const out = printing ? Math.min(1, lf / 90) : cooling ? 1 : 0;

  return (
    <group position={[14.6, 0, 6.2]} name="press_tua_0500">
      {/* iron body */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.1, 0.8]} />
        <meshStandardMaterial color="#3a3a44" roughness={0.5} metalness={0.3} emissive="#f2b234" emissiveIntensity={glow} />
      </mesh>
      {/* base plinth */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.16, 1.0]} />
        <meshStandardMaterial color="#241726" roughness={0.7} />
      </mesh>
      {/* top roller */}
      <mesh position={[0, 1.22, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.16, 1.5, 20]} />
        <meshStandardMaterial color="#6b5240" roughness={0.45} metalness={0.4} />
      </mesh>
      {/* flywheel on the front face (spins while printing) */}
      <group position={[0.55, 0.62, 0.46]} rotation={[0, 0, spin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.08, 24]} />
          <meshStandardMaterial color="#2b2a33" roughness={0.45} metalness={0.5} />
        </mesh>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.05]} rotation={[0, 0, a]} castShadow>
            <boxGeometry args={[0.3, 0.05, 0.02]} />
            <meshStandardMaterial color="#8a5a32" roughness={0.55} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.06]} castShadow>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color="#f2b234" metalness={0.4} roughness={0.35} />
        </mesh>
      </group>
      {/* feed tray with blank paper */}
      <mesh position={[-0.35, 1.18, -0.1]} rotation={[-0.35, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.02, 0.6]} />
        <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
      </mesh>
      {/* fresh sheet sliding out of the output slot */}
      <group position={[0, 0.98, 0.42 + out * 0.3]}>
        <mesh rotation={[-Math.PI / 2 + 0.12, 0, 0]} castShadow>
          <planeGeometry args={[0.36, 0.5]} />
          <meshStandardMaterial color="#fbf3e0" side={THREE.DoubleSide} roughness={0.6} />
        </mesh>
        {/* headline lines on the fresh sheet */}
        {[0.14, 0.07, 0.0].map((dy, i) => (
          <mesh key={i} position={[0, 0.01, dy]} rotation={[-Math.PI / 2 + 0.12, 0, 0]}>
            <planeGeometry args={[0.26 - i * 0.04, 0.02]} />
            <meshStandardMaterial color="#241726" side={THREE.DoubleSide} roughness={0.6} />
          </mesh>
        ))}
      </group>
      {/* small "NEWS" plate on the body */}
      <mesh position={[0, 0.55, 0.41]} castShadow>
        <boxGeometry args={[0.7, 0.18, 0.02]} />
        <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
      </mesh>
    </group>
  );
};

const NewspaperProp: React.FC = () => (
  <group position={[14.6, 0, 6.55]} name="koran_0500">
    {/* folded newspaper lying on the output tray, headline side up */}
    <mesh position={[0, 1.06, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.34, 0.03, 0.48]} />
      <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
    </mesh>
    {[0.14, 0.07, 0.0, -0.07].map((dz, i) => (
      <mesh key={i} position={[0, 1.078, dz]} castShadow>
        <boxGeometry args={[0.26 - (i % 2) * 0.06, 0.005, 0.025]} />
        <meshStandardMaterial color="#241726" roughness={0.6} />
      </mesh>
    ))}
    {/* bundle of papers by the door for the morning round */}
    <group position={[-1.8, 0, 0.05]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.06 + i * 0.035, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 0.03, 0.55]} />
          <meshStandardMaterial color={i === 2 ? '#f2e3c0' : '#fbf3e0'} roughness={0.65} />
        </mesh>
      ))}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.1, 0.04]} />
        <meshStandardMaterial color="#b2391f" roughness={0.6} />
      </mesh>
    </group>
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sh = shotAt(f);
  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      <PressProp f={f} shotName={sh.name} />
      <NewspaperProp />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
