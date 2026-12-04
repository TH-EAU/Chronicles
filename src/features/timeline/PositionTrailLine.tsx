import { getTrailPointColor } from '../../domain/timeline/trailColor';
import type { Position } from '../../data/types';

interface PositionTrailLineProps {
  points: Position[]; // sorted ascending by tick
  currentTick: number;
  maxPastDistance: number;
  maxFutureDistance: number;
  imageWidth: number;
  imageHeight: number;
}

function colorFor(tick: number, currentTick: number, maxPastDistance: number, maxFutureDistance: number): string {
  return getTrailPointColor(tick, currentTick, tick < currentTick ? maxPastDistance : maxFutureDistance);
}

export function PositionTrailLine({
  points,
  currentTick,
  maxPastDistance,
  maxFutureDistance,
  imageWidth,
  imageHeight,
}: PositionTrailLineProps) {
  if (points.length < 2) return null;

  return (
    <svg
      width={imageWidth}
      height={imageHeight}
      style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible' }}
    >
      {points.slice(1).map((point, i) => {
        const previous = points[i];
        const gradientId = `trail-segment-${previous.id}-${point.id}`;
        const colorStart = colorFor(previous.tick, currentTick, maxPastDistance, maxFutureDistance);
        const colorEnd = colorFor(point.tick, currentTick, maxPastDistance, maxFutureDistance);
        return (
          <g key={gradientId}>
            <defs>
              <linearGradient
                id={gradientId}
                gradientUnits="userSpaceOnUse"
                x1={previous.x}
                y1={previous.y}
                x2={point.x}
                y2={point.y}
              >
                <stop offset="0%" stopColor={colorStart} />
                <stop offset="100%" stopColor={colorEnd} />
              </linearGradient>
            </defs>
            <line
              x1={previous.x}
              y1={previous.y}
              x2={point.x}
              y2={point.y}
              stroke={`url(#${gradientId})`}
              strokeWidth={2}
            />
          </g>
        );
      })}
    </svg>
  );
}
