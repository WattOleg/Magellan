import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// SDK: Инициализируем только если в Telegram (локально не крашит)
if (typeof window !== 'undefined' && window.Telegram && window.Telegram.WebApp) {
  import('@tma.js/sdk').then(({ init }) => {
    init();
  }).catch(console.warn);
} else {
  console.log('Локальный тест — SDK пропущен');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);