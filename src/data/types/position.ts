export interface Position {
  id: string;
  projectId: string;
  characterId: string;
  x: number;
  y: number;
  tick: number;
  stateId?: string;
  createdAt: number;
}
