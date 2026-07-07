import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { characterRepository } from '../repositories/characterRepository';
import { queryKeys } from '../queryKeys';
import type { Character } from '../types';

export function useCharactersByProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.characters.byProject(projectId ?? ''),
    queryFn: () => characterRepository.listByProjectId(projectId as string),
    enabled: Boolean(projectId),
  });
}

export function useCreateCharacterMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>) =>
      characterRepository.create(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.characters.byProject(created.projectId),
      });
    },
  });
}

export function useUpdateCharacterMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Character> }) =>
      characterRepository.update(id, patch),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.characters.byProject(updated.projectId),
      });
    },
  });
}

export function useRemoveCharacterMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => characterRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.characters.all });
    },
  });
}
