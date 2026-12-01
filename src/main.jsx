import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Single-page site: any other path (dev server, hosts without the vercel.json redirect) shows / in the URL.
if (location.pathname !== '/') history.replaceState(null, '', '/' + location.search + location.hash)

// The html.js class is set by an inline script in index.html, before the prerendered page paints.
hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <App />
  </StrictMode>,
)
