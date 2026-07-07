/**
 * Persistence abstraction every base repository implements. This is the seam
 * that must survive an eventual IndexedDB -> real API swap: nothing above
 * this layer should know or care that Dexie is the current implementation.
 */
export interface Repository<T extends { id: string }> {
  list(): Promise<T[]>;
  getById(id: string): Promise<T | undefined>;
  create(input: Omit<T, 'id'>): Promise<T>;
  update(id: string, patch: Partial<T>): Promise<T>;
  remove(id: string): Promise<void>;
}
