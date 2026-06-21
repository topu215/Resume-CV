import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CVProvider } from './context/CVContext.jsx';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CVProvider>
          <App />
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        </CVProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);