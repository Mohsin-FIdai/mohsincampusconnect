import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/dashboard.css';
import './styles/courses.css';
import './styles/assignments.css';
import './styles/planner.css';
import './styles/resources.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
