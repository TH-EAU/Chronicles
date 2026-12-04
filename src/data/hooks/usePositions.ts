import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { positionRepository } from '../repositories/positionRepository';
import { queryKeys } from '../queryKeys';
import type { Position } from '../types';

export function usePositionsByCharacterQuery(characterId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.positions.byCharacter(characterId ?? ''),
    queryFn: () => positionRepository.listByCharacterId(characterId as string),
    enabled: Boolean(characterId),
  });
}

export function usePositionsByProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.positions.byProject(projectId ?? ''),
    queryFn: () => positionRepository.listByProjectId(projectId as string),
    enabled: Boolean(projectId),
  });
}

export function useCreatePositionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Position, 'id' | 'createdAt'>) => positionRepository.create(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.positions.byCharacter(created.characterId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.positions.byProject(created.projectId),
      });
    },
  });
}

export function useUpdatePositionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Position> }) =>
      positionRepository.update(id, patch),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.positions.byCharacter(updated.characterId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.positions.byProject(updated.projectId),
      });
    },
  });
}

export function useRemovePositionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => positionRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.positions.all });
    },
  });
}
