import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.html'
import App from './App.jsx'
import './compnentss/Header.jsx'
import './compnentss/Footer.jsx'
import './page/Home.jsx'
import './page/Sell.jsx'
import './pages/Categories.jsx'
import './index.css'
import'./app.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
