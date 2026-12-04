import type { PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from 'react';
import { ThemeIcon, Tooltip } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';
import { KeepScale } from 'react-zoom-pan-pinch';
import { DRAGGABLE_OVERLAY_CLASS } from '../../shared/components/MapPanZoomPreview';
import type { Character } from '../../data/types';

interface CharacterMarkerProps {
  character: Character;
  x: number;
  y: number;
  isPending: boolean;
  onDragStart: (characterId: string) => void;
  onDragMove: (characterId: string, clientX: number, clientY: number) => void;
  onDragEnd: (characterId: string) => void;
  onRequestMenu: (characterId: string, clientX: number, clientY: number) => void;
}

function displayName(character: Character): string {
  return character.nickname || [character.firstName, character.lastName].filter(Boolean).join(' ');
}

// Rendered md ThemeIcon size — used to express the pin's bottom-center anchor
// offset in fixed pixels (not %), since KeepScale keeps this box a constant
// rendered size regardless of map zoom.
const MARKER_SIZE = 28;

export function CharacterMarker({
  character,
  x,
  y,
  isPending,
  onDragStart,
  onDragMove,
  onDragEnd,
  onRequestMenu,
}: CharacterMarkerProps) {
  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    onDragStart(character.id);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onDragMove(character.id, event.clientX, event.clientY);
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    onDragEnd(character.id);
  }

  function handleContextMenu(event: ReactMouseEvent<HTMLDivElement>) {
    event.preventDefault();
    onRequestMenu(character.id, event.clientX, event.clientY);
  }

  return (
    // Outer: tracks the map position in image-pixel (scaled) space, no
    // transform of its own — KeepScale below owns `style.transform`
    // imperatively (counter-scales to keep the pin a constant screen size).
    <div style={{ position: 'absolute', left: x, top: y }}>
      <KeepScale
        className={DRAGGABLE_OVERLAY_CLASS}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onContextMenu={handleContextMenu}
        style={{
          display: 'block',
          marginLeft: -MARKER_SIZE / 2,
          marginTop: -MARKER_SIZE,
          touchAction: 'none',
          cursor: 'grab',
        }}
      >
        <Tooltip label={displayName(character)}>
          <ThemeIcon
            radius="xl"
            size="md"
            color={isPending ? 'orange' : 'violet'}
            variant={isPending ? 'outline' : 'filled'}
          >
            <IconUser size={14} />
          </ThemeIcon>
        </Tooltip>
      </KeepScale>
    </div>
  );
}
