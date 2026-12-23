import React from 'react'
import App from './App.tsx'
import GuidePage from './GuidePage.tsx'
import GuideHub from './GuideHub.tsx'
import { parsePath } from './seo'

export default function Root({ path = '/' }: { path?: string }) {
  const { lang, guide, hub } = parsePath(path)
  if (hub) return <GuideHub lang={lang} slug={hub} />
  return guide ? <GuidePage lang={lang} slug={guide} /> : <App path={path} />
}
