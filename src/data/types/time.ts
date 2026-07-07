export type TimeUnit =
  | 'second'
  | 'minute'
  | 'hour'
  | 'day'
  | 'week'
  | 'month'
  | 'year'
  | 'custom';

export interface TimeConfig {
  unit: TimeUnit;
  /** Captured at project creation time; never re-derived from a presets table later. */
  secondsPerUnit: number;
  /** Real-world instant mapped to tick 0. Absent means a purely abstract/fictional timeline. */
  calendar?: {
    startDate: string;
  };
  /** Reserved for V2 fully-custom fictional calendars. Unused in V1. */
  calendarSystemId?: string;
}
