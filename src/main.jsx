import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { routes } from './pages/routes'

import { CartProvider } from "./context/CartProvider";
const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
)