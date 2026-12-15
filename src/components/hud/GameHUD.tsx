import React from 'react';
import {
  Home,
  BookOpen,
  Car,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Navigation,
  ClipboardList,
} from 'lucide-react';
import { MATERIAL_CARDS } from '../../data/materials';
import { VEHICLE_OPTIONS, VehicleType } from '../../data/avatars';
import { DPadState } from '../canvas/Scene3D';

interface GameHUDProps {
  playerPos: [number, number, number];
  playerRotY: number;
  visitedPoints: number[];
  selectedVehicle: VehicleType;
  dpadRef: React.MutableRefObject<DPadState>;
  onGoLobby: () => void;
  onOpenMaterialList: () => void;
  onOpenVehicleModal: () => void;
  onOpenQuizMenu: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  playerPos,
  playerRotY,
  visitedPoints,
  selectedVehicle,
  dpadRef,
  onGoLobby,
  onOpenMaterialList,
  onOpenVehicleModal,
  onOpenQuizMenu,
}) => {
  // Determine next unvisited point (default to point 7 or Tugu if all visited)
  const nextCard =
    MATERIAL_CARDS.find((c) => !visitedPoints.includes(c.pointNumber)) ||
    MATERIAL_CARDS[MATERIAL_CARDS.length - 1];
  const allVisited = visitedPoints.length >= MATERIAL_CARDS.length;

  const targetX = allVisited
    ? 0
    : nextCard.position3D[0] + (nextCard.side === 'left' ? 3.2 : -3.2);
  const targetZ = allVisited ? -96 : nextCard.position3D[2];

  const dx = targetX - playerPos[0];
  const dz = targetZ - playerPos[2];
  const distanceMeters = Math.max(0, Math.round(Math.sqrt(dx * dx + dz * dz)));

  // Relative compass angle for arrow
  const angleToTarget = Math.atan2(-dx, -dz);
  const relAngleDeg = ((angleToTarget - playerRotY) * 180) / Math.PI;

  const currentVehicle =
    VEHICLE_OPTIONS.find((v) => v.id === selectedVehicle) || VEHICLE_OPTIONS[0];

  const bindDPad = (dir: keyof DPadState) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      dpadRef.current[dir] = true;
    },
    onPointerUp: () => {
      dpadRef.current[dir] = false;
    },
    onPointerLeave: () => {
      dpadRef.current[dir] = false;
    },
    onPointerCancel: () => {
      dpadRef.current[dir] = false;
    },
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-5">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-2">
        {/* Top-Left: Lobby Button */}
        <button
          onClick={onGoLobby}
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-sogan/90 px-4 py-2 text-sm font-semibold text-krem border-2 border-emas shadow-lg hover:bg-marun transition"
        >
          <Home className="w-4 h-4 text-emas" />
          <span>Lobby</span>
        </button>

        {/* Top-Center: Waypoint Indicator */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-sogan/90 px-4 py-2 text-krem border-2 border-emas shadow-lg max-w-[68%] sm:max-w-md">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emas/20 border border-emas"
            style={{ transform: `rotate(${-relAngleDeg}deg)` }}
          >
            <Navigation className="w-4 h-4 text-emas fill-emas" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emas leading-none">
              {allVisited
                ? 'SEMUA 7 TITIK SELESAI'
                : `TITIK ${nextCard.pointNumber} DARI 7`}
            </div>
            <div className="truncate text-xs sm:text-sm font-serif font-bold text-krem mt-0.5">
              {allVisited
                ? `Menuju Tugu Yogyakarta (${distanceMeters} m)`
                : `Menuju ${nextCard.shortTitle} (${distanceMeters} m)`}
            </div>
          </div>
        </div>

        {/* Top-Right: Quick Quiz Button */}
        <button
          onClick={onOpenQuizMenu}
          className="pointer-events-auto hidden sm:flex items-center gap-2 rounded-full bg-marun/95 px-4 py-2 text-sm font-semibold text-krem border-2 border-emas shadow-lg hover:bg-sogan transition"
        >
          <ClipboardList className="w-4 h-4 text-emas" />
          <span>Menu Soal</span>
        </button>
      </div>

      {/* BOTTOM BAR */}
      <div className="flex items-end justify-between">
        {/* Bottom-Left: D-Pad 4 Arah */}
        <div className="pointer-events-auto grid grid-cols-3 gap-1.5 w-36 h-36">
          <div />
          <button
            {...bindDPad('up')}
            aria-label="Maju"
            className="flex items-center justify-center rounded-xl bg-sogan/80 border-2 border-emas/80 text-krem active:bg-emas active:text-sogan shadow-md touch-none"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          <div />
          <button
            {...bindDPad('left')}
            aria-label="Belok Kiri"
            className="flex items-center justify-center rounded-xl bg-sogan/80 border-2 border-emas/80 text-krem active:bg-emas active:text-sogan shadow-md touch-none"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            {...bindDPad('down')}
            aria-label="Mundur"
            className="flex items-center justify-center rounded-xl bg-sogan/80 border-2 border-emas/80 text-krem active:bg-emas active:text-sogan shadow-md touch-none"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
          <button
            {...bindDPad('right')}
            aria-label="Belok Kanan"
            className="flex items-center justify-center rounded-xl bg-sogan/80 border-2 border-emas/80 text-krem active:bg-emas active:text-sogan shadow-md touch-none"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom-Right: Quick Actions (Baca Materi & Ganti Kendaraan) */}
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <button
            onClick={onOpenQuizMenu}
            className="sm:hidden flex items-center gap-2 rounded-full bg-marun/95 px-4 py-2 text-xs font-semibold text-krem border-2 border-emas shadow-lg"
          >
            <ClipboardList className="w-4 h-4 text-emas" />
            <span>Menu Soal</span>
          </button>

          <button
            onClick={onOpenMaterialList}
            className="flex items-center gap-2 rounded-full bg-sogan/90 px-4 py-2 text-xs sm:text-sm font-semibold text-krem border-2 border-emas shadow-lg hover:bg-keraton transition"
          >
            <BookOpen className="w-4 h-4 text-emas" />
            <span>Baca Materi ({visitedPoints.length}/7)</span>
          </button>

          <button
            onClick={onOpenVehicleModal}
            className="flex items-center gap-2 rounded-full bg-keraton/95 px-4 py-2 text-xs sm:text-sm font-semibold text-krem border-2 border-emas shadow-lg hover:bg-sogan transition"
          >
            <Car className="w-4 h-4 text-emas" />
            <span>Kendaraan: {currentVehicle.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
