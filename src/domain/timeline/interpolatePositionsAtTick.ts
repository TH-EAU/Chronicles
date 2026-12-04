import type { Position } from '../../data/types';

export interface InterpolatedPoint {
  x: number;
  y: number;
  /** Carried from the "before" keyframe, never interpolated/blended — a discrete value has no midpoint. */
  stateId?: string;
}

/**
 * For each character, the point at the given tick: linearly interpolated
 * between the nearest known position at/before and the nearest known
 * position after, when both exist. Held at the last known position when
 * only a "before" exists (no extrapolation into the future). Omitted when
 * only an "after" exists (character hasn't appeared yet).
 */
export function interpolatePositionsAtTick(
  positions: Position[],
  tick: number,
): Record<string, InterpolatedPoint> {
  const before: Record<string, Position> = {};
  const after: Record<string, Position> = {};

  for (const position of positions) {
    if (position.tick <= tick) {
      const current = before[position.characterId];
      if (!current || position.tick > current.tick) before[position.characterId] = position;
    } else {
      const current = after[position.characterId];
      if (!current || position.tick < current.tick) after[position.characterId] = position;
    }
  }

  const characterIds = new Set([...Object.keys(before), ...Object.keys(after)]);
  const result: Record<string, InterpolatedPoint> = {};

  for (const characterId of characterIds) {
    const beforePosition = before[characterId];
    const afterPosition = after[characterId];

    if (beforePosition && afterPosition) {
      const t = (tick - beforePosition.tick) / (afterPosition.tick - beforePosition.tick);
      result[characterId] = {
        x: beforePosition.x + (afterPosition.x - beforePosition.x) * t,
        y: beforePosition.y + (afterPosition.y - beforePosition.y) * t,
        stateId: beforePosition.stateId,
      };
    } else if (beforePosition) {
      result[characterId] = { x: beforePosition.x, y: beforePosition.y, stateId: beforePosition.stateId };
    }
    // only `after` exists: character hasn't appeared yet, omit it.
  }

  return result;
}
