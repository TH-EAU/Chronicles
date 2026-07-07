import { Center, ThemeIcon } from '@mantine/core';
import { IconMap } from '@tabler/icons-react';
import { useObjectUrl } from '../../shared/hooks/useObjectUrl';
import type { GameMap } from '../../data/types';

interface ProjectCardMapPreviewProps {
  map: GameMap | undefined;
}

export function ProjectCardMapPreview({ map }: ProjectCardMapPreviewProps) {
  const imageUrl = useObjectUrl(map?.imageBlob);

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt=""
        style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block' }}
      />
    );
  }

  return (
    <Center h={140} bg="gray.1">
      <ThemeIcon variant="light" size="xl" color="gray">
        <IconMap size={20} />
      </ThemeIcon>
    </Center>
  );
}
