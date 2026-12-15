import React from 'react';
import { VehicleType } from '../../data/avatars';

interface Vehicle3DProps {
  vehicle: VehicleType;
}

export const Vehicle3D: React.FC<Vehicle3DProps> = ({ vehicle }) => {
  if (vehicle === 'walk') return null;

  if (vehicle === 'sepeda') {
    return (
      <group position={[0, 0, 0]}>
        {/* Front & back wheels */}
        <mesh position={[0, 0.35, -0.68]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.32, 0.05, 8, 18]} />
          <meshStandardMaterial color="#1F2937" />
        </mesh>
        <mesh position={[0, 0.35, 0.68]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.32, 0.05, 8, 18]} />
          <meshStandardMaterial color="#1F2937" />
        </mesh>
        {/* Frame */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.1, 0.12, 1.35]} />
          <meshStandardMaterial color="#1E5631" />
        </mesh>
        {/* Handlebar */}
        <mesh position={[0, 0.98, -0.58]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.68, 8]} />
          <meshStandardMaterial color="#D1D5DB" />
        </mesh>
      </group>
    );
  }

  if (vehicle === 'becak') {
    return (
      <group position={[0, 0, 0]}>
        {/* Cabin */}
        <mesh position={[0, 0.62, -0.35]} castShadow>
          <boxGeometry args={[1.15, 0.52, 0.95]} />
          <meshStandardMaterial color="#B45309" />
        </mesh>
        {/* Canopy roof */}
        <mesh position={[0, 1.55, -0.15]} rotation={[0.18, 0, 0]} castShadow>
          <boxGeometry args={[1.2, 0.1, 1.05]} />
          <meshStandardMaterial color="#8B261D" />
        </mesh>
        {/* Wheels */}
        <mesh position={[-0.64, 0.36, -0.35]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.34, 0.05, 8, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0.64, 0.36, -0.35]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.34, 0.05, 8, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, 0.36, 0.85]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.34, 0.05, 8, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>
    );
  }

  if (vehicle === 'motor') {
    return (
      <group position={[0, 0, 0]}>
        {/* Body */}
        <mesh position={[0, 0.56, 0]} castShadow>
          <boxGeometry args={[0.46, 0.42, 1.5]} />
          <meshStandardMaterial color="#991B1B" />
        </mesh>
        {/* Front shield */}
        <mesh position={[0, 0.88, -0.62]} rotation={[-0.25, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.55, 0.16]} />
          <meshStandardMaterial color="#991B1B" />
        </mesh>
        {/* Headlight */}
        <mesh position={[0, 1.02, -0.72]}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.8} />
        </mesh>
        {/* Wheels */}
        <mesh position={[0, 0.32, -0.68]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.16, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, 0.32, 0.68]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.16, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>
    );
  }

  // Mobil
  return (
    <group position={[0, 0, 0]}>
      {/* Lower chassis */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.65, 0.6, 2.7]} />
        <meshStandardMaterial color="#1E3A8A" />
      </mesh>
      {/* Open-top cabin frame so avatar is visible */}
      <mesh position={[0, 1.05, -0.65]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.45, 0.48, 0.08]} />
        <meshStandardMaterial color="#BFDBFE" transparent opacity={0.65} />
      </mesh>
      {/* Headlights */}
      <mesh position={[-0.55, 0.62, -1.36]}>
        <boxGeometry args={[0.26, 0.16, 0.06]} />
        <meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.55, 0.62, -1.36]}>
        <boxGeometry args={[0.26, 0.16, 0.06]} />
        <meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.8} />
      </mesh>
      {/* 4 Wheels */}
      {[
        [-0.86, 0.34, -0.82],
        [0.86, 0.34, -0.82],
        [-0.86, 0.34, 0.82],
        [0.86, 0.34, 0.82],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.22, 16]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      ))}
    </group>
  );
};
