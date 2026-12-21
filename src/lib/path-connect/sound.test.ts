import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  TURN_PITCHES,
  WIN_SOUND_LIMIT,
  nextTurnPitch,
  playLock,
  playTurn,
  resetTurnPitch,
  scheduleLockSound,
  scheduleTurnSound,
  scheduleWinSound,
  withRunningAudio,
} from "./sound.ts";
import type { ThemeId } from "./styles.ts";

/** Records what a sound schedules, without making any noise. */
function recorder() {
  const stops: number[] = [];
  const gains: number[] = [];
  const voices: string[] = [];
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
      const frequency = param();
      const osc = {
        ...node(),
        type: "sine",
        frequency,
        start() {},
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
      start() {},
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
  return { ctx: ctx as unknown as BaseAudioContext, stops, gains, voices };
}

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
    assert.ok(end - start < 0.2, `click ends at ${end - start}s`);
    const peak = Math.max(...gains);
    assert.ok(peak >= 0.12 && peak <= 0.16, `click peaks at ${peak}`);
  });

  test("a live lock is warmer, louder, and longer than a dry click", () => {
    const click = recorder();
    const lock = recorder();
    const clickEnd = scheduleTurnSound(click.ctx, {} as AudioNode, 0, 440);
    const lockEnd = scheduleLockSound(lock.ctx, {} as AudioNode, 0);
    assert.ok(lockEnd > clickEnd, `lock ${lockEnd}s vs click ${clickEnd}s`);
    assert.ok(lockEnd >= 0.15 && lockEnd <= 0.22, `lock ends at ${lockEnd}s`);
    const clickShape = `${click.voices.join(",")}|${click.stops.map((stop) => stop.toFixed(3)).join(",")}`;
    const lockShape = `${lock.voices.join(",")}|${lock.stops.map((stop) => stop.toFixed(3)).join(",")}`;
    assert.notEqual(clickShape, lockShape);
    const clickPeak = Math.max(...click.gains);
    const lockPeak = Math.max(...lock.gains);
    assert.ok(lockPeak > clickPeak, `lock peak ${lockPeak} vs click peak ${clickPeak}`);
    assert.ok(lockPeak >= 0.16 && lockPeak <= 0.22, `lock peaks at ${lockPeak}`);
    assert.ok(lock.voices.filter((voice) => voice !== "noise").length >= 3, "lock layers a latch with a harmonic chime");
  });

  test("a suspended context waits for resume before scheduling", async () => {
    const heard: number[] = [];
    let release: (() => void) | undefined;
    const ctx = {
      state: "suspended" as AudioContextState,
      currentTime: 1,
      resume() {
        return new Promise<void>((resolve) => {
          release = () => {
            this.state = "running";
            this.currentTime = 4.25;
            resolve();
          };
        });
      },
    };
    withRunningAudio(ctx as unknown as AudioContext, (now) => heard.push(now));
    assert.deepEqual(heard, []);
    release?.();
    await Promise.resolve();
    assert.deepEqual(heard, [4.25]);
  });

  test("a running context schedules immediately", () => {
    const heard: number[] = [];
    const ctx = {
      state: "running" as AudioContextState,
      currentTime: 2.5,
      resume() {
        throw new Error("running contexts should not resume");
      },
    };
    withRunningAudio(ctx as unknown as AudioContext, (now) => heard.push(now));
    assert.deepEqual(heard, [2.5]);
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
