import { Text } from '@mantine/core';
import { isEventActiveAtTick } from '../../domain/timeline/eventActive';
import { EventZoneDragHandle } from './EventZoneDragHandle';
import type { StoryEvent } from '../../data/types';

interface PendingZonePosition {
  eventId: string;
  x: number;
  y: number;
}

interface EventZoneOverlayProps {
  events: StoryEvent[];
  currentTick: number;
  eventMemberships?: Record<string, string[]>;
  pendingZonePosition?: PendingZonePosition | null;
  onZoneDragMove?: (eventId: string, clientX: number, clientY: number) => void;
  onZoneDragEnd?: (eventId: string) => void;
}

export function EventZoneOverlay({
  events,
  currentTick,
  eventMemberships,
  pendingZonePosition,
  onZoneDragMove,
  onZoneDragEnd,
}: EventZoneOverlayProps) {
  return (
    <>
      {events.map((event) => {
        if (!event.zone || !isEventActiveAtTick(event, currentTick)) return null;
        const count = eventMemberships?.[event.id]?.length ?? 0;
        const position = pendingZonePosition?.eventId === event.id ? pendingZonePosition : event.zone;
        return (
          <div key={event.id}>
            <div
              style={{
                position: 'absolute',
                left: position.x,
                top: position.y,
                width: event.zone.radius * 2,
                height: event.zone.radius * 2,
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                border: '2px solid var(--mantine-color-violet-5)',
                background: 'rgba(112, 72, 232, 0.08)',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {count > 0 && (
                <Text size="sm" fw={700} c="violet.7">
                  {count}
                </Text>
              )}
            </div>
            {onZoneDragMove && onZoneDragEnd && (
              <EventZoneDragHandle
                x={position.x}
                y={position.y}
                onDragMove={(clientX, clientY) => onZoneDragMove(event.id, clientX, clientY)}
                onDragEnd={() => onZoneDragEnd(event.id)}
              />
            )}
          </div>
        );
      })}
    </>
  );
}
