import { db } from '../db';
import type { StoryEvent } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.events);

export const eventRepository = {
  list: base.list,
  getById: base.getById,
  remove: base.remove,

  create(input: Omit<StoryEvent, 'id' | 'createdAt' | 'updatedAt'>): Promise<StoryEvent> {
    const now = Date.now();
    return base.create({ ...input, createdAt: now, updatedAt: now });
  },

  update(id: string, patch: Partial<StoryEvent>): Promise<StoryEvent> {
    return base.update(id, { ...patch, updatedAt: Date.now() });
  },

  listByProjectId(projectId: string): Promise<StoryEvent[]> {
    return db.events.where('projectId').equals(projectId).toArray();
  },

  listChildren(parentId: string): Promise<StoryEvent[]> {
    return db.events.where('parentId').equals(parentId).toArray();
  },
};
