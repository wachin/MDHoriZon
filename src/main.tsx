import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { initialiseTheme } from './core/theme/store'
// The visual system first: every other stylesheet consumes its variables.
import './styles/theme.css'
// KaTeX ships its own stylesheet *and* its own web fonts. Without this import the maths renders as
// unstyled positioning markup. It is imported at the application entry, not from the rendering core,
// so that the core keeps no side-effectful imports of its own.
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App.tsx'
import { registerServiceWorker } from './pwa/register'

// Before the first render: the theme is an attribute on `<html>`, so resolving it inside a component
// would paint the wrong one for a frame.
initialiseTheme()

const container = document.getElementById('root')!
// The build prerenders each page: its root carries the pathname it was rendered for, so hydration
// starts from the same route. A page without it (dev, tests) is rendered from scratch.
const initialPathname = container.dataset.pathname
const app = (
  <StrictMode>
    <App initialPathname={initialPathname} />
  </StrictMode>
)

if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)

// After the first render: registering earlier would compete with the assets this page is loading.
registerServiceWorker()
