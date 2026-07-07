import type { TimeConfig } from './time';

export interface Project {
  id: string;
  name: string;
  description?: string;
  timeConfig: TimeConfig;
  createdAt: number;
  updatedAt: number;
}
