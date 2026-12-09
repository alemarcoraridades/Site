import React from 'react'
import { appFaqs, type AppKey } from './faqs'
import type { Lang } from './seo'

export default function AppFaq({ app, lang }: { app: AppKey; lang: Lang }) {
  const c = appFaqs[app][lang]
  return (
    <section
      id={`${app}-faq`}
      className="py-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#0F1419' }}
    >
      <div className="max-w-3xl mx-auto" style={{ color: '#CCCCCC', fontFamily: '"Lato", Arial, sans-serif' }}>
        <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}>
          {c.heading}
        </h2>
        <div className="w-16 h-1 mb-6" style={{ backgroundColor: '#F7A600' }} />
        {c.items.map((f) => (
          <div key={f.q} className="mb-5">
            <h3 className="text-lg font-bold mb-1" style={{ color: '#FFFFFF' }}>{f.q}</h3>
            <p style={{ lineHeight: 1.7 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
