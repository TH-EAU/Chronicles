import { NumberInput } from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import dayjs from 'dayjs';
import { TIME_UNIT_LABELS } from '../../../domain/time/constants';
import { dateToTicks, ticksToDate } from '../../../domain/time/ticks';
import type { TimeConfig } from '../../../data/types';

interface TickInputProps {
  label: string;
  value: number;
  onChange: (tick: number) => void;
  timeConfig: TimeConfig;
  required?: boolean;
}

export function TickInput({ label, value, onChange, timeConfig, required }: TickInputProps) {
  if (timeConfig.calendar) {
    return (
      <DateTimePicker
        label={label}
        required={required}
        value={ticksToDate(value, timeConfig)}
        onChange={(nextValue) => {
          if (!nextValue) return;
          const tick = dateToTicks(dayjs(nextValue).toDate(), timeConfig);
          if (tick != null) onChange(tick);
        }}
      />
    );
  }

  return (
    <NumberInput
      label={`${label} (${TIME_UNIT_LABELS[timeConfig.unit]})`}
      required={required}
      value={value}
      onChange={(nextValue) => onChange(Number(nextValue))}
    />
  );
}
