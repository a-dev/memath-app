// Copied from memath/src/components/ui/logo-metronome.ts (memath@82b80d5), minus the 'worklet' markers.

export const BEAT_MS = 1200;
export const TICK_MS = BEAT_MS / 4;
export const RECOIL_MS = 240;
export const RETURN_MS = 630;
export const STRIKE_MS = BEAT_MS - RECOIL_MS - RETURN_MS;
export const SWING_DEG = 16;
const FLASH_ON_MS = 200;
const FLASH_OUT_MS = 380;
const LETTER_SPRING_MS = 520;
const LETTER_STRETCH_X = 0.07;
const LETTER_STRETCH_Y = 0.11;

/** m, e, m, a, t, h. Indexes 3–5 are right of the slash. */
const FIRST_RIGHT_LETTER = 3;

export function returnEase(t: number): number {
  return 1 - (1 - t) ** 1.5;
}

export function strikeEase(t: number): number {
  return 0.15 * t + 0.85 * t ** 3;
}

export function spring(elapsed: number, span: number, wobbles = 1.5): number {
  if (elapsed < 0 || elapsed > span) return 0;
  return Math.exp((-4 * elapsed) / span) * Math.cos((wobbles * 2 * Math.PI * elapsed) / span);
}

export function hitTime(index: number): number {
  return (index + 1) * BEAT_MS;
}

/** -1 before the first hit. */
export function lastHit(ms: number): number {
  return Math.max(-1, Math.floor(ms / BEAT_MS) - 1);
}

/** Degrees from the resting lean. Positive leans toward "ath". */
export function slashAngle(ms: number): number {
  const hit = Math.floor(ms / BEAT_MS) - 1;
  const since = ms - hitTime(hit);
  const wall = hit % 2 === 0 ? -1 : 1;
  if (since < RECOIL_MS) {
    const v = since / RECOIL_MS;
    return wall * SWING_DEG * (1 - 0.14 * Math.sin(Math.PI * v) * Math.exp(-2.5 * v));
  }
  if (since < RECOIL_MS + RETURN_MS) {
    return wall * SWING_DEG * (1 - returnEase((since - RECOIL_MS) / RETURN_MS));
  }
  const strikeAt = RECOIL_MS + RETURN_MS;
  return -wall * SWING_DEG * strikeEase((since - strikeAt) / STRIKE_MS);
}

export const START_MS = RECOIL_MS + RETURN_MS;

export function slashColor(ms: number): number {
  return (lastHit(ms) + 1) % 3;
}

export type LetterFlash = {
  opacity: number;
  /** An index into the slash colors. */
  color: number;
  scaleX: number;
  scaleY: number;
};

const REST: LetterFlash = { opacity: 0, color: 0, scaleX: 1, scaleY: 1 };

/** From the latest hit on its side that has reached it. */
export function letterFlash(ms: number, letter: number): LetterFlash {
  const right = letter >= FIRST_RIGHT_LETTER;
  const ticksFromSlash = right ? letter - FIRST_RIGHT_LETTER + 1 : FIRST_RIGHT_LETTER - letter;
  let hit = Math.floor((ms - hitTime(0) - ticksFromSlash * TICK_MS) / BEAT_MS);
  if (hit >= 0 && hit % 2 !== (right ? 1 : 0)) hit -= 1;
  if (hit < 0) return REST;
  const elapsed = ms - hitTime(hit) - ticksFromSlash * TICK_MS;
  const fade = Math.min(1, Math.max(0, (elapsed - FLASH_ON_MS) / FLASH_OUT_MS));
  const wobble = spring(elapsed, LETTER_SPRING_MS);
  return {
    opacity: 1 - fade * fade * (3 - 2 * fade),
    color: (hit + 1) % 3,
    scaleX: 1 + LETTER_STRETCH_X * wobble,
    scaleY: 1 + LETTER_STRETCH_Y * wobble,
  };
}
