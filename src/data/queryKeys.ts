export const queryKeys = {
  projects: {
    all: ['projects'] as const,
    lists: () => [...queryKeys.projects.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.projects.all, 'detail', id] as const,
  },
  maps: {
    all: ['maps'] as const,
    byProject: (projectId: string) => [...queryKeys.maps.all, 'byProject', projectId] as const,
    detail: (id: string) => [...queryKeys.maps.all, 'detail', id] as const,
  },
  events: {
    all: ['events'] as const,
    byProject: (projectId: string) => [...queryKeys.events.all, 'byProject', projectId] as const,
    byParent: (parentId: string) => [...queryKeys.events.all, 'byParent', parentId] as const,
    detail: (id: string) => [...queryKeys.events.all, 'detail', id] as const,
  },
  characters: {
    all: ['characters'] as const,
    byProject: (projectId: string) =>
      [...queryKeys.characters.all, 'byProject', projectId] as const,
    detail: (id: string) => [...queryKeys.characters.all, 'detail', id] as const,
  },
  characterStates: {
    all: ['characterStates'] as const,
    byProject: (projectId: string) =>
      [...queryKeys.characterStates.all, 'byProject', projectId] as const,
  },
  positions: {
    all: ['positions'] as const,
    byProject: (projectId: string) =>
      [...queryKeys.positions.all, 'byProject', projectId] as const,
    byCharacter: (characterId: string) =>
      [...queryKeys.positions.all, 'byCharacter', characterId] as const,
  },
};
