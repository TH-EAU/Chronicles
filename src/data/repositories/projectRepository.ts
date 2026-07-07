import { db } from '../db';
import type { Project } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.projects);

export const projectRepository = {
  list: base.list,
  getById: base.getById,
  remove: base.remove,

  create(input: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    const now = Date.now();
    return base.create({ ...input, createdAt: now, updatedAt: now });
  },

  update(id: string, patch: Partial<Project>): Promise<Project> {
    return base.update(id, { ...patch, updatedAt: Date.now() });
  },
};
