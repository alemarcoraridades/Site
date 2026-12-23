import React from 'react'
import { renderToString } from 'react-dom/server'
import Root from './Root.tsx'

export { pages, pageUrl, guideUrl } from './seo'
export { appFaqs } from './faqs'
export { guides } from './guides'
export { hubs, hubUrl } from './hub'

export const render = (path: string) =>
  renderToString(
    <React.StrictMode>
      <Root path={path} />
    </React.StrictMode>,
  )
