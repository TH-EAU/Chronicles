import { db } from '../db';
import type { Character } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.characters);

export const characterRepository = {
  list: base.list,
  getById: base.getById,
  remove: base.remove,

  create(input: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>): Promise<Character> {
    const now = Date.now();
    return base.create({ ...input, createdAt: now, updatedAt: now });
  },

  update(id: string, patch: Partial<Character>): Promise<Character> {
    return base.update(id, { ...patch, updatedAt: Date.now() });
  },

  listByProjectId(projectId: string): Promise<Character[]> {
    return db.characters.where('projectId').equals(projectId).toArray();
  },
};
