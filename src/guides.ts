export type Lang = 'pt' | 'en'

export interface Figure {
  file: string
  w: number
  h: number
  alt: string
  caption: string
}

const photo = (name: string, w: number, h: number, alt: string, caption: string): Figure => ({
  file: `/gol-quadrado/${name}.jpg`,
  w,
  h,
  alt,
  caption,
})

export interface Section {
  heading: string
  paragraphs?: string[]
  offer?: boolean
  figures?: Figure[]
  items?: { name: string; text: string }[]
  watch?: { seconds: number; label: string }
}

export interface GuideText {
  seoTitle: string
  title: string
  description: string
  updated: string
  intro: string[]
  sections: Section[]
  faq: { q: string; a: string }[]
  offers: {
    heading: string
    classics: { title: string; text: string; button: string }
    ebook: { title: string; text: string; button: string }
  }
}

export interface Guide {
  slug: string
  videoId: string
  datePublished: string
  image: string
  classicsUrl: string
  ebookUrl: string
  pt: GuideText
  en: GuideText
}

export const guides: Guide[] = [
  {
    slug: 'estrutura',
    videoId: 'VgQiG75be2o',
    datePublished: '2026-12-06',
    image: '/gol-quadrado/gol-quadrado-etiquetas-cofre-do-motor.jpg',
    classicsUrl: 'https://sonhocarroantigo.com.br/alemarco-classics',
    ebookUrl: 'https://sonhocarroantigo.com.br/carroantigo',
    pt: {
      seoTitle: 'Como avaliar a estrutura do Gol Quadrado | AleMarco',
      title: 'Como avaliar a estrutura do Gol Quadrado antes de comprar',
      description:
        'Avalie a estrutura do Gol, Voyage, Saveiro e Parati quadrados (1982 a 1998): ferrugem, túnel que trinca, longarinas, cofre do motor e porta-malas.',
      updated: 'Publicado em 6 de dezembro de 2026',
      intro: [
        'Você está procurando um Gol, Voyage, Saveiro ou Parati quadrado para comprar e não sabe exatamente o que olhar? Este guia acompanha o vídeo abaixo, em que mostro como fazer a avaliação estrutural desses carros.',
        'São dicas importantes que podem te salvar de comprar um carro ruim. No vídeo, falo de todos os pontos de atenção da estrutura: os pontos frágeis, os que oxidam com facilidade e outros.',
      ],
      sections: [
        {
          heading: 'Quais carros este guia cobre',
          paragraphs: [
            'O guia vale para os modelos produzidos de 1982 a 1998: Gol, Voyage, Parati e Saveiro. Passat, Santana e Quantum também entram, com algumas diferenças.',
          ],
        },
        {
          heading: 'Por que avaliar primeiro a estrutura',
          paragraphs: [
            'A parte inferior do veículo reúne o assoalho, as caixas de roda, as caixas de ar e outros itens relevantes da estrutura. É aqui que encontramos as maiores contradições em relação à aparência externa do carro.',
            'A ação do tempo, com oxidação e ferrugem, pode condenar um veículo com estrutura selada (sem batidas). Defeitos de projeto também são comuns em alguns modelos e podem causar rachaduras e outros problemas estruturais.',
          ],
        },
        {
          heading: 'Assoalho, caixas de roda e caixas de ar',
          items: [
            { name: 'Ferrugem', text: 'Nesta parte, a ferrugem pode comprometer a estrutura. Procure oxidação nas junções das peças, no assoalho e nas caixas de roda. Desconfie de reparos incomuns feitos com massa ou fibra de vidro: já vi carros reparados com esse material.' },
            { name: 'Amassados e imperfeições', text: 'Verifique se há amassados ou raspados no assoalho. Isso pode indicar que o carro já foi rebaixado ou pegou algum buraco profundo.' },
            { name: 'Trincas e rachaduras', text: 'É difícil avaliar sem um elevador, mas, se tiver a oportunidade, verifique os pontos de reforço estrutural do assoalho, como o túnel e as longarinas.' },
          ],
          figures: [
            photo('gol-quadrado-assoalho-visto-de-baixo', 750, 1000, 'Assoalho de um carro visto de baixo, no elevador, com tanque de combustível, escapamento e eixo traseiro', 'Assoalho visto de baixo, no elevador: a melhor posição para avaliar ferrugem, reparos e trincas.'),
            photo('gol-quadrado-caixa-de-roda-fibra-de-vidro', 1200, 675, 'Reparo com manta de fibra de vidro pintada em uma caixa de roda', 'Caixa de roda reparada com fibra de vidro. Desconfie desse tipo de reparo.'),
          ],
        },
        {
          heading: 'Túnel do Gol Quadrado: o defeito crônico',
          paragraphs: [
            'A linha quadrada da VW (plataforma BX) tem um defeito crônico que aparece até em carros totalmente originais: o túnel da caixa de câmbio trinca, e a extensão da trinca pode comprometer a estrutura do carro.',
            'No vídeo, o túnel aparece a partir de 5:40.',
          ],
          watch: { seconds: 340, label: 'Ver o trecho do túnel (5:40)' },
          offer: true,
        },
        {
          heading: 'Cofre do motor',
          paragraphs: [
            'Além da avaliação visual dos componentes mecânicos, o cofre do motor permite avaliar pontos estruturais e identificar se o veículo sofreu alguma colisão dianteira.',
          ],
          items: [
            { name: 'Trincas e rachaduras', text: 'Na maioria dos carros de tração dianteira, é nessa região que a tração é aplicada. Avalie as partes que sofrem maior tensão: longarinas, túnel e torres da suspensão. Alguns projetos de carroceria são mais vulneráveis a esse problema.' },
            { name: 'Motor limpo demais', text: 'Motores extremamente limpos podem esconder vazamentos ou outros problemas. Prefira o motor sujo: se houver vazamento, você percebe com facilidade.' },
            { name: 'Etiquetas de identificação', text: 'Não se prenda a este item. Se tiver os adesivos, tudo bem; se não tiver, isso não quer dizer que o carro não seja original. Vale mais uma etiqueta original suja ou rasgada do que uma novinha comprada na internet, pois a região do motor é suja e é pouco provável que as identificações fiquem impecáveis por tantos anos.' },
          ],
          figures: [
            photo('gol-quadrado-etiquetas-cofre-do-motor', 1200, 1200, 'Quatro etiquetas de identificação no cofre do motor de um Gol quadrado: etiqueta numerada, etiqueta de regulagem com lubrificantes recomendados, aviso do reservatório de compensação e plaqueta da Autolatina Brasil', 'Etiquetas de identificação do cofre do motor: etiqueta numerada, regulagem e lubrificantes, aviso do reservatório de compensação e plaqueta da Autolatina.'),
            photo('gol-quadrado-painel-dianteiro-cofre-do-motor', 1200, 1385, 'Canto do cofre do motor de um Gol quadrado, com radiador, reservatório do lavador e plaqueta da Volkswagen do Brasil no painel dianteiro', 'Painel dianteiro com a plaqueta da fábrica e a junção com o paralama. O padrão das calafetações ajuda a mostrar se houve troca de peças.'),
          ],
        },
        {
          heading: 'Porta-malas',
          paragraphs: [
            'Assim como o cofre do motor, o porta-malas traz informações importantes sobre a integridade do painel traseiro. Com isso, é possível verificar se o carro sofreu colisão traseira e como estão os itens de acabamento.',
          ],
          items: [
            { name: 'Calafetações', text: 'O padrão das calafetações mostra se alguma peça já foi substituída (tampa do porta-malas, painel traseiro etc.). Verifique se está tudo no padrão original.' },
            { name: 'Ferrugem', text: 'Avalie onde pode haver acúmulo de água, como junto às borrachas e na caixa do estepe. Esses pontos são mais sujeitos à oxidação.' },
            { name: 'Acessórios', text: 'Verifique o estado dos carpetes, do tampão, da capa do estepe, do estepe, do conjunto de ferramentas e do triângulo de segurança. De preferência, todas as peças devem ser originais e sem modificações. O tampão costuma ser cortado para instalar alto-falantes, o que diminui a originalidade e pode desvalorizar o veículo.' },
          ],
          figures: [
            photo('gol-quadrado-assoalho-carpete-levantado', 1200, 900, 'Carpete levantado mostrando o piso de chapa e as placas de isolamento por dentro do carro', 'Carpete levantado para conferir o estado do piso de chapa.'),
          ],
        },
        {
          heading: 'Resumo: os principais pontos da estrutura',
          paragraphs: ['Estes são os pontos que mostro no vídeo.'],
          items: [
            { name: 'Assoalho', text: 'Piso da carroceria.' },
            { name: 'Caixas de ar', text: 'Região de entrada de ar, junto ao para-brisa.' },
            { name: 'Longarinas', text: 'Vigas que correm ao longo da carroceria e sustentam a estrutura.' },
            { name: 'Caixas de roda', text: 'Cavas onde as rodas giram, por dentro dos paralamas.' },
            { name: 'Túnel', text: 'Elevação no centro do assoalho, ao longo do carro.' },
            { name: 'Torres', text: 'Apoios da suspensão, onde ficam os amortecedores.' },
            { name: 'Painel dianteiro', text: 'Painel frontal do carro.' },
            { name: 'Junções dos paralamas (“macarrão”)', text: 'Região de união dos paralamas com o restante da carroceria.' },
            { name: 'Painel traseiro', text: 'Painel da parte de trás da carroceria.' },
          ],
        },
      ],
      faq: [
        { q: 'Quais carros este guia cobre?', a: 'Gol, Voyage, Parati e Saveiro quadrados, de 1982 a 1998. Passat, Santana e Quantum também entram, com algumas diferenças.' },
        { q: 'Quais são os principais pontos da estrutura do Gol Quadrado a avaliar?', a: 'Assoalho, caixas de ar, longarinas, caixas de roda, túnel, torres, painel dianteiro, junções dos paralamas (macarrão) e painel traseiro.' },
        { q: 'O túnel do Gol Quadrado trinca?', a: 'Sim. A linha quadrada da VW (plataforma BX) tem um defeito crônico: o túnel da caixa de câmbio trinca, até em carros totalmente originais, e a extensão da trinca pode comprometer a estrutura do carro.' },
        { q: 'Em que minuto do vídeo aparece o túnel?', a: 'A partir de 5:40.' },
        { q: 'Como saber se o assoalho já teve reparo?', a: 'Procure reparos incomuns com massa ou fibra de vidro, ferrugem nas junções das peças e amassados ou raspados que indiquem que o carro já foi rebaixado.' },
        { q: 'Motor muito limpo é bom sinal?', a: 'Não necessariamente. Motores extremamente limpos podem esconder vazamentos ou outros problemas. Prefira o motor sujo.' },
        { q: 'O carro precisa ter as etiquetas de identificação originais?', a: 'Não. A falta delas não quer dizer que o carro não seja original. Vale mais uma etiqueta original suja ou rasgada do que uma nova comprada na internet.' },
      ],
      offers: {
        heading: 'Vai avaliar um Gol Quadrado?',
        classics: {
          title: 'AleMarco Classics',
          text: 'Avalie antes de comprar. Fluxo guiado passo a passo, score automático, relatório completo em PDF e funcionamento offline. A primeira avaliação é grátis.',
          button: 'Baixar o AleMarco Classics',
        },
        ebook: {
          title: 'E-book de avaliação',
          text: 'O guia completo para iniciantes avaliarem carros antigos com segurança.',
          button: 'Quero avaliar meu próximo carro antigo',
        },
      },
    },
    en: {
      seoTitle: 'How to inspect a Gol Quadrado’s structure | AleMarco',
      title: 'How to inspect the structure of a Gol Quadrado before buying',
      description:
        'Inspect the structure of the square-body VW Gol, Voyage, Saveiro and Parati (1982–1998): rust, the cracking tunnel, side rails, engine bay and trunk.',
      updated: 'Published on December 6, 2026',
      intro: [
        'Are you looking for a square-body Gol, Voyage, Saveiro or Parati and not sure what to check? This guide goes with the video below, where I show how to do a structural inspection of these cars.',
        'These are important tips that can save you from buying a bad car. In the video I cover all the structural points of attention: the weak spots, the ones that rust easily and more.',
      ],
      sections: [
        {
          heading: 'Which cars this guide covers',
          paragraphs: ['The guide applies to models built from 1982 to 1998: Gol, Voyage, Parati and Saveiro. Passat, Santana and Quantum are also covered, with some differences.'],
        },
        {
          heading: 'Why inspect the structure first',
          paragraphs: [
            'The underside of the car includes the floor pan, the wheel wells, the air boxes and other relevant structural parts. This is where we find the biggest contradictions with the car’s outward appearance.',
            'Time, rust and corrosion can condemn a car with a sealed structure (no accident damage). Design flaws are also common in some models and can cause cracks and other structural problems.',
          ],
        },
        {
          heading: 'Floor pan, wheel wells and air boxes',
          items: [
            { name: 'Rust', text: 'Rust in this area can compromise the structure. Look for corrosion at the joints between parts, on the floor pan and in the wheel wells. Be wary of unusual repairs made with body filler or fiberglass: I have seen cars repaired with that material.' },
            { name: 'Dents and imperfections', text: 'Check for dents or scrapes on the floor pan. They can indicate that the car was lowered or hit a deep pothole.' },
            { name: 'Cracks', text: 'It is hard to assess without a lift, but if you get the chance, check the structural reinforcement points of the floor pan, such as the tunnel and the side rails.' },
          ],
          figures: [
            photo('gol-quadrado-assoalho-visto-de-baixo', 750, 1000, 'Underside of a car on a lift, showing the floor pan, fuel tank, exhaust and rear axle', 'The floor pan seen from below, on a lift: the best position to check for rust, repairs and cracks.'),
            photo('gol-quadrado-caixa-de-roda-fibra-de-vidro', 1200, 675, 'Painted fiberglass mat repair in a wheel well', 'Wheel well repaired with fiberglass. Be wary of this kind of repair.'),
            photo('gol-quadrado-assoalho-carpete-levantado', 1200, 900, 'Carpet lifted to show the sheet-metal floor and sound-deadening pads inside the car', 'Carpet lifted to check the condition of the sheet-metal floor.'),
          ],
        },
        {
          heading: 'The Gol Quadrado tunnel: a chronic defect',
          paragraphs: [
            'VW’s square-body line (BX platform) has a chronic defect that shows up even in fully original cars: the gearbox tunnel cracks, and the extent of the crack can compromise the car’s structure.',
            'In the video, the tunnel appears from 5:40.',
          ],
          watch: { seconds: 340, label: 'Watch the tunnel section (5:40)' },
          offer: true,
        },
        {
          heading: 'Engine bay',
          paragraphs: ['Besides a visual check of the mechanical components, the engine bay lets you assess structural points and tell whether the car has had a front-end collision.'],
          items: [
            { name: 'Cracks', text: 'In most front-wheel-drive cars, this is where traction is applied. Check the parts under the most stress: side rails, tunnel and suspension towers. Some body designs are more vulnerable to this problem.' },
            { name: 'Overly clean engine', text: 'Extremely clean engines can hide leaks or other problems. Prefer a dirty engine: if there is a leak, you will notice it easily.' },
            { name: 'Identification labels', text: 'Do not get hung up on this. If the stickers are there, fine; if not, it does not mean the car is not original. A dirty or torn original label is worth more than a brand-new one bought online, because the engine bay gets dirty and it is unlikely that labels stay perfect for so many years.' },
          ],
          figures: [
            photo('gol-quadrado-etiquetas-cofre-do-motor', 1200, 1200, 'Four identification labels in the engine bay of a square-body Gol: a numbered sticker, a tuning label with recommended lubricants, a coolant reservoir warning and an Autolatina Brasil plate', 'Engine bay identification labels: numbered sticker, tuning and lubricants, coolant reservoir warning and the Autolatina plate.'),
            photo('gol-quadrado-painel-dianteiro-cofre-do-motor', 1200, 1385, 'Corner of the engine bay of a square-body Gol, with the radiator, washer reservoir and a Volkswagen do Brasil plate on the front panel', 'Front panel with the factory plate and the joint with the fender. The seam sealer pattern helps show whether parts were replaced.'),
          ],
        },
        {
          heading: 'Trunk',
          paragraphs: ['Like the engine bay, the trunk gives important information about the integrity of the rear panel. You can tell whether the car had a rear collision and how the trim items are doing.'],
          items: [
            { name: 'Seam sealer', text: 'The pattern of the seam sealer shows whether a part has been replaced (trunk lid, rear panel, etc.). Check that everything follows the original pattern.' },
            { name: 'Rust', text: 'Look where water can collect, such as around the rubber seals and in the spare-wheel well. These spots are more prone to corrosion.' },
            { name: 'Accessories', text: 'Check the condition of the carpets, the parcel shelf, the spare-wheel cover, the spare, the tool kit and the warning triangle. Ideally, all parts should be original and unmodified. The parcel shelf is often cut to fit speakers, which reduces originality and can lower the car’s value.' },
          ],
          figures: [
            photo('gol-quadrado-assoalho-carpete-levantado', 1200, 900, 'Carpet lifted to show the sheet-metal floor and sound-deadening pads inside the car', 'Carpet lifted to check the condition of the sheet-metal floor.'),
          ],
        },
        {
          heading: 'Summary: the main structural points',
          paragraphs: ['These are the points I show in the video.'],
          items: [
            { name: 'Floor pan', text: 'The floor of the body.' },
            { name: 'Air boxes', text: 'The air intake area next to the windshield.' },
            { name: 'Side rails', text: 'Beams running along the body that support the structure.' },
            { name: 'Wheel wells', text: 'The arches where the wheels turn, inside the fenders.' },
            { name: 'Tunnel', text: 'The raised section in the center of the floor, along the car.' },
            { name: 'Strut towers', text: 'Suspension mounts, where the shock absorbers sit.' },
            { name: 'Front panel', text: 'The front panel of the car.' },
            { name: 'Fender joints (“macarrão”)', text: 'Where the fenders join the rest of the body.' },
            { name: 'Rear panel', text: 'The panel at the back of the body.' },
          ],
        },
      ],
      faq: [
        { q: 'Which cars does this guide cover?', a: 'Square-body Gol, Voyage, Parati and Saveiro, from 1982 to 1998. Passat, Santana and Quantum are also covered, with some differences.' },
        { q: 'What are the main structural points to inspect on a Gol Quadrado?', a: 'Floor pan, air boxes, side rails, wheel wells, tunnel, strut towers, front panel, fender joints (macarrão) and rear panel.' },
        { q: 'Does the Gol Quadrado tunnel crack?', a: 'Yes. VW’s square-body line (BX platform) has a chronic defect: the gearbox tunnel cracks, even in fully original cars, and the extent of the crack can compromise the car’s structure.' },
        { q: 'At what minute of the video does the tunnel appear?', a: 'From 5:40.' },
        { q: 'How can I tell if the floor pan has been repaired?', a: 'Look for unusual repairs with body filler or fiberglass, rust at the joints between parts, and dents or scrapes that suggest the car was lowered.' },
        { q: 'Is a very clean engine a good sign?', a: 'Not necessarily. Extremely clean engines can hide leaks or other problems. Prefer a dirty engine.' },
        { q: 'Does the car need its original identification labels?', a: 'No. Their absence does not mean the car is not original. A dirty or torn original label is worth more than a new one bought online.' },
      ],
      offers: {
        heading: 'About to evaluate a Gol Quadrado?',
        classics: {
          title: 'AleMarco Classics',
          text: 'Evaluate before you buy. Step-by-step guided flow, automatic score, full PDF report and offline use. Your first evaluation is free.',
          button: 'Get AleMarco Classics',
        },
        ebook: {
          title: 'Evaluation e-book',
          text: 'The complete guide for beginners to evaluate classic cars with confidence.',
          button: 'I want to evaluate my next classic car',
        },
      },
    },
  },
]
