import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { eventRepository } from '../repositories/eventRepository';
import { queryKeys } from '../queryKeys';
import type { StoryEvent } from '../types';

export function useEventsByProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.events.byProject(projectId ?? ''),
    queryFn: () => eventRepository.listByProjectId(projectId as string),
    enabled: Boolean(projectId),
  });
}

export function useEventChildrenQuery(parentId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.events.byParent(parentId ?? ''),
    queryFn: () => eventRepository.listChildren(parentId as string),
    enabled: Boolean(parentId),
  });
}

export function useCreateEventMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<StoryEvent, 'id' | 'createdAt' | 'updatedAt'>) =>
      eventRepository.create(input),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.events.byProject(created.projectId) });
      if (created.parentId) {
        queryClient.invalidateQueries({ queryKey: queryKeys.events.byParent(created.parentId) });
      }
    },
  });
}

export function useUpdateEventMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<StoryEvent> }) =>
      eventRepository.update(id, patch),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.events.byProject(updated.projectId) });
    },
  });
}

export function useRemoveEventMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => eventRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.events.all });
    },
  });
}
