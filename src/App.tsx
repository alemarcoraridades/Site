import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Download,
  BookOpen,
  Headphones,
  Smartphone,
  Github,
  Youtube,
  Instagram,
  Facebook,
  Globe,
  ArrowRight,
  Zap,
  Star,
  TrendingUp,
  ChevronDown,
  Image
} from 'lucide-react';
import themeColors from './styles/colors';
import fonts from './styles/fonts'; 
import './styles/typography.css';
import { parsePath, pageUrl, guideUrl, type View } from './seo';
import AppFaq from './AppFaq';
import { guides } from './guides';
import { hubUrl } from './hub';




// Traduções PT/EN
const translations = {
  pt: {
    nav: {
      home: "Início",
      products: "Produtos",
      gallery: "Raridades",
      features: "Sobre",
      contact: "Contato",
    },
    hero: {
      title: "AleMarco Raridades",
      subtitle: ".. Se a razão nos movesse, não haveria motivos para estarmos aqui",
      description: "Quando pensamos em algo nostálgico, a primeira coisa que nos vem à mente são as memórias de infância",
      fullDescription: "Quando pensamos em algo nostálgico, a primeira coisa que nos vem à mente são as memórias de infância.\nAlgumas vezes, de forma involuntária, parei para pensar como uma fase tão curta da vida poderia trazer tantos sentimentos e significados.\nTalvez, seja pela pureza que a infância nos traz como primeira experiência de mundo. Nesta fase, somos um livro em branco, ansiosos para escrever uma bela história.\nTalvez, pelo propósito do Criador em nos enviar o mais próximo possível da divindade, mesmo sabendo que depois, o mundo irá tentar nos transformar no que não é Divino.\nDe uma forma ou de outra, quando trazemos um gosto ou um desejo desta fase, todas as coisas fazem mais sentido, mesmo não sendo racional aos olhos do mundo.\nA paixão por carros é fruto desta nascente da infância, genuína, cristalina e sem preocupações com os ruídos do mundo.\nQuem tem o privilégio desta sensação, não precisa procurar razões para explicar ou entender. Simplesmente Vive!\nAs histórias podem até ser parecidas mas, para cada um, ela tem um significado próprio.\nOs carros não são apenas máquinas criadas pela engenharia moderna. São verdadeiras cápsulas do tempo que nos permitem viajar em nossos pensamentos direto para aquela época.\nEles são as chaves de acesso aos pensamentos e as emoções que estão escondidos em nós.\nÉ nesta dualidade entre o passado e o futuro que revivemos no presente, o que existe de mais especial em nós, Entusiastas do Antigomobilismo",
      cta: "Explorar Produtos",
      readMore: "Leia Mais",
      readLess: "Ler Menos",
    },
    products: {
      title: "Nossos Produtos Digitais",
      subtitle: "Tudo que você precisa para dominar o antigomobilismo",
      items: [
        {
          icon: "app",
          title: "Apps",
          description: "Ferramentas inteligentes para Avaliação e Gestão do seu carro Clássico.",
          features: ["Radar de raridades", "Avaliação em tempo real", "Relatórios detalhados", "Painéis Inteligentes"],
          cta: "Conhecer Apps",
          action: "scroll:app-page"
        },
        {
          icon: "book",
          title: "E-books",
          description: "Guias completos e aprofundados sobre avaliação e manutenção de carros clássicos.",
          features: ["Conteúdo exclusivo", "Ilustrações detalhadas", "Acesso permanente"],
          cta: "Ver E-books",
          action: "scroll:ebook-page"
        },
        {
          icon: "audio",
          title: "Audiobooks",
          description: "Conhecimento prático narrado por especialistas em antigomobilismo.",
          features: ["Narração profissional", "Ouça em qualquer lugar", "Conteúdo original"],
          cta: "Ouvir Audiobooks",
          action: "scroll:audiobook-page"
        }
      ]
    },
    journey: {
      title: "Da busca ao cuidado do seu clássico",
      subtitle: "Encontre, avalie e cuide do seu clássico com as ferramentas AleMarco Raridades.",
      steps: { find: "ENCONTRE", evaluate: "AVALIE", care: "CUIDE" },
      finder: { message: "Pare de procurar e comece a encontrar.", description: "Encontre anúncios de carros clássicos em um só lugar.", cta: "Baixar o Finder", downloads: "80 downloads em 2 semanas" },
      classics: { message: "Avalie antes de comprar.", description: "Conheça melhor o veículo antes de tomar sua decisão.", cta: "Conhecer o Classics", downloads: "1 mil+ downloads nas lojas" },
      motor: { message: "Ative o painel inteligente para o seu clássico.", description: "Acompanhe manutenções e o histórico do veículo.", cta: "Conhecer o Motor", downloads: "1,8 mil+ downloads nas lojas" },
      allApps: "Conheça todos os apps"
    },

    apps: { 
      title: "AleMarco Classics",
      subtitle: "Seu futuro Clássico sob avaliação especializada - rápido, fácil e totalmente offline!",  
      message: "Avalie antes de Comprar !",
      bullets: 
        {
          primeiro:"✔ Fluxo guiado passo a passo",
          segundo:"✔ Score automático inteligente",
          terceiro:"✔ Funciona totalmente offline",
          quarto:"✔ Dois modos: entusiasta e colecionador",
          quinto:"✔ Relatório completo em PDF",
          sexto:"✔ A primeira avaliação é Grátis"
        },
      button: "Ir para a Loja"
    },

    motorApps: {
      title: "AleMarco Motor",
      subtitle: "Seu Painel Inteligente para controle de manutenções, diagnósticos e muito mais.",
      message: "Controle total | na Palma da mão",
      bullets: {
        primeiro: "✔ Gerenciamento de manutenções (críticas e não críticas)",
        segundo: "✔ Catálogo de manutenções para diversos motores clássicos",
        terceiro: "✔ Ferramenta de diagnóstico por sintomas",
        quarto: "✔ Histórico de manutenções detalhado",
        quinto: "✔ Velocímetro (GPS) integrado",
        sexto: "✔ Gerencie toda a sua garagem em um único painel",
        setimo: "✔ Teste por 30 dias Grátis"
      },
      button: "Ir para a Loja"
    },

    finderApps: {
      title: "AleMarco Finder",
      subtitle: "Encontre seu clássico com uma busca inteligente - Tudo em um só lugar!",
      message: "Pare de procurar. Comece a encontrar!",
      bullets:
        {
          primeiro:"✔ Você define seus critérios, nós encontramos os anúncios",
          segundo:"✔ Uma única busca, todos os anúncios de diferentes plataformas em um só lugar",
          terceiro:"✔ Organize o resultado do seu jeito",
          quarto:"✔ Descubra aquela raridade antes que ela passe despercebida",
          quinto:"✔ Filtros inteligentes para facilitar a tua busca",
          sexto:"✔ Baixe Grátis"
        },
      button: "Ir para a Loja"
    },


    ebooks: { 
      title:"Nossos eBooks reúnem anos de conhecimento | e experiência prática",
      message_avaliacao:"O guia completo para iniciantes avaliarem carros antigos com segurança",
      button_avaliacao: "Quero avaliar meu próximo carro Antigo",
      message_manutencao:"Faça a manutenção do seu Motor Ap de forma descomplicada",
      button_manutencao: "Quero meu eBook agora" 
    },

    audiobook: {
      title:"Audiobook - Carro Antigo | Realize seu Sonho Agora",
      message:"Escute todo o conteúdo do ebook em formato narrado.",
      button:"Comprar Audiobook"
    },

      
    gallery: {
      title: "Raridades que já passaram pelas nossas mãos",
      subtitle: "Conheça as joias da coleção clássica brasileira",
      items: [
        {
          title: "VW Golf GLX",
          year: "1995",
          description: "Raridade em excelente estado de conservação com apenas 70 mil km",
          image: "/raridades/Golf_glx.jpg"
        },
        {
          title: "VW Parati Surf",
          year: "1995",
          description: "Exemplar raro desta série especial com apenas 95 mil km",
          image: "/raridades/Parati_Surf.jpg"
        },
        {
          title: "VW Gol GL",
          year: "1991",
          description: "Configuração rara monocromática com apenas 76 mil km",
          image: "/raridades/Gol_GL_mono.jpg"
        },
        {
          title: "VW Voyage GL",
          year: "1988",
          description: "Restaurado completamente com alto padrão de acabamento. Aqui nasceu um projeto Old School",
          image: "/raridades/voyage_gl.jpg"
        }
      ]
    },
    features: {
      title: "Por que escolher AleMarco Raridades?",
      items: [
        {
          title: "Expertise Comprovada",
          description: "Décadas de experiência em antigomobilismo concentradas em produtos digitais acessíveis."
        },
        {
          title: "Conteúdo Exclusivo",
          description: "Informações e insights que você não encontra em lugar nenhum, criadas por especialistas da área."
        },
        {
          title: "Acesso Ilimitado",
          description: "Compre uma vez, acesse para sempre. Seus produtos digitais estão sempre à mão."
        },
        {
          title: "Comunidade Engajada",
          description: "Faça parte de uma comunidade de apaixonados por carros clássicos e compartilhe experiências."
        }
      ]
    },
    testimonials: {
      title: "O que dizem nossos usuários",
      items: [
        {
          name: "Flávio T.",
          role: "Colecionador",
          text: "O app AleMarco Classics transformou a forma como avalio e decido minhas novas aquisições. Simplesmente indispensável!"
        },
        {
          name: "João V.",
          role: "Entusiasta",
          text: "Ativei o painel inteligente para o meu Gol Quadrado 1.8 Ap. Simplesmente espetacular como ele faz o controle das manutenções e alertas. O Diagnóstico rápido já me salvou duas vezes de ir ao mecânico. Sensacional!"
        },
        {
          name: "Felipe F.",
          role: "Entusiasta",
          text: "Eu tenho um Gol CL 1.6 CHT. Sempre quis colocar o painel do Gol GTI. Agora que instalei o Alemarco Motor, ele tem uma réplica deste odômetro que marca 240 km/h por GPS. Muito Bacana!"
        },
      ]
    },
    cta: {
      title: "Pronto para mergulhar no mundo do antigomobilismo?",
      subtitle: "Acesse nossos produtos digitais e transforme sua paixão em conhecimento.",
      button: "Começar Agora"
    },
    contact: {
      title: "Fale Conosco",
      description: "Tem dúvidas sobre nossos produtos? Entre em contato conosco.",
      email: "alemarco.raridades@gmail.com",
      cta: "Enviar Mensagem"
    },
    footer: {
      privacy: "Política de Privacidade",
      copyright: "© 2026 AleMarco Raridades. Todos os direitos reservados.",
      followUs: "Nos acompanhe",
      tagline: "Plataforma Digital para Antigomobilismo"
    }
  },
  en: {
    nav: {
      home: "Home",
      products: "Products",
      gallery: "Rarities",
      features: "About",
      contact: "Contact",
    },
    hero: {
      title: "AleMarco Raridades",
      subtitle: ".. If reason moved us, there would be no reason for us to be here",
      description: "When we think of something nostalgic, the first thing that comes to mind is childhood memories.",
      fullDescription: "When we think of something nostalgic, the first thing that comes to mind is childhood memories.\nSometimes, involuntarily, I stopped to think about how such a short phase of life could bring so many feelings and meanings.\nPerhaps, it is because of the purity that childhood brings us as our first experience of the world. In this phase, we are a blank page, eager to write a beautiful story.\nPerhaps, because of the Creator's purpose in sending us as close as possible to divinity, even knowing that later, the world will try to transform us into what is not Divine.\nOne way or another, when we bring a taste or desire from this phase, all things make more sense, even if not rational in the eyes of the world.\nThe passion for cars is the fruit of this spring of childhood, genuine, crystalline and without worries about the noise of the world.\nWhoever has the privilege of this sensation, does not need to look for reasons to explain or understand. Simply Live!\nThe stories may even be similar but, for each one, it has its own meaning.\nCars are not just machines created by modern engineering. They are true time capsules that allow us to travel in our thoughts to that era.\nThey are the keys to access the thoughts and emotions that are hidden in us.\nAnd in this duality between the past and the future, it makes us relive in the present what is most special in us, Enthusiasts of Classic Cars",
      cta: "Explore Products",
      readMore: "Read More",
      readLess: "Read Less",
    },
    products: {
      title: "Our Digital Products",
      subtitle: "Everything you need to master classic car collecting",
      items: [
        {
          icon: "app",
          title: "Apps",
          description: "Smart tools for evaluating and managing your classic car. AleMarco Classics is available in English; Finder and Motor are in Portuguese only.",
          features: ["Classic cars radar", "Real-time appraisal", "Detailed reports", "Smart dashboards"],
          cta: "Discover Apps",
          action: "scroll:app-page"
        },
        {
          icon: "book",
          title: "E-books",
          description: "Comprehensive guides on evaluating and maintaining classic cars. In Portuguese only.",
          features: ["Exclusive content", "Detailed illustrations", "Permanent access"],
          cta: "View E-books",
          action: "scroll:ebook-page"
        },
        {
          icon: "audio",
          title: "Audiobooks",
          description: "Practical knowledge narrated by classic car experts. In Portuguese only.",
          features: ["Professional narration", "Listen anywhere", "Original content"],
          cta: "Listen to Audiobooks",
          action: "scroll:audiobook-page"
        }
      ]
    },

    journey: {
      title: "From finding to caring for your classic",
      subtitle: "Find, evaluate, and care for your classic with AleMarco Raridades tools.",
      steps: { find: "FIND", evaluate: "EVALUATE", care: "CARE" },
      finder: { message: "Stop searching. Start finding.", description: "Find classic-car listings in one place. App in Portuguese only.", cta: "Get Finder", downloads: "80 downloads in 2 weeks" },
      classics: { message: "Evaluate before you buy.", description: "Learn more about the vehicle before making your decision.", cta: "Discover Classics", downloads: "1K+ store downloads" },
      motor: { message: "Activate the smart dashboard for your classic.", description: "Track maintenance and your vehicle history. App in Portuguese only.", cta: "Discover Motor", downloads: "1.8K+ store downloads" },
      allApps: "Explore all apps"
    },

    apps: { 
      title:"AleMarco Classics",
      subtitle: "Your future classic under expert evaluation – fast, easy, and completely offline!",
      message: "Evaluate Before You Buy !",
      bullets: 
        {     
          primeiro:"✔ Step-by-step guided flow",
          segundo:"✔ Smart Automatic Score",
          terceiro:"✔ Works offline",
          quarto:"✔ Two modes: enthusiast and collector",
          quinto:"✔ Full PDF report",
          sexto:"✔ Your first evaluation is free"
        },
      button: "Go to the Store"
    },

    motorApps: {
      title: "AleMarco Motor",
      subtitle: "Your Smart Dashboard to control engine maintenance, diagnosis and so on. App available in Portuguese only.",
      message: "Total control | in the palm of your hand",
      bullets: {
        primeiro: "✔ Critical and non-critical maintenance management",
        segundo: "✔ Maintenance catalog for classic engines",
        terceiro: "✔ Symptom-based diagnostic tool",
        quarto: "✔ Detailed maintenance history",
        quinto: "✔ Manage your entire garage from a single dashboard",        
        sexto: "✔ Integrated GPS speedometer",
        setimo: "✔ 30 days free Trial"
      },
      button: "Go to the Store"
    },


    finderApps: {
      title: "AleMarco Finder",
      subtitle: "Find your classic with a smart search - Everything in one place! App available in Portuguese only.",
      message: "Stop searching. Start finding!",
      bullets:
      {
        primeiro: "✔ You define your criteria, we find the ads",
        segundo: "✔ A single search, all ads from different platforms in one place",
        terceiro: "✔ Organize the results your way",
        quarto: "✔ Discover that classic car before it goes unnoticed",
        quinto: "✔ Smart filters to make your search easier",
        sexto: "✔ Download for Free"
      },
      button: "Go to the Store"
    },

    ebooks: {
      title:"Our ebooks bring together years of knowledge and practical experience",
      message_avaliacao:"The complete guide for beginners to evaluate classic cars with confidence. E-book available in Portuguese only.",
      button_avaliacao :"I want to evaluate my next classic car",

      message_manutencao:"Maintain your AP engine the simple way. E-book available in Portuguese only.",
      button_manutencao: "I want my eBook now"

    },

    audiobook: {
      title:"Audiobook - Carro Antigo | Realize seu Sonho Agora",
      message:"Listen to the full e-book content in narrated format. Audio available in Portuguese only.",
      button:"Buy Audiobook"
    },
  

    gallery: {
      title: "Featured Rarities",
      subtitle: "Discover the jewels of Brazilian classic car collection",
      items: [
       {
          title: "VW Golf GLX",
          year: "1995",
          description: "Rare find in excellent condition with only 70,000 km",
          image: "/raridades/Golf_glx.jpg"
        },
        {
          title: "VW Parati Surf",
          year: "1995",
          description: "Rare example of this special series with only 95,000 km",
          image: "/raridades/Parati_Surf.jpg"
        },
        {
          title: "VW Gol GL",
          year: "1991",
          description: "Rare monochrome configuration with only 76,000 km",
          image: "/raridades/Gol_GL_mono.jpg"
        },
        {
          title: "VW Voyage GL",
          year: "1988",
          description: "Completely restored to a high standard of finish. An old school project was born here",
          image: "/raridades/voyage_gl.jpg"
        }
      ]
    },
    features: {
      title: "Why choose AleMarco Raridades?",
      items: [
        {
          title: "Proven Expertise",
          description: "Decades of experience in classic cars concentrated in accessible digital products."
        },
        {
          title: "Exclusive Content",
          description: "Information and insights you won't find anywhere else, created by industry experts."
        },
        {
          title: "Unlimited Access",
          description: "Buy once, access forever. Your digital products are always at hand."
        },
        {
          title: "Engaged Community",
          description: "Join a community of classic car enthusiasts and share experiences."
        }
      ]
    },
    testimonials: {
      title: "What our users say",
      items: [
        {
          name: "Flávio T.",
          role: "Collector",
          text: "The AleMarco Classics app transformed the way I evaluate and decide on my new purchases. Simply indispensable!"
        },
        {
          name: "João V.",
          role: "Enthusiast",
          text: "I activated the smart dashboard for my 1.8 AP square-body Gol. The way it handles maintenance tracking and alerts is simply spectacular. The quick diagnosis has already saved me two trips to the mechanic. Sensational!"
        },
        {
          name: "Felipe F.",
          role: "Enthusiast",
          text: "I have a Gol CL 1.6 CHT. I always wanted to fit the Gol GTI instrument panel. Now that I've installed AleMarco Motor, it has a replica of that gauge, reading up to 240 km/h by GPS. Very cool!"
        }
      ]
    },
    cta: {
      title: "Ready to dive into the world of classic cars?",
      subtitle: "Access our digital products and turn your passion into knowledge.",
      button: "Get Started"
    },
    contact: {
      title: "Get in Touch",
      description: "Have questions about our products? Contact us.",
      email: "alemarco.raridades@gmail.com",
      cta: "Send Message"
    },
    footer: {
      privacy: "Privacy Policy",
      copyright: "© 2026 AleMarco Raridades. All rights reserved.",
      followUs: "Follow us",
      tagline: "Digital Platform for Classic Car Enthusiasts"
    }
  },
};

function App({ path = '/' }: { path?: string }) {
  const { lang: language, view: viewMode } = parsePath(path);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHeroExpanded, setIsHeroExpanded] = useState(false);
  // Começa como false para o primeiro render ser igual ao HTML pré-gerado.
  const [isAndroidDevice, setIsAndroidDevice] = useState(false);

  useEffect(() => {
    setIsAndroidDevice(/android/i.test(navigator.userAgent));
  }, []);

  const t = translations[language];

  useEffect(() => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(fontLink);
    return () => fontLink.remove();
  }, []);


  const storeBadge = isAndroidDevice
   ? {
       src: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
       alt: "Get it on Google Play",
     }
   : {
       src: "https://toolbox.marketingtools.apple.com/api/assets/featured-content/apps/badges/badge-2/en-us.svg",
       alt: "Download on the App Store",
     };


  useEffect(() => {
    const handleScroll = () => {
      
    const sections = ['home', 'products', 'app-page', 'gallery', 'features', 'testimonials', 'cta-section', 'contact'];
    const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const renderProductIcon = (iconType: string) => {
    switch(iconType) {
      case 'app':
        return <Smartphone className="h-12 w-12" />;
      case 'book':
        return <BookOpen className="h-12 w-12" />;
      case 'audio':
        return <Headphones className="h-12 w-12" />;
      default:
        return <Download className="h-12 w-12" />;
    }
  };


  const actionViews: Record<string, View> = {
    'scroll:app-page': 'app',
    'scroll:ebook-page': 'ebook',
    'scroll:audiobook-page': 'audiobook',
  };

  // Mantém funcionando os links antigos com # (ex.: /#motor-page).
  useEffect(() => {
    const redirectOldHash = () => {
      const old: Record<string, View> = {
        '#motor-page': 'motor',
        '#classics-page': 'classics',
        '#finder-page': 'finder',
      };
      const target = old[window.location.hash];
      if (viewMode === 'home' && target) window.location.replace(pageUrl(language, target));
    };

    redirectOldHash();
    window.addEventListener('hashchange', redirectOldHash);
    return () => window.removeEventListener('hashchange', redirectOldHash);
  }, [language, viewMode]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F1419', fontFamily: 'Rajdhani, sans-serif'}}>
      {/* Navigation */}
      {viewMode === "home" && (
      <>
      <nav 
        className="fixed top-0 w-full z-50 transition-all duration-300"
        style={{ 
          backgroundColor: 'rgba(15, 20, 25, 0.98)',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${themeColors.secondary}33`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/logo.jpg"
                alt="AleMarco Raridades"
                className="h-10 w-auto object-contain"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {['home', 'products', 'gallery', 'features', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative group"
                  style={{
                    color: activeSection === item ? themeColors.secondary : '#CCCCCC',
                  }}
                >
                  {t.nav[item as keyof typeof t.nav]}
                  {activeSection === item && (
                    <div 
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: themeColors.secondary }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Language Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <a
                href={pageUrl(language === 'pt' ? 'en' : 'pt', viewMode)}
                className="p-2 rounded-lg transition-all duration-300 flex items-center space-x-1 hover:opacity-80"
                style={{ 
                  color: themeColors.secondary,
                }}
              >
                <Globe className="h-4 w-4" />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg transition-all duration-300"
                style={{ 
                  color: themeColors.secondary,
                }}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['home', 'products', 'gallery', 'features', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300"
                  style={{
                    color: activeSection === item ? themeColors.secondary : '#CCCCCC',
                    backgroundColor: activeSection === item ? themeColors.primary + '22' : 'transparent',
                  }}
                >
                  {t.nav[item as keyof typeof t.nav]}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
      </>
      )}

      {viewMode !== "home" && (
  <>
  <nav
    style={{
      position: "fixed",
      top: 0,
      width: "100%",
      zIndex: 50,
      backgroundColor: "rgba(15, 20, 25, 0.98)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(247, 166, 0, 0.3)"
    }}
  >
    <div
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}
    >
      {/* LOGO */}
      <img
        src="/logo.jpg"
        alt="AleMarco Raridades"
        style={{ height: 40 }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <a href={pageUrl(language === 'pt' ? 'en' : 'pt', viewMode)} style={{ color: "#F7A600" }}>
        {language === 'pt' ? 'EN' : 'PT'}
      </a>

      {/* BOTÃO VOLTAR */}
      <a
        href={`${pageUrl(language, 'home')}#products`}
        style={{
          border: "1px solid rgba(247, 166, 0, 0.5)",
          borderRadius: 8,
          padding: "8px 16px",
          background: "transparent",
          color: "#F7A600",
          cursor: "pointer",
          fontFamily: "Lato",
          fontSize: 16,
          textDecoration: "none"
        }}
      >
        {language === 'pt' ? 'Voltar' : 'Back'}
      </a>
      </div>
    </div>
  </nav>
  </>
)}

      
      {/* Hero Section */}
      {viewMode === "home" && (
      <>
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, ${themeColors.secondary}33 25%, ${themeColors.secondary}33 26%, transparent 27%, transparent 74%, ${themeColors.secondary}33 75%, ${themeColors.secondary}33 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, ${themeColors.secondary}33 25%, ${themeColors.secondary}33 26%, transparent 27%, transparent 74%, ${themeColors.secondary}33 75%, ${themeColors.secondary}33 76%, transparent 77%, transparent)`,
          backgroundSize: '50px 50px'
        }} />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block">
            <span 
              className="px-4 py-2 rounded-full text-sm font-medium border"
              style={{ 
                color: themeColors.secondary,
                borderColor: themeColors.secondary + '66'
              }}
            >
              ✨ {language === 'pt' ? 'Plataforma 100% Digital' : '100% Digital Platform'}
            </span>
          </div>
          <h1 
            className="text-6xl md:text-7xl font-bold mb-6 tracking-tight"
            style={{ 
              color: '#FFFFFF',
              fontFamily: fonts.title,
              textShadow: `0 0 30px ${themeColors.secondary}44`
            }}
          >
            {t.hero.title}
          </h1>
          <p 
            className="text-xl md:text-2xl mb-4"
            style={{ 
              color: themeColors.secondary,
              fontFamily: fonts.subtitle,
              fontWeight: 'bold',
              letterSpacing: '0.05em'
            }}
          >
            {t.hero.subtitle}
          </p>
          <p 
            className={`text-lg mb-6 max-w-2xl mx-auto whitespace-pre-line ${isHeroExpanded ? '' : 'line-clamp-2'}`}
            style={{ 
              color: '#AAAAAA',
              fontFamily: 'Lato, Arial, sans-serif',
              lineHeight: '1.8'
            }}
          >
            {t.hero.fullDescription}
          </p>
          <button
            onClick={() => setIsHeroExpanded(!isHeroExpanded)}
            className="inline-flex items-center space-x-2 px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 mb-12 border"
            style={{
              color: themeColors.secondary,
              borderColor: themeColors.secondary + '66',
              backgroundColor: 'transparent',
              fontFamily: 'Lato, Arial, sans-serif'
            }}
          >
            <span>{isHeroExpanded ? t.hero.readLess : t.hero.readMore}</span>
          </button>
          {/* Imagem horizontal abaixo do Leia Mais */}
          <div className="w-full mt-10 flex justify-center">
            <img
              src="/garagem.jpg"
              alt="Raridades Automotivas"
              className="w-full max-w-6xl rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 flex justify-center animate-bounce">
            <ChevronDown className="h-6 w-6" style={{ color: themeColors.secondary }} />
          </div>
        </div>
      </section>

       {/* Jornada dos apps — segue a composição visual das seções de produtos existentes */}
      <section
        id="app-journey"
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#1A1F26' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}
            >
              {t.journey.title}
            </h2>
            <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: themeColors.secondary }} />
            <p
              className="text-lg max-w-3xl mx-auto"
              style={{ color: '#AAAAAA', fontFamily: 'Lato, Arial, sans-serif', lineHeight: 1.7 }}
            >
              {t.journey.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article
              className="p-8 rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative group border flex flex-col"
              style={{ backgroundColor: '#0F1419', borderColor: themeColors.secondary + '33', boxShadow: `inset 0 0 20px ${themeColors.secondary}11` }}
            >
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `radial-gradient(circle at center, ${themeColors.secondary}22, transparent)`, pointerEvents: 'none' }} />
              <div className="mb-6 flex items-center gap-3 relative z-10">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg" style={{ backgroundColor: themeColors.primary + '22', color: themeColors.secondary }}>
                  <img
                    src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/89/1e/65/891e652c-e401-15ef-a25b-454b12de6310/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg"
                    alt="Ícone do aplicativo AleMarco Finder"
                    className="h-12 w-12 rounded-lg object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="text-sm font-bold tracking-widest" style={{ color: themeColors.secondary }}>01</span>
              </div>
              <p className="text-sm font-bold tracking-widest mb-2 relative z-10" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.steps.find}
              </p>
              <div className="mb-3 relative z-10">
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}><a href={pageUrl(language, 'finder')} className="hover:underline">AleMarco Finder</a></h3>
              </div>
              <p className="mb-3 relative z-10 font-semibold" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.finder.message}
              </p>
              <p className="mb-8 flex-1 relative z-10" style={{ color: '#AAAAAA', fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.finder.description}
              </p>
              <div className="mb-4 inline-flex self-start items-center gap-2 rounded-full px-4 py-2 text-sm font-bold relative z-10" style={{ color: themeColors.secondary, backgroundColor: themeColors.secondary + '18', fontFamily: 'Lato, Arial, sans-serif' }}>
                <Download className="h-4 w-4" /> {t.journey.finder.downloads}
              </div>
              <a
                href={isAndroidDevice ? 'https://play.google.com/store/apps/details?id=com.alemarco.finder' : 'https://apps.apple.com/br/app/alemarco-finder/id6795579241'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg relative z-10 group/btn overflow-hidden border text-center"
                style={{ backgroundColor: themeColors.secondary, borderColor: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}
              >
                <span className="absolute inset-0 group-hover/btn:translate-y-0" style={{ backgroundColor: themeColors.primary, transform: 'translateY(100%)', transition: 'transform 0.3s ease' }} />
                <span className="relative z-10">{t.journey.finder.cta} <ArrowRight className="inline h-4 w-4 ml-1" /></span>
              </a>
            </article>

            <article
              className="p-8 rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative group border flex flex-col"
              style={{ backgroundColor: '#0F1419', borderColor: themeColors.secondary + '33', boxShadow: `inset 0 0 20px ${themeColors.secondary}11` }}
            >
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `radial-gradient(circle at center, ${themeColors.secondary}22, transparent)`, pointerEvents: 'none' }} />
              <div className="mb-6 flex items-center gap-3 relative z-10">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg" style={{ backgroundColor: themeColors.primary + '22', color: themeColors.secondary }}>
                  <img
                    src="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8e/c3/74/8ec37410-f915-8c36-ab57-0a4f4b5ffc24/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg"
                    alt="Ícone do aplicativo AleMarco Classics"
                    className="h-12 w-12 rounded-lg object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="text-sm font-bold tracking-widest" style={{ color: themeColors.secondary }}>02</span>
              </div>
              <p className="text-sm font-bold tracking-widest mb-2 relative z-10" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.steps.evaluate}
              </p>
              <div className="mb-3 relative z-10">
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}><a href={pageUrl(language, 'classics')} className="hover:underline">AleMarco Classics</a></h3>
              </div>
              <p className="mb-3 relative z-10 font-semibold" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.classics.message}
              </p>
              <p className="mb-8 flex-1 relative z-10" style={{ color: '#AAAAAA', fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.classics.description}
              </p>
              <div className="mb-4 inline-flex self-start items-center gap-2 rounded-full px-4 py-2 text-sm font-bold relative z-10" style={{ color: themeColors.secondary, backgroundColor: themeColors.secondary + '18', fontFamily: 'Lato, Arial, sans-serif' }}>
                <Download className="h-4 w-4" /> {t.journey.classics.downloads}
              </div>
              <a
                href="https://sonhocarroantigo.com.br/alemarco-classics"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg relative z-10 group/btn overflow-hidden border text-center"
                style={{ backgroundColor: themeColors.secondary, borderColor: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}
              >
                <span className="absolute inset-0 group-hover/btn:translate-y-0" style={{ backgroundColor: themeColors.primary, transform: 'translateY(100%)', transition: 'transform 0.3s ease' }} />
                <span className="relative z-10">{t.journey.classics.cta} <ArrowRight className="inline h-4 w-4 ml-1" /></span>
              </a>
            </article>

            <article
              className="p-8 rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative group border flex flex-col"
              style={{ backgroundColor: '#0F1419', borderColor: themeColors.secondary + '33', boxShadow: `inset 0 0 20px ${themeColors.secondary}11` }}
            >
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `radial-gradient(circle at center, ${themeColors.secondary}22, transparent)`, pointerEvents: 'none' }} />
              <div className="mb-6 flex items-center gap-3 relative z-10">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg" style={{ backgroundColor: themeColors.primary + '22', color: themeColors.secondary }}>
                  <img
                    src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d7/52/90/d752906d-cd54-d4ac-d815-f8e602f4cc7c/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg"
                    alt="Ícone do aplicativo AleMarco Motor"
                    className="h-12 w-12 rounded-lg object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="text-sm font-bold tracking-widest" style={{ color: themeColors.secondary }}>03</span>
              </div>
              <p className="text-sm font-bold tracking-widest mb-2 relative z-10" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.steps.care}
              </p>
              <div className="mb-3 relative z-10">
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}><a href={pageUrl(language, 'motor')} className="hover:underline">AleMarco Motor</a></h3>
              </div>
              <p className="mb-3 relative z-10 font-semibold" style={{ color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.motor.message}
              </p>
              <p className="mb-8 flex-1 relative z-10" style={{ color: '#AAAAAA', fontFamily: 'Lato, Arial, sans-serif' }}>
                {t.journey.motor.description}
              </p>
              <div className="mb-4 inline-flex self-start items-center gap-2 rounded-full px-4 py-2 text-sm font-bold relative z-10" style={{ color: themeColors.secondary, backgroundColor: themeColors.secondary + '18', fontFamily: 'Lato, Arial, sans-serif' }}>
                <Download className="h-4 w-4" /> {t.journey.motor.downloads}
              </div>
              <a
                href="https://sonhocarroantigo.com.br/alemarco-motor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg relative z-10 group/btn overflow-hidden border text-center"
                style={{ backgroundColor: themeColors.secondary, borderColor: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}
              >
                <span className="absolute inset-0 group-hover/btn:translate-y-0" style={{ backgroundColor: themeColors.primary, transform: 'translateY(100%)', transition: 'transform 0.3s ease' }} />
                <span className="relative z-10">{t.journey.motor.cta} <ArrowRight className="inline h-4 w-4 ml-1" /></span>
              </a>
            </article>
          </div>

          <div className="text-center mt-8">
            <a
              href={pageUrl(language, 'app')}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg text-white font-medium border transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: 'transparent', borderColor: themeColors.secondary + '66', color: themeColors.secondary, fontFamily: 'Lato, Arial, sans-serif' }}
            >
              <span>{t.journey.allApps}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>




      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#1A1F26' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ 
                color: '#FFFFFF',
                fontFamily: '"DM Serif Display", Georgia, serif'
              }}
            >
              {t.products.title}
            </h2>
            <div 
              className="w-16 h-1 mx-auto mb-6"
              style={{ backgroundColor: themeColors.secondary }}
            />
            <p 
              className="text-lg"
              style={{ 
                color: '#AAAAAA',
                fontFamily: 'Lato, Arial, sans-serif'
              }}
            >
              {t.products.subtitle}
            </p>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.products.items.map((product, index) => (
              <div
                key={index}
                className="p-8 rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative group border"
                style={{ 
                  backgroundColor: '#0F1419',
                  borderColor: themeColors.secondary + '33',
                  boxShadow: `inset 0 0 20px ${themeColors.secondary}11`
                }}
              >
                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${themeColors.secondary}22, transparent)`,
                    pointerEvents: 'none'
                  }}
                />

                <div 
                  className="mb-6 inline-block p-4 rounded-lg relative z-10"
                  style={{ backgroundColor: themeColors.primary + '22' }}
                >
                  <div style={{ color: themeColors.secondary }}>
                    {renderProductIcon(product.icon)}
                  </div>
                </div>
                <h3 
                  className="text-2xl font-bold mb-3 relative z-10"
                  style={{ 
                    color: '#FFFFFF',
                    fontFamily: '"DM Serif Display", Georgia, serif'
                  }}
                >
                  {product.title}
                </h3>
                <p 
                  className="mb-6 relative z-10"
                  style={{ 
                    color: '#AAAAAA',
                    fontFamily: 'Lato, Arial, sans-serif'
                  }}
                >
                  {product.description}
                </p>
                <ul className="mb-8 space-y-2 relative z-10">
                  {product.features.map((feature, idx) => (
                    <li 
                      key={idx}
                      className="flex items-center space-x-2"
                      style={{ color: '#AAAAAA' }}
                    >
                      <Star className="h-4 w-4" style={{ color: themeColors.secondary }} />
                      <span style={{ fontFamily: 'Lato, Arial, sans-serif' }}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={pageUrl(language, actionViews[product.action])}
                  className="block text-center w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg relative z-10 group/btn overflow-hidden border"
                  style={{ 
                    backgroundColor: themeColors.secondary,
                    borderColor: themeColors.secondary,
                    fontFamily: 'Lato, Arial, sans-serif'
                  }}
                >
                  <div className="absolute inset-0 group-hover/btn:translate-y-0" style={{
                    backgroundColor: themeColors.primary,
                    transform: 'translateY(100%)',
                    transition: 'transform 0.3s ease'
                  }} 
                />
                  <span className="relative z-10">{product.cta}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      </>
      )}

{viewMode === "app" && (
<>
<section
  id="app-page"
  className="py-20 px-4 sm:px-6 lg:px-8"
  style={{ backgroundColor: "#0F1419" }}
>
  <div className="max-w-5xl mx-auto text-center">

 {/* Card do Alemarco Finder */}

  <div id="finder-page" style={{ marginTop: "80px" }}>
    <h1
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.finderApps.title}
    </h1>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
        <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.finderApps.subtitle}
    </p>


  </div>  
    {/* Card do Alemarco Finder */}

    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >
     

     <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.finderApps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>


        <div className="w-full flex justify-center mb-8">
          <img
            src="/alemarco_finder.png"
            alt="Alemarco Finder"
            className="w-full max-w-[800px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets (flex-1 para ocupar espaço restante) */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >

        <li>{t.finderApps.bullets.primeiro}</li>
        <li>{t.finderApps.bullets.segundo}</li>
        <li>{t.finderApps.bullets.terceiro}</li>
        <li>{t.finderApps.bullets.quarto}</li>
        <li>{t.finderApps.bullets.quinto}</li>
        <li>{t.finderApps.bullets.sexto}</li>
      </ul>
      </div>
      </div>

      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.finder" : "https://apps.apple.com/br/app/alemarco-finder/id6795579241"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center justify-center rounded-xl bg-transparent p-0"
      >
         <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
         />
      </a>
    </div>

{/* Seção do AleMarco Motor */}
  <div style={{ marginTop: "60px" }}>
    <h2
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.motorApps.title}
    </h2>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
       <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.motorApps.subtitle}
    </p>
  </div>


    {/* Card do AleMarco Motor */}
    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >
      <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.motorApps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>
 <div className="w-full flex justify-center mb-8">
          <img
            src="/Alemarco_motor.png"
            alt="Alemarco Motor"
            className="w-full max-w-[400px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >
        <li>{t.motorApps.bullets.primeiro}</li>
        <li>{t.motorApps.bullets.segundo}</li>
        <li>{t.motorApps.bullets.terceiro}</li>
        <li>{t.motorApps.bullets.quarto}</li>
        <li>{t.motorApps.bullets.quinto}</li>
        <li>{t.motorApps.bullets.sexto}</li>
        <li>{t.motorApps.bullets.setimo}</li>
      </ul>
      </div>
      </div>


      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.motor" : "https://apps.apple.com/br/app/alemarco-motor/id6762020003"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center justify-center rounded-xl bg-transparent p-0"
      >
        <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
        />
      </a>
    </div>

    {/* Card do Alemarco Classics */}

  <div id="classics-page" style={{ marginTop: "80px" }}>
    <h2
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.apps.title}
    </h2>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
        <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.apps.subtitle}
    </p>


  </div>  
    {/* Card do Alemarco Classics */}

    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >
     

     <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.apps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>


        <div className="w-full flex justify-center mb-8">
          <img
            src="/alemarco_classics_ampliado.png"
            alt="Alemarco Classics"
            className="w-full max-w-[800px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets (flex-1 para ocupar espaço restante) */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >

        <li>{t.apps.bullets.primeiro}</li>
        <li>{t.apps.bullets.segundo}</li>
        <li>{t.apps.bullets.terceiro}</li>
        <li>{t.apps.bullets.quarto}</li>
        <li>{t.apps.bullets.quinto}</li>
        <li>{t.apps.bullets.sexto}</li>
      </ul>
      </div>
      </div>

      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.classics" : "https://apps.apple.com/us/app/alemarco-classics/id6751519748"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center justify-center rounded-xl bg-transparent p-0"
      >
         <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
         />
      </a>
    </div>
  </div>
</section>
<AppFaq app="classics" lang={language} />
<AppFaq app="motor" lang={language} />
<AppFaq app="finder" lang={language} />
</>
)}


{viewMode === "finder" && (
<>
<section
  id="finder-page"
  className="py-20 px-4 sm:px-6 lg:px-8"
  style={{ backgroundColor: "#0F1419" }}
>
  <div className="max-w-5xl mx-auto text-center">
  <div style={{ marginTop: "60px" }}>
    <h1
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.finderApps.title}
    </h1>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
      <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.finderApps.subtitle}
    </p>
  </div>


    {/* Card do Alemarco Finder */}
    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >  
      <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.finderApps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>


        <div className="w-full flex justify-center mb-8">
          <img
            src="/alemarco_finder.png"
            alt="Alemarco Finder"
            className="w-full max-w-[800px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets (flex-1 para ocupar espaço restante) */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >

        <li>{t.finderApps.bullets.primeiro}</li>
        <li>{t.finderApps.bullets.segundo}</li>
        <li>{t.finderApps.bullets.terceiro}</li>
        <li>{t.finderApps.bullets.quarto}</li>
        <li>{t.finderApps.bullets.quinto}</li>
        <li>{t.finderApps.bullets.sexto}</li>
      </ul>
      </div>
      </div>

      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.finder" : "https://apps.apple.com/br/app/alemarco-finder/id6795579241"}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
       <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
         />
      </a>
    </div>
  </div>
</section>
<AppFaq app="finder" lang={language} />
</>
)}





{viewMode === "motor" && (
<>
<section
  id="app-page"
  className="py-20 px-4 sm:px-6 lg:px-8"
  style={{ backgroundColor: "#0F1419" }}
>
  <div className="max-w-5xl mx-auto text-center">


{/* Seção do AleMarco Motor */}
  <div style={{ marginTop: "60px" }}>
    <h1
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.motorApps.title}
    </h1>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
       <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.motorApps.subtitle}
    </p>
  </div>


    {/* Card do AleMarco Motor */}
    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >
      <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.motorApps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>
 <div className="w-full flex justify-center mb-8">
          <img
            src="/Alemarco_motor.png"
            alt="Alemarco Motor"
            className="w-full max-w-[400px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >
        <li>{t.motorApps.bullets.primeiro}</li>
        <li>{t.motorApps.bullets.segundo}</li>
        <li>{t.motorApps.bullets.terceiro}</li>
        <li>{t.motorApps.bullets.quarto}</li>
        <li>{t.motorApps.bullets.quinto}</li>
        <li>{t.motorApps.bullets.sexto}</li>
        <li>{t.motorApps.bullets.setimo}</li>
      </ul>
      </div>
      </div>


      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.motor" : "https://apps.apple.com/br/app/alemarco-motor/id6762020003"}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
        <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
        />
      </a>
    </div>
 </div>
</section>
<AppFaq app="motor" lang={language} />
</>
)}

{viewMode === "classics" && (
<>
<section
  id="classics-page"
  className="py-20 px-4 sm:px-6 lg:px-8"
  style={{ backgroundColor: "#0F1419" }}
>
  <div className="max-w-5xl mx-auto text-center">
  <div style={{ marginTop: "60px" }}>
    <h1
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{
        color: "#FFFFFF",
        fontFamily: '"DM Serif Display", Georgia, serif',
      }}
    >
       {t.apps.title}
    </h1>

    <div
      className="w-16 h-1 mx-auto mb-6"
      style={{ backgroundColor: "#F7A600" }}
    />
      <p
      className="text-lg mb-10"
      style={{
        color: "#AAAAAA",
        fontFamily: '"Lato", Arial, sans-serif',
        lineHeight: 1.7,
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >

      {t.apps.subtitle}
    </p>
  </div>


    {/* Card do Alemarco Classics */}
    <div
      className="rounded-xl shadow-lg p-10 mx-auto w-full mt-12"
      style={{
        backgroundColor: "#1A1F24",
        border: "1px solid rgba(247, 166, 0, 0.25)",
        maxWidth: "700px",
      }}
    >  
      <h3
        className="text-3xl font-bold mb-6"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          color: "#FFFFFF",
        }}
      >
      {t.apps.message.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
      ))}
      </h3>


        <div className="w-full flex justify-center mb-8">
          <img
            src="/alemarco_classics_ampliado.png"
            alt="Alemarco Classics"
            className="w-full max-w-[800px] mx-auto object-contain rounded-lg shadow-xl"
            style={{
            borderRadius: 12,
            }}
         />
        </div>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 mb-6">
            {/* Texto / bullets (flex-1 para ocupar espaço restante) */}
        <div className="flex-1">
        <ul
          style={{
            textAlign: "left",
            fontFamily: '"Lato", Arial, sans-serif',
            color: "#CCCCCC",
            fontSize: "18px",
            lineHeight: 1.8,
            paddingLeft: "1.1rem",
            margin: 0,
          }}
        >

        <li>{t.apps.bullets.primeiro}</li>
        <li>{t.apps.bullets.segundo}</li>
        <li>{t.apps.bullets.terceiro}</li>
        <li>{t.apps.bullets.quarto}</li>
        <li>{t.apps.bullets.quinto}</li>
        <li>{t.apps.bullets.sexto}</li>
      </ul>
      </div>
      </div>

      <a
        href={isAndroidDevice ? "https://play.google.com/store/apps/details?id=com.alemarco.classics" : "https://apps.apple.com/us/app/alemarco-classics/id6751519748"}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
       <img
          src={storeBadge.src}
          alt={storeBadge.alt}
          className="h-12 w-auto max-w-full object-contain"
         />
      </a>
    </div>
  </div>
</section>
<AppFaq app="classics" lang={language} />
</>
)}






{viewMode === "ebook" && (
  <section id="ebook-page" style={{ paddingTop: 100 }}>
    <div className="max-w-6xl mx-auto px-4">

      {/* Título geral da seção */}
      <h1
        className="text-4xl md:text-5xl font-bold text-center mb-12"
        style={{ fontFamily: '"DM Serif Display"', color: "#fff" }}
      >
        {t.ebooks?.title?.split("|").map((line, i) => (
          <span key={i} className="block">
            {line.trim()}
          </span>
        ))}
      </h1>

      {/* GRID dos 2 eBooks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* --- Ebook 1 --- */}
        <div className="text-center bg-[#1A1F24] p-8 rounded-xl shadow-lg border border-yellow-500/20">
          <img
            src="/Ebook_avaliacao.png"
            alt="Carro antigo realize seu sonho Agora"
            className="w-full max-w-[350px] mx-auto object-contain rounded-lg shadow-xl mb-6"
          />

          <p
            style={{
              color: "#AAAAAA",
              fontFamily: "Lato",
              lineHeight: 1.8,
            }}
          >
            {t.ebooks.message_avaliacao}
          </p>

          <a
            href="https://sonhocarroantigo.com.br/carroantigo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-xl mt-6"
            style={{ background: "#295C7A", color: "white" }}
          >
            {t.ebooks.button_avaliacao}
          </a>
        </div>

        {/* --- Ebook 2 --- */}
        <div className="text-center bg-[#1A1F24] p-8 rounded-xl shadow-lg border border-yellow-500/20">
          <img
            src="/Ebook_motor_ap.jpg"
            alt="Ebook Motor AP"
            className="w-full max-w-[350px] mx-auto object-contain rounded-lg shadow-xl mb-6"
          />

          <p
            style={{
              color: "#AAAAAA",
              fontFamily: "Lato",
              lineHeight: 1.8,
            }}
          >
            {t.ebooks.message_manutencao}
          </p>

          <a
            href="https://sonhocarroantigo.com.br/motorap"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-xl mt-6"
            style={{ background: "#295C7A", color: "white" }}
          >
            {t.ebooks.button_manutencao}
          </a>
        </div>

      </div>
    </div>
  </section>
)}




{viewMode === "audiobook" && (
  <>
  <section id="audiobook-page" style={{ paddingTop: 100 }}>
    <div className="max-w-5xl mx-auto text-center px-4">
      <h1
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: '"DM Serif Display"', color: "#fff" }}
      >
        {t.audiobook?.title?.split("|").map((line, i) => (
        <span key={i} className="block">
          {line.trim()}
        </span>
        ))}


      </h1>

       <div className="flex justify-center mb-8">
        <img
          src="/Audiobook_avaliacao.png"
          alt="Carro Antigo Realize seu Sonho Agora"
          className="w-full max-w-[400px] object-contain rounded-lg shadow-xl"
          style={{
          borderRadius: 12,
          }}
        />
      </div>


      <p
        style={{
          color: "#AAAAAA",
          fontFamily: "Lato",
          maxWidth: 600,
          margin: "20px auto",
          lineHeight: 1.8,
        }}
      >
        {t.audiobook.message}
      </p>

      <a
            href="https://pay.kiwify.com.br/klzhB5N"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-xl"
        style={{ background: "#295C7A", color: "white", marginTop: 30 }}
      >
        {t.audiobook.button}
      </a>
    </div>
  </section>
  </>
)}




      {viewMode === "home" && (
      <>
      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ 
                color: '#FFFFFF',
                fontFamily: '"DM Serif Display", Georgia, serif'
              }}
            >
              {t.gallery.title}
            </h2>
            <div 
              className="w-16 h-1 mx-auto mb-6"
              style={{ backgroundColor: themeColors.secondary }}
            />
            <p 
              className="text-lg"
              style={{ 
                color: '#AAAAAA',
                fontFamily: 'Lato, Arial, sans-serif'
              }}
            >
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.gallery.items.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border transition-all duration-300 hover:border-opacity-100 hover:shadow-2xl"
                style={{ 
                  backgroundColor: '#1A1F26',
                  borderColor: themeColors.secondary + '33',
                  boxShadow: `inset 0 0 20px ${themeColors.secondary}11`
                }}
              >
                {/* Image placeholder */}
                <div 
                  className="aspect-square w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br"
                  style={{
                    background: `linear-gradient(135deg, ${themeColors.primary}33, ${themeColors.secondary}22)`,
                  }}
                >
                  <Image className="h-16 w-16" style={{ color: themeColors.secondary + '66' }} />

                  <img
                    src={item.image}   
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Hover overlay */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${themeColors.primary}66, ${themeColors.secondary}55)`,
                    }}
                  >
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <p 
                    className="text-sm mb-1"
                    style={{ 
                      color: themeColors.secondary,
                      fontFamily: 'Lato, Arial, sans-serif',
                      fontWeight: 'bold'
                    }}
                  >
                    {item.year}
                  </p>
                  <h3 
                    className="text-lg font-bold mb-2"
                    style={{ 
                      color: '#FFFFFF',
                      fontFamily: '"DM Serif Display", Georgia, serif'
                    }}
                  >
                    {item.title}
                  </h3>
                  <p 
                    className="text-sm"
                    style={{ 
                      color: '#AAAAAA',
                      fontFamily: 'Lato, Arial, sans-serif'
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#1A1F26' }}>
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ 
              color: '#FFFFFF',
              fontFamily: '"DM Serif Display", Georgia, serif'
            }}
          >
            {t.features.title}
          </h2>
          <div 
            className="w-16 h-1 mx-auto mb-16"
            style={{ backgroundColor: themeColors.secondary }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.features.items.map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border transition-all duration-300 hover:border-opacity-100"
                style={{ 
                  backgroundColor: '#0F1419',
                  borderColor: themeColors.secondary + '33'
                }}
              >
                <div className="flex items-start space-x-4">
                  <div 
                    className="p-3 rounded-lg mt-1 flex-shrink-0"
                    style={{ backgroundColor: themeColors.primary + '33' }}
                  >
                    <Zap className="h-6 w-6" style={{ color: themeColors.secondary }} />
                  </div>
                  <div>
                    <h3 
                      className="text-xl font-bold mb-2"
                      style={{ 
                        color: '#FFFFFF',
                        fontFamily: 'Lato, Arial, sans-serif'
                      }}
                    >
                      {feature.title}
                    </h3>
                    <p 
                      style={{ 
                        color: '#AAAAAA',
                        fontFamily: 'Lato, Arial, sans-serif'
                      }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ 
              color: '#FFFFFF',
              fontFamily: '"DM Serif Display", Georgia, serif'
            }}
          >
            {t.testimonials.title}
          </h2>
          <div 
            className="w-16 h-1 mx-auto mb-16"
            style={{ backgroundColor: themeColors.secondary }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.items.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border"
                style={{ 
                  backgroundColor: '#1A1F26',
                  borderColor: themeColors.secondary + '33'
                }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5" style={{ color: themeColors.secondary }} fill={themeColors.secondary} />
                  ))}
                </div>
                <p 
                  className="mb-6 italic"
                  style={{ 
                    color: '#AAAAAA',
                    fontFamily: 'Lato, Arial, sans-serif'
                  }}
                >
                  "{testimonial.text}"
                </p>
                <div>
                  <p 
                    className="font-bold"
                    style={{ 
                      color: '#FFFFFF',
                      fontFamily: 'Lato, Arial, sans-serif'
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <p 
                    className="text-sm"
                    style={{ 
                      color: themeColors.secondary,
                      fontFamily: 'Lato, Arial, sans-serif'
                    }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guias */}
      <section id="guias" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center" style={{ color: '#FFFFFF', fontFamily: '"DM Serif Display", Georgia, serif' }}>
            {language === 'pt' ? 'Guias para carros clássicos' : 'Classic car guides'}
          </h2>
          <div className="w-16 h-1 mx-auto mb-4" style={{ backgroundColor: '#F7A600' }} />
          <p className="text-center mb-10 max-w-2xl mx-auto" style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif', lineHeight: 1.7 }}>
            {language === 'pt'
              ? 'Vídeos do canal com o passo a passo em texto: avaliação, originalidade, manutenção e diagnóstico do motor.'
              : 'Videos from the channel with a written step by step: inspection, originality, maintenance and engine diagnosis.'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g) => (
              <a key={g.slug} href={guideUrl(language, g.slug)} className="block p-5 rounded-lg" style={{ backgroundColor: '#1A1F26', border: '1px solid rgba(247, 166, 0, 0.2)' }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#FFFFFF', fontFamily: 'Lato, Arial, sans-serif' }}>{g[language].title}</h3>
                <p style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif', lineHeight: 1.6 }}>{g[language].description}</p>
              </a>
            ))}
          </div>
          <p className="text-center mt-8">
            <a href={hubUrl(language, 'gol-quadrado')} style={{ color: '#F7A600', fontFamily: 'Lato, Arial, sans-serif' }}>
              {language === 'pt' ? 'Ver todos os guias do Gol quadrado' : 'See all Gol quadrado guides'}
            </a>
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta-section" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: '#1A1F26' }}>
        {/* Background accent */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            background: `radial-gradient(circle at center, ${themeColors.secondary}, transparent)`
          }}
        />
        
        <div className="max-w-4xl mx-auto text-center p-12 rounded-xl relative z-10 border" style={{ 
          backgroundColor: '#0F1419',
          borderColor: themeColors.secondary + '33'
        }}>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ 
              color: '#FFFFFF',
              fontFamily: '"DM Serif Display", Georgia, serif'
            }}
          >
            {t.cta.title}
          </h2>
          <p 
            className="text-lg mb-8"
            style={{ 
              color: '#AAAAAA',
              fontFamily: 'Lato, Arial, sans-serif'
            }}
          >
            {t.cta.subtitle}
          </p>
          <button
            onClick={() => scrollToSection('products')}
            className="inline-flex items-center space-x-2 px-10 py-4 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 relative group overflow-hidden"
            style={{ 
              backgroundColor: themeColors.secondary,
              fontFamily: 'Lato, Arial, sans-serif',
              boxShadow: `0 0 20px ${themeColors.secondary}66`
            }}
          >
            <div className="absolute inset-0 group-hover:translate-x-0" style={{
              backgroundColor: themeColors.primary,
              transform: 'translateX(-100%)',
              transition: 'transform 0.3s ease'
            }} 
            />
            <TrendingUp className="h-5 w-5 relative z-10" />
            <span className="relative z-10">{t.cta.button}</span>
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ 
              color: '#FFFFFF',
              fontFamily: '"DM Serif Display", Georgia, serif'
            }}
          >
            {t.contact.title}
          </h2>
          <p 
            className="text-lg mb-8"
            style={{ 
              color: '#AAAAAA',
              fontFamily: 'Lato, Arial, sans-serif'
            }}
          >
            {t.contact.description}
          </p>
          <a
            href={`mailto:${t.contact.email}`}
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 relative group overflow-hidden"
            style={{ 
              backgroundColor: themeColors.primary,
              fontFamily: 'Lato, Arial, sans-serif',
              boxShadow: `0 0 20px ${themeColors.primary}66`
            }}
          >
            <div className="absolute inset-0 group-hover:translate-x-0" style={{
              backgroundColor: themeColors.secondary,
              transform: 'translateX(-100%)',
              transition: 'transform 0.3s ease'
            }} 
            />
            <span className="relative z-10">{t.contact.cta}</span>
            <ArrowRight className="h-5 w-5 relative z-10" />
          </a>
        </div>
      </section>
      </>
      )}

      {/* Footer */}
      <footer 
        className="py-12 px-4 sm:px-6 lg:px-8 border-t"
        style={{ 
          backgroundColor: '#0F1419',
          borderColor: themeColors.secondary + '33'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>

              <a
                href={guideUrl(language, 'estrutura')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: como avaliar a estrutura do Gol Quadrado' : 'Guide: how to inspect a Gol Quadrado'}
              </a>

              <a
                href={guideUrl(language, 'motor-falhando-marcha-lenta')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: carro falhando na marcha lenta e ao acelerar' : 'Guide: car misfiring at idle and when accelerating'}
              </a>

              <a
                href={guideUrl(language, 'motor-ruim-como-testar')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: motor rajando ou ruim? Como testar' : 'Guide: how to test a bad engine'}
              </a>

              <a
                href={guideUrl(language, 'tampa-traseira-calafetacao-original')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: calafetação original da tampa do Gol quadrado' : 'Guide: Gol quadrado trunk lid sealant'}
              </a>

              <a
                href={guideUrl(language, 'motor-pesado-na-partida')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: carro pesado na partida ou que não liga' : 'Guide: car cranks slowly or won’t start'}
              </a>

              <a
                href={guideUrl(language, 'cor-do-para-choque-por-ano')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: cor do para-choque do Gol quadrado por ano' : 'Guide: Gol quadrado bumper color by year'}
              </a>

              <a
                href={guideUrl(language, 'trocar-amortecedor-traseiro')}
                className="block text-sm mb-2"
                style={{ color: '#CCCCCC', fontFamily: 'Lato, Arial, sans-serif' }}
              >
                {language === 'pt' ? 'Guia: trocar o amortecedor traseiro do Gol quadrado' : 'Guide: replace the Gol quadrado rear shock absorber'}
              </a>

              <a href={language === "en" ? "/privacidade_en.html" : "/privacidade.html"}
              className="text-sm mb-2" target= "_blank" rel="noopener noreferrer"
              style={{
                  color: '#CCCCCC',
                  fontFamily: 'Lato, Arial, sans-serif'
                }}
              >
               {t.footer.privacy}
              </a>
 
              <p 
                className="text-sm mb-2"
                style={{ 
                  color: '#CCCCCC',
                  fontFamily: 'Lato, Arial, sans-serif'
                }}
              >
                {t.footer.copyright}
              </p>
              <p 
                className="text-sm"
                style={{ 
                  color: themeColors.secondary,
                  fontFamily: 'Lato, Arial, sans-serif',
                  fontStyle: 'italic'
                }}
              >
                {t.footer.tagline}
              </p>
            </div>


            <div className="flex justify-end items-center space-x-4">
              <span 
                className="text-sm font-medium"
                style={{ 
                  color: '#CCCCCC',
                  fontFamily: 'Lato, Arial, sans-serif'
                }}
              >
                {t.footer.followUs}
              </span>

              <a
                href="https://www.youtube.com/@alemarco.raridades"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: themeColors.secondary }}
                className="hover:opacity-70 transition-opacity"
              >
                <Youtube className="h-5 w-5" />
              </a>

              <a
                href="https://www.instagram.com/alemarco.raridades"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: themeColors.secondary }}
                className="hover:opacity-70 transition-opacity"
              >
                <Instagram className="h-5 w-5" />
              </a>

              <a
                href="https://www.facebook.com/share/1C7QueGm18/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: themeColors.secondary }}
                className="hover:opacity-70 transition-opacity"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
