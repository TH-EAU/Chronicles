import { Container, Loader, Stack, Text, Title } from '@mantine/core';
import { useParams } from 'react-router';
import { useProjectQuery } from '../../data/hooks/useProjects';

export function ProjectPlaceholderPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: project, isLoading } = useProjectQuery(projectId);

  if (isLoading) {
    return (
      <Container py="xl">
        <Loader />
      </Container>
    );
  }

  return (
    <Container py="xl">
      <Stack gap="xs">
        <Title order={2}>{project?.name ?? 'Project not found'}</Title>
        <Text c="dimmed">Full Timeline screen coming soon.</Text>
      </Stack>
    </Container>
  );
}
