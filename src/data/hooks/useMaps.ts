import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { mapRepository } from '../repositories/mapRepository';
import { queryKeys } from '../queryKeys';
import type { GameMap } from '../types';

export function useMapsByProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.maps.byProject(projectId ?? ''),
    queryFn: () => mapRepository.listByProjectId(projectId as string),
    enabled: Boolean(projectId),
  });
}

export function useMapQuery(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.maps.detail(id ?? ''),
    queryFn: () => mapRepository.getById(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateMapMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<GameMap, 'id' | 'createdAt' | 'updatedAt'>) =>
      mapRepository.create(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.maps.byProject(created.projectId) });
    },
  });
}

export function useUpdateMapMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<GameMap> }) =>
      mapRepository.update(id, patch),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.maps.byProject(updated.projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.maps.detail(updated.id) });
    },
  });
}

export function useRemoveMapMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => mapRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.maps.all });
    },
  });
}
