import { useEffect } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

export interface AppProps {
  /** Called whenever React Router navigates, so a host can mirror the URL. */
  onNavigate?: (url: string) => void
}

function Page({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  )
}

function RouteSync({ onNavigate }: AppProps) {
  const { pathname, search, hash } = useLocation()
  useEffect(() => {
    onNavigate?.(pathname + search + hash)
  }, [pathname, search, hash, onNavigate])
  return null
}

export default function App({ onNavigate }: AppProps) {
  return (
    <div className="react-app">
      <RouteSync onNavigate={onNavigate} />
      <nav>
        <strong>React app</strong>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Page title="React Dashboard">Rendered by React Router at /dashboard.</Page>} />
        <Route path="/profile" element={<Page title="React Profile">Rendered by React Router at /profile.</Page>} />
        <Route path="/settings" element={<Page title="React Settings">Rendered by React Router at /settings.</Page>} />
        <Route path="*" element={<Page title="Not found">Unknown React route.</Page>} />
      </Routes>
    </div>
  )
}
