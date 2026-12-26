import assert from "node:assert/strict";
import test from "node:test";
import { speakText, stopSpeech, watchSpeechVoices } from "../src/components/synth-sound.ts";

function setup(t, voices = []) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const synth = new EventTarget();
  const events = [];
  const calls = [];
  let cancels = 0;
  synth.getVoices = () => voices;
  synth.speak = (utterance) => calls.push(utterance);
  synth.cancel = () => {
    cancels++;
    calls.at(-1)?.onerror({ error: "canceled" });
  };
  globalThis.window = {
    speechSynthesis: synth,
    SpeechSynthesisUtterance: class {
      constructor(text) {
        this.text = text;
      }
    },
  };
  const unwatch = watchSpeechVoices();
  t.after(() => {
    stopSpeech();
    unwatch();
    delete globalThis.window;
  });
  return {
    synth,
    events,
    calls,
    unwatch,
    cancels: () => cancels,
    say(text = "Живлення") {
      speakText(text, {
        onStart: () => events.push("start"),
        onEnd: () => events.push("end"),
        onError: (code) => events.push(code),
      });
      return calls.at(-1);
    },
  };
}

test("Prefer local uk-UA over remote uk-UA, other uk and system default", (t) => {
  const local = { lang: "UK_ua", localService: true };
  const env = setup(t, [{ lang: "en-US" }, { lang: "uk" }, { lang: "uk-UA" }, local]);
  const u = env.say();
  assert.equal(u.voice, local);
  assert.equal(u.lang, "uk-UA");
  assert.equal(u.rate, 0.95);
  assert.equal(env.cancels(), 0);
});

test("Late voices affect the next request only, and the listener detaches", (t) => {
  const voices = [];
  const env = setup(t, voices);
  const first = env.say();
  assert.equal(first.voice, undefined);
  voices.push({ lang: "uk", localService: true }, { lang: "uk-UA" });
  env.synth.dispatchEvent(new Event("voiceschanged"));
  assert.equal(env.calls.length, 1);
  assert.equal(first.voice, undefined);
  assert.equal(env.say().voice, voices[1]);
  voices.pop();
  env.synth.dispatchEvent(new Event("voiceschanged"));
  assert.equal(env.say().voice, voices[0]);
  env.unwatch();
  env.synth.dispatchEvent(new Event("voiceschanged"));
  voices.length = 0;
  assert.equal(env.say().voice, undefined);
});

test("Enumeration failure keeps lang without selecting a foreign voice", (t) => {
  const env = setup(t, [{ lang: "en-GB" }, { lang: "ukx" }]);
  assert.equal(env.say().voice, undefined);
  env.synth.getVoices = () => {
    throw new Error("unavailable");
  };
  assert.equal(env.say().lang, "uk-UA");
});

test("Replacement cancels once, and late events cannot end the new request", (t) => {
  const env = setup(t);
  const a = env.say();
  a.onstart();
  const b = env.say("Темп");
  assert.equal(env.cancels(), 1);
  a.onstart();
  a.onerror({ error: "interrupted" });
  a.onend();
  b.onstart();
  b.onend();
  t.mock.timers.tick(60_000);
  assert.deepEqual(env.events, ["start", "start", "end"]);
  assert.equal(env.cancels(), 1);
});

test("Stop during startup is idempotent and clears timers", (t) => {
  const env = setup(t);
  const a = env.say();
  stopSpeech();
  stopSpeech();
  a.onstart();
  t.mock.timers.tick(60_000);
  assert.equal(env.cancels(), 1);
  assert.deepEqual(env.events, []);
});

test("Start timeout clears the engine and permits a retry", (t) => {
  const env = setup(t);
  const a = env.say();
  t.mock.timers.tick(8_000);
  assert.equal(env.cancels(), 1);
  a.onend();
  const b = env.say();
  b.onstart();
  b.onend();
  assert.deepEqual(env.events, ["start-timeout", "start", "end"]);
});

test("End timeout replaces the start deadline", (t) => {
  const env = setup(t);
  const a = env.say();
  t.mock.timers.tick(7_000);
  a.onstart();
  t.mock.timers.tick(34_999);
  assert.equal(env.cancels(), 0);
  t.mock.timers.tick(1);
  assert.equal(env.cancels(), 1);
  assert.deepEqual(env.events, ["start", "end-timeout"]);
});

test("Timeout also cancels without callbacks", (t) => {
  const env = setup(t);
  speakText("Ритм");
  t.mock.timers.tick(8_000);
  assert.equal(env.cancels(), 1);
});

test("Native error, synchronous failure and missing API each finish once", (t) => {
  const env = setup(t);
  const a = env.say();
  a.onerror({ error: "voice-unavailable" });
  a.onend();
  env.synth.speak = () => {
    throw new Error("failed");
  };
  env.say();
  delete window.SpeechSynthesisUtterance;
  env.say();
  t.mock.timers.tick(60_000);
  assert.deepEqual(env.events, ["voice-unavailable", "synthesis-failed", "unsupported"]);
});

test("A failed cancel does not queue another utterance", (t) => {
  const env = setup(t);
  env.say();
  env.synth.cancel = () => {
    throw new Error("busy");
  };
  env.say();
  assert.equal(env.calls.length, 1);
  assert.deepEqual(env.events, ["cancel-failed"]);
});
