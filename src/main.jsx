import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GameUI from './GameUI.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GameUI />
  </StrictMode>,
)
