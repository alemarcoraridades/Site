import React from 'react'
import ReactDOM from 'react-dom/client'
import Root from './Root.tsx'
import './index.css'
import './styles/typography.css'

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <Root path={window.location.pathname} />
  </React.StrictMode>
)

// Em produção o HTML já vem pronto; no `npm run dev` a div está vazia.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
