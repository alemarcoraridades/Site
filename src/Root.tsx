import React from 'react'
import App from './App.tsx'
import GuidePage from './GuidePage.tsx'
import { parsePath } from './seo'

export default function Root({ path = '/' }: { path?: string }) {
  const { lang, guide } = parsePath(path)
  return guide ? <GuidePage lang={lang} slug={guide} /> : <App path={path} />
}
