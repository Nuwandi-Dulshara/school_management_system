import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/config/i18n';
import '@/styles/globals.css';
import { App } from '@/App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root mount element #root was not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

