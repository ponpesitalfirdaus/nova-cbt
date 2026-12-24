// Titik masuk utama (entry point) aplikasi React NOVA CBT
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Memasang komponen utama App ke elemen #root pada index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
