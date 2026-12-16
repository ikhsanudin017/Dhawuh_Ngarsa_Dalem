import {
  House,
  MapPin,
  Navigation2,
  UsersRound,
  Pause,
  Star,
  Focus,
  BookOpen,
  Footprints,
} from "lucide-react";
import {
  useGame,
  destination,
  halt,
  show,
  question,
  openCard,
  set,
  lobby,
} from "../store/useGameStore";
import { stations, guideTo } from "./physics";
import { centerView } from "./input";
import { bank, report } from "./lesson";
export function HUD() {
  const s = useGame(),
    dest = destination(s),
    stats = report(s.data.answers);
  function guide() {
    if (s.guide) return halt();
    if (dest < 0)
      return stats.next < 0 ? show("results") : question(stats.next);
    if (s.near === dest) return openCard(dest, true);
    if (guideTo(dest)) set({ guide: true });
    else
      set({
        notice:
          "Jalur belum ditemukan. Bergeser sedikit atau gunakan tombol kembali ke titik awal di menu jeda.",
      });
  }
  return (
    <div className="hud">
      <div id="look" aria-hidden="true" />
      <div className="corner tl">
        <button aria-label="Lobi" onClick={lobby}>
          <House />
          <span>Lobi</span>
        </button>
        <div className="location">
          <MapPin size={16} />
          <span id="where" />
        </div>
      </div>
      <button
        id="waypoint"
        onClick={guide}
        title="Ketuk untuk mengikuti arah atau berhenti"
      >
        <span id="pointer">
          <Navigation2 fill="currentColor" />
        </span>
        <div>
          {dest >= 0 ? (
            <>
              <small>
                Titik {dest + 1} dari 7 · <span id="meters" />
              </small>
              <strong>{stations[dest].title}</strong>
            </>
          ) : (
            <>
              <small>{stats.rank}</small>
              <strong>
                {stats.next < 0
                  ? "Lihat hasil"
                  : "Lanjutkan soal " + bank[stats.next].id}
              </strong>
            </>
          )}
        </div>
      </button>
      <div className="corner tr">
        <button aria-label="Ganti tokoh" onClick={() => show("avatar")}>
          <UsersRound />
        </button>
        <button aria-label="Jeda" onClick={() => show("pause")}>
          <Pause fill="currentColor" />
        </button>
      </div>
      <div className="progress">
        <button aria-label="Menu soal" onClick={() => show("menu")}>
          <Star size={17} fill="#f6cd65" />
          {stats.total} / 100{" "}
          <span>· {Object.keys(s.data.answers).length}/22 soal</span>
        </button>
      </div>
      <div className="corner bl">
        <div id="stick">
          <i />
        </div>
        <div className="desktopHint">
          WASD / ↑ ↓ ← →　 Jalan　 ·　 Shift　 Lari
          <br />
          Seret untuk melihat　 ·　 Roda untuk zoom
        </div>
      </div>
      <div className="corner br">
        <div className="rightBtns">
          <button aria-label="Luruskan kamera" onClick={centerView}>
            <Focus />
          </button>
          <button aria-label="Baca materi" onClick={() => show("list")}>
            <BookOpen />
            <span>Baca materi</span>
          </button>
        </div>
        <button id="sprint" aria-label="Tahan untuk lari">
          <Footprints />
          Lari
        </button>
      </div>
      {s.near >= 0 && !s.guide ? (
        <button
          className="prompt primary"
          id="interact"
          onClick={() => openCard(s.near, true)}
        >
          <BookOpen />
          <b>E</b> Buka materi
        </button>
      ) : s.guide ? (
        <button className="prompt" onClick={halt}>
          Berhenti mengikuti
        </button>
      ) : (
        dest >= 0 && (
          <div className="prompt tip">Ketuk penunjuk untuk mengikuti rute</div>
        )
      )}
    </div>
  );
}
