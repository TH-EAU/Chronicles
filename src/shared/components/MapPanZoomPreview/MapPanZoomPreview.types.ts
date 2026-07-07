import type { ReactNode } from 'react';

export interface MapGridConfig {
  cellSizePixels: number;
  unit: string;
  unitLabel?: string;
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
   * reserved for the future full Timeline screen.
   */
  mode: 'calibration' | 'readOnly' | 'interactive';
  height?: number | string;
  initialScale?: number;
  children?: ReactNode;
}
