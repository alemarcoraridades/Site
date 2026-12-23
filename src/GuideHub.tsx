import React, { useEffect } from 'react'
import { Youtube, Instagram, Facebook } from 'lucide-react'
import themeColors from './styles/colors'
import { guides, type Lang } from './guides'
import { hubs, hubUrl } from './hub'
import { guideUrl, pageUrl } from './seo'

const labels = {
  pt: { privacy: 'Política de Privacidade', privacyHref: '/privacidade.html', tagline: 'Plataforma Digital para Antigomobilismo', follow: 'Nos acompanhe', home: 'Início', rights: '© 2026 AleMarco Raridades. Todos os direitos reservados.', read: 'Ler o guia' },
  en: { privacy: 'Privacy Policy', privacyHref: '/privacidade_en.html', tagline: 'Digital Platform for Classic Car Enthusiasts', follow: 'Follow us', home: 'Home', rights: '© 2026 AleMarco Raridades. All rights reserved.', read: 'Read the guide' },
}
const serif = '"DM Serif Display", Georgia, serif'
const body = 'Lato, Arial, sans-serif'
const CLASSICS = 'https://sonhocarroantigo.com.br/alemarco-classics'

export default function GuideHub({ lang, slug }: { lang: Lang; slug: string }) {
  const hub = hubs.find((h) => h.slug === slug)!
  useEffect(() => {
    const fontLink = document.createElement('link')
    fontLink.rel = 'stylesheet'
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&display=swap'
    document.head.appendChild(fontLink)
    return () => fontLink.remove()
  }, [])
  const c = hub[lang]
  const L = labels[lang]
  const other: Lang = lang === 'pt' ? 'en' : 'pt'
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F1419', fontFamily: body, color: '#CCCCCC' }}>
      <nav style={{ borderBottom: `1px solid ${themeColors.secondary}33`, backgroundColor: 'rgba(15, 20, 25, 0.98)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between" style={{ height: 64 }}>
          <a href={pageUrl(lang, 'home')}>
            <img src="/logo.jpg" alt="AleMarco Raridades" style={{ height: 40 }} />
          </a>
          <div className="flex items-center" style={{ gap: 16 }}>
            <a href={hubUrl(other, hub.slug)} style={{ color: themeColors.secondary }}>{other.toUpperCase()}</a>
            <a href={pageUrl(lang, 'home')} style={{ color: themeColors.secondary }}>{L.home}</a>
          </div>
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#FFFFFF', fontFamily: serif, lineHeight: 1.2 }}>{c.title}</h1>
        <div className="w-16 h-1 mb-5" style={{ backgroundColor: themeColors.secondary }} />
        <p className="mb-10 text-lg" style={{ lineHeight: 1.8 }}>{c.intro}</p>
        {c.groups.map((g) => (
          <section key={g.heading} className="mb-10">
            <h2 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: serif }}>{g.heading}</h2>
            <div className="w-16 h-1 mb-5" style={{ backgroundColor: themeColors.secondary }} />
            <div className="grid grid-cols-1 gap-4">
              {g.slugs.map((s) => {
                const guide = guides.find((x) => x.slug === s)!
                return (
                  <a key={s} href={guideUrl(lang, s)} className="block p-5 rounded-lg" style={{ backgroundColor: '#1A1F26', border: `1px solid ${themeColors.secondary}33` }}>
                    <h3 className="text-lg font-bold mb-2" style={{ color: '#FFFFFF' }}>{guide[lang].title}</h3>
                    <p className="mb-3" style={{ lineHeight: 1.7 }}>{guide[lang].description}</p>
                    <span style={{ color: themeColors.secondary }}>{L.read}</span>
                  </a>
                )
              })}
            </div>
          </section>
        ))}
        <aside className="my-10 p-6 rounded-xl border" style={{ backgroundColor: '#1A1F26', borderColor: `${themeColors.secondary}55` }}>
          <h2 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: serif }}>{c.offers.heading}</h2>
          <p className="mb-5" style={{ lineHeight: 1.7 }}>{c.offers.text}</p>
          <a href={`${CLASSICS}?utm_source=alemarcoraridades.com&utm_medium=guia&utm_campaign=hub-${hub.slug}-${lang}`} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-3 rounded-lg font-medium" style={{ backgroundColor: themeColors.secondary, color: '#FFFFFF' }}>
            AleMarco Classics
          </a>
        </aside>
      </main>
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t" style={{ backgroundColor: '#0F1419', borderColor: `${themeColors.secondary}33` }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <a href={L.privacyHref} target="_blank" rel="noopener noreferrer" className="block text-sm mb-2" style={{ color: '#CCCCCC' }}>
              {L.privacy}
            </a>
            <p className="text-sm mb-2" style={{ color: '#CCCCCC' }}>{L.rights}</p>
            <p className="text-sm" style={{ color: themeColors.secondary, fontStyle: 'italic' }}>{L.tagline}</p>
          </div>
          <div className="flex md:justify-end items-center space-x-4">
            <span className="text-sm font-medium" style={{ color: '#CCCCCC' }}>{L.follow}</span>
            <a href="https://www.youtube.com/@alemarco.raridades" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ color: themeColors.secondary }}>
              <Youtube className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/alemarco.raridades" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: themeColors.secondary }}>
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.facebook.com/share/1C7QueGm18/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: themeColors.secondary }}>
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
