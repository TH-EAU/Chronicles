import { Card, Center, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { CreateProjectModal } from '../project-create-wizard/CreateProjectModal';

export function AddProjectCard() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Card
        withBorder
        padding="lg"
        onClick={open}
        style={{ cursor: 'pointer', borderStyle: 'dashed' }}
      >
        <Center h={140 + 16}>
          <Stack align="center" gap={4}>
            <IconPlus size={28} />
            <Text size="sm" c="dimmed">
              New project
            </Text>
          </Stack>
        </Center>
      </Card>
      <CreateProjectModal opened={opened} onClose={close} />
    </>
  );
}
