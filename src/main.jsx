import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#111118',
            color: '#F8FAFC',
            border: '1px solid rgba(139,92,246,0.3)',
            borderRadius: '16px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#8B5CF6', secondary: '#F8FAFC' },
          },
          error: {
            iconTheme: { primary: '#EC4899', secondary: '#F8FAFC' },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
