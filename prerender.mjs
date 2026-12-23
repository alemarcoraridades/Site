import fs from 'node:fs'
import path from 'node:path'
import { render, pages, pageUrl, guideUrl, appFaqs, guides, hubs, hubUrl } from './dist-ssr/entry-server.js'

const out = 'docs'
const site = 'https://alemarcoraridades.com'
const marker = '<div id="root"></div>'
const template = fs.readFileSync(path.join(out, 'index.html'), 'utf-8')

if (!template.includes(marker)) throw new Error(`Não encontrei ${marker} no index.html`)

// Troca o valor de um atributo e avisa se a tag não existir.
const set = (html, regex, value) => {
  if (!regex.test(html)) throw new Error(`Tag não encontrada: ${regex}`)
  return html.replace(regex, (_, before, after) => before + value + after)
}

// Dados estruturados (schema.org): só informações que também aparecem no site.
const org = { '@id': `${site}/#org` }
const app = (name, apple, android, category) => ({
  '@type': 'SoftwareApplication',
  name,
  applicationCategory: category,
  operatingSystem: 'iOS, Android',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  publisher: org,
  sameAs: [apple, `https://play.google.com/store/apps/details?id=${android}`],
})
const apps = {
  finder: app('AleMarco Finder', 'https://apps.apple.com/br/app/alemarco-finder/id6795579241', 'com.alemarco.finder', 'ReferenceApplication'),
  motor: app('AleMarco Motor', 'https://apps.apple.com/br/app/alemarco-motor/id6762020003', 'com.alemarco.motor', 'EducationalApplication'),
  classics: app('AleMarco Classics', 'https://apps.apple.com/us/app/alemarco-classics/id6751519748', 'com.alemarco.classics', 'EducationalApplication'),
}
const work = (type, name, url) => ({ '@type': type, name, url, inLanguage: 'pt-BR', publisher: org })
const items = {
  home: [],
  app: Object.values(apps),
  finder: [apps.finder],
  motor: [apps.motor],
  classics: [apps.classics],
  ebook: [
    work('Book', 'Carro Antigo: Realize seu Sonho Agora', 'https://sonhocarroantigo.com.br/carroantigo'),
    work('Book', 'E-book Motor AP', 'https://sonhocarroantigo.com.br/motorap'),
  ],
  audiobook: [work('Audiobook', 'Carro Antigo: Realize seu Sonho Agora', 'https://pay.kiwify.com.br/klzhB5N')],
}
const structuredData = (page) => {
  const graph = [
    {
      '@type': 'Organization',
      ...org,
      name: 'AleMarco Raridades',
      url: `${site}/`,
      logo: `${site}/logo.jpg`,
      email: 'alemarco.raridades@gmail.com',
      sameAs: [
        'https://www.youtube.com/@alemarco.raridades',
        'https://www.instagram.com/alemarco.raridades',
      ],
    },
    {
      '@type': 'WebPage',
      url: site + page.path,
      name: page.title,
      description: page.description,
      inLanguage: page.lang === 'en' ? 'en' : 'pt-BR',
      publisher: org,
    },
    ...(page.hub
      ? [{
          '@type': 'CollectionPage',
          name: page.title,
          description: page.description,
          url: site + page.path,
          inLanguage: page.lang === 'en' ? 'en' : 'pt-BR',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: hubs
              .find((h) => h.slug === page.hub)[page.lang]
              .groups.flatMap((g) => g.slugs)
              .map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: site + guideUrl(page.lang, s), name: guides.find((x) => x.slug === s)[page.lang].title })),
          },
        }]
      : page.guide
      ? [{
          '@type': 'Article',
          headline: page.headline,
          description: page.description,
          datePublished: page.datePublished,
          image: page.image ? site + page.image : undefined,
          inLanguage: page.lang === 'en' ? 'en' : 'pt-BR',
          mainEntityOfPage: site + page.path,
          author: org,
          publisher: org,
        }]
      : items[page.view]),
  ]
  const faq = page.guide
    ? guides.find((g) => g.slug === page.guide)?.[page.lang]?.faq
    : page.view === 'app'
      ? ['classics', 'motor', 'finder'].flatMap((k) => appFaqs[k][page.lang].items)
      : appFaqs[page.view]?.[page.lang]?.items
  if (faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}

for (const page of pages) {
  const url = site + page.path
  let html = set(template, /(<html lang=")[^"]*(")/, page.lang === 'en' ? 'en' : 'pt-BR')
  html = set(html, /(<title>)[^<]*(<\/title>)/, page.title)
  html = set(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  for (const name of ['description', 'twitter:description']) {
    html = set(html, new RegExp(`(<meta name="${name}" content=")[^"]*(")`), page.description)
  }
  html = set(html, /(<meta property="og:description" content=")[^"]*(")/, page.description)
  html = set(html, /(<meta property="og:title" content=")[^"]*(")/, page.title)
  html = set(html, /(<meta name="twitter:title" content=")[^"]*(")/, page.title)
  html = set(html, /(<meta property="og:url" content=")[^"]*(")/, url)
  html = set(html, /(<meta name="twitter:url" content=")[^"]*(")/, url)

  if (page.image) {
    const img = site + page.image
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, (_, a, b) => a + img + b)
    html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, (_, a, b) => a + img + b)
  }

  const alternates = [['pt-BR', 'pt'], ['en', 'en'], ['x-default', 'pt']]
    .map(([code, lang]) => `<link rel="alternate" hreflang="${code}" href="${site}${page.guide ? guideUrl(lang, page.guide) : page.hub ? hubUrl(lang, page.hub) : pageUrl(lang, page.view)}" />`)
    .join('\n    ')
  html = html.replace('</head>', () => `  ${alternates}\n    ${structuredData(page)}\n  </head>`)
  html = html.replace(marker, () => `<div id="root">${render(page.path)}</div>`)

  const dir = path.join(out, page.path)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}

const urls = pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n')
fs.writeFileSync(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log(`${pages.length} páginas geradas em ${out}/`)
