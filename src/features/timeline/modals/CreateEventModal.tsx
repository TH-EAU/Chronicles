import { Button, Group, Modal, NumberInput, Select, Stack, Switch, Textarea, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useCreateEventMutation } from '../../../data/hooks/useEvents';
import { TickInput } from '../../../shared/components/TickInput';
import type { StoryEvent, TimeConfig } from '../../../data/types';

const DEFAULT_ZONE_RADIUS = 50;

interface CreateEventModalProps {
  opened: boolean;
  onClose: () => void;
  projectId: string;
  events: StoryEvent[];
  timeConfig: TimeConfig;
  currentTick: number;
  imageX: number;
  imageY: number;
}

interface CreateEventFormValues {
  name: string;
  description: string;
  startTick: number;
  hasEndTick: boolean;
  endTick: number;
  parentId: string | null;
  hasZone: boolean;
  radius: number;
}

export function CreateEventModal({
  opened,
  onClose,
  projectId,
  events,
  timeConfig,
  currentTick,
  imageX,
  imageY,
}: CreateEventModalProps) {
  const createEvent = useCreateEventMutation();

  // Modal unmounts on close (Mantine's default keepMounted={false}), so this
  // form remounts fresh every time it opens, always picking up the latest
  // currentTick as the default. The right-click coordinates only seed the
  // zone's default center if the user opts into "Has a zone" — an event
  // remains perfectly valid with no spatial location at all.
  const form = useForm<CreateEventFormValues>({
    initialValues: {
      name: '',
      description: '',
      startTick: currentTick,
      hasEndTick: false,
      endTick: currentTick,
      parentId: null,
      hasZone: false,
      radius: DEFAULT_ZONE_RADIUS,
    },
    validate: {
      name: (value) => (value.trim().length === 0 ? 'Name is required' : null),
      endTick: (value, values) =>
        values.hasEndTick && value < values.startTick ? 'End must be after start' : null,
      radius: (value, values) =>
        values.hasZone && value <= 0 ? 'Radius must be positive' : null,
    },
  });

  async function handleSubmit(values: CreateEventFormValues) {
    try {
      const event = await createEvent.mutateAsync({
        projectId,
        parentId: values.parentId,
        name: values.name.trim(),
        description: values.description || undefined,
        startTick: values.startTick,
        endTick: values.hasEndTick ? values.endTick : null,
        zone: values.hasZone ? { x: imageX, y: imageY, radius: values.radius } : undefined,
      });
      notifications.show({ color: 'green', message: `Event "${event.name}" created.` });
      onClose();
    } catch {
      notifications.show({ color: 'red', message: 'Failed to create the event. Please try again.' });
    }
  }

  return (
    <Modal opened={opened} onClose={onClose} title="New event" centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput label="Name" withAsterisk {...form.getInputProps('name')} />
          <Textarea label="Description" minRows={2} {...form.getInputProps('description')} />
          <TickInput
            label="Start"
            timeConfig={timeConfig}
            value={form.values.startTick}
            onChange={(tick) => form.setFieldValue('startTick', tick)}
          />
          <Switch label="Has an end" {...form.getInputProps('hasEndTick', { type: 'checkbox' })} />
          {form.values.hasEndTick && (
            <TickInput
              label="End"
              timeConfig={timeConfig}
              value={form.values.endTick}
              onChange={(tick) => form.setFieldValue('endTick', tick)}
            />
          )}
          <Select
            label="Parent event"
            placeholder="None"
            clearable
            data={events.map((event) => ({ value: event.id, label: event.name }))}
            {...form.getInputProps('parentId')}
          />
          <Switch
            label="Has a zone"
            description="A circular area on the map, centered where you right-clicked"
            {...form.getInputProps('hasZone', { type: 'checkbox' })}
          />
          {form.values.hasZone && (
            <NumberInput
              label="Zone radius (image px)"
              min={1}
              {...form.getInputProps('radius')}
            />
          )}
          <Group justify="flex-end">
            <Button type="submit" loading={createEvent.isPending}>
              Create event
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
