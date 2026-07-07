import type { TimeUnit } from '../../data/types/time';

/**
 * Preset ratios used only to pre-fill `secondsPerUnit` in the UI when the user
 * picks a preset unit. `custom` has no entry — the user supplies the ratio
 * directly, which is the same seam a future fully-custom unit system needs.
 */
export const SECONDS_PER_PRESET_UNIT: Partial<Record<TimeUnit, number>> = {
  second: 1,
  minute: 60,
  hour: 3600,
  day: 86400,
  week: 604800,
  month: 2592000, // 30-day approximation
  year: 31536000, // 365-day approximation
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  second: 'Second',
  minute: 'Minute',
  hour: 'Hour',
  day: 'Day',
  week: 'Week',
  month: 'Month',
  year: 'Year',
  custom: 'Custom',
};
