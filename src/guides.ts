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
  chapters?: { seconds: number; label: string }[]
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
    cards: { title: string; text: string; button: string; url: string }[]
  }
}

export interface Guide {
  slug: string
  dir: string
  videoId: string
  datePublished: string
  image?: string
  pt: GuideText
  en: GuideText
}

const CLASSICS = 'https://sonhocarroantigo.com.br/alemarco-classics'
const EBOOK = 'https://sonhocarroantigo.com.br/carroantigo'
const MOTOR = 'https://sonhocarroantigo.com.br/alemarco-motor'
const EBOOK_MOTOR = 'https://sonhocarroantigo.com.br/motorap'

export const guides: Guide[] = [
  {
    slug: 'estrutura',
    dir: 'gol-quadrado',
    videoId: 'VgQiG75be2o',
    datePublished: '2026-12-06',
    image: '/gol-quadrado/gol-quadrado-etiquetas-cofre-do-motor.jpg',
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
        cards: [
          { title: 'AleMarco Classics', text: 'Avalie antes de comprar. Fluxo guiado passo a passo, score automático, relatório completo em PDF e funcionamento offline. A primeira avaliação é grátis.', button: 'Baixar o AleMarco Classics', url: CLASSICS },
          { title: 'E-book de avaliação', text: 'O guia completo para iniciantes avaliarem carros antigos com segurança.', button: 'Quero avaliar meu próximo carro antigo', url: EBOOK },
        ],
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
        cards: [
          { title: 'AleMarco Classics', text: 'Evaluate before you buy. Step-by-step guided flow, automatic score, full PDF report and offline use. Your first evaluation is free.', button: 'Get AleMarco Classics', url: CLASSICS },
          { title: 'Evaluation e-book', text: 'The complete guide for beginners to evaluate classic cars with confidence.', button: 'I want to evaluate my next classic car', url: EBOOK },
        ],
      },
    },
  },
  {
    slug: 'motor-falhando-marcha-lenta',
    dir: 'guias',
    videoId: 'hyTPykZVRsY',
    datePublished: '2026-12-06',
    pt: {
      "seoTitle": "Carro falhando na lenta e ao acelerar | AleMarco",
      "title": "Carro a carburador falhando na marcha lenta e ao acelerar: diagnóstico passo a passo",
      "description": "Diagnóstico básico para carro a carburador que falha na marcha lenta ou ao acelerar: mangueiras de vácuo, velas, cabos e regulagem da lenta.",
      "updated": "Publicado em 6 de dezembro de 2026",
      "intro": [
        "Seu carro não dá marcha lenta? Neste vídeo mostro um diagnóstico básico de falhas no funcionamento do motor e na marcha lenta, que qualquer pessoa pode fazer. Você pode estar achando que o problema é só o carburador, mas existe uma sequência importante de verificações.",
        "Se o motor do seu carro está falhando, assista até o final. O diagnóstico vale para carros a carburador, como os Gols quadradinhos e outros que usam esse sistema."
      ],
      "sections": [
        {
          "heading": "Antes de começar",
          "paragraphs": [
            "No vídeo uso um carburador Brosol TLDZ a álcool, original e mecânico (não é eletrônico), com o filtro de ar removido.",
            "O diagnóstico parte de um pré-requisito: o carburador precisa estar em boas condições, limpo e com o kit de reparo novo, principalmente a junta de base.",
            "Ao tirar o filtro de ar, tampe a mangueira que liga o carburador à válvula do filtro. Assim você evita entrada de ar falso durante o teste."
          ]
        },
        {
          "heading": "Passo 1: mangueiras de vácuo e entrada de ar falso",
          "paragraphs": [
            "A entrada de ar falso pode causar falha na marcha lenta e na aceleração. As mangueiras ressecam com o tempo e deixam o ar entrar, então confira se todas estão conectadas, sem folga, cumprindo a função de cada uma.",
            "Estas são as mangueiras do carburador do vídeo. O esquema muda conforme o modelo do carburador e é fácil de encontrar na internet:"
          ],
          "items": [
            {
              "name": "Mangueira de cima",
              "text": "Injetor de gasolina para a partida a frio, que vem do reservatório."
            },
            {
              "name": "Mangueira de baixo, no canto",
              "text": "Conecta ao filtro de ar."
            },
            {
              "name": "Cápsula do segundo estágio",
              "text": "Mangueira do vácuo do segundo estágio."
            },
            {
              "name": "Distribuidor",
              "text": "Mangueira que vem direto do distribuidor."
            },
            {
              "name": "Diafragma do avanço",
              "text": "Mangueira do avanço, ligada ao diafragma."
            },
            {
              "name": "Reaproveitamento de gases",
              "text": "Mangueira do vapor de óleo do motor."
            }
          ]
        },
        {
          "heading": "Passo 2: giclês de ar",
          "paragraphs": [
            "Aplique um spray direto nos dois giclês de ar do carburador. Se houver algum cisco parado, ele sai."
          ]
        },
        {
          "heading": "Passo 3: ignição, velas e cabos",
          "paragraphs": [
            "Para separar o problema de ignição do de carburação, solte os cabos de vela.",
            "Com o motor em marcha lenta, retire os cabos um por um e observe a rotação. Se a rotação cair, aquele cilindro está funcionando bem. Se não mudar, vale suspeitar da vela ou do cabo daquele cilindro.",
            "Vela ou cabo defeituoso faz o carro perder a marcha lenta boa e linear: o motor falha e não responde ao acelerar. No vídeo, a rotação caiu nos quatro cilindros, então as quatro velas e os cabos estavam bons."
          ],
          "watch": {
            "seconds": 371,
            "label": "Ver o teste das velas (6:11)"
          }
        },
        {
          "heading": "O defeito do vídeo: mangueira do hidrovácuo rachada",
          "paragraphs": [
            "A causa estava na mangueira do hidrovácuo, que rachou e deixava entrar ar falso. Com fita isolante tampando a rachadura, a marcha lenta estabilizava; sem a fita, a aceleração ficava instável.",
            "É muito comum essa mangueira rachar. Ela sofre torção, e o aquecimento do coletor a resseca até romper.",
            "Para consertar, cortei a ponta danificada, reconectei a mangueira e apertei a braçadeira. O motor voltou ao normal.",
            "O coletor forma uma câmara de vácuo. Com entrada de ar falso, o vácuo do motor aspirado, que puxa o ar misturado com o combustível, fica atrapalhado."
          ],
          "watch": {
            "seconds": 474,
            "label": "Ver o defeito no vídeo (7:54)"
          }
        },
        {
          "heading": "Regulagem da marcha lenta",
          "paragraphs": [
            "Atrás do carburador há uma chavinha que regula a posição da borboleta e aumenta ou diminui a marcha lenta.",
            "O ideal é entre 900 e 950 rpm. Com o motor ainda frio, a rotação deve ficar um pouco mais alta. No vídeo, com o motor quente, deixei em 900 rpm, porque gosto da marcha lenta um pouco mais baixa."
          ],
          "watch": {
            "seconds": 682,
            "label": "Ver a regulagem da lenta (11:22)"
          }
        },
        {
          "heading": "Resumo do diagnóstico",
          "paragraphs": [
            "Na minha experiência, de 90% a 95% dos problemas de marcha lenta e de progressão de aceleração em carros a carburador esbarram em algum desses pontos. Esta é a sequência do vídeo:"
          ],
          "items": [
            {
              "name": "1. Carburador em ordem",
              "text": "Limpo e com o kit de reparo novo, principalmente a junta de base."
            },
            {
              "name": "2. Mangueiras de vácuo",
              "text": "Sem entrada de ar falso."
            },
            {
              "name": "3. Velas e cabos",
              "text": "Sem nenhum defeito na ignição."
            },
            {
              "name": "4. Mangueira do hidrovácuo",
              "text": "Sem rachaduras."
            }
          ]
        },
        {
          "heading": "Capítulos do vídeo",
          "chapters": [
            {
              "seconds": 61,
              "label": "Preparação e carburador"
            },
            {
              "seconds": 95,
              "label": "Mangueiras de vácuo"
            },
            {
              "seconds": 210,
              "label": "Giclês de ar"
            },
            {
              "seconds": 246,
              "label": "Isolar a ignição: cabos de vela"
            },
            {
              "seconds": 330,
              "label": "Carro ligado: sem marcha lenta"
            },
            {
              "seconds": 371,
              "label": "Teste das velas"
            },
            {
              "seconds": 474,
              "label": "O defeito: mangueira do hidrovácuo"
            },
            {
              "seconds": 579,
              "label": "Reparo da mangueira"
            },
            {
              "seconds": 682,
              "label": "Regulagem da marcha lenta"
            },
            {
              "seconds": 789,
              "label": "Resumo do diagnóstico"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "Meu carro não mantém a marcha lenta. Por onde começar?",
          "a": "Confirme que o carburador está em boas condições, procure entrada de ar falso nas mangueiras de vácuo, teste as velas e os cabos e, por fim, verifique a mangueira do hidrovácuo."
        },
        {
          "q": "O que causa falha na marcha lenta e ao acelerar em carro a carburador?",
          "a": "Entrada de ar falso (mangueiras ressecadas ou rachadas, como a do hidrovácuo), velas ou cabos defeituosos e carburador sujo ou sem o kit de reparo em dia."
        },
        {
          "q": "Como saber se uma vela ou um cabo está com defeito?",
          "a": "Com o motor em marcha lenta, retire os cabos de vela um por um. Se a rotação cair, o cilindro está funcionando bem. Se não mudar, suspeite da vela ou do cabo daquele cilindro."
        },
        {
          "q": "A mangueira do hidrovácuo racha com frequência?",
          "a": "Sim, é muito comum. Ela sofre torção e o aquecimento do coletor a resseca até romper."
        },
        {
          "q": "Qual é a rotação ideal da marcha lenta?",
          "a": "Entre 900 e 950 rpm. Com o motor frio, um pouco mais alta."
        },
        {
          "q": "Esse diagnóstico vale para o Gol quadrado?",
          "a": "Vale para carros a carburador, como os Gols quadradinhos e outros que usam esse sistema."
        }
      ],
      "offers": {
        "heading": "Cuide do motor do seu clássico",
        "cards": [
          {
            "title": "AleMarco Motor",
            "text": "Seu painel inteligente para controle de manutenções, diagnósticos e muito mais, com ferramenta de diagnóstico por sintomas.",
            "button": "Conhecer o AleMarco Motor",
            "url": MOTOR
          },
          {
            "title": "E-book do Motor AP",
            "text": "Faça a manutenção do seu Motor AP de forma descomplicada.",
            "button": "Quero meu e-book agora",
            "url": EBOOK_MOTOR
          }
        ]
      }
    },
    en: {
      "seoTitle": "Car misfiring at idle and under acceleration | AleMarco",
      "title": "Carbureted car misfiring at idle and when accelerating: step-by-step diagnosis",
      "description": "Basic diagnosis for a carbureted car that misfires at idle or when accelerating: vacuum hoses, spark plugs, wires and idle adjustment.",
      "updated": "Published on December 6, 2026",
      "intro": [
        "Does your car not idle? In this video I show a basic diagnosis of engine misfires and idle problems that anyone can do. You may think the problem is just the carburetor, but there is an important sequence of checks.",
        "If your engine is misfiring, watch until the end. The diagnosis applies to carbureted cars, such as the square-body Gols and others that use this system."
      ],
      "sections": [
        {
          "heading": "Before you start",
          "paragraphs": [
            "In the video I use an original, mechanical (not electronic) Brosol TLDZ carburetor running on ethanol, with the air filter removed.",
            "The diagnosis assumes one prerequisite: the carburetor must be in good condition, clean and with a new repair kit, especially the base gasket.",
            "When you remove the air filter, plug the hose that connects the carburetor to the filter valve. This avoids false air entry during the test."
          ]
        },
        {
          "heading": "Step 1: vacuum hoses and false air entry",
          "paragraphs": [
            "False air entry can cause misfires at idle and under acceleration. Hoses dry out over time and let air in, so check that all of them are connected, with no play, doing their job.",
            "These are the carburetor hoses in the video. The layout changes with the carburetor model and is easy to find online:"
          ],
          "items": [
            {
              "name": "Top hose",
              "text": "Gasoline injector for cold starts, coming from the reservoir."
            },
            {
              "name": "Bottom hose, in the corner",
              "text": "Connects to the air filter."
            },
            {
              "name": "Second-stage capsule",
              "text": "The second-stage vacuum hose."
            },
            {
              "name": "Distributor",
              "text": "The hose that comes straight from the distributor."
            },
            {
              "name": "Advance diaphragm",
              "text": "The advance hose, connected to the diaphragm."
            },
            {
              "name": "Gas recirculation",
              "text": "The engine oil vapor hose."
            }
          ]
        },
        {
          "heading": "Step 2: air jets",
          "paragraphs": [
            "Spray directly into the two air jets of the carburetor. If any debris is stuck, it comes out."
          ]
        },
        {
          "heading": "Step 3: ignition, spark plugs and wires",
          "paragraphs": [
            "To separate an ignition problem from a carburetion problem, disconnect the spark plug wires.",
            "With the engine idling, pull the wires one by one and watch the revs. If the revs drop, that cylinder is working well. If nothing changes, suspect the spark plug or wire of that cylinder.",
            "A faulty plug or wire makes the car lose a good, linear idle: the engine misfires and does not respond when you accelerate. In the video the revs dropped on all four cylinders, so the four plugs and the wires were fine."
          ],
          "watch": {
            "seconds": 371,
            "label": "Watch the spark plug test (6:11)"
          }
        },
        {
          "heading": "The fault in the video: a cracked hydrovac hose",
          "paragraphs": [
            "The cause was the hydrovac (brake booster) hose, which had cracked and let false air in. With electrical tape over the crack, the idle stabilized; without it, acceleration was unstable.",
            "This hose cracks very often. It gets twisted, and the heat from the intake manifold dries it out until it breaks.",
            "To fix it, I cut off the damaged end, reconnected the hose and tightened the clamp. The engine went back to normal.",
            "The intake manifold forms a vacuum chamber. With false air entry, the vacuum of the naturally aspirated engine, which draws in air mixed with fuel, is disturbed."
          ],
          "watch": {
            "seconds": 474,
            "label": "Watch the fault in the video (7:54)"
          }
        },
        {
          "heading": "Idle adjustment",
          "paragraphs": [
            "Behind the carburetor there is a small screw that sets the throttle plate position and raises or lowers the idle.",
            "The ideal is between 900 and 950 rpm. With a cold engine, the revs should be a little higher. In the video, with the engine warm, I left it at 900 rpm, because I like the idle slightly lower."
          ],
          "watch": {
            "seconds": 682,
            "label": "Watch the idle adjustment (11:22)"
          }
        },
        {
          "heading": "Diagnosis summary",
          "paragraphs": [
            "In my experience, 90% to 95% of idle and acceleration-progression problems in carbureted cars come down to one of these points. This is the sequence in the video:"
          ],
          "items": [
            {
              "name": "1. Carburetor in order",
              "text": "Clean and with a new repair kit, especially the base gasket."
            },
            {
              "name": "2. Vacuum hoses",
              "text": "No false air entry."
            },
            {
              "name": "3. Spark plugs and wires",
              "text": "No ignition faults."
            },
            {
              "name": "4. Hydrovac hose",
              "text": "No cracks."
            }
          ]
        },
        {
          "heading": "Video chapters",
          "chapters": [
            {
              "seconds": 61,
              "label": "Setup and carburetor"
            },
            {
              "seconds": 95,
              "label": "Vacuum hoses"
            },
            {
              "seconds": 210,
              "label": "Air jets"
            },
            {
              "seconds": 246,
              "label": "Isolating the ignition: spark plug wires"
            },
            {
              "seconds": 330,
              "label": "Engine running: no idle"
            },
            {
              "seconds": 371,
              "label": "Spark plug test"
            },
            {
              "seconds": 474,
              "label": "The fault: hydrovac hose"
            },
            {
              "seconds": 579,
              "label": "Repairing the hose"
            },
            {
              "seconds": 682,
              "label": "Idle adjustment"
            },
            {
              "seconds": 789,
              "label": "Diagnosis summary"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "My car won’t hold its idle. Where do I start?",
          "a": "Confirm the carburetor is in good condition, look for false air entry in the vacuum hoses, test the spark plugs and wires and, finally, check the hydrovac hose."
        },
        {
          "q": "What causes misfires at idle and when accelerating in a carbureted car?",
          "a": "False air entry (dried or cracked hoses, such as the hydrovac hose), faulty spark plugs or wires, and a dirty carburetor or one without an up-to-date repair kit."
        },
        {
          "q": "How can I tell if a spark plug or wire is faulty?",
          "a": "With the engine idling, pull the spark plug wires one by one. If the revs drop, the cylinder is working well. If nothing changes, suspect the plug or wire of that cylinder."
        },
        {
          "q": "Does the hydrovac hose crack often?",
          "a": "Yes, very often. It gets twisted, and the heat from the intake manifold dries it out until it breaks."
        },
        {
          "q": "What is the ideal idle speed?",
          "a": "Between 900 and 950 rpm. A little higher when the engine is cold."
        },
        {
          "q": "Does this diagnosis apply to the square-body Gol?",
          "a": "It applies to carbureted cars, such as the square-body Gols and others that use this system."
        }
      ],
      "offers": {
        "heading": "Take care of your classic’s engine",
        "cards": [
          {
            "title": "AleMarco Motor",
            "text": "Your smart dashboard for maintenance control, diagnostics and more, with a symptom-based diagnostic tool.",
            "button": "Meet AleMarco Motor",
            "url": MOTOR
          },
          {
            "title": "AP Engine e-book",
            "text": "Maintain your AP engine the simple way.",
            "button": "I want my e-book now",
            "url": EBOOK_MOTOR
          }
        ]
      }
    },
  },
  {
    slug: 'motor-ruim-como-testar',
    dir: 'guias',
    videoId: 'nTfG-o1lgTk',
    datePublished: '2026-12-06',
    pt: {
      "seoTitle": "Motor rajando ou ruim? Como testar | AleMarco",
      "title": "Motor rajando ou ruim? Como testar o motor do carro com o motor frio",
      "description": "Teste simples para saber se o motor do carro está ruim: óleo na vareta, borra na tampa, barulho na partida a frio, escapamento e aceleração.",
      "updated": "Publicado em 6 de dezembro de 2026",
      "intro": [
        "Você quer saber se o motor do carro está ruim ou não? Neste vídeo curto mostro uma sequência de testes simples, que você pode fazer em minutos, antes de comprar ou ao desconfiar do seu carro."
      ],
      "sections": [
        {
          "heading": "Primeiro: o motor precisa estar frio",
          "paragraphs": [
            "Não faça o teste com o motor quente. O motor frio entrega sinais de desgaste que desaparecem depois que ele esquenta."
          ]
        },
        {
          "heading": "1. Vareta de óleo",
          "paragraphs": [
            "Puxe a vareta de óleo e verifique o óleo. Ele não pode estar nem muito grosso nem muito fino: a viscosidade precisa estar normal."
          ]
        },
        {
          "heading": "2. Tampa de óleo",
          "paragraphs": [
            "Tire a tampa do bocal de óleo e veja se não há borra por dentro dela."
          ]
        },
        {
          "heading": "3. Partida a frio",
          "paragraphs": [
            "Dê a partida com o motor frio. Se o desgaste for muito grande e já acentuado, o motor faz um barulho bem alto na partida inicial, até a lubrificação do óleo subir. Assim você já consegue identificar um desgaste grave."
          ]
        },
        {
          "heading": "4. Escapamento",
          "paragraphs": [
            "Com o carro ligado, vá até o escapamento. Dependendo do carro, é normal sair um pouco de fumaça na hora que liga, principalmente em carros a gasolina.",
            "Passe o dedo por dentro do escapamento e veja se há borra de óleo. Em carros a gasolina o interior fica preto e isso é normal. Em carros a álcool fica mais limpo. Borra de óleo, porém, não pode ter."
          ]
        },
        {
          "heading": "5. Aceleração em várias faixas de rotação",
          "paragraphs": [
            "Volte para a frente do carro e acelere em várias faixas de rotação: 2.000, 3.000, 4.000 e 5.000 giros. Não pode haver nenhum barulho estranho, como batida de biela ou batida de bronzina."
          ]
        },
        {
          "heading": "Resumo dos sinais de motor ruim",
          "items": [
            {
              "name": "Óleo",
              "text": "Muito grosso ou muito fino na vareta."
            },
            {
              "name": "Tampa de óleo",
              "text": "Borra por dentro."
            },
            {
              "name": "Partida a frio",
              "text": "Barulho alto no início, até o óleo lubrificar."
            },
            {
              "name": "Escapamento",
              "text": "Borra de óleo por dentro."
            },
            {
              "name": "Aceleração",
              "text": "Batida de biela ou de bronzina em qualquer faixa de rotação."
            }
          ]
        },
        {
          "heading": "Capítulos do vídeo",
          "chapters": [
            {
              "seconds": 0,
              "label": "Antes de tudo: motor frio"
            },
            {
              "seconds": 4,
              "label": "Vareta de óleo"
            },
            {
              "seconds": 12,
              "label": "Tampa de óleo"
            },
            {
              "seconds": 18,
              "label": "Partida a frio"
            },
            {
              "seconds": 34,
              "label": "Escapamento"
            },
            {
              "seconds": 53,
              "label": "Aceleração em várias rotações"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "Como saber se o motor do carro está ruim?",
          "a": "Com o motor frio, confira o óleo na vareta, a borra na tampa de óleo, o barulho na partida, a borra no escapamento e se há batidas ao acelerar entre 2.000 e 5.000 giros."
        },
        {
          "q": "Por que testar com o motor frio?",
          "a": "Porque o desgaste aparece na partida a frio, quando o óleo ainda não lubrificou tudo. Com o motor quente, esses sinais podem sumir."
        },
        {
          "q": "É normal sair fumaça do escapamento ao ligar?",
          "a": "Dependendo do carro, sim, principalmente em carros a gasolina. O que não pode haver é borra de óleo dentro do escapamento."
        },
        {
          "q": "O escapamento preto é sinal de problema?",
          "a": "Em carros a gasolina o interior preto é normal. Em carros a álcool costuma ser mais limpo."
        },
        {
          "q": "Que barulhos indicam problema ao acelerar?",
          "a": "Batida de biela e batida de bronzina, entre outros ruídos estranhos, em qualquer faixa de rotação."
        }
      ],
      "offers": {
        "heading": "Vai comprar um clássico? Avalie com segurança",
        "cards": [
          {
            "title": "E-book de avaliação",
            "text": "Aprenda a avaliar um carro antigo antes de comprar.",
            "button": "Quero meu e-book agora",
            "url": EBOOK
          },
          {
            "title": "AleMarco Classics",
            "text": "O app para quem tem e ama carro antigo.",
            "button": "Conhecer o AleMarco Classics",
            "url": CLASSICS
          }
        ]
      }
    },
    en: {
      "seoTitle": "Bad or worn engine? How to test it | AleMarco",
      "title": "Bad or worn engine? How to test a car engine from cold",
      "description": "A simple test to tell if a car engine is bad: dipstick oil, sludge under the cap, cold-start noise, exhaust and revving.",
      "updated": "Published on December 6, 2026",
      "intro": [
        "Want to know whether a car engine is bad or not? In this short video I show a sequence of simple tests you can do in minutes, before buying or when you suspect your car."
      ],
      "sections": [
        {
          "heading": "First: the engine must be cold",
          "paragraphs": [
            "Do not run the test on a warm engine. A cold engine shows signs of wear that disappear once it warms up."
          ]
        },
        {
          "heading": "1. Dipstick",
          "paragraphs": [
            "Pull the dipstick and check the oil. It must be neither too thick nor too thin: the viscosity has to be normal."
          ]
        },
        {
          "heading": "2. Oil filler cap",
          "paragraphs": [
            "Remove the oil filler cap and check for sludge on the inside."
          ]
        },
        {
          "heading": "3. Cold start",
          "paragraphs": [
            "Start the engine from cold. If wear is heavy and already pronounced, the engine makes a very loud noise on the first start, until oil pressure builds up. That way you can already spot serious wear."
          ]
        },
        {
          "heading": "4. Exhaust",
          "paragraphs": [
            "With the engine running, go to the tailpipe. Depending on the car, a little smoke at start-up is normal, especially on petrol cars.",
            "Run a finger inside the tailpipe and check for oily sludge. On petrol cars the inside is black and that is normal. On ethanol cars it is cleaner. Oily sludge, however, must not be there."
          ]
        },
        {
          "heading": "5. Revving through the range",
          "paragraphs": [
            "Back at the front, rev the engine at several speeds: 2,000, 3,000, 4,000 and 5,000 rpm. There must be no strange noise, such as rod knock or bearing knock."
          ]
        },
        {
          "heading": "Summary of bad-engine signs",
          "items": [
            {
              "name": "Oil",
              "text": "Too thick or too thin on the dipstick."
            },
            {
              "name": "Oil filler cap",
              "text": "Sludge inside."
            },
            {
              "name": "Cold start",
              "text": "Loud noise at first, until the oil lubricates."
            },
            {
              "name": "Exhaust",
              "text": "Oily sludge inside the tailpipe."
            },
            {
              "name": "Revving",
              "text": "Rod or bearing knock at any speed."
            }
          ]
        },
        {
          "heading": "Video chapters",
          "chapters": [
            {
              "seconds": 0,
              "label": "Before anything: cold engine"
            },
            {
              "seconds": 4,
              "label": "Dipstick"
            },
            {
              "seconds": 12,
              "label": "Oil filler cap"
            },
            {
              "seconds": 18,
              "label": "Cold start"
            },
            {
              "seconds": 34,
              "label": "Exhaust"
            },
            {
              "seconds": 53,
              "label": "Revving through the range"
            }
          ]
        }
      ],
      "faq": [
        {
          "q": "How do I know if a car engine is bad?",
          "a": "With a cold engine, check the dipstick oil, sludge under the oil cap, start-up noise, sludge in the exhaust and any knocking when revving between 2,000 and 5,000 rpm."
        },
        {
          "q": "Why test with a cold engine?",
          "a": "Because wear shows on a cold start, before oil has reached everything. On a warm engine these signs can disappear."
        },
        {
          "q": "Is smoke from the exhaust at start-up normal?",
          "a": "Depending on the car, yes, especially on petrol cars. Oily sludge inside the tailpipe is what must not be there."
        },
        {
          "q": "Is a black tailpipe a problem?",
          "a": "On petrol cars a black interior is normal. On ethanol cars it is usually cleaner."
        },
        {
          "q": "Which noises signal a problem when revving?",
          "a": "Rod knock and bearing knock, among other strange noises, at any speed."
        }
      ],
      "offers": {
        "heading": "Buying a classic? Inspect it with confidence",
        "cards": [
          {
            "title": "Inspection e-book",
            "text": "Learn how to inspect a classic car before buying.",
            "button": "I want my e-book now",
            "url": EBOOK
          },
          {
            "title": "AleMarco Classics",
            "text": "The app for people who own and love classic cars.",
            "button": "Meet AleMarco Classics",
            "url": CLASSICS
          }
        ]
      }
    },
  },
]
