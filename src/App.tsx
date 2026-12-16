import React, { useEffect, useRef, useState } from "react";
import { MATERIAL_CARDS } from "./data/materials";
import {
  useGameStore,
  show,
  start,
  close,
  read,
  lobby,
  openCard,
  fail,
  set,
  get,
  halt,
  persist,
  rescue,
  modes,
  switchAvatar,
  update,
} from "./store/useGameStore";
import { AvatarChoices, LobbyMenu } from "./components/menus/LobbyMenu";
import { JourneyTransition } from "./components/menus/JourneyTransition";
import {
  BiodataScreen,
  GlossaryScreen,
  HowToPlayScreen,
  MaterialListDrawer,
  SummaryScreen,
} from "./components/menus/InfoScreens";
import { QuizMenu } from "./components/menus/QuizMenu";
import { QuizPlay } from "./components/menus/QuizPlay";
import { ResultScreen } from "./components/menus/ResultScreen";
import { MaterialCardModal } from "./components/modals/MaterialCardModal";
import { LoaderCircle, X, Volume2, VolumeX } from "lucide-react";
import { HUD } from "./game/HUD";
import { useControls } from "./game/input";
import { cards, lessons, mapped } from "./game/lesson";
import { stations } from "./game/physics";
import "./game/hud.css";
const Game = React.lazy(() => import("./game/Game"));

class Boundary extends React.Component<{ children: React.ReactNode }> {
  state = { crashed: false };
  static getDerivedStateFromError() {
    return { crashed: true };
  }
  componentDidCatch(err: Error) {
    fail(/webgl/i.test(err.message) ? Error(webglMessage) : err);
  }
  render() {
    return this.state.crashed ? null : this.props.children;
  }
}
const webglMessage =
  "WebGL 2 tidak tersedia. Aktifkan akselerasi grafis atau coba peramban lain.";
function begin() {
  if (
    !mapped ||
    stations.length !== 7 ||
    stations.some((s, i) => s.id !== "EDU_0" + (i + 1))
  )
    return fail(Error("Pemetaan titik belajar tidak lengkap."));
  // Three creates the only WebGL context. Boundary handles a rejected GPU request.
  if (typeof WebGL2RenderingContext === "undefined")
    return fail(Error(webglMessage));
  start();
}
function Panel({ music, toggle }: { music: boolean; toggle: () => void }) {
  const { page, data, student, effective } = useGameStore();
  const avatar = page === "avatar";
  return (
    <div className="lobby-overlay" onClick={close}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={avatar ? "Ganti tokoh" : "Jeda"}
        className="lobby-settings custom-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lobby-settings-head">
          <div>
            <small>
              {student?.name} · {student?.classroom}
            </small>
            <h2>{avatar ? "Ganti tokoh" : "Jeda perjalanan"}</h2>
          </div>
          <button autoFocus aria-label="Tutup" onClick={close}>
            <X />
          </button>
        </div>
        {avatar ? (
          <AvatarChoices value={data.avatar} choose={switchAvatar} />
        ) : (
          <>
            <h3>Kualitas grafis · {modes[effective + 1]}</h3>
            <div className="lobby-vehicle-list graphics-modes">
              {modes.map((m) => (
                <button
                  key={m}
                  className={m === data.quality ? "active" : ""}
                  aria-pressed={m === data.quality}
                  onClick={() => update({ quality: m })}
                >
                  {m}
                </button>
              ))}
            </div>
            <button className="student-row" onClick={toggle}>
              {music ? <Volume2 /> : <VolumeX />}
              {music ? "Matikan gamelan" : "Nyalakan gamelan"}
            </button>
            <button className="student-row" onClick={() => show("menu")}>
              Menu soal
            </button>
            <button className="student-row" onClick={rescue}>
              Kembali ke titik awal
            </button>
            <button className="student-row" onClick={lobby}>
              Kembali ke lobi
            </button>
          </>
        )}
        <button className="lobby-primary mt-6" onClick={close}>
          Lanjutkan perjalanan
        </button>
      </section>
    </div>
  );
}
function Pages({ music, toggle }: { music: boolean; toggle: () => void }) {
  const { page, data, i, returnTo, active } = useGameStore();
  switch (page) {
    case "how-to-play":
      return (
        <HowToPlayScreen
          onBack={lobby}
          onStart3D={() => {
            lobby();
            // Use the same validation and session logic after the lobby becomes visible.
            requestAnimationFrame(() => {
              if (get().page === "lobby") {
                document
                  .querySelector<HTMLFormElement>(".student-form")
                  ?.requestSubmit();
              }
            });
          }}
        />
      );
    case "glossary":
      return <GlossaryScreen onBack={lobby} />;
    case "summary":
      return <SummaryScreen onBack={lobby} />;
    case "biodata":
      return <BiodataScreen onBack={lobby} />;
    case "menu":
      return <QuizMenu />;
    case "quiz":
      return <QuizPlay key={i} />;
    case "results":
      return <ResultScreen />;
    case "list":
      return (
        <MaterialListDrawer
          visitedPoints={data.read.map((k) => k + 1)}
          onSelectCard={(n) => {
            set({ mode: "world" });
            openCard(n - 1);
          }}
          onClose={close}
        />
      );
    case "card": {
      const card = {
        ...MATERIAL_CARDS[i],
        title: cards[i].title,
        paragraphs: cards[i].text,
      };
      const quiz = returnTo >= 0 || lessons[i].length > 0;
      return (
        <div className={active ? "" : "batik-bg h-full w-full"}>
          <MaterialCardModal
            key={i}
            card={card}
            onClose={returnTo >= 0 ? () => show("menu") : close}
            onRead={() => read(false)}
            actionLabel={
              quiz
                ? returnTo < 0 && lessons[i].every((j) => data.answers[j])
                  ? "Tinjau soal"
                  : "Lanjut ke soal"
                : "Selesai baca"
            }
            onNextCard={quiz ? () => read(true) : undefined}
          />
        </div>
      );
    }
    case "avatar":
    case "pause":
      return <Panel music={music} toggle={toggle} />;
    default:
      return null;
  }
}
export default function App() {
  const { page, active, ready, notice, error, loading, student } =
    useGameStore();
  const [transitioning, setTransitioning] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const journeyTimersRef = useRef<number[]>([]);

  useEffect(() => {
    if ((!active && !transitioning) || error) musicRef.current?.pause();
  }, [active, transitioning, error]);

  useEffect(
    () => () => {
      journeyTimersRef.current.forEach(window.clearTimeout);
      musicRef.current?.pause();
    },
    [],
  );

  const getJourneyMusic = () => {
    if (!musicRef.current) {
      const audio = new Audio("/audio/gamelan-web.ogg");
      audio.loop = true;
      audio.volume = 0.28;
      musicRef.current = audio;
    }
    return musicRef.current;
  };

  const startJourney = () => {
    if (transitioning || !get().student) return;
    setTransitioning(true);
    if (musicEnabled) {
      void getJourneyMusic()
        .play()
        .catch(() => setMusicEnabled(false));
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    journeyTimersRef.current = [
      window.setTimeout(begin, reduceMotion ? 80 : 950),
      window.setTimeout(
        () => setTransitioning(false),
        reduceMotion ? 450 : 3100,
      ),
    ];
  };

  const toggleJourneyMusic = () => {
    if (musicEnabled) {
      getJourneyMusic().pause();
      setMusicEnabled(false);
    } else {
      void getJourneyMusic()
        .play()
        .then(() => setMusicEnabled(true))
        .catch(() => setMusicEnabled(false));
    }
  };

  const playing =
    active && page === "play" && ready && !error && !transitioning;
  useControls(playing);
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => set({ notice: "" }), 7500);
    return () => clearTimeout(t);
  }, [notice]);
  useEffect(() => {
    function onVisibility() {
      if (document.hidden) {
        halt();
        persist();
        if (get().active && get().page === "play" && get().ready) show("pause");
        musicRef.current?.pause();
      } else if (musicEnabled && get().active)
        void musicRef.current?.play().catch(() => setMusicEnabled(false));
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [musicEnabled]);
  return (
    <>
      {!active && (
        <div
          hidden={page !== "lobby" || !!error}
          className="w-full h-full"
          ref={(el) => {
            if (el) el.inert = transitioning;
          }}
        >
          <LobbyMenu
            key={student?.id ?? "guest"}
            busy={transitioning}
            onStartJourney={startJourney}
          />
        </div>
      )}
      {(active || error) && (
        <div className="adventure">
          {active && !error && (
            <main id="game">
              <Boundary>
                <React.Suspense fallback={null}>
                  <Game />
                </React.Suspense>
              </Boundary>
              {playing && <HUD />}
              {!ready && (
                <div className="loading" role="status">
                  <LoaderCircle />
                  {loading}
                </div>
              )}
            </main>
          )}
          {error && (
            <div className="loading" role="alert">
              <strong>Permainan belum bisa dimuat</strong>
              {error}
              <button onClick={() => location.reload()}>Muat ulang</button>
              <button onClick={lobby}>Menu Utama</button>
            </div>
          )}
        </div>
      )}
      {!error && page !== "lobby" && page !== "play" && (
        <div className="relative z-10 h-full">
          <Pages music={musicEnabled} toggle={toggleJourneyMusic} />
        </div>
      )}
      {transitioning && <JourneyTransition />}
      {notice && (
        <div className="adventure">
          <div role="status" className="toast">
            {notice}
          </div>
        </div>
      )}
    </>
  );
}
