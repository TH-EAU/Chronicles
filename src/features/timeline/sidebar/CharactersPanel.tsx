import { Group, Stack, Text } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';
import type { Character } from '../../../data/types';

interface CharactersPanelProps {
  characters: Character[];
  onHoverCharacter?: (characterId: string | null) => void;
}

function displayName(character: Character): string {
  return character.nickname || [character.firstName, character.lastName].filter(Boolean).join(' ');
}

export function CharactersPanel({ characters, onHoverCharacter }: CharactersPanelProps) {
  return (
    <Stack gap={0}>
      <Text fw={600} p="sm">
        Characters
      </Text>
      {characters.length === 0 ? (
        <Text size="sm" c="dimmed" px="sm" pb="sm">
          No characters yet — right-click the map to add one.
        </Text>
      ) : (
        <Stack gap={4} px="sm" pb="sm">
          {characters.map((character) => (
            <Group
              key={character.id}
              gap="xs"
              wrap="nowrap"
              onMouseEnter={() => onHoverCharacter?.(character.id)}
              onMouseLeave={() => onHoverCharacter?.(null)}
            >
              <IconUser size={14} />
              <Text size="sm">{displayName(character)}</Text>
            </Group>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
