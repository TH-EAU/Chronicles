import { QueryClient } from '@tanstack/react-query';

// Dexie (via mutations) is the only writer and there's no external sync
// source, so a long staleTime + manual invalidation on mutation is
// intentional here, not an oversight of the default aggressive refetching.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
    },
  },
});
