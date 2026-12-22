import React from 'react';
import { createRoot } from 'react-dom/client';
import { Simulation } from './features/simulation';
import './styles/global.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><Simulation /></React.StrictMode>);
