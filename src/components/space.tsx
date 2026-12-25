import { useEffect, useState } from "react";
import { boards, controlById, controls, type Board } from "@/components/panel-data";
import { demonstrate, playSong, rhythmOn, songs, speakParts, stopRhythm } from "@/components/synth-sound";

type Mode = "lesson" | "free" | "play";

export function Space() {
  const [mode, setMode] = useState<Mode>("lesson");
  const [currentId, setCurrentId] = useState(controls[0].id);
  const [rest, setRest] = useState(false);
  const [heard, setHeard] = useState(false);

  const current = controlById(currentId);
  const index = Math.max(0, controls.findIndex((item) => item.id === currentId));
  const board: Board = mode === "play" ? "keys" : current.board;

  useEffect(() => {
    setRest(false);
    const timer = window.setTimeout(() => setRest(true), 700);
    return () => window.clearTimeout(timer);
  }, [currentId, mode]);

  function focus(id: string, audible: boolean) {
    setCurrentId(id);
    setHeard(audible);
    if (!audible) return;
    const item = controlById(id);
    speakParts(item.name, item.text);
    demonstrate(item.demo);
  }

  function next() {
    const following = controls[(index + 1) % controls.length];
    focus(following.id, true);
  }

  function openBoard(nextBoard: Board) {
    const first = controls.find((item) => item.board === nextBoard);
    if (!first) return;
    setMode(mode === "play" ? "free" : mode);
    focus(first.id, false);
  }

  return (
    <main className="flex h-dvh flex-col bg-bg text-fg">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="font-serif text-lg leading-none">Простір МК</p>
          <p className="mt-1 text-sm text-muted">
            {mode === "play" ? "ракурс гри" : mode === "free" ? "вільний прогін" : `${String(index + 1).padStart(2, "0")} / ${String(controls.length).padStart(2, "0")}`}
          </p>
        </div>
        <div className="flex gap-2">
          {(
            [
              ["lesson", "Урок"],
              ["free", "Вільно"],
              ["play", "Гра"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={
                "h-11 rounded-full px-4 text-sm " +
                (mode === id ? "bg-paper text-ink" : "border border-line text-fg")
              }
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-auto px-3 pb-4 sm:px-5">
        <div className={mode === "play" ? "play-well" : ""}>
          <div className={mode === "play" ? "play-board relative" : "relative"}>
            <img
              src={boards[board].src}
              alt={boards[board].label}
              className="block h-auto w-full rounded-lg"
            />
            {controls
              .filter((item) => item.board === board)
              .map((item) => {
                const lit = item.id === current.id;
                if (mode === "lesson" && !lit) return null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.name}
                    onClick={() => {
                      if (mode === "play") setMode("free");
                      focus(item.id, true);
                    }}
                    className={
                      "absolute rounded-sm border-2 " +
                      (lit ? "border-amber bg-amber/25" : "border-amber/40 bg-transparent")
                    }
                    style={{ left: item.left, top: item.top, width: item.width, height: item.height }}
                  />
                );
              })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(boards) as Board[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => openBoard(id)}
              className={
                "h-10 rounded-full px-3 text-sm " +
                (board === id && mode !== "play" ? "bg-amber text-ink" : "border border-line")
              }
            >
              {boards[id].label}
            </button>
          ))}
        </div>

        {mode !== "play" ? (
          <section className="mt-4 max-w-3xl">
            <p className="font-serif text-3xl tracking-tight text-paper">{current.name}</p>
            {rest ? (
              <>
                <p className="mt-2 text-sm text-amber">{current.group}</p>
                <p className="mt-2 text-lg leading-snug text-fg">{current.text}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-muted">назва з панелі</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => focus(current.id, true)}
                className="h-11 rounded-full border border-line px-4 text-sm"
              >
                {heard ? "Ще раз" : "Почути"}
              </button>
              {mode === "lesson" ? (
                <button type="button" onClick={next} className="h-11 rounded-full bg-paper px-5 text-sm text-ink">
                  Далі
                </button>
              ) : null}
              {rhythmOn() ? (
                <button type="button" onClick={stopRhythm} className="h-11 rounded-full px-3 text-sm text-muted">
                  зупинити ритм
                </button>
              ) : null}
            </div>
          </section>
        ) : (
          <p className="mt-3 text-sm text-muted">Клавіші від низу, панель іде до горизонту. Торкнись клавіш або пісні.</p>
        )}

        <section className="mt-5">
          <p className="text-sm text-muted">Пісні з дитинства</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {songs.map((song) => (
              <button
                key={song.id}
                type="button"
                onClick={() => {
                  speakParts(song.name, "Ритм іде, мелодія грає разом.");
                  playSong(song);
                }}
                className="h-11 rounded-full border border-line px-4 text-sm"
              >
                {song.name}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
