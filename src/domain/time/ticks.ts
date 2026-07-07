import dayjs from 'dayjs';
import type { TimeConfig } from '../../data/types/time';
import { TIME_UNIT_LABELS } from './constants';

/** Converts an abstract tick to a real Date, or null when the timeline isn't calendar-anchored. */
export function ticksToDate(ticks: number, timeConfig: TimeConfig): Date | null {
  if (!timeConfig.calendar) return null;
  const startMs = dayjs(timeConfig.calendar.startDate).valueOf();
  return new Date(startMs + ticks * timeConfig.secondsPerUnit * 1000);
}

/** Converts a real Date to an abstract tick, or null when the timeline isn't calendar-anchored. */
export function dateToTicks(date: Date, timeConfig: TimeConfig): number | null {
  if (!timeConfig.calendar) return null;
  const startMs = dayjs(timeConfig.calendar.startDate).valueOf();
  const diffSeconds = (date.getTime() - startMs) / 1000;
  return diffSeconds / timeConfig.secondsPerUnit;
}

/** Human-readable label for a tick: a real date when calendar-anchored, otherwise "N <unit>(s)". */
export function formatTicks(ticks: number, timeConfig: TimeConfig): string {
  const date = ticksToDate(ticks, timeConfig);
  if (date) {
    return dayjs(date).format('YYYY-MM-DD HH:mm');
  }
  const unitLabel = TIME_UNIT_LABELS[timeConfig.unit];
  return `${unitLabel} ${ticks}`;
}
