import { AppShell, Group, Title } from '@mantine/core';
import { Outlet, useMatch } from 'react-router';

export const APP_HEADER_HEIGHT = 56;

export function AppLayout() {
  const isTimelineRoute = Boolean(useMatch('/project/:projectId'));

  return (
    <AppShell header={{ height: APP_HEADER_HEIGHT }} padding={isTimelineRoute ? 0 : 'md'}>
      <AppShell.Header>
        <Group h="100%" px="md">
          <Title order={3}>Chronicles</Title>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
