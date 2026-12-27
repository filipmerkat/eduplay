import {StrictMode, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

function RodjendaniRedirect() {
  useEffect(() => {
    window.location.replace('/rodjendani.html');
  }, []);
  return null;
}

function CjenikRedirect() {
  useEffect(() => {
    window.location.replace('/cjenik.html');
  }, []);
  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/rodjendani" element={<RodjendaniRedirect />} />
        <Route path="/cjenik" element={<CjenikRedirect />} />
        <Route path="/blog/*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
