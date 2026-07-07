export interface StoryEvent {
  id: string;
  projectId: string;
  parentId: string | null;
  name: string;
  description?: string;
  imageBlob?: Blob;
  startTick: number;
  endTick: number | null;
  createdAt: number;
  updatedAt: number;
}
