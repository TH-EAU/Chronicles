import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';
import './index.css';
import { BrowserRouter } from 'react-router';
import { Providers } from './app/providers';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/Chronicles">
      <Providers>
        <App />
      </Providers>
    </BrowserRouter>
  </StrictMode>,
);
