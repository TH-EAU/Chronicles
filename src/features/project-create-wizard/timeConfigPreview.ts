import dayjs from 'dayjs';
import { SECONDS_PER_PRESET_UNIT } from '../../domain/time/constants';
import type { TimeConfig } from '../../data/types';
import type { CreateProjectFormValues } from './types';

/** Builds an ephemeral TimeConfig from in-progress wizard form values, for live preview/TickInput use before the project is actually created. */
export function buildEphemeralTimeConfig(values: CreateProjectFormValues): TimeConfig {
  const { timeUnit, customSecondsPerUnit, isCalendarAnchored, calendarStartDate } = values;

  const secondsPerUnit =
    timeUnit === 'custom' ? customSecondsPerUnit : (SECONDS_PER_PRESET_UNIT[timeUnit] ?? 1);

  return {
    unit: timeUnit,
    secondsPerUnit,
    calendar:
      isCalendarAnchored && calendarStartDate
        ? { startDate: dayjs(calendarStartDate).toISOString() }
        : undefined,
  };
}
