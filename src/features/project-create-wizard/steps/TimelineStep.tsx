import { NumberInput, Select, Stack, Switch, Textarea, TextInput } from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import type { UseFormReturnType } from '@mantine/form';
import { TIME_UNIT_LABELS } from '../../../domain/time/constants';
import { TickInput } from '../../../shared/components/TickInput';
import type { CreateProjectFormValues } from '../types';
import { buildEphemeralTimeConfig } from '../timeConfigPreview';
import { TimelineLivePreview } from './TimelineLivePreview';

const TIME_UNIT_OPTIONS = Object.entries(TIME_UNIT_LABELS).map(([value, label]) => ({
  value,
  label,
}));

interface TimelineStepProps {
  form: UseFormReturnType<CreateProjectFormValues>;
}

export function TimelineStep({ form }: TimelineStepProps) {
  return (
    <Stack gap="md">
      <TextInput
        label="Project name"
        placeholder="The Fall of..."
        withAsterisk
        {...form.getInputProps('name')}
      />
      <Textarea
        label="Description"
        placeholder="Optional"
        minRows={2}
        {...form.getInputProps('description')}
      />
      <Select
        label="Timeline unit"
        data={TIME_UNIT_OPTIONS}
        allowDeselect={false}
        {...form.getInputProps('timeUnit')}
      />
      {form.values.timeUnit === 'custom' && (
        <NumberInput
          label="Seconds per unit"
          description="How many real-world seconds does one of your custom units represent?"
          min={1}
          {...form.getInputProps('customSecondsPerUnit')}
        />
      )}
      <Switch
        label="Anchor to a real calendar date"
        {...form.getInputProps('isCalendarAnchored', { type: 'checkbox' })}
      />
      {form.values.isCalendarAnchored && (
        <DateTimePicker
          label="Start date"
          placeholder="Pick date and time"
          {...form.getInputProps('calendarStartDate')}
        />
      )}
      <Switch label="Set an end" {...form.getInputProps('hasEndTick', { type: 'checkbox' })} />
      {form.values.hasEndTick && (
        <TickInput
          label="End"
          timeConfig={buildEphemeralTimeConfig(form.values)}
          value={form.values.endTick}
          onChange={(tick) => form.setFieldValue('endTick', tick)}
        />
      )}
      <TimelineLivePreview form={form} />
    </Stack>
  );
}
