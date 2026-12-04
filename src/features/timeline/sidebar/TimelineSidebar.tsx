import { useState } from 'react';
import { ActionIcon, Box, Paper, Popover, Stack } from '@mantine/core';
import { IconCalendarEvent, IconUser } from '@tabler/icons-react';
import type { Character, StoryEvent, TimeConfig } from '../../../data/types';
import { CharactersPanel } from './CharactersPanel';
import { EventsPanel } from './EventsPanel';

interface TimelineSidebarProps {
  characters: Character[];
  events: StoryEvent[];
  timeConfig: TimeConfig;
  eventMemberships?: Record<string, string[]>;
  onHoverCharacter?: (characterId: string | null) => void;
}

type ActivePanel = 'characters' | 'events' | null;

export function TimelineSidebar({
  characters,
  events,
  timeConfig,
  eventMemberships,
  onHoverCharacter,
}: TimelineSidebarProps) {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  function toggle(panel: 'characters' | 'events') {
    setActivePanel((current) => (current === panel ? null : panel));
  }

  return (
    <Box style={{ position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
      <Paper shadow="md" radius="xl" p="xs" withBorder>
        <Stack gap="xs">
          <Popover
            opened={activePanel === 'characters'}
            onChange={(opened) => !opened && setActivePanel(null)}
            position="right"
            withArrow
            offset={12}
          >
            <Popover.Target>
              <ActionIcon
                variant={activePanel === 'characters' ? 'filled' : 'subtle'}
                radius="xl"
                size="lg"
                onClick={() => toggle('characters')}
                aria-label="Characters"
              >
                <IconUser size={18} />
              </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown p={0} style={{ width: 280, maxHeight: 400, overflow: 'auto' }}>
              <CharactersPanel characters={characters} onHoverCharacter={onHoverCharacter} />
            </Popover.Dropdown>
          </Popover>

          <Popover
            opened={activePanel === 'events'}
            onChange={(opened) => !opened && setActivePanel(null)}
            position="right"
            withArrow
            offset={12}
          >
            <Popover.Target>
              <ActionIcon
                variant={activePanel === 'events' ? 'filled' : 'subtle'}
                radius="xl"
                size="lg"
                onClick={() => toggle('events')}
                aria-label="Events"
              >
                <IconCalendarEvent size={18} />
              </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown p={0} style={{ width: 280, maxHeight: 400, overflow: 'auto' }}>
              <EventsPanel events={events} timeConfig={timeConfig} eventMemberships={eventMemberships} />
            </Popover.Dropdown>
          </Popover>
        </Stack>
      </Paper>
    </Box>
  );
}
