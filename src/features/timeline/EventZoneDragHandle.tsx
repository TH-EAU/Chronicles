import type { PointerEvent as ReactPointerEvent } from 'react';
import { IconArrowsMove } from '@tabler/icons-react';
import { KeepScale } from 'react-zoom-pan-pinch';
import { DRAGGABLE_OVERLAY_CLASS } from '../../shared/components/MapPanZoomPreview';

interface EventZoneDragHandleProps {
  x: number;
  y: number;
  onDragMove: (clientX: number, clientY: number) => void;
  onDragEnd: () => void;
}

const HANDLE_SIZE = 16;

export function EventZoneDragHandle({ x, y, onDragMove, onDragEnd }: EventZoneDragHandleProps) {
  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onDragMove(event.clientX, event.clientY);
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    onDragEnd();
  }

  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      <KeepScale
        aria-label="Move event zone"
        className={DRAGGABLE_OVERLAY_CLASS}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: -HANDLE_SIZE / 2,
          marginTop: -HANDLE_SIZE / 2,
          width: HANDLE_SIZE,
          height: HANDLE_SIZE,
          borderRadius: '50%',
          background: 'var(--mantine-color-violet-6)',
          color: 'white',
          touchAction: 'none',
          cursor: 'grab',
        }}
      >
        <IconArrowsMove size={11} />
      </KeepScale>
    </div>
  );
}
