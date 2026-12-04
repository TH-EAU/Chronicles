import { Button, Group, Modal, Select, Stack, Textarea, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useCreateCharacterMutation } from '../../../data/hooks/useCharacters';
import { useCreatePositionMutation } from '../../../data/hooks/usePositions';
import { TickInput } from '../../../shared/components/TickInput';
import type { CharacterState, TimeConfig } from '../../../data/types';

interface CreateCharacterModalProps {
  opened: boolean;
  onClose: () => void;
  projectId: string;
  imageX: number;
  imageY: number;
  currentTick: number;
  timeConfig: TimeConfig;
  characterStates: CharacterState[];
}

interface CreateCharacterFormValues {
  firstName: string;
  lastName: string;
  nickname: string;
  title: string;
  role: string;
  stateId: string | null;
  description: string;
  tick: number;
}

export function CreateCharacterModal({
  opened,
  onClose,
  projectId,
  imageX,
  imageY,
  currentTick,
  timeConfig,
  characterStates,
}: CreateCharacterModalProps) {
  const createCharacter = useCreateCharacterMutation();
  const createPosition = useCreatePositionMutation();

  // Modal unmounts on close (Mantine's default keepMounted={false}), so this
  // form remounts fresh every time it opens, always picking up the latest
  // currentTick as the default.
  const form = useForm<CreateCharacterFormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      nickname: '',
      title: '',
      role: '',
      stateId: null,
      description: '',
      tick: currentTick,
    },
    validate: {
      firstName: (value) => (value.trim().length === 0 ? 'First name is required' : null),
    },
  });

  async function handleSubmit(values: CreateCharacterFormValues) {
    try {
      const character = await createCharacter.mutateAsync({
        projectId,
        firstName: values.firstName.trim(),
        lastName: values.lastName || undefined,
        nickname: values.nickname || undefined,
        title: values.title || undefined,
        role: values.role || undefined,
        description: values.description || undefined,
      });
      await createPosition.mutateAsync({
        projectId,
        characterId: character.id,
        x: imageX,
        y: imageY,
        tick: values.tick,
        stateId: values.stateId ?? undefined,
      });
      notifications.show({ color: 'green', message: `Character "${character.firstName}" created.` });
      onClose();
    } catch {
      notifications.show({
        color: 'red',
        message: 'Failed to create the character. Please try again.',
      });
    }
  }

  const isSubmitting = createCharacter.isPending || createPosition.isPending;

  return (
    <Modal opened={opened} onClose={onClose} title="New character" centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput label="First name" withAsterisk {...form.getInputProps('firstName')} />
          <TextInput label="Last name" {...form.getInputProps('lastName')} />
          <TextInput label="Nickname" {...form.getInputProps('nickname')} />
          <Group grow>
            <TextInput label="Title" {...form.getInputProps('title')} />
            <TextInput label="Role" {...form.getInputProps('role')} />
          </Group>
          <Select
            label="State"
            placeholder="None"
            clearable
            data={characterStates.map((state) => ({ value: state.id, label: state.label }))}
            {...form.getInputProps('stateId')}
          />
          <Textarea label="Description" minRows={2} {...form.getInputProps('description')} />
          <TickInput
            label="Appears at"
            timeConfig={timeConfig}
            value={form.values.tick}
            onChange={(tick) => form.setFieldValue('tick', tick)}
          />
          <Group justify="flex-end">
            <Button type="submit" loading={isSubmitting}>
              Create character
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
