import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'

export interface MountOptions {
  basename: string
  onNavigate?: (url: string) => void
}

const roots = new WeakMap<Element, Root>()

export function mount(el: Element, { basename, onNavigate }: MountOptions): void {
  unmount(el)
  const root = createRoot(el)
  roots.set(el, root)
  root.render(
    <StrictMode>
      <BrowserRouter basename={basename}>
        <App onNavigate={onNavigate} />
      </BrowserRouter>
    </StrictMode>,
  )
}

export function unmount(el: Element): void {
  roots.get(el)?.unmount()
  roots.delete(el)
}
