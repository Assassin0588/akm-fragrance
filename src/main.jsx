import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import faviconUrl from './assets/akm logo.jpeg'

const favicon = document.querySelector("link[rel='icon']")
if (favicon) {
  favicon.href = faviconUrl
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
