import { KeepScale } from 'react-zoom-pan-pinch';

interface PositionTrailDotProps {
  x: number;
  y: number;
  color: string;
}

const DOT_SIZE = 8;

export function PositionTrailDot({ x, y, color }: PositionTrailDotProps) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
      <KeepScale
        style={{
          display: 'block',
          marginLeft: -DOT_SIZE / 2,
          marginTop: -DOT_SIZE / 2,
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: '50%',
          background: color,
        }}
      />
    </div>
  );
}
