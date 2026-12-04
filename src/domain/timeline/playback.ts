export const BASE_TICKS_PER_SECOND = 1;

export const PLAYBACK_SPEED_OPTIONS = [0.5, 1, 2, 4] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEED_OPTIONS)[number];
export const DEFAULT_PLAYBACK_SPEED: PlaybackSpeed = 1;

export interface AdvanceTickResult {
  tick: number;
  /** True once the advance has reached/passed maxTick. */
  finished: boolean;
}

export function advanceTick(
  currentTick: number,
  deltaSeconds: number,
  speed: number,
  maxTick: number,
): AdvanceTickResult {
  const next = currentTick + deltaSeconds * speed * BASE_TICKS_PER_SECOND;
  if (next >= maxTick) return { tick: maxTick, finished: true };
  return { tick: next, finished: false };
}
