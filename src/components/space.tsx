import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, Square } from "lucide-react";
import { boards, controls, type Board, type PanelControl } from "@/components/panel-data";
import {
  demonstrate,
  playSong,
  rhythmOn,
  songs,
  speakText,
  stopSpeech,
  stopRhythm,
} from "@/components/synth-sound";

type Mode = "lesson" | "free" | "play";

export function Space() {
  const [mode, setMode] = useState<Mode>("lesson");
  const [index, setIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState(false);
  const [rhythm, setRhythm] = useState(false);
  const current = controls[index];
  const board = current.board;

  useEffect(
    () => () => {
      stopSpeech();
      stopRhythm();
    },
    [],
  );

  function stop() {
    stopSpeech();
    setIsSpeaking(false);
    setError(false);
  }

  function speak(text: string) {
    setError(false);
    setIsSpeaking(true);
    speakText(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => {
        setIsSpeaking(false);
        setError(true);
      },
    });
  }

  function explain(item: PanelControl) {
    speak(item.speechText + ". " + item.description.replace("TOUCH", "тач"));
  }

  function move(i: number, nextMode: Mode = mode) {
    stop();
    setIndex(i);
    setMode(nextMode === "play" && controls[i].board !== "keys" ? "free" : nextMode);
  }

  function first(id: string) {
    return controls.findIndex((item) => item.board === id);
  }

  return (
    <main className="trainer-viewport">
      <header>
        <strong>Простір МК</strong>
        <span>
          {index + 1} / {controls.length}
        </span>
        <div className="control-group">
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
              aria-pressed={id === mode}
              onClick={() => move(id === "play" ? first("keys") : index, id)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <section className="trainer-stage">
        <div className="trainer-tools">
          <select aria-label="Панель" value={board} onChange={(e) => move(first(e.target.value))}>
            {(Object.keys(boards) as Board[]).map((id) => (
              <option key={id} value={id}>
                {boards[id].label}
              </option>
            ))}
          </select>
          <select
            aria-label="Пісні з дитинства"
            value=""
            onChange={(e) => {
              const song = songs.find((s) => s.id === e.target.value);
              if (!song) return;
              speak(song.name + ". Ритм іде, мелодія грає разом.");
              playSong(song);
              setRhythm(rhythmOn());
            }}
          >
            <option disabled value="">
              Пісні з дитинства
            </option>
            {songs.map((song) => (
              <option key={song.id} value={song.id}>
                {song.name}
              </option>
            ))}
          </select>
          {rhythm && (
            <button
              type="button"
              aria-label="Зупинити ритм"
              onClick={() => {
                stopRhythm();
                setRhythm(false);
              }}
            >
              ■ Ритм
            </button>
          )}
        </div>
        <div className="trainer-photo">
          <div className="trainer-stage-fit" data-board={board} data-play={mode === "play"}>
            <img key={board} src={boards[board].src} alt={boards[board].label} />
            {controls.map((item, i) => {
              if (item.board !== board || (mode === "lesson" && index !== i)) return null;
              const { left, top, width, height } = item;
              return (
                <button
                  type="button"
                  key={item.id}
                  aria-label={item.label}
                  aria-pressed={index === i}
                  style={{ left, top, width, height }}
                  onClick={() => {
                    move(i);
                    explain(item);
                    demonstrate(item.demo);
                    setRhythm(rhythmOn());
                  }}
                />
              );
            })}
          </div>
        </div>
        <article aria-live="polite">
          <h1>{current.label}</h1>
          <p>{current.description}</p>
          {error && <small role="status">Озвучка недоступна на цьому пристрої.</small>}
        </article>
      </section>
      <nav className="trainer-control-bar" aria-label="Керування тренажером">
        <div className="control-group">
          <button
            type="button"
            onClick={() => move(index - 1)}
            disabled={!index}
            aria-label="Назад"
          >
            <ChevronLeft size={18} />
            <span className="control-btn-label">Назад</span>
          </button>
          <button
            type="button"
            onClick={stop}
            disabled={!isSpeaking}
            data-active={isSpeaking}
            aria-pressed={isSpeaking}
            aria-label="Зупинити озвучку"
          >
            <Square size={16} />
            <span className="control-btn-label">Зупинити озвучку</span>
          </button>
        </div>
        <div className="control-group">
          <button type="button" onClick={() => explain(current)} aria-label="Озвучити">
            <Volume2 size={18} />
            <span className="control-btn-label">Озвучити</span>
          </button>
          <button
            type="button"
            onClick={() => move(index + 1)}
            disabled={index === controls.length - 1}
            aria-label="Вперед"
          >
            <span className="control-btn-label">Вперед</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </nav>
    </main>
  );
}
