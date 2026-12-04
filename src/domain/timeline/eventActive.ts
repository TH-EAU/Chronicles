import type { StoryEvent } from '../../data/types';

/** Whether an event is temporally active at the given tick (inclusive on both ends). */
export function isEventActiveAtTick(event: StoryEvent, tick: number): boolean {
  return event.startTick <= tick && (event.endTick == null || tick <= event.endTick);
}
