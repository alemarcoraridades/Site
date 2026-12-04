import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export { pages, pageUrl } from './seo'

export const render = (path: string) =>
  renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>,
  )
