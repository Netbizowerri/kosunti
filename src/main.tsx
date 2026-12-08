import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { initFormValidation } from './utils/formValidation';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root container "#root" was not found in the document.');

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Page-level bridge between :user-invalid and aria-invalid / aria-describedby.
initFormValidation();