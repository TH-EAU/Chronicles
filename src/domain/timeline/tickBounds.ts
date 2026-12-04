import type { Position, StoryEvent } from '../../data/types';

/** Fallback scrubber extent for a brand-new project with no end date and no data yet. */
const EMPTY_PROJECT_TICK_FLOOR = 100;

/**
 * Finite [min, max] tick range for the scrubber Slider, derived from
 * existing data (ticks themselves are open-ended, but a Slider needs
 * bounds). `projectEndTick` (if set) acts as a minimum for `max`, not a hard
 * clip — data created past it still extends the visible range.
 */
export function computeTickBounds(
  events: StoryEvent[],
  positions: Position[],
  projectEndTick?: number,
): { min: number; max: number } {
  const ticks: number[] = [0];
  for (const event of events) {
    ticks.push(event.startTick);
    if (event.endTick != null) ticks.push(event.endTick);
  }
  for (const position of positions) {
    ticks.push(position.tick);
  }

  const min = Math.min(...ticks);
  const dataMax = Math.max(min, ...ticks);
  const max =
    projectEndTick != null
      ? Math.max(projectEndTick, dataMax)
      : Math.max(dataMax, min + EMPTY_PROJECT_TICK_FLOOR);
  return { min, max };
}
