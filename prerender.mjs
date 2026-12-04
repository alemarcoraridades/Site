import fs from 'node:fs'
import path from 'node:path'
import { render, pages, pageUrl } from './dist-ssr/entry-server.js'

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

  const alternates = [['pt-BR', 'pt'], ['en', 'en'], ['x-default', 'pt']]
    .map(([code, lang]) => `<link rel="alternate" hreflang="${code}" href="${site}${pageUrl(lang, page.view)}" />`)
    .join('\n    ')
  html = html.replace('</head>', () => `  ${alternates}\n  </head>`)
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
