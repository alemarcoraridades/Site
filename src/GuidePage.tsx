import React, { useEffect } from 'react'
import { Youtube, Instagram, Facebook } from 'lucide-react'
import themeColors from './styles/colors'
import { guides, type Lang } from './guides'
import { guideUrl, pageUrl } from './seo'

const labels = {
  pt: { privacy: 'Política de Privacidade', privacyHref: '/privacidade.html', tagline: 'Plataforma Digital para Antigomobilismo', follow: 'Nos acompanhe', home: 'Início', video: 'Assista ao vídeo', faq: 'Perguntas frequentes', youtube: 'Ver no YouTube', rights: '© 2026 AleMarco Raridades. Todos os direitos reservados.', apps: 'Conheça os apps' },
  en: { privacy: 'Privacy Policy', privacyHref: '/privacidade_en.html', tagline: 'Digital Platform for Classic Car Enthusiasts', follow: 'Follow us', home: 'Home', video: 'Watch the video', faq: 'Frequently asked questions', youtube: 'Watch on YouTube', rights: '© 2026 AleMarco Raridades. All rights reserved.', apps: 'Meet the apps' },
}

const Bar = ({ className = 'mb-5' }: { className?: string }) => (
  <div className={`w-16 h-1 ${className}`} style={{ backgroundColor: themeColors.secondary }} />
)

const serif = '"DM Serif Display", Georgia, serif'
const body = 'Lato, Arial, sans-serif'

const utm = (url: string, slug: string) =>
  `${url}?utm_source=alemarcoraridades.com&utm_medium=guia&utm_campaign=${slug}`

export default function GuidePage({ lang, slug }: { lang: Lang; slug: string }) {
  const guide = guides.find((g) => g.slug === slug)!

  // O index.css força a fonte Rajdhani em todo o site; o App.tsx a carrega, então a página do guia também precisa.
  useEffect(() => {
    const fontLink = document.createElement('link')
    fontLink.rel = 'stylesheet'
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&display=swap'
    document.head.appendChild(fontLink)
    return () => fontLink.remove()
  }, [])

  const c = guide[lang]
  const L = labels[lang]
  const other: Lang = lang === 'pt' ? 'en' : 'pt'
  const watch = `https://youtu.be/${guide.videoId}`
  const offers = (
    <aside className="my-10 p-6 rounded-xl border" style={{ backgroundColor: '#1A1F26', borderColor: `${themeColors.secondary}55` }}>
      <h2 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: serif }}>{c.offers.heading}</h2>
              <Bar />
      <div className={`grid grid-cols-1 gap-5 ${c.offers.cards.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {c.offers.cards.map((o) => (
          <div key={o.title} className="p-5 rounded-lg flex flex-col" style={{ backgroundColor: '#0F1419', border: `1px solid ${themeColors.secondary}33` }}>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#FFFFFF' }}>{o.title}</h3>
            <p className="mb-5 flex-1" style={{ lineHeight: 1.7 }}>{o.text}</p>
            <a
              href={utm(o.url, `${guide.slug}-${lang}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-5 py-3 rounded-lg font-medium"
              style={{ backgroundColor: themeColors.secondary, color: '#FFFFFF' }}
            >
              {o.button}
            </a>
          </div>
        ))}
      </div>
    </aside>
  )
  const link = { color: themeColors.secondary, textDecoration: 'underline' } as const

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F1419', fontFamily: body, color: '#CCCCCC' }}>
      <nav style={{ borderBottom: `1px solid ${themeColors.secondary}33`, backgroundColor: 'rgba(15, 20, 25, 0.98)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between" style={{ height: 64 }}>
          <a href={pageUrl(lang, 'home')}>
            <img src="/logo.jpg" alt="AleMarco Raridades" style={{ height: 40 }} />
          </a>
          <div className="flex items-center" style={{ gap: 16 }}>
            <a href={guideUrl(other, guide.slug)} style={{ color: themeColors.secondary }}>{other.toUpperCase()}</a>
            <a href={pageUrl(lang, 'home')} style={{ color: themeColors.secondary }}>{L.home}</a>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <article>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#FFFFFF', fontFamily: serif, lineHeight: 1.2 }}>
            {c.title}
          </h1>
          <Bar className="mb-5" />
          <p className="text-sm mb-8" style={{ color: themeColors.secondary }}>{c.updated}</p>

          {c.intro.map((p, i) => (
            <p key={i} className="mb-4 text-lg" style={{ lineHeight: 1.8 }}>{p}</p>
          ))}

          <div className="my-8 rounded-xl overflow-hidden" style={{ aspectRatio: '16 / 9', backgroundColor: '#000' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${guide.videoId}`}
              title={`${L.video}: ${c.title}`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          </div>
          <p className="mb-10 text-sm">
            <a href={watch} target="_blank" rel="noopener noreferrer" style={link}>{L.youtube}</a>
          </p>

          {c.sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: serif }}>{s.heading}</h2>
              <Bar />
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="mb-4" style={{ lineHeight: 1.8 }}>{p}</p>
              ))}
              {s.items && (
                <ul className="mb-4 space-y-3" style={{ paddingLeft: '1.1rem', listStyle: 'disc' }}>
                  {s.items.map((it) => (
                    <li key={it.name} style={{ lineHeight: 1.7 }}>
                      <strong style={{ color: '#FFFFFF' }}>{it.name}.</strong> {it.text}
                    </li>
                  ))}
                </ul>
              )}
              {s.figures?.map((f) => (
                <figure key={f.file} className="my-6 mx-auto" style={{ maxWidth: f.w < f.h ? 520 : '100%' }}>
                  <img
                    src={f.file}
                    alt={f.alt}
                    width={f.w}
                    height={f.h}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-lg"
                    style={{ height: 'auto' }}
                  />
                  <figcaption className="mt-2 text-sm" style={{ color: '#AAAAAA' }}>{f.caption}</figcaption>
                </figure>
              ))}
              {s.chapters && (
                <ul className="mb-4 space-y-2" style={{ listStyle: 'none', padding: 0 }}>
                  {s.chapters.map((ch) => (
                    <li key={ch.seconds}>
                      <a href={`${watch}?t=${ch.seconds}`} target="_blank" rel="noopener noreferrer" style={link}>
                        {Math.floor(ch.seconds / 60)}:{String(ch.seconds % 60).padStart(2, '0')}
                      </a>{' '}
                      {ch.label}
                    </li>
                  ))}
                </ul>
              )}
              {s.watch && (
                <p>
                  <a href={`${watch}?t=${s.watch.seconds}`} target="_blank" rel="noopener noreferrer" style={link}>
                    {s.watch.label}
                  </a>
                </p>
              )}
              {s.offer && offers}
            </section>
          ))}

          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: serif }}>{L.faq}</h2>
              <Bar />
            {c.faq.map((f) => (
              <div key={f.q} className="mb-5">
                <h3 className="text-lg font-bold mb-1" style={{ color: '#FFFFFF' }}>{f.q}</h3>
                <p style={{ lineHeight: 1.7 }}>{f.a}</p>
              </div>
            ))}
          </section>

          {offers}

          <p className="text-sm">
            <a href={pageUrl(lang, 'app')} style={link}>{L.apps}</a>
            {' · '}
            <a href={pageUrl(lang, 'motor')} style={link}>AleMarco Motor</a>
            {' · '}
            <a href={pageUrl(lang, 'ebook')} style={link}>E-books</a>
          </p>
        </article>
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
