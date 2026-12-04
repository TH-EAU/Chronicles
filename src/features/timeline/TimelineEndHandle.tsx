import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';

interface TimelineEndHandleProps {
  trackRef: RefObject<HTMLDivElement | null>;
  min: number;
  max: number;
  onDragMove: (previewTick: number) => void;
  onDragEnd: (finalTick: number) => void;
}

/**
 * Small drag handle at the scrubber track's right edge — dragging it past
 * the track extrapolates ticks at the same px-per-tick ratio as the visible
 * track (measured once at pointerdown, since the track's rendered pixel
 * width never changes even as the represented range grows during the drag).
 */
export function TimelineEndHandle({ trackRef, min, max, onDragMove, onDragEnd }: TimelineEndHandleProps) {
  const rectRef = useRef<DOMRect | null>(null);

  function computeTick(clientX: number): number {
    const rect = rectRef.current;
    if (!rect) return max;
    const pxPerTick = rect.width / (max - min);
    const overshootPx = Math.max(0, clientX - rect.right);
    return Math.round(max + overshootPx / pxPerTick);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    rectRef.current = trackRef.current?.getBoundingClientRect() ?? null;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onDragMove(computeTick(event.clientX));
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    onDragEnd(computeTick(event.clientX));
  }

  return (
    <div
      aria-label="Extend timeline end"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        position: 'absolute',
        right: -6,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 10,
        height: 20,
        borderRadius: 4,
        background: 'var(--mantine-color-violet-5)',
        cursor: 'ew-resize',
        touchAction: 'none',
      }}
    />
  );
}
