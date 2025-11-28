/**
 * Web 端入口文件
 */
import './i18n';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.web';
import './index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

createRoot(container).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

