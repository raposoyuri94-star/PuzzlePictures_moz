import { LanguageProvider } from './Language';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><LanguageProvider><App /></LanguageProvider></StrictMode>,
);
