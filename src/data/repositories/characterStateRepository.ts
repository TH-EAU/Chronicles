import { db } from '../db';
import type { CharacterState } from '../types';
import { createRepository } from './createRepository';

const base = createRepository(db.characterStates);

export const characterStateRepository = {
  list: base.list,
  getById: base.getById,
  create: base.create,
  update: base.update,
  remove: base.remove,

  listByProjectId(projectId: string): Promise<CharacterState[]> {
    return db.characterStates.where('projectId').equals(projectId).toArray();
  },
};
