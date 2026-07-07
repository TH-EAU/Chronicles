import { Card, Text } from '@mantine/core';
import { useNavigate } from 'react-router';
import dayjs from 'dayjs';
import type { Project } from '../../data/types';
import { useMapsByProjectQuery } from '../../data/hooks/useMaps';
import { ProjectCardMapPreview } from './ProjectCardMapPreview';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();
  const { data: maps } = useMapsByProjectQuery(project.id);
  const map = maps?.[0];

  return (
    <Card
      withBorder
      padding="lg"
      onClick={() => navigate(`/project/${project.id}`)}
      style={{ cursor: 'pointer' }}
    >
      <Card.Section>
        <ProjectCardMapPreview map={map} />
      </Card.Section>
      <Text fw={600} mt="md">
        {project.name}
      </Text>
      {project.description && (
        <Text size="sm" c="dimmed" lineClamp={2}>
          {project.description}
        </Text>
      )}
      <Text size="xs" c="dimmed" mt="sm">
        Updated {dayjs(project.updatedAt).format('YYYY-MM-DD HH:mm')}
      </Text>
    </Card>
  );
}
