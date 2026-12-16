import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Play,
  X,
  UsersRound,
} from "lucide-react";
import { AVATAR_OPTIONS } from "../../data/avatars";
import { MATERIAL_CARDS } from "../../data/materials";
import {
  useGameStore,
  register,
  switchStudent,
  show,
  openCard,
  set,
  update,
  type Avatar,
} from "../../store/useGameStore";
import { onboarding } from "../../store/locale";
import {
  avatarOK,
  classOK,
  nameOK,
  normalize,
  siteKey,
} from "../../store/students";
import { report } from "../../game/lesson";

export function AvatarChoices({
  value,
  choose,
}: {
  value: Avatar;
  choose: (a: Avatar) => void;
}) {
  const t = onboarding(useGameStore((s) => s.student?.language));
  return (
    <div
      className="lobby-choice-list student-choice"
      role="group"
      aria-label={t.select}
    >
      {(["male", "female"] as const).map((id) => {
        const opt = AVATAR_OPTIONS.find(
          (a) => a.id === (id === "male" ? "abdi-pasukan" : "putri-kebaya"),
        )!;
        return (
          <button
            type="button"
            key={id}
            aria-pressed={value === id}
            onClick={() => choose(id)}
            className={value === id ? "active" : ""}
          >
            <span
              className="lobby-choice-color"
              style={{ background: opt.shirtColor }}
            />
            <span>
              <strong>{t[id]}</strong>
            </span>
            {value === id && <Check size={18} />}
          </button>
        );
      })}
    </div>
  );
}
export function LobbyMenu({
  onStartJourney,
  busy,
}: {
  onStartJourney: () => void;
  busy: boolean;
}) {
  const { data, student, profiles, imports } = useGameStore();
  const t = onboarding(student?.language);
  const [name, setName] = useState(student?.name ?? "");
  const [grade, setGrade] = useState(student?.classroom ?? "");
  // Only an unconfirmed change of student may have an independent form draft.
  const [newAvatar, setNewAvatar] = useState<Avatar>();
  const [source, setSource] = useState("");
  const [greeting, setGreeting] = useState(student?.name ?? "");
  const [validate, check] = useState(false);
  const [lessons, expand] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const catalog = useRef<HTMLElement>(null);
  const locked = useRef(false);
  const n = normalize(name),
    c = normalize(grade);
  const nameError = !n
    ? t.validation.nameRequired
    : !nameOK(n)
      ? t.validation.nameInvalid
      : "";
  const classError = !c
    ? t.validation.classRequired
    : !classOK(c)
      ? t.validation.classInvalid
      : "";
  const continuing = student && student.name === n && student.classroom === c;
  const changing = student && !continuing;
  const avatar = (changing && newAvatar) || data.avatar;
  function choose(value: Avatar) {
    if (changing) setNewAvatar(value);
    else update({ avatar: value });
  }
  const visitedPoints = continuing ? data.visited : [];
  useEffect(() => {
    const timer = setTimeout(() => setGreeting(nameError ? "" : n), 420);
    return () => clearTimeout(timer);
  }, [nameError, n]);
  useEffect(() => {
    if (!busy) locked.current = false;
  }, [busy]);
  useEffect(() => {
    if (lessons) catalog.current?.scrollIntoView({ block: "start" });
  }, [lessons]);
  function enter(destination: "play" | "menu" | number) {
    if (busy || locked.current) return;
    check(true);
    if (nameError || classError || !avatarOK(avatar)) {
      document
        .getElementById(nameError ? "student-name" : "student-class")
        ?.focus();
      return;
    }
    if (student && !continuing && !window.confirm(t.changed)) return;
    if (source && !window.confirm(t.consent)) return;
    locked.current = true;
    if (register(name, grade, avatar, source)) {
      if (destination === "play") {
        onStartJourney();
        return;
      }
      set({ mode: "world" });
      if (destination === "menu") show("menu");
      else openCard(destination);
    }
    locked.current = false;
  }
  function switchTo(id: string) {
    if (student && id === student.id) {
      setName(student.name);
      setGrade(student.classroom);
      setNewAvatar(undefined);
      check(false);
    }
    if (id !== student?.id && !window.confirm(id ? t.confirm : t.other)) return;
    panel.current?.close();
    switchStudent(id);
    requestAnimationFrame(() =>
      document.getElementById("student-name")?.focus(),
    );
  }
  return (
    <main className="lobby-page custom-scroll">
      <section className="lobby-hero" aria-labelledby="lobby-title">
        <header className="lobby-brand">
          <div className="lobby-brand-copy">
            <img className="lobby-mark" src="/kawung.svg" alt="" />
            <h1 id="lobby-title">
              Dhawuh <em>Ngarsa Dalem</em>
            </h1>
            <p>{t.subtitle}</p>
          </div>
        </header>
        <div className="lobby-setup">
          <form
            className="student-form"
            autoComplete="off"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              enter("play");
            }}
          >
            <div className="student-greeting" aria-live="polite">
              {greeting ? (
                <strong>{t.greeting(greeting)}</strong>
              ) : (
                <>
                  <strong>{t.welcome}</strong>
                  <span>{t.description}</span>
                </>
              )}
            </div>
            <AvatarChoices value={avatar} choose={choose} />
            {validate && !avatarOK(avatar) && (
              <span role="alert">{t.validation.avatar}</span>
            )}
            <div className="student-avatar">
              {(["male", "female"] as const).map((id) => (
                <img
                  key={id}
                  hidden={id !== avatar}
                  src={`/illustrations/` + id + ".webp"}
                  width={354}
                  height={628}
                  alt={id === "male" ? t.malePreview : t.femalePreview}
                />
              ))}
            </div>
            <div className="identity-inputs">
              <label>
                {t.nameLabel}
                <input
                  id="student-name"
                  required
                  maxLength={80}
                  placeholder={t.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={validate && !!nameError}
                  aria-describedby="name-error"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      document.getElementById("student-class")?.focus();
                    }
                  }}
                />
                <span id="name-error" role="alert">
                  {validate && nameError}
                </span>
              </label>
              <label>
                {t.classLabel}
                <input
                  id="student-class"
                  required
                  maxLength={24}
                  placeholder={t.classPlaceholder}
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  aria-invalid={validate && !!classError}
                  aria-describedby="class-error"
                  autoCapitalize="characters"
                  enterKeyHint="go"
                />
                <span id="class-error" role="alert">
                  {validate && classError}
                </span>
              </label>
            </div>
            {!student && imports.length > 0 && (
              <label className="import-label">
                {t.migrate}
                <select
                  value={source}
                  onChange={(e) => {
                    setSource(e.target.value);
                    const s = imports.find((p) => p.key === e.target.value);
                    if (s) choose(s.snapshot.data.avatar);
                  }}
                >
                  <option value="">{t.empty}</option>
                  {imports.map((v) => (
                    <option key={v.key} value={v.key}>
                      {t.mine} · {v.key === siteKey ? t.site : t.prototype} ·{" "}
                      {report(v.snapshot.data.answers).total}/100
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="lobby-actions">
              <button type="submit" disabled={busy} className="lobby-primary">
                <Play size={18} fill="currentColor" /> {t.startAdventure}{" "}
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
          <div className="lobby-progress">
            <span className="lobby-progress-line">
              <span style={{ width: (visitedPoints.length / 7) * 100 + "%" }} />
            </span>
            <span>
              {visitedPoints.length} {t.points}
            </span>
          </div>
          <nav className="lobby-nav" aria-label={t.menu}>
            <button type="button" onClick={() => show("how-to-play")}>
              <span>{t.help}</span>
            </button>
            <button onClick={() => expand(!lessons)} aria-expanded={lessons}>
              <BookOpen size={18} />
              <span>{t.lessons}</span>
              <ChevronDown size={15} className={lessons ? "rotate-180" : ""} />
            </button>
            <button onClick={() => enter("menu")}>
              <Compass size={18} />
              <span>{t.exam}</span>
              <ArrowRight size={15} />
            </button>
            {!!Object.keys(profiles).length && (
              <button onClick={() => panel.current?.showModal()}>
                <UsersRound size={18} />
                <span>{t.profile}</span>
              </button>
            )}
          </nav>
        </div>
      </section>
      {lessons && (
        <section
          className="lobby-lessons"
          ref={catalog}
          aria-label="Daftar materi"
        >
          <div className="lobby-section-heading">
            <span>Jelajahi materi</span>
            <small>Ikuti urutan perjalanan atau pilih langsung</small>
          </div>
          <div className="lobby-lesson-list">
            {MATERIAL_CARDS.map((card, i) => (
              <button key={card.id} onClick={() => enter(i)}>
                <span className="lobby-lesson-number">
                  {String(card.pointNumber).padStart(2, "0")}
                </span>
                <span>{card.title}</span>
                {continuing && data.read.includes(i) ? (
                  <Check size={17} />
                ) : (
                  <ArrowRight size={17} />
                )}
              </button>
            ))}
          </div>
          <div className="lobby-more-links">
            <button onClick={() => show("summary")}>Rangkuman</button>
            <button onClick={() => show("glossary")}>Glosarium</button>
            <button onClick={() => show("biodata")}>Biodata penyusun</button>
          </div>
        </section>
      )}
      <dialog
        className="lobby-settings student-panel custom-scroll"
        ref={panel}
        aria-label={t.choose}
      >
        <div className="lobby-settings-head">
          <div>
            <small>{t.local}</small>
            <h2>{t.profile}</h2>
          </div>
          <button aria-label={t.close} onClick={() => panel.current?.close()}>
            <X />
          </button>
        </div>
        {Object.values(profiles).map(({ student: s, progress }) => (
          <button
            className="student-row"
            key={s.id}
            onClick={() => switchTo(s.id)}
          >
            <span>
              {s.name} · {s.classroom} · {report(progress.answers).total}/100{" "}
              <small>#{s.id.slice(-4)}</small>
            </span>
            <strong>{t.continue}</strong>
          </button>
        ))}
        {student && (
          <button className="lobby-primary mt-5" onClick={() => switchTo("")}>
            {t.fresh}
          </button>
        )}
      </dialog>
    </main>
  );
}
