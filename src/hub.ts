import type { Lang } from './guides'

export interface Hub {
  slug: string
  pt: HubText
  en: HubText
}
export interface HubText {
  seoTitle: string
  title: string
  description: string
  intro: string
  groups: { heading: string; slugs: string[] }[]
  offers: { heading: string; text: string }
}

export const hubs: Hub[] = [
  {
    slug: 'gol-quadrado',
    pt: {
      seoTitle: 'Gol quadrado: guias de avaliação e manutenção | AleMarco',
      title: 'Gol quadrado: guias de avaliação, originalidade e manutenção',
      description: 'Guias em vídeo e texto sobre o Gol quadrado: estrutura, originalidade, para-choque, amortecedor e diagnóstico de motor a carburador.',
      intro: 'Reunimos aqui os guias da AleMarco Raridades sobre o Gol quadrado. Cada um traz um vídeo do canal e o passo a passo em texto. Se você está pensando em comprar, comece pela avaliação da estrutura.',
      groups: [
        { heading: 'Antes de comprar: estrutura e originalidade', slugs: ['estrutura', 'tampa-traseira-calafetacao-original', 'cor-do-para-choque-por-ano'] },
        { heading: 'Manutenção', slugs: ['trocar-amortecedor-traseiro'] },
        { heading: 'Motor e diagnóstico', slugs: ['motor-falhando-marcha-lenta', 'motor-pesado-na-partida', 'motor-ruim-como-testar'] },
      ],
      offers: { heading: 'Vai avaliar um Gol quadrado?', text: 'O AleMarco Classics guia a avaliação passo a passo, com score automático e relatório em PDF. A primeira avaliação é grátis.' },
    },
    en: {
      seoTitle: 'Gol quadrado: inspection and maintenance guides | AleMarco',
      title: 'Gol quadrado: inspection, originality and maintenance guides',
      description: 'Video and written guides on the square-body Gol: structure, originality, bumper, shock absorber and carbureted engine diagnosis.',
      intro: 'Here are all AleMarco Raridades guides on the square-body Gol. Each one has a video from the channel and a written step by step. If you are thinking of buying, start with the structure inspection.',
      groups: [
        { heading: 'Before you buy: structure and originality', slugs: ['estrutura', 'tampa-traseira-calafetacao-original', 'cor-do-para-choque-por-ano'] },
        { heading: 'Maintenance', slugs: ['trocar-amortecedor-traseiro'] },
        { heading: 'Engine and diagnosis', slugs: ['motor-falhando-marcha-lenta', 'motor-pesado-na-partida', 'motor-ruim-como-testar'] },
      ],
      offers: { heading: 'About to inspect a Gol quadrado?', text: 'AleMarco Classics guides the evaluation step by step, with an automatic score and a PDF report. Your first evaluation is free.' },
    },
  },
]

export const hubUrl = (lang: Lang, slug: string) => `/${lang === 'en' ? 'en/' : ''}${slug}/`
