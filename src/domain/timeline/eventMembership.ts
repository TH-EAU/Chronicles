import { isEventActiveAtTick } from './eventActive';
import type { InterpolatedPoint } from './interpolatePositionsAtTick';
import type { StoryEvent } from '../../data/types';

/**
 * For each event that's temporally active at the given tick and has a
 * spatial zone, the list of character IDs currently inside that zone
 * (Euclidean distance to the zone center <= radius). Includes an entry
 * (possibly empty) for every active zoned event, so callers never need
 * `memberships[id] ?? []`.
 */
export function computeEventMemberships(
  events: StoryEvent[],
  positionsAtTick: Record<string, InterpolatedPoint>,
  currentTick: number,
): Record<string, string[]> {
  const result: Record<string, string[]> = {};

  for (const event of events) {
    if (!event.zone || !isEventActiveAtTick(event, currentTick)) continue;
    const members: string[] = [];
    for (const [characterId, point] of Object.entries(positionsAtTick)) {
      const dx = point.x - event.zone.x;
      const dy = point.y - event.zone.y;
      if (Math.sqrt(dx * dx + dy * dy) <= event.zone.radius) {
        members.push(characterId);
      }
    }
    result[event.id] = members;
  }

  return result;
}
