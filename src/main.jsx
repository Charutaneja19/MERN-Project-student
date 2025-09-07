import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Router, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import Form from './Form.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='form' element={<Form />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
