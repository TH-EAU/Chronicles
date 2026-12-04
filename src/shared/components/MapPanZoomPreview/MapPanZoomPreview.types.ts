import type { MouseEvent, ReactNode } from 'react';

/**
 * Apply to a draggable overlay child's root element so dragging it doesn't
 * also trigger the map's own pan gesture (react-zoom-pan-pinch's
 * panning/pinch `excluded` option matches by class name up the DOM tree).
 */
export const DRAGGABLE_OVERLAY_CLASS = 'chronicles-draggable-overlay';

export interface MapGridConfig {
  cellSizePixels: number;
  unit: string;
  unitLabel?: string;
}

export interface ImageCoords {
  x: number;
  y: number;
}

export interface MapPanZoomPreviewHandle {
  /** Converts screen (clientX/clientY) coordinates to image-pixel coordinates. Null if the map isn't ready yet. */
  screenToImageCoords: (clientX: number, clientY: number) => ImageCoords | null;
}

export interface MapPanZoomPreviewProps {
  /** Object URL of the map image, or null while it isn't ready. */
  imageSrc: string | null;
  imageWidth: number;
  imageHeight: number;
  grid?: MapGridConfig | null;
  /**
   * `calibration`: pan+zoom enabled, no click handling (used by the project
   * creation wizard). `readOnly`: pan+zoom disabled, static frame. `interactive`:
   * pan+zoom enabled plus room for overlay children (character/event markers) —
   * used by the full Timeline screen.
   */
  mode: 'calibration' | 'readOnly' | 'interactive';
  height?: number | string;
  initialScale?: number;
  children?: ReactNode;
  /**
   * Fired on right-click inside the viewport, only when mode === 'interactive'.
   * Coordinates are in image-pixel space — the same space `children` are
   * already positioned in via left/top. Handlers passed here must never call
   * event.preventDefault()/stopPropagation(): the caller is expected to wrap
   * this component in Mantine's Menu.ContextMenu, which requires the native
   * contextmenu event to keep bubbling so it can open there.
   */
  onImageContextMenu?: (coords: ImageCoords, event: MouseEvent<HTMLDivElement>) => void;
}
