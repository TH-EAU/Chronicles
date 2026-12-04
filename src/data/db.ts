import Dexie, { type Table } from 'dexie';
import type {
  Project,
  GameMap,
  StoryEvent,
  Character,
  CharacterState,
  Position,
} from './types';

class ChroniclesDB extends Dexie {
  projects!: Table<Project, string>;
  maps!: Table<GameMap, string>;
  events!: Table<StoryEvent, string>;
  characters!: Table<Character, string>;
  characterStates!: Table<CharacterState, string>;
  positions!: Table<Position, string>;

  constructor() {
    super('chronicles-db');
    // Always add a new .version(n).stores(...) for future schema changes —
    // never edit version(1) in place once data may exist.
    this.version(1).stores({
      projects: 'id, updatedAt',
      maps: 'id, projectId, updatedAt',
      events: 'id, projectId, parentId, startTick',
      characters: 'id, projectId, stateId',
      characterStates: 'id, projectId',
      positions: 'id, projectId, characterId, tick, [characterId+tick]',
    });
    // v2: stateId moved from Character (static) to Position (per-keyframe) —
    // drop the now-unused characters.stateId index.
    this.version(2).stores({
      projects: 'id, updatedAt',
      maps: 'id, projectId, updatedAt',
      events: 'id, projectId, parentId, startTick',
      characters: 'id, projectId',
      characterStates: 'id, projectId',
      positions: 'id, projectId, characterId, tick, [characterId+tick]',
    });
  }
}

export const db = new ChroniclesDB();
