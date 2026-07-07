import Dexie from 'dexie';
import { db } from '../db';
import type { Position } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.positions);

export const positionRepository = {
  list: base.list,
  getById: base.getById,
  update: base.update,
  remove: base.remove,

  create(input: Omit<Position, 'id' | 'createdAt'>): Promise<Position> {
    return base.create({ ...input, createdAt: Date.now() });
  },

  listByProjectId(projectId: string): Promise<Position[]> {
    return db.positions.where('projectId').equals(projectId).toArray();
  },

  listByCharacterId(characterId: string): Promise<Position[]> {
    return db.positions
      .where('[characterId+tick]')
      .between([characterId, Dexie.minKey], [characterId, Dexie.maxKey])
      .toArray();
  },
};
