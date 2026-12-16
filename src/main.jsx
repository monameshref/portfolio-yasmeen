import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { loadContent } from './api/content';
import { startTracking } from './api/track';
import './index.css';
import './App.css';
import './styles/lang/en.css';
import './styles/lang/ar.css';

startTracking();

loadContent().catch(() => {}).finally(() => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
));
