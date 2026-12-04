import type { TimeUnit, DistanceUnit } from '../../data/types';

export interface CreateProjectFormValues {
  name: string;
  description: string;
  timeUnit: TimeUnit;
  customSecondsPerUnit: number;
  isCalendarAnchored: boolean;
  /** Raw value from Mantine's DateTimePicker: a 'YYYY-MM-DD HH:mm:ss' string, or null. */
  calendarStartDate: string | null;
  hasEndTick: boolean;
  endTick: number;
  mapName: string;
  mapImageFile: File | null;
  mapImageWidth: number;
  mapImageHeight: number;
  gridUnit: DistanceUnit;
  gridUnitLabel: string;
  cellSizePixels: number;
  cellSizeInUnit: number;
}

export const createProjectFormInitialValues: CreateProjectFormValues = {
  name: '',
  description: '',
  timeUnit: 'day',
  customSecondsPerUnit: 3600,
  isCalendarAnchored: false,
  calendarStartDate: null,
  hasEndTick: false,
  endTick: 0,
  mapName: '',
  mapImageFile: null,
  mapImageWidth: 0,
  mapImageHeight: 0,
  gridUnit: 'km',
  gridUnitLabel: '',
  cellSizePixels: 50,
  cellSizeInUnit: 1,
};
