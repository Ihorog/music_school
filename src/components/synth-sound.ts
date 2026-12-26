type Engine = {
  ctx: AudioContext;
  master: GainNode;
  accomp: GainNode;
  voice: GainNode;
};

type VoiceName = "піаніно" | "орган" | "струни";

export type Song = { id: string; name: string; notes: number[]; step: number };

const C4 = 261.63;
const D4 = 293.66;
const E4 = 329.63;
const F4 = 349.23;
const G4 = 392;
const A4 = 440;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const B3 = 246.94;
const G3 = 196;

export const songs: Song[] = [
  { id: "pod", name: "Подоляночка", step: 0.32, notes: [E4, E4, G4, E4, F4, F4, E4, D4, C4, E4, G4, G4, E4, D4, C4] },
  { id: "son", name: "Ой ходить сон", step: 0.46, notes: [G4, E4, E4, D4, C4, E4, G4, E4, D4, C4, D4, E4, C4] },
  { id: "shch", name: "Щедрик", step: 0.22, notes: [E4, F4, G4, A4, E4, F4, G4, A4, E4, F4, G4, A4, C5, B4, A4, G4] },
  { id: "did", name: "Миколайчик", step: 0.3, notes: [C4, E4, G4, G4, A4, G4, E4, C4, D4, F4, E4, D4, C4] },
  { id: "hare", name: "Зайчик", step: 0.24, notes: [E4, E4, E4, C4, D4, D4, D4, B3, C4, C4, C4, G3, E4, G4, E4, C4] },
];

let engine: Engine | null = null;
let voiceName: VoiceName = "піаніно";
let bpm = 96;
let pattern = 0;
let step = 0;
let nextTime = 0;
let loop: number | null = null;

function bus(): Engine {
  if (!engine) {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    const accomp = ctx.createGain();
    const voice = ctx.createGain();
    master.gain.value = 0.7;
    accomp.gain.value = 0.75;
    voice.gain.value = 0.7;
    accomp.connect(master);
    voice.connect(master);
    master.connect(ctx.destination);
    engine = { ctx, master, accomp, voice };
  }
  if (engine.ctx.state === "suspended") void engine.ctx.resume();
  return engine;
}

function env(target: AudioNode, when: number, attack: number, dur: number, peak: number) {
  const { ctx } = bus();
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), when + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(dur, attack + 0.02));
  amp.connect(target);
  return amp;
}

function hit(freq: number, when: number, dur: number, peak: number) {
  const { ctx, accomp } = bus();
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, when);
  osc.frequency.exponentialRampToValueAtTime(50, when + dur);
  const amp = env(accomp, when, 0.004, dur, peak);
  osc.connect(amp);
  osc.start(when);
  osc.stop(when + dur + 0.02);
}

function hat(when: number, peak: number) {
  const { ctx, accomp } = bus();
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 5000;
  const amp = env(accomp, when, 0.001, 0.04, peak);
  src.connect(filter);
  filter.connect(amp);
  src.start(when);
  src.stop(when + 0.05);
}

export function playNote(freq: number, when: number, dur: number, peak = 0.18, kind: VoiceName = voiceName) {
  const { ctx, voice } = bus();
  const osc = ctx.createOscillator();
  osc.type = kind === "орган" ? "square" : kind === "струни" ? "sawtooth" : "triangle";
  osc.frequency.setValueAtTime(freq, when);
  const amp = env(voice, when, kind === "струни" ? 0.12 : 0.015, dur, peak);
  osc.connect(amp);
  osc.start(when);
  osc.stop(when + dur + 0.05);
  return osc;
}

export function stopRhythm() {
  if (loop) window.clearInterval(loop);
  loop = null;
}

export function startRhythm() {
  stopRhythm();
  const { ctx } = bus();
  step = 0;
  nextTime = ctx.currentTime + 0.05;
  const pump = () => {
    const live = bus().ctx;
    const beats = pattern === 2 ? 6 : 8;
    const stepDur = 60 / bpm / 2;
    while (nextTime < live.currentTime + 0.25) {
      const when = nextTime;
      if (step % 4 === 0) hit(110, when, 0.14, 0.5);
      if (pattern === 0 && step % 4 === 2) hit(180, when, 0.08, 0.28);
      if (pattern === 1 && step % 2 === 1) hat(when, 0.2);
      if (pattern === 2 && (step === 2 || step === 4)) hat(when, 0.16);
      if (pattern !== 1 && step % 2 === 1) hat(when, 0.1);
      step = (step + 1) % beats;
      nextTime += stepDur;
    }
  };
  pump();
  loop = window.setInterval(pump, 40);
}

export function rhythmOn(): boolean {
  return loop !== null;
}

function melody(notes: number[], stepDur: number, peak = 0.16) {
  const now = bus().ctx.currentTime + 0.06;
  notes.forEach((freq, index) => playNote(freq, now + index * stepDur, stepDur * 0.9, peak));
}

export function playSong(song: Song) {
  bus();
  bpm = song.id === "son" ? 76 : 104;
  pattern = song.id === "shch" ? 1 : 0;
  if (!loop) startRhythm();
  melody(song.notes, song.step, 0.16);
}

export function demonstrate(kind: string) {
  bus();
  const now = bus().ctx.currentTime;
  if (kind === "power" || kind === "jack") playNote(196, now, 0.16, 0.1, "орган");
  if (kind === "master") {
    bus().master.gain.setTargetAtTime(0.25, now, 0.05);
    playNote(C4, now, 0.35, 0.2);
    window.setTimeout(() => bus().master.gain.setTargetAtTime(0.75, bus().ctx.currentTime, 0.05), 500);
    playNote(C4, now + 0.55, 0.4, 0.22);
  }
  if (kind === "accomp") {
    if (!loop) startRhythm();
    bus().accomp.gain.setTargetAtTime(0.15, now, 0.05);
    playNote(E4, now, 0.4, 0.2);
    window.setTimeout(() => bus().accomp.gain.setTargetAtTime(0.8, bus().ctx.currentTime, 0.08), 700);
  }
  if (kind === "tempo") {
    bpm = bpm > 110 ? 84 : 132;
    startRhythm();
  }
  if (kind === "transpose") melody([C4, E4, G4], 0.28);
  if (kind === "tune") {
    playNote(A4, now, 0.35, 0.16);
    playNote(A4 * 1.03, now + 0.4, 0.4, 0.16);
  }
  if (kind === "sync") {
    stopRhythm();
    window.setTimeout(() => {
      playNote(C4, bus().ctx.currentTime, 0.25, 0.18);
      startRhythm();
    }, 450);
  }
  if (kind === "start") {
    if (loop) stopRhythm();
    else startRhythm();
  }
  if (kind === "fill") {
    if (!loop) startRhythm();
    [0, 0.08, 0.16, 0.24].forEach((offset) => hit(200, now + offset, 0.06, 0.3));
  }
  if (kind === "chord") melody([C4, E4, G4], 0.02, 0.12);
  if (kind === "rec" || kind === "play") melody([C4, E4, G4, C5], 0.22);
  if (kind === "touch") {
    playNote(G4, now, 0.25, 0.05);
    playNote(G4, now + 0.35, 0.35, 0.24);
  }
  if (kind === "sustain") playNote(E4, now, 1.3, 0.16);
  if (kind === "vibrato") {
    const osc = playNote(A4, now, 1, 0.16);
    osc.frequency.setValueAtTime(A4, now);
    const lfo = bus().ctx.createOscillator();
    const depth = bus().ctx.createGain();
    lfo.frequency.value = 5;
    depth.gain.value = 8;
    lfo.connect(depth);
    depth.connect(osc.frequency);
    lfo.start(now);
    lfo.stop(now + 1.05);
  }
  if (kind === "split") {
    playNote(G3, now, 0.7, 0.16, "орган");
    playNote(E5, now, 0.7, 0.12, "піаніно");
  }
  if (kind === "drums") {
    hit(90, now, 0.12, 0.5);
    hat(now + 0.18, 0.2);
    hit(160, now + 0.36, 0.1, 0.3);
  }
  if (kind === "metro") [0, 0.35, 0.7, 1.05].forEach((offset) => playNote(880, now + offset, 0.06, 0.12, "орган"));
  if (kind === "onekey") melody([C5, D5, E5, C5], 0.2);
  if (kind === "follow") melody([C4, F4, G4, C5], 0.34);
  if (kind === "ensemble") {
    playNote(C4, now, 0.8, 0.12, "струни");
    playNote(E4, now, 0.8, 0.1, "піаніно");
    playNote(G4, now, 0.8, 0.1, "орган");
  }
  if (kind === "demo" || kind === "song") melody(songs[0].notes.slice(0, 8), 0.28);
  if (kind === "timbre") {
    voiceName = voiceName === "піаніно" ? "орган" : voiceName === "орган" ? "струни" : "піаніно";
    playNote(A4, now, 0.55, 0.18, voiceName);
  }
  if (kind === "rhythm") {
    pattern = (pattern + 1) % 3;
    startRhythm();
  }
  if (kind === "low") melody([C4, E4, G4], 0.05, 0.14);
  if (kind === "high") melody([C5, D5, E5, G4 * 2], 0.18);
}

const START_TIMEOUT = 8_000;
const END_TIMEOUT = 35_000;
let preferredVoice: SpeechSynthesisVoice | undefined;
let active: SpeechSynthesisUtterance | undefined;
let watchdog: ReturnType<typeof setTimeout> | undefined;

function ukrainianVoice(synth: SpeechSynthesis) {
  try {
    const voices = synth.getVoices().filter((v) => /^uk(?:[-_]|$)/i.test(v.lang));
    const exact = voices.filter((v) => /^uk[-_]UA$/i.test(v.lang));
    const choices = exact.length ? exact : voices;
    return choices.find((v) => v.localService) ?? choices[0];
  } catch {
    // Some engines can speak by language even when enumeration fails.
    return undefined;
  }
}

export function watchSpeechVoices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  const refresh = () => {
    preferredVoice = ukrainianVoice(synth);
  };
  synth.addEventListener?.("voiceschanged", refresh);
  refresh();
  return () => {
    synth.removeEventListener?.("voiceschanged", refresh);
    preferredVoice = undefined;
  };
}

function clearSpeech() {
  active = undefined;
  clearTimeout(watchdog);
  watchdog = undefined;
}

export function stopSpeech(): boolean {
  if (!active) return true;
  // Invalidate before cancel(): some engines fire callbacks synchronously.
  clearSpeech();
  try {
    window.speechSynthesis.cancel();
    return true;
  } catch {
    return false;
  }
}

export function speakText(text: string, callbacks?: {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (code: string) => void;
}): void {
  if (typeof window === "undefined" || !window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    callbacks?.onError?.("unsupported");
    return;
  }
  if (!stopSpeech()) {
    callbacks?.onError?.("cancel-failed");
    return;
  }
  const synth = window.speechSynthesis;
  try {
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = "uk-UA";
    utterance.rate = 0.95;
    // Keep the original user gesture even if Android hasn't listed voices yet.
    const voice = preferredVoice ?? ukrainianVoice(synth);
    if (voice) utterance.voice = voice;
    active = utterance;

    function watch(ms: number, code: string) {
      clearTimeout(watchdog);
      watchdog = setTimeout(() => {
        if (active !== utterance) return;
        const stopped = stopSpeech();
        callbacks?.onError?.(stopped ? code : "cancel-failed");
      }, ms);
    }

    utterance.onstart = () => {
      if (active !== utterance) return;
      watch(END_TIMEOUT, "end-timeout");
      callbacks?.onStart?.();
    };
    utterance.onend = () => {
      if (active !== utterance) return;
      clearSpeech();
      callbacks?.onEnd?.();
    };
    utterance.onerror = (event) => {
      if (active !== utterance) return;
      clearSpeech();
      callbacks?.onError?.(event.error || "synthesis-failed");
    };
    watch(START_TIMEOUT, "start-timeout");
    synth.speak(utterance);
  } catch {
    clearSpeech();
    callbacks?.onError?.("synthesis-failed");
  }
}
