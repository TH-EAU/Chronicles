import { Center, Text } from '@mantine/core';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import type { MapPanZoomPreviewProps } from './MapPanZoomPreview.types';

export function MapPanZoomPreview({
  imageSrc,
  imageWidth,
  imageHeight,
  grid,
  mode,
  height = 320,
  initialScale = 1,
  children,
}: MapPanZoomPreviewProps) {
  if (!imageSrc) {
    return (
      <Center h={height} bg="gray.1" style={{ borderRadius: 'var(--mantine-radius-md)' }}>
        <Text c="dimmed" size="sm">
          No image yet
        </Text>
      </Center>
    );
  }

  const panZoomDisabled = mode === 'readOnly';
  const gridSize = grid?.cellSizePixels;

  return (
    <div
      style={{
        height,
        overflow: 'hidden',
        borderRadius: 'var(--mantine-radius-md)',
        border: '1px solid var(--mantine-color-gray-3)',
      }}
    >
      <TransformWrapper
        initialScale={initialScale}
        disabled={panZoomDisabled}
        panning={{ disabled: panZoomDisabled }}
        wheel={{ disabled: panZoomDisabled }}
        pinch={{ disabled: panZoomDisabled }}
        doubleClick={{ disabled: panZoomDisabled }}
      >
        <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
          <div style={{ position: 'relative', width: imageWidth, height: imageHeight }}>
            <img
              src={imageSrc}
              alt=""
              width={imageWidth}
              height={imageHeight}
              style={{ display: 'block' }}
            />
            {gridSize && gridSize > 0 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0, rgba(0,0,0,0.25) 1px, transparent 1px, transparent ${gridSize}px), repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0, rgba(0,0,0,0.25) 1px, transparent 1px, transparent ${gridSize}px)`,
                  pointerEvents: 'none',
                }}
              />
            )}
            {children}
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
