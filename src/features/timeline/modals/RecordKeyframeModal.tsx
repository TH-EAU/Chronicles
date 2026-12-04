import { Button, Group, Modal, Select, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { TickInput } from '../../../shared/components/TickInput';
import type { CharacterState, TimeConfig } from '../../../data/types';

export interface KeyframeCommitPayload {
  characterId: string;
  x: number;
  y: number;
  stateId: string | undefined;
  tick: number;
}

interface RecordKeyframeModalProps {
  opened: boolean;
  onClose: () => void;
  characterId: string;
  characterName: string;
  x: number;
  y: number;
  currentStateId: string | undefined;
  currentTick: number;
  timeConfig: TimeConfig;
  characterStates: CharacterState[];
  onCommit: (payload: KeyframeCommitPayload) => Promise<void>;
}

interface RecordKeyframeFormValues {
  stateId: string | null;
  tick: number;
}

export function RecordKeyframeModal({
  opened,
  onClose,
  characterId,
  characterName,
  x,
  y,
  currentStateId,
  currentTick,
  timeConfig,
  characterStates,
  onCommit,
}: RecordKeyframeModalProps) {
  // Modal unmounts on close (Mantine's default keepMounted={false}), so this
  // form remounts fresh every time it opens, always picking up the latest
  // currentStateId/currentTick as defaults.
  const form = useForm<RecordKeyframeFormValues>({
    initialValues: {
      stateId: currentStateId ?? null,
      tick: currentTick,
    },
  });

  async function handleSubmit(values: RecordKeyframeFormValues) {
    try {
      await onCommit({
        characterId,
        x,
        y,
        stateId: values.stateId ?? undefined,
        tick: values.tick,
      });
      notifications.show({ color: 'green', message: 'Keyframe recorded.' });
      onClose();
    } catch {
      notifications.show({ color: 'red', message: 'Failed to record keyframe. Please try again.' });
    }
  }

  return (
    <Modal opened={opened} onClose={onClose} title={`Record keyframe — ${characterName}`} centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <Select
            label="State"
            placeholder="None"
            clearable
            data={characterStates.map((state) => ({ value: state.id, label: state.label }))}
            {...form.getInputProps('stateId')}
          />
          <TickInput
            label="At"
            timeConfig={timeConfig}
            value={form.values.tick}
            onChange={(tick) => form.setFieldValue('tick', tick)}
          />
          <Group justify="flex-end">
            <Button type="submit">Record keyframe</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
