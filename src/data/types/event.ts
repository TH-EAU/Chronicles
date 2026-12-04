export interface EventZone {
  x: number;
  y: number;
  radius: number;
}

export interface StoryEvent {
  id: string;
  projectId: string;
  parentId: string | null;
  name: string;
  description?: string;
  imageBlob?: Blob;
  startTick: number;
  endTick: number | null;
  zone?: EventZone;
  createdAt: number;
  updatedAt: number;
}
