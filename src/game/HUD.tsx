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
import { guideTo } from "./physics";
import { MATERIAL_CARDS } from "../data/materials";
import { tr } from "../i18n";
import { centerView } from "./input";
import { bank, report } from "./lesson";
export function HUD() {
  const s = useGame(),
    dest = destination(s),
    stats = report(s.data.answers);
  const t = (text: string) => tr(text, s.language);
  function guide() {
    if (s.guide) return halt();
    if (dest < 0)
      return stats.next < 0 ? show("results") : question(stats.next);
    if (s.near === dest) return openCard(dest, true);
    if (guideTo(dest)) set({ guide: true });
    else
      set({
        notice:
          t("Jalur belum ditemukan. Bergeser sedikit atau gunakan tombol kembali ke titik awal di menu jeda."),
      });
  }
  return (
    <div className="hud">
      <div id="look" aria-hidden="true" />
      <div className="corner tl">
        <button aria-label={t("Lobi")} onClick={lobby}>
          <House />
          <span>{t("Lobi")}</span>
        </button>
        <div className="location">
          <MapPin size={16} />
          <span id="where" />
        </div>
      </div>
      <button
        id="waypoint"
        onClick={guide}
        title={t("Ketuk untuk mengikuti arah atau berhenti")}
      >
        <span id="pointer">
          <Navigation2 fill="currentColor" />
        </span>
        <div>
          {dest >= 0 ? (
            <>
              <small>
                {t("Titik")} {dest + 1} {t("dari")} 7 · <span id="meters" />
              </small>
              <strong>{t(MATERIAL_CARDS[dest].title)}</strong>
            </>
          ) : (
            <>
              <small>{t(stats.rank)}</small>
              <strong>
                {stats.next < 0
                  ? t("Lihat hasil")
                  : t("Lanjutkan") + " " + t("soal") + " " + bank[stats.next].id}
              </strong>
            </>
          )}
        </div>
      </button>
      <div className="corner tr">
        <button aria-label={t("Ganti tokoh")} onClick={() => show("avatar")}>
          <UsersRound />
        </button>
        <button aria-label={t("Jeda")} onClick={() => show("pause")}>
          <Pause fill="currentColor" />
        </button>
      </div>
      <div className="progress">
        <button aria-label={t("Menu soal")} onClick={() => show("menu")}>
          <Star size={17} fill="#f6cd65" />
          {stats.total} / 100{" "}
          <span>· {Object.keys(s.data.answers).length}/22 {t("soal")}</span>
        </button>
      </div>
      <div className="corner bl">
        <div id="stick">
          <i />
        </div>
        <div className="desktopHint">
          WASD / ↑ ↓ ← →　 {t("Jalan")}　 ·　 Shift　 {t("Lari")}
          <br />
          {t("Seret untuk melihat")}　 ·　 {t("Roda untuk zoom")}
        </div>
      </div>
      <div className="corner br">
        <div className="rightBtns">
          <button aria-label={t("Luruskan kamera")} onClick={centerView}>
            <Focus />
          </button>
          <button aria-label={t("Baca materi")} onClick={() => show("list")}>
            <BookOpen />
            <span>{t("Baca materi")}</span>
          </button>
        </div>
        <button id="sprint" aria-label={t("Tahan untuk lari")}>
          <Footprints />
          {t("Lari")}
        </button>
      </div>
      {s.near >= 0 && !s.guide ? (
        <button
          className="prompt primary"
          id="interact"
          onClick={() => openCard(s.near, true)}
        >
          <BookOpen />
          <b>E</b> {t("Buka materi")}
        </button>
      ) : s.guide ? (
        <button className="prompt" onClick={halt}>
          {t("Berhenti mengikuti")}
        </button>
      ) : (
        dest >= 0 && (
          <div className="prompt tip">{t("Ketuk penunjuk untuk mengikuti rute")}</div>
        )
      )}
    </div>
  );
}
