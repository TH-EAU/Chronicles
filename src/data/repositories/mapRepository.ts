import { db } from '../db';
import type { GameMap } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.maps);

export const mapRepository = {
  list: base.list,
  getById: base.getById,
  remove: base.remove,

  create(input: Omit<GameMap, 'id' | 'createdAt' | 'updatedAt'>): Promise<GameMap> {
    const now = Date.now();
    return base.create({ ...input, createdAt: now, updatedAt: now });
  },

  update(id: string, patch: Partial<GameMap>): Promise<GameMap> {
    return base.update(id, { ...patch, updatedAt: Date.now() });
  },

  listByProjectId(projectId: string): Promise<GameMap[]> {
    return db.maps.where('projectId').equals(projectId).toArray();
  },
};
