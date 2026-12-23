import { guides } from './guides'
import { hubs, hubUrl } from './hub'

export type Lang = 'pt' | 'en'
export type View = 'home' | 'app' | 'finder' | 'motor' | 'classics' | 'ebook' | 'audiobook'

const slugs: Record<View, string> = {
  home: '',
  app: 'apps',
  finder: 'finder',
  motor: 'motor',
  classics: 'classics',
  ebook: 'ebooks',
  audiobook: 'audiobook',
}

// Título e descrição de cada página, em português e inglês.
const meta: Record<View, Record<Lang, [string, string]>> = {
  home: {
    pt: ['AleMarco Raridades | Apps e Guias para Carros Clássicos', 'Encontre, avalie e cuide de carros clássicos com os apps, guias digitais e conteúdos da AleMarco Raridades.'],
    en: ['AleMarco Raridades | Apps and Guides for Classic Cars', 'Find, evaluate and care for classic cars with AleMarco Raridades apps, digital guides and content.'],
  },
  app: {
    pt: ['Apps para Carros Clássicos | AleMarco Raridades', 'Conheça os apps AleMarco Finder, Motor e Classics para encontrar, cuidar e avaliar carros clássicos.'],
    en: ['Classic Car Apps | AleMarco Raridades', 'Meet AleMarco Finder, Motor and Classics: apps to find, care for and evaluate classic cars.'],
  },
  finder: {
    pt: ['AleMarco Finder: busca de anúncios de carros clássicos', 'Defina seus critérios e encontre anúncios de carros clássicos de diferentes plataformas em um só lugar.'],
    en: ['AleMarco Finder: classic car listing search', 'Set your criteria and find classic car ads from different platforms in one place.'],
  },
  motor: {
    pt: ['AleMarco Motor: manutenção de carros clássicos', 'Painel para controlar manutenções, diagnosticar por sintomas e acompanhar o histórico do seu carro clássico.'],
    en: ['AleMarco Motor: classic car maintenance', 'Dashboard to manage maintenance, diagnose by symptoms and track your classic car history.'],
  },
  classics: {
    pt: ['AleMarco Classics: avaliação de carros antigos', 'Avalie antes de comprar: fluxo guiado, score automático, relatório em PDF e funcionamento offline.'],
    en: ['AleMarco Classics: classic car evaluation', 'Evaluate before you buy: guided flow, automatic score, PDF report and offline use.'],
  },
  ebook: {
    pt: ['E-books de Carros Antigos e Motor AP | AleMarco Raridades', 'Guias para avaliar carros antigos com segurança e fazer a manutenção do motor AP de forma descomplicada.'],
    en: ['Classic Car and AP Engine E-books | AleMarco Raridades', 'Guides to evaluate classic cars with confidence and maintain your AP engine the simple way.'],
  },
  audiobook: {
    pt: ['Audiobook Carro Antigo: Realize seu Sonho | AleMarco', 'Escute em formato narrado todo o conteúdo do e-book Carro Antigo: Realize seu Sonho Agora.'],
    en: ['Classic Car Audiobook in Portuguese | AleMarco', 'The full classic car e-book in narrated format. Audio available in Portuguese only.'],
  },
}

export const pageUrl = (lang: Lang, view: View) => {
  const parts = [lang === 'en' ? 'en' : '', slugs[view]].filter(Boolean)
  return parts.length ? `/${parts.join('/')}/` : '/'
}

export const guideUrl = (lang: Lang, slug: string) => {
  const dir = guides.find((g) => g.slug === slug)?.dir ?? 'guias'
  return `/${lang === 'en' ? 'en/' : ''}${dir}/${slug}/`
}

export const parsePath = (path: string): { lang: Lang; view: View; guide: string | null; hub: string | null } => {
  const parts = path.split('/').filter((p) => p && p !== 'index.html')
  const lang: Lang = parts[0] === 'en' ? 'en' : 'pt'
  const rest = lang === 'en' ? parts.slice(1) : parts
  if (guides.some((g) => g.dir === rest[0] && g.slug === rest[1])) {
    return { lang, view: 'home', guide: rest[1], hub: null }
  }
  if (rest.length === 1 && hubs.some((h) => h.slug === rest[0])) {
    return { lang, view: 'home', guide: null, hub: rest[0] }
  }
  const slug = rest[0] ?? ''
  const view = (Object.keys(slugs) as View[]).find((v) => slugs[v] === slug) ?? 'home'
  return { lang, view, guide: null, hub: null }
}

type Page = { lang: Lang; view: View; guide?: string; hub?: string; path: string; title: string; description: string; headline?: string; datePublished?: string; image?: string }

export const pages: Page[] = [
  ...(['pt', 'en'] as Lang[]).flatMap((lang) =>
    (Object.keys(slugs) as View[]).map((view) => ({
      lang,
      view,
      path: pageUrl(lang, view),
      title: meta[view][lang][0],
      description: meta[view][lang][1],
    })),
  ),
  ...(['pt', 'en'] as Lang[]).flatMap((lang) =>
    hubs.map((h) => ({
      lang,
      view: 'home' as View,
      hub: h.slug,
      path: hubUrl(lang, h.slug),
      title: h[lang].seoTitle,
      description: h[lang].description,
    })),
  ),
  ...(['pt', 'en'] as Lang[]).flatMap((lang) =>
    guides.map((g) => ({
      lang,
      view: 'home' as View,
      guide: g.slug,
      path: guideUrl(lang, g.slug),
      title: g[lang].seoTitle,
      description: g[lang].description,
      headline: g[lang].title,
      datePublished: g.datePublished,
      image: g.image,
    })),
  ),
]
