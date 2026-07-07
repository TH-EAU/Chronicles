export interface Character {
  id: string;
  projectId: string;
  firstName: string;
  lastName?: string;
  nickname?: string;
  title?: string;
  role?: string;
  stateId?: string;
  imageBlob?: Blob;
  description?: string;
  createdAt: number;
  updatedAt: number;
}
