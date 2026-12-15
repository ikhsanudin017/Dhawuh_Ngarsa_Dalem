import React, { useRef, useState } from 'react';
import { MATERIAL_CARDS, MaterialCard } from './data/materials';
import { useGameStore } from './store/useGameStore';
import { LobbyMenu } from './components/menus/LobbyMenu';
import {
  BiodataScreen,
  GlossaryScreen,
  HowToPlayScreen,
  MaterialListDrawer,
  SummaryScreen,
} from './components/menus/InfoScreens';
import { QuizMenu } from './components/menus/QuizMenu';
import { QuizPlay } from './components/menus/QuizPlay';
import { ResultScreen } from './components/menus/ResultScreen';
import { DPadState, Scene3D } from './components/canvas/Scene3D';
import { GameHUD } from './components/hud/GameHUD';
import { MaterialCardModal } from './components/modals/MaterialCardModal';
import { VehicleSelectorModal } from './components/modals/VehicleSelectorModal';

export default function App() {
  const {
    screen,
    activeMaterialId,
    selectedAvatarId,
    selectedVehicle,
    visitedPoints,
    active3DModalMaterialId,
    setScreen,
    openMaterialFromLobby,
    setSelectedVehicle,
    markPointVisited,
    setActive3DModalMaterialId,
  } = useGameStore();

  const dpadRef = useRef<DPadState>({ up: false, down: false, left: false, right: false });
  const [hudPos, setHudPos] = useState<[number, number, number]>([0, 0, 34]);
  const [hudRotY, setHudRotY] = useState(0);
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [showMaterialDrawer, setShowMaterialDrawer] = useState(false);

  const handleTrigger3DMaterial = (card: MaterialCard) => {
    markPointVisited(card.pointNumber);
    setActive3DModalMaterialId(card.id);
  };

  // Screen Routing
  if (screen === 'lobby') {
    return <LobbyMenu />;
  }

  if (screen === 'material-single') {
    const card = MATERIAL_CARDS.find((c) => c.id === activeMaterialId) || MATERIAL_CARDS[0];
    const nextCard = MATERIAL_CARDS.find((c) => c.id === card.id + 1);
    return (
      <div className="batik-bg h-full w-full">
        <MaterialCardModal
          card={card}
          onClose={() => setScreen('lobby')}
          actionLabel={nextCard ? `Lanjut ke Titik ${nextCard.pointNumber}` : 'Ke Menu Soal'}
          onNextCard={() => {
            markPointVisited(card.pointNumber);
            if (nextCard) {
              openMaterialFromLobby(nextCard.id);
            } else {
              setScreen('quiz-menu');
            }
          }}
        />
      </div>
    );
  }

  if (screen === 'how-to-play') {
    return (
      <HowToPlayScreen
        onBack={() => setScreen('lobby')}
        onStart3D={() => setScreen('game3d')}
      />
    );
  }

  if (screen === 'summary') {
    return <SummaryScreen onBack={() => setScreen('lobby')} />;
  }

  if (screen === 'glossary') {
    return <GlossaryScreen onBack={() => setScreen('lobby')} />;
  }

  if (screen === 'biodata') {
    return <BiodataScreen onBack={() => setScreen('lobby')} />;
  }

  if (screen === 'quiz-menu') {
    return <QuizMenu />;
  }

  if (screen === 'quiz-play') {
    return <QuizPlay />;
  }

  if (screen === 'quiz-result') {
    return <ResultScreen />;
  }

  // === 3D EXPLORATION GAMEPLAY SCREEN ===
  const active3DCard = MATERIAL_CARDS.find((c) => c.id === active3DModalMaterialId) || null;
  const isAnyModalOpen = Boolean(active3DCard) || showVehicleModal || showMaterialDrawer;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Scene3D
        avatarId={selectedAvatarId}
        vehicle={selectedVehicle}
        visitedPoints={visitedPoints}
        dpadRef={dpadRef}
        isModalOpen={isAnyModalOpen}
        onTriggerMaterial={handleTrigger3DMaterial}
        onUpdateHudPos={(pos, rotY) => {
          setHudPos(pos);
          setHudRotY(rotY);
        }}
      />

      <GameHUD
        playerPos={hudPos}
        playerRotY={hudRotY}
        visitedPoints={visitedPoints}
        selectedVehicle={selectedVehicle}
        dpadRef={dpadRef}
        onGoLobby={() => setScreen('lobby')}
        onOpenMaterialList={() => setShowMaterialDrawer(true)}
        onOpenVehicleModal={() => setShowVehicleModal(true)}
        onOpenQuizMenu={() => setScreen('quiz-menu')}
      />

      {active3DCard && (
        <MaterialCardModal
          card={active3DCard}
          actionLabel="Lanjutkan Petualangan"
          onClose={() => setActive3DModalMaterialId(null)}
        />
      )}

      {showVehicleModal && (
        <VehicleSelectorModal
          selectedVehicle={selectedVehicle}
          onSelect={(v) => setSelectedVehicle(v)}
          onClose={() => setShowVehicleModal(false)}
        />
      )}

      {showMaterialDrawer && (
        <MaterialListDrawer
          visitedPoints={visitedPoints}
          onSelectCard={(id) => {
            setShowMaterialDrawer(false);
            markPointVisited(id);
            setActive3DModalMaterialId(id);
          }}
          onClose={() => setShowMaterialDrawer(false)}
        />
      )}
    </div>
  );
}
