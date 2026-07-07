import { Route, Routes } from 'react-router';
import { AppLayout } from '../shared/components/AppLayout';
import { ProjectsListPage } from '../features/projects-list/ProjectsListPage';
import { ProjectPlaceholderPage } from '../features/project-shell/ProjectPlaceholderPage';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<ProjectsListPage />} />
        <Route path="project/:projectId" element={<ProjectPlaceholderPage />} />
      </Route>
    </Routes>
  );
}
