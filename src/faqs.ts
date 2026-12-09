import type { Lang } from './seo'

export type Faq = { q: string; a: string }
export type AppKey = 'classics' | 'motor' | 'finder'

// Só informações já publicadas no site ou na página do app na App Store.
export const appFaqs: Record<AppKey, Record<Lang, { heading: string; items: Faq[] }>> = {
  classics: {
    pt: {
      heading: 'Perguntas frequentes sobre o AleMarco Classics',
      items: [
        { q: 'O que é o AleMarco Classics?', a: 'É um app para avaliar carros antigos antes de comprar. Ele guia a avaliação passo a passo, analisa a condição externa, interna, mecânica e documental e gera um relatório claro.' },
        { q: 'O AleMarco Classics funciona sem internet?', a: 'Sim. O app funciona 100% offline, então você pode avaliar o carro mesmo onde não há sinal.' },
        { q: 'Quanto custa o AleMarco Classics?', a: 'O app é gratuito para baixar e a primeira avaliação é grátis. Ele usa créditos sob demanda, comprados dentro do app e usados só quando você precisa.' },
        { q: 'Quais são os modos de avaliação?', a: 'Há dois: Entusiasta, simples e rápido, e Colecionador, detalhado e completo.' },
        { q: 'O que o app avalia no carro?', a: 'A condição externa, interna, mecânica e documental. O fluxo é guiado, calcula um score automático e, a partir da versão 2.0, mostra fotos e diagramas visuais do que verificar para ajudar a escolher a nota.' },
        { q: 'O app gera relatório da avaliação?', a: 'Sim. Ele gera um relatório completo em PDF, e também é possível reimprimir avaliações feitas antes.' },
        { q: 'Para quem o AleMarco Classics é indicado?', a: 'Para entusiastas de carros antigos, compradores e vendedores e colecionadores que querem registros detalhados.' },
        { q: 'O app coleta meus dados?', a: 'Na App Store, o desenvolvedor informa que o app não coleta dados. A política de privacidade está disponível no site.' },
        { q: 'Em que idiomas e aparelhos o app está disponível?', a: 'O app está em português e inglês. Na App Store, ele pede iPhone com iOS 15.1 ou superior.' },
      ],
    },
    en: {
      heading: 'AleMarco Classics: frequently asked questions',
      items: [
        { q: 'What is AleMarco Classics?', a: 'It is an app to evaluate classic cars before you buy. It guides you step by step, assesses exterior, interior, mechanical and documentation condition, and produces a clear report.' },
        { q: 'Does AleMarco Classics work offline?', a: 'Yes. The app works 100% offline, so you can evaluate a car even where there is no signal.' },
        { q: 'How much does AleMarco Classics cost?', a: 'The app is free to download and your first evaluation is free. It uses on-demand credits, purchased inside the app and used only when you need them.' },
        { q: 'What are the evaluation modes?', a: 'There are two: Enthusiast, simple and quick, and Collector, detailed and complete.' },
        { q: 'What does the app assess on the car?', a: 'Exterior, interior, mechanical and documentation condition. The flow is guided, calculates an automatic score and, since version 2.0, shows photos and visual diagrams of what to check to help you choose a grade.' },
        { q: 'Does the app produce a report?', a: 'Yes. It produces a full PDF report, and you can also reprint past evaluations.' },
        { q: 'Who is AleMarco Classics for?', a: 'Classic car enthusiasts, buyers and sellers, and collectors who want detailed records.' },
        { q: 'Does the app collect my data?', a: 'On the App Store, the developer states that the app does not collect data. The privacy policy is available on the site.' },
        { q: 'Which languages and devices does it support?', a: 'The app is available in Portuguese and English. On the App Store, it requires an iPhone with iOS 15.1 or later.' },
      ],
    },
  },
  motor: {
    pt: {
      heading: 'Perguntas frequentes sobre o AleMarco Motor',
      items: [
        { q: 'O que é o AleMarco Motor?', a: 'É um painel inteligente para o seu carro clássico. Ele controla manutenções, faz diagnóstico por sintomas e guarda o histórico do veículo. A configuração leva menos de 5 minutos.' },
        { q: 'O AleMarco Motor faz diagnóstico?', a: 'Sim. Você descreve um comportamento estranho do carro e o app sugere as causas possíveis.' },
        { q: 'O que o app controla na manutenção?', a: 'Ele gerencia manutenções críticas e não críticas, avisa quando uma manutenção importante está chegando, registra o que já foi feito e mostra o que vem a seguir.' },
        { q: 'Para quais motores o app tem catálogo de manutenção?', a: 'Para o VW AP, o Ford CHT, o FIAT Fiasa, o GM Família 2 e a linha AR da VW.' },
        { q: 'Posso controlar mais de um carro?', a: 'Sim. Você gerencia toda a sua garagem em um único painel, dentro do limite de veículos do seu plano.' },
        { q: 'O que acontece com o histórico quando eu compro ou vendo o carro?', a: 'O app permite importar o histórico do veículo ao comprar e transferi-lo para o próximo dono ao vender.' },
        { q: 'O app tem velocímetro?', a: 'Sim. Ele acompanha velocidade, aceleração e o comportamento do veículo em tempo real, com velocímetro por GPS integrado.' },
        { q: 'Quais são os planos do AleMarco Motor?', a: 'O download é gratuito e os planos Premium são mensais, com compra dentro do app. Há planos para 1 veículo, até 3 veículos e até 5 veículos. Os valores aparecem na App Store.' },
        { q: 'O AleMarco Motor tem período grátis?', a: 'Sim. O app oferece 30 dias grátis para testar, controlados pelo próprio app.' },
        { q: 'O AleMarco Motor está disponível em inglês?', a: 'Não. O app está disponível somente em português.' },
      ],
    },
    en: {
      heading: 'AleMarco Motor: frequently asked questions',
      items: [
        { q: 'What is AleMarco Motor?', a: 'It is a smart dashboard for your classic car. It manages maintenance, offers symptom-based diagnostics and keeps the vehicle history. Setup takes less than 5 minutes.' },
        { q: 'Does AleMarco Motor offer diagnostics?', a: 'Yes. You describe a strange behavior of the car and the app suggests possible causes.' },
        { q: 'What does the app manage for maintenance?', a: 'It manages critical and non-critical maintenance, alerts you when important maintenance is approaching, records the work already done and shows what is coming next.' },
        { q: 'Which engines does the maintenance catalog cover?', a: 'The VW AP, Ford CHT, FIAT Fiasa, GM Família 2 and the VW AR line.' },
        { q: 'Can I manage more than one car?', a: 'Yes. You manage your entire garage from a single dashboard, within your plan’s vehicle limit.' },
        { q: 'What happens to the history when I buy or sell the car?', a: 'The app lets you import the vehicle’s history when you buy and transfer it to the next owner when you sell.' },
        { q: 'Does the app have a speedometer?', a: 'Yes. It tracks speed, acceleration and vehicle behavior in real time, with an integrated GPS speedometer.' },
        { q: 'What are the AleMarco Motor plans?', a: 'The download is free and the Premium plans are monthly, bought inside the app. There are plans for 1 vehicle, up to 3 vehicles and up to 5 vehicles. Prices are shown on the App Store.' },
        { q: 'Is there a free trial?', a: 'Yes. The app offers 30 days free to try it, managed by the app itself.' },
        { q: 'Is AleMarco Motor available in English?', a: 'No. The app is available in Portuguese only.' },
      ],
    },
  },
  finder: {
    pt: {
      heading: 'Perguntas frequentes sobre o AleMarco Finder',
      items: [
        { q: 'O que é o AleMarco Finder?', a: 'É um app de busca inteligente para encontrar o seu clássico, com todos os anúncios em um só lugar. Funciona como um radar que acompanha, filtra e organiza anúncios de carros clássicos e especiais do mercado, para quem procura relíquias automotivas.' },
        { q: 'Como o AleMarco Finder funciona?', a: 'Você define os seus critérios e o app encontra os anúncios. Uma única busca reúne anúncios de diferentes plataformas.' },
        { q: 'Posso filtrar e organizar os resultados?', a: 'Sim. O app tem filtros inteligentes e você organiza os resultados do seu jeito.' },
        { q: 'Para quem o AleMarco Finder é indicado?', a: 'Para colecionadores, investidores e entusiastas que querem encontrar carros raros, clássicos e especiais sem repetir a busca manualmente em vários lugares.' },
        { q: 'O AleMarco Finder é gratuito?', a: 'Sim, o download é gratuito.' },
        { q: 'O app coleta meus dados?', a: 'Na App Store, o desenvolvedor informa que o app usa e-mail, histórico de busca e identificador de usuário para o funcionamento do app. A política de privacidade está em alemarcoraridades.com/privacy_amf.' },
        { q: 'Em quais aparelhos o AleMarco Finder funciona?', a: 'Na App Store, ele pede iPhone com iOS 15.5 ou superior.' },
        { q: 'O AleMarco Finder está disponível em inglês?', a: 'Não. O app está disponível somente em português.' },
      ],
    },
    en: {
      heading: 'AleMarco Finder: frequently asked questions',
      items: [
        { q: 'What is AleMarco Finder?', a: 'It is a smart search app to find your classic, with all the ads in one place. It works like a radar that tracks, filters and organizes ads for classic and special cars on the market, for people looking for automotive relics.' },
        { q: 'How does AleMarco Finder work?', a: 'You set your criteria and the app finds the ads. A single search gathers ads from different platforms.' },
        { q: 'Can I filter and organize the results?', a: 'Yes. The app has smart filters and you organize the results your way.' },
        { q: 'Who is AleMarco Finder for?', a: 'Collectors, investors and enthusiasts who want to find rare, classic and special cars without repeating the search by hand in many places.' },
        { q: 'Is AleMarco Finder free?', a: 'Yes, the download is free.' },
        { q: 'Does the app collect my data?', a: 'On the App Store, the developer states that the app uses your email, search history and a user identifier for the app to work. The privacy policy is at alemarcoraridades.com/privacy_amf.' },
        { q: 'Which devices does AleMarco Finder support?', a: 'On the App Store, it requires an iPhone with iOS 15.5 or later.' },
        { q: 'Is AleMarco Finder available in English?', a: 'No. The app is available in Portuguese only.' },
      ],
    },
  },
}
