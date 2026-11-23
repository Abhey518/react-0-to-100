import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './days/day-01-jsx-components/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
