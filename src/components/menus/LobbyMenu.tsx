import { useRef, useState, type ReactNode } from "react";
import { ArrowRight, BookOpen, Check, ClipboardList, Play, Trash2, UsersRound, X } from "lucide-react";
import { MATERIAL_CARDS } from "../../data/materials";
import { useGameStore, register, switchStudent, deleteStudent, show, openCard, set, update, type Avatar } from "../../store/useGameStore";
import { onboarding } from "../../store/locale";
import { avatarOK, nameOK, normalize } from "../../store/students";
import { report } from "../../game/lesson";
import { tr } from "../../i18n";

export function AvatarChoices({ value, choose }: { value: Avatar; choose: (a: Avatar) => void }) {
  const t = onboarding(useGameStore((s) => s.language));
  return <div className="lobby-choice-list student-choice" role="group" aria-label={t.select}>
    {(["male", "female"] as const).map((id) => <button type="button" key={id} aria-pressed={value === id} onClick={() => choose(id)} className={value === id ? "active" : ""}>
      <strong>{t[id]}</strong>{value === id && <Check size={18} />}
    </button>)}
  </div>;
}

export function LobbyMenu({ onStartJourney, busy, languageSwitcher }: { onStartJourney: () => void; busy: boolean; languageSwitcher?: ReactNode }) {
  const { data, student, profiles, language } = useGameStore();
  const t = onboarding(language);
  const [name, setName] = useState(student?.name ?? "");
  const [draftAvatar, setDraftAvatar] = useState<Avatar>(data.avatar);
  const [validate, setValidate] = useState(false);
  const [lessons, setLessons] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const locked = useRef(false);
  const cleanName = normalize(name);
  const nameError = !cleanName ? t.validation.nameRequired : !nameOK(cleanName) ? t.validation.nameInvalid : "";
  const continuing = student?.name === cleanName;
  const avatar = continuing ? data.avatar : draftAvatar;
  const visited = continuing ? data.visited.length : 0;
  function choose(value: Avatar) {
    setDraftAvatar(value);
    if (continuing) update({ avatar: value });
  }
  function enter(destination: "play" | "menu" | number) {
    if (busy || locked.current) return;
    setValidate(true);
    if (nameError || !avatarOK(avatar)) {
      document.getElementById("student-name")?.focus();
      return;
    }
    if (student && !continuing && !window.confirm(t.changed)) return;
    locked.current = true;
    if (register(cleanName, "", avatar)) {
      if (destination === "play") onStartJourney();
      else {
        set({ mode: "world" });
        if (destination === "menu") show("menu");
        else openCard(destination);
      }
    }
    locked.current = false;
  }
  function switchTo(id: string) {
    if (id !== student?.id && !window.confirm(id ? t.confirm : t.other)) return;
    panel.current?.close();
    switchStudent(id);
  }
  function removeSession(id: string, playerName: string) {
    if (!window.confirm(t.removeConfirm.replace("{name}", playerName))) return;
    if (deleteStudent(id) && Object.keys(useGameStore.getState().profiles).length === 0)
      panel.current?.close();
  }
  return <main className="lobby-page custom-scroll">
    <section className="lobby-hero" aria-labelledby="lobby-title">
      <div className="lobby-frame" aria-hidden="true"><i/><i/><i/><i/></div>
      {languageSwitcher}
      <button className="lobby-help" type="button" onClick={() => show("how-to-play")}>ⓘ {t.help}</button>
      <header className="lobby-brand">
        <img src="/kawung.svg" alt="" />
        <h1 id="lobby-title">Dhawuh Ngarsa Dalem</h1>
        <p>{t.subtitle}</p>
      </header>
      <form className="student-form" autoComplete="off" noValidate onSubmit={(e) => { e.preventDefault(); enter("play"); }}>
        <p className="lobby-choose-title">✦ &nbsp; {t.select} &nbsp; ✦</p>
        <div className="lobby-character-grid" role="group" aria-label={t.select}>
          {(["male", "female"] as const).map((id) => <button type="button" key={id} className={`lobby-character ${avatar === id ? "selected" : ""}`} aria-pressed={avatar === id} onClick={() => choose(id)}>
            <span className="lobby-character-art"><img src={`/illustrations/${id}.webp`} alt={id === "male" ? t.malePreview : t.femalePreview}/></span>
            <span className="lobby-character-label">{avatar === id ? <Check size={17}/> : <UsersRound size={17}/>} {t[id]}</span>
          </button>)}
        </div>
        <label className="lobby-name-label" htmlFor="student-name">{t.nameLabel}
          <input id="student-name" required maxLength={80} placeholder={t.namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={validate && !!nameError} aria-describedby="name-error" autoCapitalize="words" />
        </label>
        <span id="name-error" className="lobby-validation" role="alert">{validate && nameError}</span>
        <button type="submit" className="lobby-start" disabled={busy}><Play size={18} fill="currentColor"/>{t.startAdventure}<ArrowRight size={18}/></button>
        <nav className="lobby-nav" aria-label={t.menu}>
          <button type="button" onClick={() => setLessons(!lessons)} aria-expanded={lessons}><BookOpen size={17}/>{t.lessons}</button>
          <span aria-hidden="true">✦</span>
          <button type="button" onClick={() => enter("menu")}><ClipboardList size={17}/>{t.exam}</button>
          {Object.keys(profiles).length > 0 && <button type="button" onClick={() => panel.current?.showModal()}><UsersRound size={17}/>{t.profile}</button>}
        </nav>
        {visited > 0 && <p className="lobby-progress">{visited} {t.points}</p>}
      </form>
    </section>
    {lessons && <section className="lobby-lessons" aria-label={t.lessons}>
      <h2>{t.lessons}</h2>
      <div className="lobby-lesson-list">{MATERIAL_CARDS.map((card, i) => <button key={card.id} onClick={() => enter(i)}><span>{String(i + 1).padStart(2,"0")}</span>{tr(card.title, language)}<ArrowRight size={17}/></button>)}</div>
      <div className="lobby-more-links"><button onClick={() => show("summary")}>{tr("Rangkuman", language)}</button><button onClick={() => show("glossary")}>{tr("Glosarium", language)}</button><button onClick={() => show("biodata")}>{tr("Biodata penyusun", language)}</button></div>
    </section>}
    <dialog className="lobby-settings student-panel custom-scroll" ref={panel} aria-label={t.choose}>
      <div className="lobby-settings-head"><div><small>{t.local}</small><h2>{t.profile}</h2></div><button aria-label={t.close} onClick={() => panel.current?.close()}><X/></button></div>
      {Object.values(profiles).map(({ student: s, progress }) => <div className="student-session" key={s.id}>
        <button type="button" className="student-row" onClick={() => switchTo(s.id)}><span>{s.name} · {report(progress.answers).total}/100</span><strong>{t.continue}</strong></button>
        <button type="button" className="student-delete" aria-label={`${t.remove} ${s.name}`} title={`${t.remove} ${s.name}`} onClick={() => removeSession(s.id, s.name)}><Trash2 size={17}/><span>{t.remove}</span></button>
      </div>)}
      {student && <button className="lobby-primary mt-5" onClick={() => switchTo("")}>{t.fresh}</button>}
    </dialog>
  </main>;
}
