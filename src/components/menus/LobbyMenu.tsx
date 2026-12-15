import React, { useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Compass, Play, X } from 'lucide-react';
import { AVATAR_OPTIONS, VEHICLE_OPTIONS } from '../../data/avatars';
import { MATERIAL_CARDS } from '../../data/materials';
import { useGameStore } from '../../store/useGameStore';

interface LobbyMenuProps {
  onStartJourney: () => void;
}

export const LobbyMenu: React.FC<LobbyMenuProps> = ({ onStartJourney }) => {
  const {
    selectedAvatarId, selectedVehicle, visitedPoints, setSelectedAvatarId,
    setSelectedVehicle, setScreen, openMaterialFromLobby,
  } = useGameStore();
  const [showSettings, setShowSettings] = useState(false);
  const [showLessons, setShowLessons] = useState(false);
  const selectedAvatar = AVATAR_OPTIONS.find((a) => a.id === selectedAvatarId) || AVATAR_OPTIONS[0];

  return (
    <main className="lobby-page custom-scroll">
      <div className="lobby-topline"><span>DHAWUH NGARSA DALEM</span><span>Matematika Kelas VI · Etnomatematika Yogyakarta</span></div>
      <section className="lobby-hero" aria-labelledby="lobby-title">
        <div className="lobby-hero-image" role="img" aria-label="Sepasang tokoh Jawa mengenakan beskap dan kebaya di pendopo Kraton Yogyakarta" />
        <div className="lobby-hero-content">
          <span className="lobby-eyebrow">Petualangan skala ing Kraton Yogyakarta</span>
          <h1 id="lobby-title">Dhawuh<br /><em>Ngarsa Dalem</em></h1>
          <p>Jelajahi Sumbu Filosofi, temukan tujuh titik belajar, dan pecahkan tantangan matematika sepanjang perjalanan.</p>
          <div className="lobby-actions">
            <button className="lobby-primary" onClick={onStartJourney}><Play size={18} fill="currentColor" /> Mulai Perjalanan <ArrowRight size={17} /></button>
            <button className="lobby-text-button" onClick={() => setScreen('how-to-play')}>Cara bermain <ArrowRight size={16} /></button>
          </div>
          <div className="lobby-progress"><span className="lobby-progress-line"><span style={{ width: `${visitedPoints.length / 7 * 100}%` }} /></span><span>{visitedPoints.length} dari 7 titik dijelajahi</span></div>
          <nav className="lobby-nav" aria-label="Menu utama">
            <button onClick={() => setShowLessons((v) => !v)} aria-expanded={showLessons}><BookOpen size={18} /><span>Materi belajar</span><ChevronDown size={15} className={showLessons ? 'rotate-180' : ''} /></button>
            <button onClick={() => setScreen('quiz-menu')}><Compass size={18} /><span>Latihan soal</span><ArrowRight size={15} /></button>
            <button onClick={() => setShowSettings(true)}><span className="lobby-avatar-dot" /><span>Karakter: {selectedAvatar.name}</span><ArrowRight size={15} /></button>
          </nav>
        </div>
      </section>
      {showLessons && <section className="lobby-lessons" aria-label="Daftar materi">
        <div className="lobby-section-heading"><span>Jelajahi materi</span><small>Ikuti urutan perjalanan atau pilih langsung</small></div>
        <div className="lobby-lesson-list">{MATERIAL_CARDS.map((card) => <button key={card.id} onClick={() => openMaterialFromLobby(card.id)}><span className="lobby-lesson-number">{String(card.pointNumber).padStart(2, '0')}</span><span>{card.shortTitle}</span>{visitedPoints.includes(card.pointNumber) ? <Check size={17} /> : <ArrowRight size={17} />}</button>)}</div>
        <div className="lobby-more-links"><button onClick={() => setScreen('summary')}>Rangkuman</button><button onClick={() => setScreen('glossary')}>Glosarium</button><button onClick={() => setScreen('biodata')}>Biodata penyusun</button></div>
      </section>}
      {showSettings && <div className="lobby-overlay" onClick={() => setShowSettings(false)}>
        <section className="lobby-settings custom-scroll" role="dialog" aria-modal="true" aria-label="Pilih karakter dan kendaraan" onClick={(e) => e.stopPropagation()}>
          <div className="lobby-settings-head"><div><small>SIAPKAN PERJALANAN</small><h2>Pilih karakter & kendaraan</h2></div><button aria-label="Tutup" onClick={() => setShowSettings(false)}><X size={20} /></button></div>
          <h3>Karakter</h3>
          <div className="lobby-choice-list">{AVATAR_OPTIONS.map((avatar) => <button key={avatar.id} onClick={() => setSelectedAvatarId(avatar.id)} className={selectedAvatarId === avatar.id ? 'active' : ''}><span className="lobby-choice-color" style={{ background: avatar.shirtColor }} /><span><strong>{avatar.name}</strong><small>{avatar.description}</small></span>{selectedAvatarId === avatar.id && <Check size={18} />}</button>)}</div>
          <h3>Kendaraan</h3>
          <div className="lobby-vehicle-list">{VEHICLE_OPTIONS.map((vehicle) => <button key={vehicle.id} onClick={() => setSelectedVehicle(vehicle.id)} className={selectedVehicle === vehicle.id ? 'active' : ''}>{vehicle.name}</button>)}</div>
          <button className="lobby-primary lobby-done" onClick={() => setShowSettings(false)}>Selesai <Check size={18} /></button>
        </section>
      </div>}
    </main>
  );
};
