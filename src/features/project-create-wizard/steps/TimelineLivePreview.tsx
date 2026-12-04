import { Group, Paper, Text } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import { formatTicks } from '../../../domain/time/ticks';
import type { CreateProjectFormValues } from '../types';
import { buildEphemeralTimeConfig } from '../timeConfigPreview';

interface TimelineLivePreviewProps {
  form: UseFormReturnType<CreateProjectFormValues>;
}

const PREVIEW_TICKS = [0, 1, 2, 3, 4, 5];

export function TimelineLivePreview({ form }: TimelineLivePreviewProps) {
  const timeConfig = buildEphemeralTimeConfig(form.values);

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
