import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Halaman sudah di-prerender saat build (untuk SEO) → hydrate; saat dev → render biasa
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
