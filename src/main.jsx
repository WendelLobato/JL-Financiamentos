// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

console.log('=== APLICAÇÃO INICIANDO ===');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // Comente StrictMode temporariamente
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);

console.log('=== APLICAÇÃO RENDERIZADA ===');