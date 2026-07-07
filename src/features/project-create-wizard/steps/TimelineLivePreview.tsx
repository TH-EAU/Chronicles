import { Group, Paper, Text } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import dayjs from 'dayjs';
import { SECONDS_PER_PRESET_UNIT } from '../../../domain/time/constants';
import { formatTicks } from '../../../domain/time/ticks';
import type { TimeConfig } from '../../../data/types';
import type { CreateProjectFormValues } from '../types';

interface TimelineLivePreviewProps {
  form: UseFormReturnType<CreateProjectFormValues>;
}

const PREVIEW_TICKS = [0, 1, 2, 3, 4, 5];

export function TimelineLivePreview({ form }: TimelineLivePreviewProps) {
  const { timeUnit, customSecondsPerUnit, isCalendarAnchored, calendarStartDate } = form.values;

  const secondsPerUnit =
    timeUnit === 'custom' ? customSecondsPerUnit : (SECONDS_PER_PRESET_UNIT[timeUnit] ?? 1);

  const timeConfig: TimeConfig = {
    unit: timeUnit,
    secondsPerUnit,
    calendar:
      isCalendarAnchored && calendarStartDate
        ? { startDate: dayjs(calendarStartDate).toISOString() }
        : undefined,
  };

  return (
    <Paper withBorder p="sm" radius="md" bg="gray.0">
      <Text size="xs" c="dimmed" mb="xs">
        Timeline preview
      </Text>
      <Group gap="lg" wrap="nowrap" style={{ overflowX: 'auto' }}>
        {PREVIEW_TICKS.map((tick) => (
          <Text key={tick} size="xs" style={{ whiteSpace: 'nowrap' }}>
            {formatTicks(tick, timeConfig)}
          </Text>
        ))}
      </Group>
    </Paper>
  );
}
