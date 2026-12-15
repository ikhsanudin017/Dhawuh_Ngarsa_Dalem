import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Avatar3D } from './Avatar3D';
import { Vehicle3D } from './Vehicle3D';
import { KeratonWorld } from './KeratonWorld';
import { MATERIAL_CARDS, MaterialCard } from '../../data/materials';
import { VEHICLE_OPTIONS, VehicleType } from '../../data/avatars';

export interface DPadState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

interface PlayerControllerProps {
  avatarId: string;
  vehicle: VehicleType;
  dpadRef: React.MutableRefObject<DPadState>;
  isModalOpen: boolean;
  onTriggerMaterial: (card: MaterialCard) => void;
  onUpdateHudPos: (pos: [number, number, number], rotY: number) => void;
}

const PlayerController: React.FC<PlayerControllerProps> = ({
  avatarId,
  vehicle,
  dpadRef,
  isModalOpen,
  onTriggerMaterial,
  onUpdateHudPos,
}) => {
  const playerRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const keysRef = useRef<Record<string, boolean>>({});
  const [isMoving, setIsMoving] = useState(false);
  const lastTriggeredRef = useRef<number | null>(null);
  const hudTimerRef = useRef(0);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame((_, delta) => {
    if (!playerRef.current) return;
    const dt = Math.min(delta, 0.05);

    const k = keysRef.current;
    const dpad = dpadRef.current;

    let moveForward = 0;
    let turn = 0;

    if (!isModalOpen) {
      if (k['w'] || k['arrowup'] || dpad.up) moveForward += 1;
      if (k['s'] || k['arrowdown'] || dpad.down) moveForward -= 1;
      if (k['a'] || k['arrowleft'] || dpad.left) turn += 1;
      if (k['d'] || k['arrowright'] || dpad.right) turn -= 1;
    }

    const vehicleOpt = VEHICLE_OPTIONS.find((v) => v.id === vehicle) || VEHICLE_OPTIONS[0];
    const baseSpeed = 8.5 * vehicleOpt.speedMultiplier;
    const turnSpeed = 2.4;

    if (turn !== 0) {
      playerRef.current.rotation.y += turn * turnSpeed * dt;
    }

    const movingNow = moveForward !== 0;
    if (movingNow !== isMoving) setIsMoving(movingNow);

    if (moveForward !== 0) {
      const dir = new THREE.Vector3(0, 0, -1).applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        playerRef.current.rotation.y
      );
      playerRef.current.position.addScaledVector(dir, moveForward * baseSpeed * dt);

      // Clamp world boundaries
      playerRef.current.position.x = THREE.MathUtils.clamp(playerRef.current.position.x, -15, 15);
      playerRef.current.position.z = THREE.MathUtils.clamp(playerRef.current.position.z, -94, 48);
    }

    // Smooth third-person follow camera
    const camOffset = new THREE.Vector3(0, 4.8, 7.6).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      playerRef.current.rotation.y
    );
    const desiredCamPos = playerRef.current.position.clone().add(camOffset);
    camera.position.lerp(desiredCamPos, 0.1);
    const lookTarget = playerRef.current.position.clone().add(new THREE.Vector3(0, 1.8, 0));
    camera.lookAt(lookTarget);

    // Check trigger zones for 7 material cards
    if (!isModalOpen) {
      let insideAny: number | null = null;
      for (const card of MATERIAL_CARDS) {
        const triggerX = card.position3D[0] + (card.side === 'left' ? 3.2 : -3.2);
        const triggerZ = card.position3D[2];
        const dx = playerRef.current.position.x - triggerX;
        const dz = playerRef.current.position.z - triggerZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < 1.9) {
          insideAny = card.id;
          if (lastTriggeredRef.current !== card.id) {
            lastTriggeredRef.current = card.id;
            onTriggerMaterial(card);
          }
          break;
        }
      }
      if (insideAny === null) {
        lastTriggeredRef.current = null;
      }
    }

    // Throttle HUD position updates to ~10 fps
    hudTimerRef.current += dt;
    if (hudTimerRef.current > 0.1) {
      hudTimerRef.current = 0;
      onUpdateHudPos(
        [
          playerRef.current.position.x,
          playerRef.current.position.y,
          playerRef.current.position.z,
        ],
        playerRef.current.rotation.y
      );
    }
  });

  const isSeated = vehicle !== 'walk';

  return (
    <group ref={playerRef} position={[0, 0, 34]}>
      <Vehicle3D vehicle={vehicle} />
      <group position={[0, isSeated ? 0.35 : 0, vehicle === 'becak' ? -0.35 : 0]}>
        <Avatar3D avatarId={avatarId} isMoving={isMoving} isSeated={isSeated} />
      </group>
    </group>
  );
};

interface Scene3DProps {
  avatarId: string;
  vehicle: VehicleType;
  visitedPoints: number[];
  dpadRef: React.MutableRefObject<DPadState>;
  isModalOpen: boolean;
  onTriggerMaterial: (card: MaterialCard) => void;
  onUpdateHudPos: (pos: [number, number, number], rotY: number) => void;
}

export const Scene3D: React.FC<Scene3DProps> = ({
  avatarId,
  vehicle,
  visitedPoints,
  dpadRef,
  isModalOpen,
  onTriggerMaterial,
  onUpdateHudPos,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 5, 42], fov: 55 }}
      className="w-full h-full"
    >
      <color attach="background" args={['#EEDCC0']} />
      <fog attach="fog" args={['#EEDCC0', 38, 125]} />
      <ambientLight intensity={0.75} />
      <directionalLight
        position={[24, 38, 22]}
        intensity={1.15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <KeratonWorld visitedPoints={visitedPoints} onSignboardClick={onTriggerMaterial} />
      <PlayerController
        avatarId={avatarId}
        vehicle={vehicle}
        dpadRef={dpadRef}
        isModalOpen={isModalOpen}
        onTriggerMaterial={onTriggerMaterial}
        onUpdateHudPos={onUpdateHudPos}
      />
    </Canvas>
  );
};
