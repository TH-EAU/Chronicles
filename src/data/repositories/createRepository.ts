import type { Table, UpdateSpec } from 'dexie';
import { createId } from '../../domain/id';
import type { Repository } from './types';

/**
 * Generic Dexie-backed CRUD factory. Deliberately unaware of timestamp
 * fields — entities differ on whether/how they track createdAt/updatedAt,
 * so each entity's repository file layers that stamping on top of this base.
 * A future `createHttpRepository<T>(baseUrl)` implementing the same
 * `Repository<T>` interface is the designed extension point for a real API.
 */
export function createRepository<T extends { id: string }>(
  table: Table<T, string>,
): Repository<T> {
  return {
    list: () => table.toArray(),
    getById: (id) => table.get(id),
    async create(input) {
      const record = { ...input, id: createId() } as T;
      await table.add(record);
      return record;
    },
    async update(id, patch) {
      await table.update(id, patch as UpdateSpec<T>);
      const updated = await table.get(id);
      if (!updated) {
        throw new Error(`Record ${id} not found after update`);
      }
      return updated;
    },
    async remove(id) {
      await table.delete(id);
    },
  };
}
