import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { ThemeProvider } from './providers/ThemeProvider.tsx';
import { ProjectsProvider } from './providers/ProjectsProvider.tsx';

/**
 * Entry Point da Aplicação
 * Envolve o App com os Providers (Context API)
 * Ordem: ThemeProvider (externo) -> ProjectsProvider (interno) -> App
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ProjectsProvider>
        <App />
      </ProjectsProvider>
    </ThemeProvider>
  </StrictMode>
);
