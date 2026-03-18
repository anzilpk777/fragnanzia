
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from './Context/CartContext.jsx';
import { SearchProvider } from './Context/SearchContext.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <SearchProvider>
      <BrowserRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </BrowserRouter>
    </SearchProvider>

  </React.StrictMode>
)
