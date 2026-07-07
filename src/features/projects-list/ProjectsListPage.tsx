import { Center, Container, SimpleGrid, Skeleton, Stack, Text, Title } from '@mantine/core';
import { useProjectsQuery } from '../../data/hooks/useProjects';
import { ProjectCard } from './ProjectCard';
import { AddProjectCard } from './AddProjectCard';

export function ProjectsListPage() {
  const { data: projects, isLoading } = useProjectsQuery();

  return (
    <Container size="lg" py="md">
      <Title order={2} mb="lg">
        Projects
      </Title>

      {isLoading ? (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} height={220} radius="md" />
          ))}
        </SimpleGrid>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
          {projects?.map((project) => <ProjectCard key={project.id} project={project} />)}
          <AddProjectCard />
        </SimpleGrid>
      )}

      {!isLoading && projects?.length === 0 && (
        <Center mt="xl">
          <Stack align="center" gap={4}>
            <Text c="dimmed">No projects yet. Create your first one.</Text>
          </Stack>
        </Center>
      )}
    </Container>
  );
}
