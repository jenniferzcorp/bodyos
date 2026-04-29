import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { runVolumeLoadValidation } from './lib/calculations.ts';

import { ToastProvider } from './contexts/ToastContext.tsx';

// Run debug validation to ensure volume load calculations match requirements perfectly
runVolumeLoadValidation();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
