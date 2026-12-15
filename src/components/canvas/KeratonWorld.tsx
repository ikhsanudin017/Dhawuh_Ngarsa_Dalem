import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { MATERIAL_CARDS, MaterialCard } from '../../data/materials';

interface KeratonWorldProps {
  visitedPoints: number[];
  onSignboardClick: (card: MaterialCard) => void;
}

const LampPost: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Base */}
    <mesh position={[0, 0.35, 0]} castShadow>
      <cylinderGeometry args={[0.26, 0.36, 0.7, 8]} />
      <meshStandardMaterial color="#C8A24A" />
    </mesh>
    {/* Green Pole */}
    <mesh position={[0, 2.0, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.14, 2.8, 12]} />
      <meshStandardMaterial color="#1E5631" />
    </mesh>
    {/* Gold Ring */}
    <mesh position={[0, 2.6, 0]}>
      <torusGeometry args={[0.15, 0.04, 8, 14]} />
      <meshStandardMaterial color="#C8A24A" />
    </mesh>
    {/* Lantern */}
    <mesh position={[0, 3.55, 0]}>
      <boxGeometry args={[0.42, 0.56, 0.42]} />
      <meshStandardMaterial color="#FEF3C7" emissive="#F59E0B" emissiveIntensity={0.6} />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 3.96, 0]}>
      <coneGeometry args={[0.42, 0.28, 4]} />
      <meshStandardMaterial color="#C8A24A" />
    </mesh>
  </group>
);

const Tree3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => {
  const { scene } = useGLTF('/models/quaternius-tree.glb');
  const { model, modelScale, offset } = useMemo(() => {
    const model = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const modelScale = 4.6 / Math.max(bounds.max.y - bounds.min.y, .01);
    model.traverse((child) => { if (child instanceof THREE.Mesh) { child.castShadow = true; child.receiveShadow = true; } });
    return { model, modelScale, offset: [-center.x, -bounds.min.y, -center.z] as [number, number, number] };
  }, [scene]);
  return <group position={position} scale={scale}><group scale={modelScale}><primitive object={model} position={offset} /></group></group>;
};

const Gate3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    {[-4.8, 4.8].map((x) => <group key={x} position={[x, 0, 0]}>
      <mesh position={[0, 2.5, 0]} castShadow><boxGeometry args={[1.25, 5, 1.4]} /><meshStandardMaterial color="#f4e9d3" /></mesh>
      <mesh position={[0, 2.4, 0.73]}><boxGeometry args={[1.38, 2.5, .12]} /><meshStandardMaterial color="#b79968" /></mesh>
      <mesh position={[0, 4.5, 0]}><boxGeometry args={[1.55, .3, 1.65]} /><meshStandardMaterial color="#7b352b" /></mesh>
      <mesh position={[0, .5, 0]}><boxGeometry args={[1.5, 1, 1.65]} /><meshStandardMaterial color="#695039" /></mesh>
    </group>)}
    <mesh position={[0, 5.1, 0]} castShadow><boxGeometry args={[11, 1.05, 1.55]} /><meshStandardMaterial color="#eee0c6" /></mesh>
    <mesh position={[0, 5.63, 0]} castShadow><boxGeometry args={[11.7, .25, 1.85]} /><meshStandardMaterial color="#6d2d26" /></mesh>
    <mesh position={[0, 6.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[8.15, 1.85, 4]} /><meshStandardMaterial color="#703128" roughness={.9} /></mesh>
    <mesh position={[0, 5.12, .81]}><boxGeometry args={[6.9, .17, .12]} /><meshStandardMaterial color="#c59a50" metalness={.25} /></mesh>
  </group>
);

const GardenBed: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, .23, 0]} receiveShadow><boxGeometry args={[2.1, .46, 4.8]} /><meshStandardMaterial color="#bfa780" /></mesh>
    <mesh position={[0, .46, 0]}><boxGeometry args={[1.85, .12, 4.55]} /><meshStandardMaterial color="#5a7441" /></mesh>
    {[-1.55, -.5, .5, 1.55].map((z, index) => <group key={z} position={[(index % 2 ? .42 : -.42), 0, z]}>
      <mesh position={[0, .85, 0]}><coneGeometry args={[.45, .85, 7]} /><meshStandardMaterial color={index % 2 ? '#52864d' : '#427646'} flatShading /></mesh>
      <mesh position={[0, 1.2, 0]}><sphereGeometry args={[.16, 7, 6]} /><meshStandardMaterial color={index % 2 ? '#d3ab55' : '#b86351'} /></mesh>
    </group>)}
  </group>
);

const Signboard3D: React.FC<{
  card: MaterialCard;
  visited: boolean;
  onClick: () => void;
}> = ({ card, visited, onClick }) => {
  const beaconRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (beaconRef.current) {
      const s = 1 + Math.sin(state.clock.getElapsedTime() * 3) * 0.08;
      beaconRef.current.scale.set(s, 1, s);
    }
  });

  const rotY = card.side === 'left' ? 0.42 : -0.42;
  const triggerX = card.side === 'left' ? 3.2 : -3.2;

  return (
    <group position={card.position3D}>
      <group rotation={[0, rotY, 0]} onClick={onClick}>
        <mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[.11, .14, 2.4, 8]} /><meshStandardMaterial color="#5D4037" /></mesh>
        {/* Board frame */}
        <mesh position={[0, 2.2, 0]} castShadow>
          <boxGeometry args={[3.45, 1.55, 0.18]} />
          <meshStandardMaterial color={visited ? '#355c45' : '#65452c'} />
        </mesh>
        {/* Inner cream panel */}
        <mesh position={[0, 2.2, 0.08]}>
          <boxGeometry args={[3.2, 1.3, 0.08]} />
          <meshStandardMaterial color="#FAF3DF" />
        </mesh>
        <Html
          position={[0, 2.25, 0.18]}
          center
          distanceFactor={14}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="w-44 text-center px-2 py-1 text-sogan">
            <div className="text-[9px] font-bold uppercase tracking-wider text-marun">
              Titik {card.pointNumber} dari 7 {visited ? '✓' : ''}
            </div>
            <div className="text-xs font-serif font-bold text-keraton leading-tight mt-0.5">
              {card.shortTitle}
            </div>
          </div>
        </Html>
      </group>

      {/* Glowing trigger zone on the main path */}
      <group position={[triggerX, 0.05, 0]}>
        <mesh ref={beaconRef} position={[0, 1.2, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 1.4, 24, 1, true]} />
          <meshStandardMaterial
            color={visited ? '#4ADE80' : '#FDE047'}
            transparent
            opacity={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.15, 1.4, 24]} />
          <meshStandardMaterial
            color={visited ? '#638c6a' : '#d4a352'}
            emissive={visited ? '#638c6a' : '#d4a352'}
            emissiveIntensity={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
};

export const KeratonWorld: React.FC<KeratonWorldProps> = ({ visitedPoints, onSignboardClick }) => {
  const paving = useTexture('/textures/cobblestone-pavement.jpg');
  const walkwayTexture = useMemo(() => {
    const texture = paving.clone();
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 40);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, [paving]);
  return (
    <group>
      {/* Main Sandy Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -15]} receiveShadow>
        <planeGeometry args={[140, 240]} />
        <meshStandardMaterial color="#d7c5a4" roughness={1} />
      </mesh>

      {/* Main Paved Sumbu Filosofi Walkway (from Panggung Krapyak z=58 to Tugu z=-102) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -22]} receiveShadow>
        <planeGeometry args={[6.4, 170]} />
        <meshStandardMaterial map={walkwayTexture} color="#e9d9ba" roughness={1} />
      </mesh>
      {/* Walkway Borders */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.35, 0.02, -22]}>
        <planeGeometry args={[0.35, 170]} />
        <meshStandardMaterial color="#b89662" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.35, 0.02, -22]}>
        <planeGeometry args={[0.35, 170]} />
        <meshStandardMaterial color="#b89662" />
      </mesh>

      {/* A central sandstone line and repeated paving joints lead the eye north. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, .025, -22]}><planeGeometry args={[.075, 170]} /><meshStandardMaterial color="#c49a61" /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.5, .005, -22]}><planeGeometry args={[7.3, 170]} /><meshStandardMaterial color="#839367" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.5, .005, -22]}><planeGeometry args={[7.3, 170]} /><meshStandardMaterial color="#839367" roughness={1} /></mesh>
      <Gate3D position={[0, 0, 18]} scale={.88} />
      <Gate3D position={[0, 0, -26]} />
      <Gate3D position={[0, 0, -88]} scale={.78} />
      {[20, -4, -28, -50, -68].map((z) => <React.Fragment key={z}><GardenBed position={[-7.3, 0, z]} /><GardenBed position={[7.3, 0, z]} /></React.Fragment>)}

      {/* Lamp Posts along Keraton Path */}
      {[30, 18, 6, -6, -18, -30, -42, -54].map((z) => (
        <React.Fragment key={z}>
          <LampPost position={[-4.2, 0, z]} />
          <LampPost position={[4.2, 0, z]} />
        </React.Fragment>
      ))}

      {/* Trees lining the sides */}
      {[28, 14, 0, -14, -28, -42, -56, -72].map((z) => (
        <React.Fragment key={z}>
          <Tree3D position={[-11.5, 0, z]} scale={1.15} />
          <Tree3D position={[11.5, 0, z]} scale={1.15} />
        </React.Fragment>
      ))}

      {/* 7 Material Signboards */}
      {MATERIAL_CARDS.map((card) => (
        <Signboard3D
          key={card.id}
          card={card}
          visited={visitedPoints.includes(card.pointNumber)}
          onClick={() => onSignboardClick(card)}
        />
      ))}

      {/* === LANDMARK 1: PANGGUNG KRAPYAK (Selatan, z = 54) === */}
      <group position={[0, 0, 54]}>
        <mesh position={[0, 3.2, 0]} castShadow>
          <boxGeometry args={[10, 6.4, 8]} />
          <meshStandardMaterial color="#F2E8D5" />
        </mesh>
        <mesh position={[0, 6.7, 0]} castShadow>
          <boxGeometry args={[10.8, 0.7, 8.8]} />
          <meshStandardMaterial color="#C8A24A" />
        </mesh>
        {/* Archway */}
        <mesh position={[0, 1.8, -4.05]}>
          <boxGeometry args={[2.6, 3.6, 0.2]} />
          <meshStandardMaterial color="#3E2723" />
        </mesh>
        <Html position={[0, 8.2, 0]} center distanceFactor={22} zIndexRange={[10, 0]}>
          <div className="px-3 py-1 rounded-full bg-sogan/90 text-krem border border-emas text-xs font-serif font-bold whitespace-nowrap shadow">
            Panggung Krapyak (Selatan)
          </div>
        </Html>
      </group>

      {/* === LANDMARK 2: PENDOPO KERATON YOGYAKARTA (z = -58) === */}
      <group position={[0, 0, -60]}>
        {/* Raised Floor */}
        <mesh position={[0, 0.4, 0]} receiveShadow>
          <boxGeometry args={[18, 0.8, 12]} />
          <meshStandardMaterial color="#D6C7B2" />
        </mesh>
        {/* Pillars (Soko Guru) */}
        {[
          [-7, -4],
          [-2.5, -4],
          [2.5, -4],
          [7, -4],
          [-7, 4],
          [7, 4],
        ].map(([x, z], idx) => (
          <mesh key={idx} position={[x, 3.2, z]} castShadow>
            <cylinderGeometry args={[0.26, 0.3, 5.2, 12]} />
            <meshStandardMaterial color="#1E5631" />
          </mesh>
        ))}
        {/* Joglo Multi-tier Roof */}
        <mesh position={[0, 6.35, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.35, 1, .94]} castShadow>
          <coneGeometry args={[10, 2.6, 4]} />
          <meshStandardMaterial color="#71342c" roughness={.88} />
        </mesh>
        <mesh position={[0, 7.35, 0]} castShadow><boxGeometry args={[18.4, .28, 12.4]} /><meshStandardMaterial color="#c29855" /></mesh>
        <mesh position={[0, 8.2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.25, 1, 1]} castShadow>
          <coneGeometry args={[5.5, 3.2, 4]} />
          <meshStandardMaterial color="#632820" roughness={.85} />
        </mesh>
        <mesh position={[0, 9.4, 0]} castShadow><boxGeometry args={[7.5, .2, 6.3]} /><meshStandardMaterial color="#c59a50" /></mesh>
        <Html position={[0, 11.4, 0]} center distanceFactor={24} zIndexRange={[10, 0]}>
          <div className="px-3 py-1 rounded-full bg-keraton/95 text-krem border border-emas text-xs font-serif font-bold whitespace-nowrap shadow">
            Pendopo Keraton Yogyakarta
          </div>
        </Html>
      </group>

      {/* === LANDMARK 3: ALUN-ALUN & BERINGIN KEMBAR (z = -78) === */}
      <group position={[0, 0, -78]}>
        <Tree3D position={[-7.5, 0, 0]} scale={1.8} />
        <Tree3D position={[7.5, 0, 0]} scale={1.8} />
        <Html position={[0, 6.2, 0]} center distanceFactor={24} zIndexRange={[10, 0]}>
          <div className="px-3 py-1 rounded-full bg-sogan/90 text-emas border border-emas text-xs font-serif font-bold whitespace-nowrap shadow">
            Alun-Alun Yogyakarta (Beringin Kembar)
          </div>
        </Html>
      </group>

      {/* === LANDMARK 4: TUGU YOGYAKARTA / GOLONG GILIG (Utara, z = -98) === */}
      <group position={[0, 0, -98]}>
        {/* Pedestal */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[4.4, 2.0, 4.4]} />
          <meshStandardMaterial color="#FAF3DF" />
        </mesh>
        <mesh position={[0, 2.3, 0]} castShadow>
          <boxGeometry args={[3.2, 0.8, 3.2]} />
          <meshStandardMaterial color="#C8A24A" />
        </mesh>
        {/* Main Column */}
        <mesh position={[0, 6.2, 0]} castShadow>
          <cylinderGeometry args={[0.75, 1.05, 7.2, 16]} />
          <meshStandardMaterial color="#FAF3DF" />
        </mesh>
        {/* Golden Spire */}
        <mesh position={[0, 10.9, 0]} castShadow>
          <coneGeometry args={[0.72, 2.4, 16]} />
          <meshStandardMaterial color="#C8A24A" metalness={0.5} roughness={0.3} />
        </mesh>
        <Html position={[0, 13.0, 0]} center distanceFactor={26} zIndexRange={[10, 0]}>
          <div className="px-3 py-1 rounded-full bg-marun/95 text-krem border border-emas text-xs font-serif font-bold whitespace-nowrap shadow">
            Tugu Yogyakarta (Utara - Titik Akhir Sumbu Filosofi)
          </div>
        </Html>
      </group>
    </group>
  );
};
