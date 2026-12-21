import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import {
  LOCK_FIFTH_DELAY,
  LOOKAHEAD,
  TURN_PITCHES,
  WIN_SOUND_LIMIT,
  installAudioUnlock,
  nextTurnPitch,
  playLock,
  playTurn,
  playWin,
  resetAudio,
  resetTurnPitch,
  scheduleLockSound,
  scheduleTurnSound,
  scheduleWinSound,
} from "./sound.ts";
import type { ThemeId } from "./styles.ts";

/** Records what a sound schedules, without making any noise. */
function recorder() {
  const stops: number[] = [];
  const starts: number[] = [];
  const gains: number[] = [];
  const voices: string[] = [];
  const tones: { freq: number; at: number }[] = [];
  const param = (track?: number[]) => {
    const keep = (value: number) => {
      track?.push(value);
    };
    return {
      value: 0,
      setValueAtTime: keep,
      linearRampToValueAtTime: keep,
      exponentialRampToValueAtTime: keep,
    };
  };
  const node = () => ({ connect() {} });
  const ctx = {
    sampleRate: 8000,
    createOscillator: () => {
      const freqs: number[] = [];
      const frequency = param(freqs);
      const osc = {
        ...node(),
        type: "sine",
        frequency,
        start: (at: number) => {
          starts.push(at);
          tones.push({ freq: freqs[0]!, at });
        },
        stop: (at: number) => {
          stops.push(at);
          voices.push(osc.type);
        },
      };
      return osc;
    },
    createBufferSource: () => ({
      ...node(),
      buffer: null,
      start: (at: number) => {
        starts.push(at);
      },
      stop: (at: number) => {
        stops.push(at);
        voices.push("noise");
      },
    }),
    createGain: () => ({ ...node(), gain: param(gains) }),
    createBiquadFilter: () => ({ ...node(), type: "lowpass", frequency: param(), Q: param() }),
    createBuffer: (_channels: number, length: number) => {
      const data = new Float32Array(length);
      return { getChannelData: () => data };
    },
  };
  return { ctx: ctx as unknown as BaseAudioContext, stops, starts, gains, voices, tones };
}

/** Installs a fake browser AudioContext that starts suspended, like Safari before a gesture. */
function fakeBrowser() {
  const made: { resumes: number; starts: number[]; gains: number[] }[] = [];
  class FakeContext {
    state: AudioContextState = "suspended";
    currentTime = 3;
    destination = {};
    resumes = 0;
    constructor() {
      const rec = recorder();
      Object.assign(this, rec.ctx);
      made.push(Object.assign(this, { starts: rec.starts, gains: rec.gains }) as never);
    }
    resume() {
      this.resumes += 1;
      return Promise.resolve();
    }
  }
  (globalThis as { window?: unknown }).window = { AudioContext: FakeContext };
  resetAudio();
  return made as unknown as (FakeContext & { starts: number[]; gains: number[] })[];
}

afterEach(() => {
  delete (globalThis as { window?: unknown }).window;
  resetAudio();
});

const THEMES: ThemeId[] = ["lights", "plumbing", "fire", "alarm"];

describe("completion sounds", () => {
  test("each theme finishes in under a second and a half", () => {
    for (const theme of THEMES) {
      const { ctx, stops } = recorder();
      const start = 10;
      const end = scheduleWinSound(ctx, {} as AudioNode, theme, start);
      assert.ok(stops.length > 0, `${theme} schedules no sound`);
      assert.ok(end - start < WIN_SOUND_LIMIT, `${theme} ends at ${end - start}s`);
      for (const stop of stops) assert.ok(stop - start < WIN_SOUND_LIMIT, `${theme} voice stops at ${stop - start}s`);
    }
  });

  // Filtered noise loses most of its level in the filter, so its envelope can sit higher than a tone's.
  test("stays soft", () => {
    for (const theme of THEMES) {
      const { ctx, gains } = recorder();
      scheduleWinSound(ctx, {} as AudioNode, theme, 0);
      assert.ok(Math.max(...gains) <= 0.15, `${theme} peaks at ${Math.max(...gains)}`);
    }
  });

  test("gives every theme its own sound", () => {
    const shapes = THEMES.map((theme) => {
      const { ctx, stops, voices } = recorder();
      scheduleWinSound(ctx, {} as AudioNode, theme, 0);
      return `${voices.join(",")}|${stops.map((stop) => stop.toFixed(3)).join(",")}`;
    });
    assert.equal(new Set(shapes).size, THEMES.length);
  });
});

describe("pipe turn sounds", () => {
  test("a dry click stays short and clearly audible", () => {
    const { ctx, stops, gains } = recorder();
    const start = 4;
    const end = scheduleTurnSound(ctx, {} as AudioNode, start, 440);
    assert.ok(stops.length > 0);
    assert.ok(end - start < 0.1, `click ends at ${end - start}s`);
    const peak = Math.max(...gains);
    assert.ok(peak >= 0.045 && peak <= 0.055, `click peaks at ${peak}`);
  });

  test("a live lock is warmer, louder, and longer than a dry click", () => {
    const click = recorder();
    const lock = recorder();
    const clickEnd = scheduleTurnSound(click.ctx, {} as AudioNode, 0, 440);
    const lockEnd = scheduleLockSound(lock.ctx, {} as AudioNode, 0);
    assert.ok(lockEnd > clickEnd, `lock ${lockEnd}s vs click ${clickEnd}s`);
    assert.ok(lockEnd >= 0.15 && lockEnd <= 0.26, `lock ends at ${lockEnd}s`);
    const clickPeak = Math.max(...click.gains);
    const lockPeak = Math.max(...lock.gains);
    assert.ok(lockPeak > clickPeak, `lock peak ${lockPeak} vs click peak ${clickPeak}`);
    assert.ok(lockPeak >= 0.065 && lockPeak <= 0.08, `lock peaks at ${lockPeak}`);
  });

  test("a live lock chimes two notes rising a fifth", () => {
    const { ctx, tones } = recorder();
    scheduleLockSound(ctx, {} as AudioNode, 0);
    const root = tones.find((tone) => tone.freq === 392);
    const fifth = tones.find((tone) => tone.freq === 587.33);
    assert.ok(root && fifth, "lock plays G4 and D5");
    assert.ok(Math.abs(fifth.freq / root.freq - 1.5) < 0.01);
    assert.ok(fifth.at - root.at >= LOCK_FIFTH_DELAY - 0.01, "the upper note follows the root");
  });

  test("every envelope starts at its peak or rises linearly, never exponentially from silence", () => {
    for (const schedule of [
      (ctx: BaseAudioContext) => scheduleTurnSound(ctx, {} as AudioNode, 0, 440),
      (ctx: BaseAudioContext) => scheduleLockSound(ctx, {} as AudioNode, 0),
      (ctx: BaseAudioContext) => scheduleWinSound(ctx, {} as AudioNode, "lights", 0),
    ]) {
      const calls: string[] = [];
      const { ctx } = recorder();
      const createGain = ctx.createGain.bind(ctx);
      (ctx as { createGain: () => GainNode }).createGain = () => {
        const g = createGain();
        const gain = g.gain as unknown as Record<string, (value: number) => void>;
        for (const name of ["setValueAtTime", "linearRampToValueAtTime", "exponentialRampToValueAtTime"]) {
          const original = gain[name]!;
          gain[name] = (value: number) => {
            calls.push(`${name}:${value}`);
            original(value);
          };
        }
        return g;
      };
      schedule(ctx);
      assert.ok(calls.length > 0);
      assert.ok(!calls.includes("setValueAtTime:0.0001"), "an envelope starts from near-silence");
    }
  });

  test("consecutive clicks walk through nearby pitches", () => {
    resetTurnPitch();
    const heard = TURN_PITCHES.map(() => nextTurnPitch());
    assert.deepEqual(heard, [...TURN_PITCHES]);
    assert.equal(nextTurnPitch(), TURN_PITCHES[0]);
    resetTurnPitch();
  });

  test("muted or missing audio never throws", () => {
    assert.doesNotThrow(() => playTurn(true));
    assert.doesNotThrow(() => playLock(true));
    assert.doesNotThrow(() => playTurn(false));
    assert.doesNotThrow(() => playLock(false));
  });
});

describe("Safari-safe playback", () => {
  test("a suspended context resumes and schedules synchronously, just ahead of now", () => {
    for (const play of [() => playTurn(false), () => playLock(false), () => playWin(false, "lights")]) {
      const made = fakeBrowser();
      play();
      const ctx = made[0]!;
      assert.equal(ctx.resumes, 1, "resume() is called inside the gesture");
      assert.ok(ctx.starts.length > 0, "voices are scheduled before resume settles");
      assert.ok(Math.min(...ctx.starts) >= 3 + LOOKAHEAD - 1e-9, `first voice at ${Math.min(...ctx.starts)}`);
    }
  });

  test("a running context does not resume again", () => {
    const made = fakeBrowser();
    playTurn(false);
    made[0]!.state = "running";
    playTurn(false);
    assert.equal(made.length, 1, "the context is shared");
    assert.equal(made[0]!.resumes, 1);
  });

  test("muted sounds never create, resume, or schedule anything", () => {
    const made = fakeBrowser();
    playTurn(true);
    playLock(true);
    playWin(true, "fire");
    assert.equal(made.length, 0);
  });

  test("the first pointer, touch, or key press unlocks audio once", () => {
    const made = fakeBrowser();
    const listeners = new Map<string, () => void>();
    const target = {
      addEventListener: (type: string, fn: () => void) => listeners.set(type, fn),
      removeEventListener: (type: string) => listeners.delete(type),
    };
    installAudioUnlock(target);
    assert.deepEqual([...listeners.keys()].sort(), ["keydown", "pointerdown", "touchstart"]);
    listeners.get("touchstart")!();
    assert.equal(listeners.size, 0, "listeners remove themselves");
    assert.equal(made.length, 1);
    assert.equal(made[0]!.resumes, 1);
    assert.equal(made[0]!.starts.length, 1, "plays a silent buffer inside the gesture");
  });
});
