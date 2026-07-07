import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { characterStateRepository } from '../repositories/characterStateRepository';
import { queryKeys } from '../queryKeys';
import type { CharacterState } from '../types';

export function useCharacterStatesByProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.characterStates.byProject(projectId ?? ''),
    queryFn: () => characterStateRepository.listByProjectId(projectId as string),
    enabled: Boolean(projectId),
  });
}

export function useCreateCharacterStateMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<CharacterState, 'id'>) => characterStateRepository.create(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.characterStates.byProject(created.projectId),
      });
    },
  });
}

export function useRemoveCharacterStateMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => characterStateRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.characterStates.all });
    },
  });
}
