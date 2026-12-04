import { useMemo } from 'react';
import { Stack, Text } from '@mantine/core';
import { buildEventTree } from '../../../domain/timeline/buildEventTree';
import type { StoryEvent, TimeConfig } from '../../../data/types';
import { EventTreeItem } from './EventTreeItem';

interface EventsPanelProps {
  events: StoryEvent[];
  timeConfig: TimeConfig;
  eventMemberships?: Record<string, string[]>;
}

export function EventsPanel({ events, timeConfig, eventMemberships }: EventsPanelProps) {
  const tree = useMemo(() => buildEventTree(events), [events]);

  return (
    <Stack gap={0}>
      <Text fw={600} p="sm">
        Events
      </Text>
      {tree.length === 0 ? (
        <Text size="sm" c="dimmed" px="sm" pb="sm">
          No events yet — right-click the map to add one.
        </Text>
      ) : (
        <Stack gap={0} px="xs" pb="sm">
          {tree.map((node) => (
            // See EventTreeItem's recursive map for why children.length is part of the key.
            <EventTreeItem
              key={`${node.event.id}:${node.children.length > 0}`}
              node={node}
              timeConfig={timeConfig}
              eventMemberships={eventMemberships}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
