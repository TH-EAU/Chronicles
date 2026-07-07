export type DistanceUnit = 'm' | 'km' | 'mi' | 'custom';

export interface GameMap {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  imageBlob: Blob;
  imageWidth: number;
  imageHeight: number;
  gridUnit: DistanceUnit;
  /** Only set when gridUnit === 'custom'. */
  gridUnitLabel?: string;
  /** Calibration: how many image pixels make up one grid cell. */
  gridCellSizePixels: number;
  /** Calibration: how many `gridUnit`s that cell represents. */
  gridCellSizeInUnit: number;
  createdAt: number;
  updatedAt: number;
}
