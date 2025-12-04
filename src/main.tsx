import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);

// Register Service Worker with vite-plugin-pwa
const updateSW = registerSW({
    onNeedRefresh() {
        if (confirm('Nueva versión disponible. ¿Actualizar?')) {
            updateSW(true);
        }
    },
    onOfflineReady() {
        console.log('App lista para funcionar sin conexión');
    },
});
