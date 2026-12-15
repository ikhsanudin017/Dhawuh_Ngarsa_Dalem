import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AVATAR_OPTIONS } from '../../data/avatars';

interface Avatar3DProps {
  avatarId: string;
  isMoving: boolean;
  isSeated?: boolean;
}

export const Avatar3D: React.FC<Avatar3DProps> = ({ avatarId, isMoving, isSeated = false }) => {
  const avatar = AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0];
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const bodyGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (isMoving && !isSeated) {
      const swing = Math.sin(t * 10) * 0.45;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.8;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.8;
      if (bodyGroupRef.current) bodyGroupRef.current.position.y = Math.abs(Math.sin(t * 10)) * 0.08;
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = isSeated ? -1.1 : 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = isSeated ? -1.1 : 0;
      if (leftArmRef.current) leftArmRef.current.rotation.x = isSeated ? -0.6 : 0;
      if (rightArmRef.current) rightArmRef.current.rotation.x = isSeated ? -0.6 : 0;
      if (bodyGroupRef.current) bodyGroupRef.current.position.y = 0;
    }
  });

  return (
    <group ref={bodyGroupRef}>
      {/* Legs / Jarik Batik */}
      {avatar.gender === 'female' ? (
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.34, 0.72, 16]} />
          <meshStandardMaterial color={avatar.bottomColor} />
        </mesh>
      ) : (
        <>
          <mesh ref={leftLegRef} position={[-0.14, 0.32, 0]} castShadow>
            <boxGeometry args={[0.18, 0.56, 0.2]} />
            <meshStandardMaterial color={avatar.bottomColor} />
          </mesh>
          <mesh ref={rightLegRef} position={[0.14, 0.32, 0]} castShadow>
            <boxGeometry args={[0.18, 0.56, 0.2]} />
            <meshStandardMaterial color={avatar.bottomColor} />
          </mesh>
        </>
      )}

      {/* Torso (Surjan / Kebaya / Uniform) */}
      <mesh position={[0, 0.96, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.3, 0.64, 16]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>

      {/* Gold/Accent Sash / Sabuk */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.1, 16]} />
        <meshStandardMaterial color={avatar.accentColor} />
      </mesh>

      {/* Keris at the back for Kejawen male */}
      {avatar.category === 'kejawen' && avatar.gender === 'male' && (
        <mesh position={[0.05, 0.72, 0.29]} rotation={[0, 0, -0.6]} castShadow>
          <boxGeometry args={[0.08, 0.44, 0.06]} />
          <meshStandardMaterial color="#8B5A2B" />
        </mesh>
      )}

      {/* Arms */}
      <mesh ref={leftArmRef} position={[-0.36, 0.95, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.34, 6, 8]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.36, 0.95, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.34, 6, 8]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>

      {/* Chibi Head */}
      <mesh position={[0, 1.56, 0]} castShadow>
        <sphereGeometry args={[0.36, 20, 20]} />
        <meshStandardMaterial color="#F1C29B" />
      </mesh>

      {/* Hair / Back of head */}
      <mesh position={[0, 1.59, 0.04]} castShadow>
        <sphereGeometry args={[0.34, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
        <meshStandardMaterial color="#2C221E" />
      </mesh>

      {/* Eyes (facing -Z forward) */}
      <mesh position={[-0.12, 1.56, -0.32]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1A1A1A" />
      </mesh>
      <mesh position={[0.12, 1.56, -0.32]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1A1A1A" />
      </mesh>

      {/* Headwear variations */}
      {avatar.headwear === 'blangkon' && (
        <group position={[0, 1.76, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.33, 0.36, 0.22, 16]} />
            <meshStandardMaterial color="#6D4C41" />
          </mesh>
          {/* Mondolan blangkon di belakang (+Z) */}
          <mesh position={[0, -0.04, 0.32]} castShadow>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color="#4E342E" />
          </mesh>
        </group>
      )}

      {avatar.headwear === 'prajurit-hat' && (
        <group position={[0, 1.82, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.32, 0.28, 16]} />
            <meshStandardMaterial color="#2C221E" />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.08, 12]} />
            <meshStandardMaterial color="#C8A24A" />
          </mesh>
        </group>
      )}

      {avatar.headwear === 'sanggul' && (
        <group>
          {/* Konde / Sanggul di belakang (+Z) */}
          <mesh position={[0, 1.52, 0.36]} castShadow>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshStandardMaterial color="#1F1714" />
          </mesh>
          {/* Tusuk konde emas */}
          <mesh position={[0, 1.56, 0.38]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
            <meshStandardMaterial color="#C8A24A" />
          </mesh>
        </group>
      )}

      {(avatar.headwear === 'cap-polisi' || avatar.headwear === 'pilot-cap') && (
        <group position={[0, 1.82, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.36, 0.33, 0.18, 16]} />
            <meshStandardMaterial color={avatar.headwear === 'pilot-cap' ? '#1E293B' : '#3A3228'} />
          </mesh>
          <mesh position={[0, -0.07, -0.24]}>
            <boxGeometry args={[0.42, 0.04, 0.24]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        </group>
      )}

      {avatar.headwear === 'helmet-tentara' && (
        <mesh position={[0, 1.74, 0]} castShadow>
          <sphereGeometry args={[0.39, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#2E401C" />
        </mesh>
      )}

      {avatar.headwear === 'caping' && (
        <mesh position={[0, 1.9, 0]} castShadow>
          <coneGeometry args={[0.58, 0.32, 16]} />
          <meshStandardMaterial color="#D4A359" />
        </mesh>
      )}
    </group>
  );
};
