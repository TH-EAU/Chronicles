import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { MouseEvent } from 'react';
import { Center, Text } from '@mantine/core';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import type { ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import {
  DRAGGABLE_OVERLAY_CLASS,
  type ImageCoords,
  type MapPanZoomPreviewHandle,
  type MapPanZoomPreviewProps,
} from './MapPanZoomPreview.types';

function toImageCoords(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  transform: { scale: number; positionX: number; positionY: number },
): ImageCoords {
  return {
    x: (clientX - rect.left - transform.positionX) / transform.scale,
    y: (clientY - rect.top - transform.positionY) / transform.scale,
  };
}

export const MapPanZoomPreview = forwardRef<MapPanZoomPreviewHandle, MapPanZoomPreviewProps>(
  function MapPanZoomPreview(
    {
      imageSrc,
      imageWidth,
      imageHeight,
      grid,
      mode,
      height = 320,
      initialScale = 1,
      children,
      onImageContextMenu,
    },
    ref,
  ) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const transformRef = useRef<ReactZoomPanPinchRef>(null);

    useImperativeHandle(ref, () => ({
      screenToImageCoords: (clientX, clientY) => {
        const rect = viewportRef.current?.getBoundingClientRect();
        const transformState = transformRef.current?.state;
        if (!rect || !transformState) return null;
        return toImageCoords(clientX, clientY, rect, transformState);
      },
    }));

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

    function handleContextMenu(event: MouseEvent<HTMLDivElement>) {
      if (mode !== 'interactive' || !onImageContextMenu) return;
      const rect = viewportRef.current?.getBoundingClientRect();
      const transformState = transformRef.current?.state;
      if (!rect || !transformState) return;
      onImageContextMenu(toImageCoords(event.clientX, event.clientY, rect, transformState), event);
    }

    return (
      <div
        ref={viewportRef}
        onContextMenu={handleContextMenu}
        style={{
          height,
          overflow: 'hidden',
          borderRadius: 'var(--mantine-radius-md)',
          border: '1px solid var(--mantine-color-gray-3)',
        }}
      >
        <TransformWrapper
          ref={transformRef}
          initialScale={initialScale}
          disabled={panZoomDisabled}
          panning={{ disabled: panZoomDisabled, excluded: [DRAGGABLE_OVERLAY_CLASS] }}
          wheel={{ disabled: panZoomDisabled }}
          pinch={{ disabled: panZoomDisabled, excluded: [DRAGGABLE_OVERLAY_CLASS] }}
          doubleClick={{ disabled: panZoomDisabled }}
          // Without this, releasing a drag past the image edge always snaps
          // back to the edge (the library's default rubber-band behavior),
          // which reads as overly restrictive — let the user stay wherever
          // they pan to, still bounded by limitToBounds' default padding.
          autoAlignment={{ disabled: true }}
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
  },
);
