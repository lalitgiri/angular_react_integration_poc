import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'

export const BASENAME = '/react'

// Standalone mode (npm run dev): serve the app under the same /react basename.
if (!location.pathname.startsWith(BASENAME)) {
  history.replaceState(null, '', BASENAME + '/dashboard')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={BASENAME}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
