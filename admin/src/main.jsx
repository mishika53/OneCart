import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import React from 'react';
import ReactDOM from "react-dom/client"
import AuthContext from './context/AuthContext.jsx'
import AdminContext from './context/AdminContext.jsx';

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <AuthContext>
      <AdminContext>
        <App />
      </AdminContext>
    </AuthContext>
    </BrowserRouter>
  </React.StrictMode>
);
