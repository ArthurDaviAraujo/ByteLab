/* Configure os canais reais antes de publicar. Campos vazios ficam ocultos no site.
   WhatsApp: DDI + DDD + número, somente dígitos. Workana: URL completa do perfil. */
const CONTATO = {
  whatsappNumero: "",
  workana: "",
  instagram: "",
  email: "",
};

/* Textos exibidos nos três idiomas. */
const translations = {
  pt: {
    title: "ByteLab — Ideias que viram experiências digitais",
    description:
      "ByteLab: sites, sistemas web, lojas virtuais e automações sob medida.",
    skip: "Pular para o conteúdo",
    navLabel: "Navegação principal",
    navAbout: "Sobre",
    aboutIndex: "QUEM SOMOS",
    aboutTitle: "Sobre a ByteLab",
    aboutIntro:
      "Uma equipe que conecta criatividade, tecnologia e o seu próximo passo.",
    aboutHeading: "Pessoas por trás de cada linha.",
    aboutBody:
      "Somos uma equipe de desenvolvimento que transforma ideias em sites, sistemas e automações sob medida. Você participa das decisões e conversa com quem dá forma ao seu projeto.",
    aboutBodyExtra:
      "Do primeiro conceito ao lançamento, combinamos design, código e colaboração para construir uma experiência que faça sentido para o seu negócio.",
    aboutProcess: "Conheça nosso jeito de trabalhar",
    codeTeam: "uma equipe, muitas ideias",
    codeApproach: "sob medida",
    codeComment: "Sua ideia. Nosso próximo projeto.",
    codeFooter: "Design + código + colaboração",
    valueCustom: "Sob medida",
    valueCustomText: "Cada projeto parte do que o seu negócio precisa.",
    valueTogether: "Construído em equipe",
    valueTogetherText: "Design e desenvolvimento na mesma conversa.",
    valueDirect: "Contato direto",
    valueDirectText: "Você acompanha o trabalho e participa das escolhas.",
    skillsIndex: "NOSSA STACK",
    skillsIntro:
      "Tecnologias que conectam a interface, os dados e a entrega. Explore cada uma para conhecer sua aplicação.",
    skillsFrontend: "Frontend",
    skillsBackend: "Backend",
    skillsTools: "Ferramentas & cloud",
    skillsFootnote:
      "A stack é escolhida conforme as necessidades de cada projeto.",
    skill_react:
      "Interfaces com componentes reutilizáveis para organizar experiências interativas.",
    skill_vue: "Interfaces reativas que acompanham as ações do usuário.",
    skill_typescript:
      "Tipagem para tornar o código mais claro e facilitar a evolução do projeto.",
    skill_next: "Aplicações React com rotas, páginas e recursos no servidor.",
    skill_node: "Lógica no servidor e integrações para aplicações web.",
    skill_express:
      "APIs e rotas para conectar a interface às regras do negócio.",
    skill_mongo: "Dados em documentos para estruturas flexíveis.",
    skill_postgres: "Dados relacionais para consultas e regras consistentes.",
    skill_git:
      "Histórico de alterações e colaboração durante o desenvolvimento.",
    skill_docker:
      "Ambientes consistentes para desenvolver e executar aplicações.",
    skill_aws: "Recursos de infraestrutura para colocar aplicações na nuvem.",
    navServices: "Serviços",
    navLayouts: "Explore layouts",
    navProcess: "Processo",
    navContact: "Contato",
    languageLabel: "Idioma",
    themeLight: "Ativar tema claro",
    themeDark: "Ativar tema escuro",
    heroEyebrow: "DESENVOLVIMENTO DIGITAL SOB MEDIDA",
    heroTitle: "Ideias que viram",
    heroAccent: "experiências digitais.",
    heroRotator: [
      "experiências digitais.",
      "produtos memoráveis.",
      "resultados reais.",
    ],
    heroLead:
      "A ByteLab é uma equipe de desenvolvimento que cria sites, sistemas e automações sob medida. Do primeiro papo ao lançamento, você fala direto com quem escreve o código.",
    heroExplore: "Explore layouts",
    heroTalk: "Vamos conversar",
    heroFootnote: "Design, código e colaboração no mesmo processo.",
    heroArtLabel: "Ilustração conceitual de uma interface digital",
    artKicker: "DO CONCEITO AO DIGITAL",
    artHeadingA: "Seu próximo",
    artHeadingB: "grande passo.",
    artPill: "Projeto em movimento",
    floatA: "Ideias em ação",
    floatB: "Feito para evoluir",
    servicesIndex: "O QUE FAZEMOS",
    servicesTitle: "Tecnologia com propósito.",
    servicesIntro:
      "Soluções feitas para a necessidade real do seu negócio, com clareza em cada etapa.",
    service1Title: "Sites e landing pages",
    service1Text:
      "Presença digital rápida, responsiva e focada em transformar visitas em conversas.",
    service2Title: "Sistemas web",
    service2Text:
      "Painéis, cadastros, agendas e ferramentas que acompanham sua rotina.",
    service3Title: "Lojas virtuais",
    service3Text:
      "Catálogo, carrinho e pagamento em uma experiência simples para vender online.",
    service4Title: "Automações",
    service4Text:
      "Integrações entre ferramentas para reduzir tarefas repetitivas e ganhar tempo.",
    service5Title: "Aplicativos",
    service5Text:
      "Ideias validadas que ganham forma em experiências para Android e iOS.",
    service6Title: "Ajustes e manutenção",
    service6Text:
      "Correções, melhorias e atualizações para projetos que já estão no ar.",
    layoutsIndex: "INSPIRE-SE",
    layoutsTitle: "Explore layouts.",
    layoutsIntro:
      "Quatro direções visuais para começar a conversa. São conceitos ilustrativos: seu projeto será pensado para a sua marca.",
    filterLabel: "Filtrar layouts",
    filterAll: "Todos",
    filterSites: "Sites",
    filterSystems: "Sistemas",
    filterShops: "Lojas",
    categorySite: "SITE INSTITUCIONAL",
    categorySystem: "SISTEMA WEB",
    categoryShop: "LOJA VIRTUAL",
    categoryPortfolio: "PORTFÓLIO / SITE",
    auroraText:
      "Editorial, expressivo e feito para marcas que querem se destacar.",
    fluxText:
      "Organizado e objetivo para visualizar dados e acompanhar operações.",
    vitrineText: "Uma vitrine elegante que dá protagonismo aos produtos.",
    nexoText: "Minimalista e marcante para apresentar ideias e projetos.",
    selectLayout: "Escolher layout",
    selectedLayout: "Layout {name} selecionado para a conversa.",
    selectedToast: "Layout {name} selecionado",
    selectionKicker: "SEU PONTO DE PARTIDA",
    selectionEmpty: "Escolha um layout para conversar sobre seu projeto.",
    selectionCta: "Conversar sobre o layout",
    processIndex: "NOSSO JEITO",
    processTitle: "Do primeiro papo ao projeto no ar.",
    processIntro:
      "Um processo claro e colaborativo, para você acompanhar as decisões e a evolução do trabalho.",
    step1Title: "Conversa",
    step1Text: "Entendemos o objetivo, o público e as prioridades do projeto.",
    step2Title: "Proposta",
    step2Text: "Definimos escopo, valor e cronograma antes de começar.",
    step3Title: "Criação",
    step3Text:
      "Desenvolvemos em etapas e mostramos o andamento para ajustar cedo.",
    step4Title: "Entrega",
    step4Text:
      "Publicamos, orientamos o uso e seguimos disponíveis para dúvidas.",
    statementLabel: "IDEIAS EM MOVIMENTO",
    statementTitle: "Do primeiro traço ao próximo passo.",
    statementCaption: "Criamos com você, do conceito ao lançamento.",
    contactIndex: "VAMOS CRIAR",
    formTitle: "Vamos dar forma à sua ideia.",
    formIntro:
      "Escolha um ponto de partida. A gente constrói o restante da conversa junto.",
    formType: "O que vamos criar?",
    typeSite: "Site",
    typeSystem: "Sistema",
    typeShop: "Loja virtual",
    typeAutomation: "Automação",
    formHint:
      "Objetivo, público, funcionalidades... vale começar com uma ideia.",
    characterCount: "Caracteres utilizados",
    messageService: "Tipo de projeto: ",
    contactTitle: "Sua próxima ideia começa com uma conversa.",
    contactIntro:
      "Conte o que você imagina. Se gostou de algum layout, nós incluiremos sua escolha na mensagem.",
    formHeading: "/ NOVO PROJETO",
    formLayout: "Layout de referência",
    formLayoutNone: "Ainda não escolhi",
    formMessage: "O que você tem em mente?",
    formPlaceholder: "Fale um pouco sobre o projeto...",
    formSubmitCopy: "Copiar resumo do projeto",
    formSubmitWhatsApp: "Conversar no WhatsApp",
    formSubmitEmail: "Enviar por e-mail",
    contactMissing:
      "O botão prepara uma mensagem para você copiar e compartilhar.",
    contactReady:
      "Escolha um canal abaixo ou use o botão para enviar seu resumo.",
    contactCopyReady:
      "Copie o resumo e escolha um dos canais abaixo para conversar.",
    copySuccess: "Resumo copiado. Use um canal de contato para enviar.",
    copyFallback: "Selecione e copie o resumo exibido.",
    messageIntro:
      "Olá! Vim pelo site da ByteLab e gostaria de conversar sobre um projeto.",
    messageLayout: "Layout de referência: ",
    messageIdea: "Sobre o projeto: ",
    messageNoIdea: "Gostaria de conversar sobre os detalhes.",
    footerRights: "Todos os direitos reservados.",
    backTop: "Voltar ao topo",
    tags: [
      "WEB / DESIGN",
      "WEB / PRODUTO",
      "COMÉRCIO",
      "INTEGRAÇÃO",
      "MOBILE",
      "SUPORTE",
    ],
    marquee: ["DESIGN", "DESENVOLVIMENTO", "EXPERIÊNCIA"],
    mock: [
      "Ideias visíveis.",
      "Ver mais ↗",
      "Visão geral",
      "Seu trabalho,",
      "em foco.",
      "Crescimento",
      "Projetos",
      "Objetos para",
      "o dia a dia.",
      "Feito para",
      "o que vem.",
      "Explorar ↗",
    ],
  },
  en: {
    title: "ByteLab — Ideas into digital experiences",
    description:
      "ByteLab: custom websites, web systems, online stores and automations.",
    skip: "Skip to content",
    navLabel: "Main navigation",
    navAbout: "About",
    aboutIndex: "WHO WE ARE",
    aboutTitle: "About ByteLab",
    aboutIntro: "A team connecting creativity, technology and your next step.",
    aboutHeading: "People behind every line.",
    aboutBody:
      "We are a development team turning ideas into custom websites, systems and automations. You take part in decisions and talk to the people bringing your project to life.",
    aboutBodyExtra:
      "From the first concept to launch, we combine design, code and collaboration to build an experience that fits your business.",
    aboutProcess: "Discover how we work",
    codeTeam: "one team, many ideas",
    codeApproach: "tailored to you",
    codeComment: "Your idea. Our next project.",
    codeFooter: "Design + code + collaboration",
    valueCustom: "Made for you",
    valueCustomText: "Every project starts with what your business needs.",
    valueTogether: "Built together",
    valueTogetherText: "Design and development in the same conversation.",
    valueDirect: "Direct contact",
    valueDirectText: "Follow the work and take part in the choices.",
    skillsIndex: "OUR STACK",
    skillsIntro:
      "Technologies connecting interfaces, data and delivery. Explore each one to discover how it is used.",
    skillsFrontend: "Frontend",
    skillsBackend: "Backend",
    skillsTools: "Tools & cloud",
    skillsFootnote: "The stack is chosen around the needs of each project.",
    skill_react:
      "Interfaces with reusable components for interactive experiences.",
    skill_vue: "Reactive interfaces that respond to user actions.",
    skill_typescript: "Types that make code clearer and help projects evolve.",
    skill_next: "React applications with routes, pages and server features.",
    skill_node: "Server logic and integrations for web applications.",
    skill_express:
      "APIs and routes connecting the interface to business rules.",
    skill_mongo: "Document data for flexible structures.",
    skill_postgres: "Relational data for consistent queries and rules.",
    skill_git: "Change history and collaboration throughout development.",
    skill_docker: "Consistent environments to develop and run applications.",
    skill_aws: "Infrastructure resources to run applications in the cloud.",
    navServices: "Services",
    navLayouts: "Explore layouts",
    navProcess: "Process",
    navContact: "Contact",
    languageLabel: "Language",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    heroEyebrow: "TAILORED DIGITAL DEVELOPMENT",
    heroTitle: "Ideas become",
    heroAccent: "digital experiences.",
    heroRotator: [
      "digital experiences.",
      "memorable products.",
      "real results.",
    ],
    heroLead:
      "ByteLab is a development team creating custom websites, systems and automations. From the first conversation to launch, you speak directly with the people writing the code.",
    heroExplore: "Explore layouts",
    heroTalk: "Let's talk",
    heroFootnote: "Design, code and collaboration in one process.",
    heroArtLabel: "Conceptual illustration of a digital interface",
    artKicker: "FROM CONCEPT TO DIGITAL",
    artHeadingA: "Your next",
    artHeadingB: "big step.",
    artPill: "Project in motion",
    floatA: "Ideas in action",
    floatB: "Built to evolve",
    servicesIndex: "WHAT WE DO",
    servicesTitle: "Technology with purpose.",
    servicesIntro:
      "Solutions shaped around your business's real needs, with clarity at every step.",
    service1Title: "Websites and landing pages",
    service1Text:
      "Fast, responsive digital presence focused on turning visits into conversations.",
    service2Title: "Web systems",
    service2Text:
      "Dashboards, records, scheduling and tools that fit the way you work.",
    service3Title: "Online stores",
    service3Text:
      "Catalog, cart and payments in a simple experience for selling online.",
    service4Title: "Automations",
    service4Text:
      "Connections between tools to reduce repetitive work and save time.",
    service5Title: "Applications",
    service5Text:
      "Validated ideas turned into experiences for Android and iOS.",
    service6Title: "Updates and maintenance",
    service6Text: "Fixes, improvements and updates for projects already live.",
    layoutsIndex: "GET INSPIRED",
    layoutsTitle: "Explore layouts.",
    layoutsIntro:
      "Four visual directions to start the conversation. These are illustrative concepts; your project will be designed for your brand.",
    filterLabel: "Filter layouts",
    filterAll: "All",
    filterSites: "Websites",
    filterSystems: "Systems",
    filterShops: "Stores",
    categorySite: "BUSINESS WEBSITE",
    categorySystem: "WEB SYSTEM",
    categoryShop: "ONLINE STORE",
    categoryPortfolio: "PORTFOLIO / WEBSITE",
    auroraText: "Editorial and expressive for brands that want to stand out.",
    fluxText:
      "Organized and focused for visualizing data and managing operations.",
    vitrineText: "An elegant storefront that puts products first.",
    nexoText: "Minimal and distinctive for presenting ideas and projects.",
    selectLayout: "Choose layout",
    selectedLayout: "Layout {name} selected for our conversation.",
    selectedToast: "Layout {name} selected",
    selectionKicker: "YOUR STARTING POINT",
    selectionEmpty: "Choose a layout to discuss your project.",
    selectionCta: "Discuss this layout",
    processIndex: "HOW WE WORK",
    processTitle: "From first conversation to launch.",
    processIntro:
      "A clear, collaborative process so you can follow decisions and progress.",
    step1Title: "Conversation",
    step1Text:
      "We learn about the goal, audience and priorities of your project.",
    step2Title: "Proposal",
    step2Text: "We agree on scope, price and schedule before starting.",
    step3Title: "Creation",
    step3Text:
      "We develop in stages and share progress so we can adjust early.",
    step4Title: "Delivery",
    step4Text:
      "We launch, explain how to use it and remain available for questions.",
    statementLabel: "IDEAS IN MOTION",
    statementTitle: "From the first sketch to what comes next.",
    statementCaption: "We build with you, from concept to launch.",
    contactIndex: "LET'S CREATE",
    formTitle: "Let's bring your idea to life.",
    formIntro:
      "Choose a starting point. We will shape the rest of the conversation together.",
    formType: "What shall we create?",
    typeSite: "Website",
    typeSystem: "System",
    typeShop: "Online store",
    typeAutomation: "Automation",
    formHint: "Goals, audience, features... an idea is a great start.",
    characterCount: "Characters used",
    messageService: "Project type: ",
    contactTitle: "Your next idea starts with a conversation.",
    contactIntro:
      "Tell us what you have in mind. If you liked a layout, we'll include your choice in the message.",
    formHeading: "/ NEW PROJECT",
    formLayout: "Reference layout",
    formLayoutNone: "I haven't chosen yet",
    formMessage: "What do you have in mind?",
    formPlaceholder: "Tell us a little about your project...",
    formSubmitCopy: "Copy project summary",
    formSubmitWhatsApp: "Talk on WhatsApp",
    formSubmitEmail: "Send by email",
    contactMissing: "The button prepares a message for you to copy and share.",
    contactReady:
      "Choose a channel below or use the button to send your summary.",
    contactCopyReady:
      "Copy your summary and choose a channel below to get in touch.",
    copySuccess: "Summary copied. Use a contact channel to send it.",
    copyFallback: "Select and copy the summary shown.",
    messageIntro:
      "Hello! I found ByteLab's website and would like to discuss a project.",
    messageLayout: "Reference layout: ",
    messageIdea: "About the project: ",
    messageNoIdea: "I would like to discuss the details.",
    footerRights: "All rights reserved.",
    backTop: "Back to top",
    tags: [
      "WEB / DESIGN",
      "WEB / PRODUCT",
      "COMMERCE",
      "INTEGRATION",
      "MOBILE",
      "SUPPORT",
    ],
    marquee: ["DESIGN", "DEVELOPMENT", "EXPERIENCE"],
    mock: [
      "Ideas made visible.",
      "Discover more ↗",
      "Overview",
      "Your workspace,",
      "at a glance.",
      "Growth",
      "Projects",
      "Objects for",
      "everyday living.",
      "Built for",
      "what's next.",
      "Explore work ↗",
    ],
  },
  es: {
    title: "ByteLab — Ideas que se vuelven experiencias digitales",
    description:
      "ByteLab: sitios web, sistemas, tiendas en línea y automatizaciones a medida.",
    skip: "Saltar al contenido",
    navLabel: "Navegación principal",
    navAbout: "Nosotros",
    aboutIndex: "QUIÉNES SOMOS",
    aboutTitle: "Sobre ByteLab",
    aboutIntro:
      "Un equipo que conecta creatividad, tecnología y tu próximo paso.",
    aboutHeading: "Personas detrás de cada línea.",
    aboutBody:
      "Somos un equipo de desarrollo que transforma ideas en sitios, sistemas y automatizaciones a medida. Participas en las decisiones y hablas con quienes dan forma a tu proyecto.",
    aboutBodyExtra:
      "Del primer concepto al lanzamiento, combinamos diseño, código y colaboración para crear una experiencia que tenga sentido para tu negocio.",
    aboutProcess: "Conoce nuestra forma de trabajar",
    codeTeam: "un equipo, muchas ideas",
    codeApproach: "a tu medida",
    codeComment: "Tu idea. Nuestro próximo proyecto.",
    codeFooter: "Diseño + código + colaboración",
    valueCustom: "A medida",
    valueCustomText: "Cada proyecto parte de lo que necesita tu negocio.",
    valueTogether: "Creado en equipo",
    valueTogetherText: "Diseño y desarrollo en la misma conversación.",
    valueDirect: "Contacto directo",
    valueDirectText: "Sigues el trabajo y participas en las decisiones.",
    skillsIndex: "NUESTRA STACK",
    skillsIntro:
      "Tecnologías que conectan la interfaz, los datos y la entrega. Explora cada una para conocer su aplicación.",
    skillsFrontend: "Frontend",
    skillsBackend: "Backend",
    skillsTools: "Herramientas & cloud",
    skillsFootnote: "La stack se elige según las necesidades de cada proyecto.",
    skill_react:
      "Interfaces con componentes reutilizables para experiencias interactivas.",
    skill_vue: "Interfaces reactivas que responden a las acciones del usuario.",
    skill_typescript:
      "Tipos que hacen el código más claro y facilitan la evolución del proyecto.",
    skill_next:
      "Aplicaciones React con rutas, páginas y funciones en el servidor.",
    skill_node: "Lógica en el servidor e integraciones para aplicaciones web.",
    skill_express:
      "APIs y rutas que conectan la interfaz con las reglas del negocio.",
    skill_mongo: "Datos en documentos para estructuras flexibles.",
    skill_postgres: "Datos relacionales para consultas y reglas consistentes.",
    skill_git: "Historial de cambios y colaboración durante el desarrollo.",
    skill_docker:
      "Entornos consistentes para desarrollar y ejecutar aplicaciones.",
    skill_aws:
      "Recursos de infraestructura para ejecutar aplicaciones en la nube.",
    navServices: "Servicios",
    navLayouts: "Explora diseños",
    navProcess: "Proceso",
    navContact: "Contacto",
    languageLabel: "Idioma",
    themeLight: "Activar modo claro",
    themeDark: "Activar modo oscuro",
    heroEyebrow: "DESARROLLO DIGITAL A MEDIDA",
    heroTitle: "Ideas que se vuelven",
    heroAccent: "experiencias digitales.",
    heroRotator: [
      "experiencias digitales.",
      "productos memorables.",
      "resultados reales.",
    ],
    heroLead:
      "ByteLab es un equipo de desarrollo que crea sitios web, sistemas y automatizaciones a medida. Desde la primera charla hasta el lanzamiento, hablas directamente con quienes escriben el código.",
    heroExplore: "Explora diseños",
    heroTalk: "Hablemos",
    heroFootnote: "Diseño, código y colaboración en un mismo proceso.",
    heroArtLabel: "Ilustración conceptual de una interfaz digital",
    artKicker: "DEL CONCEPTO A LO DIGITAL",
    artHeadingA: "Tu próximo",
    artHeadingB: "gran paso.",
    artPill: "Proyecto en marcha",
    floatA: "Ideas en acción",
    floatB: "Hecho para evolucionar",
    servicesIndex: "QUÉ HACEMOS",
    servicesTitle: "Tecnología con propósito.",
    servicesIntro:
      "Soluciones pensadas para las necesidades reales de tu negocio, con claridad en cada etapa.",
    service1Title: "Sitios y landing pages",
    service1Text:
      "Presencia digital rápida y adaptable que convierte visitas en conversaciones.",
    service2Title: "Sistemas web",
    service2Text:
      "Paneles, registros, agendas y herramientas que se adaptan a tu rutina.",
    service3Title: "Tiendas en línea",
    service3Text:
      "Catálogo, carrito y pagos en una experiencia sencilla para vender en línea.",
    service4Title: "Automatizaciones",
    service4Text:
      "Conexiones entre herramientas para reducir tareas repetitivas y ahorrar tiempo.",
    service5Title: "Aplicaciones",
    service5Text:
      "Ideas validadas convertidas en experiencias para Android e iOS.",
    service6Title: "Ajustes y mantenimiento",
    service6Text:
      "Correcciones, mejoras y actualizaciones para proyectos ya publicados.",
    layoutsIndex: "INSPÍRATE",
    layoutsTitle: "Explora diseños.",
    layoutsIntro:
      "Cuatro direcciones visuales para iniciar la conversación. Son conceptos ilustrativos; tu proyecto se diseñará para tu marca.",
    filterLabel: "Filtrar diseños",
    filterAll: "Todos",
    filterSites: "Sitios",
    filterSystems: "Sistemas",
    filterShops: "Tiendas",
    categorySite: "SITIO EMPRESARIAL",
    categorySystem: "SISTEMA WEB",
    categoryShop: "TIENDA EN LÍNEA",
    categoryPortfolio: "PORTAFOLIO / SITIO",
    auroraText: "Editorial y expresivo para marcas que quieren destacarse.",
    fluxText:
      "Organizado y directo para visualizar datos y gestionar operaciones.",
    vitrineText: "Una tienda elegante que pone los productos en primer plano.",
    nexoText: "Minimalista y distintivo para presentar ideas y proyectos.",
    selectLayout: "Elegir diseño",
    selectedLayout: "Diseño {name} elegido para la conversación.",
    selectedToast: "Diseño {name} elegido",
    selectionKicker: "TU PUNTO DE PARTIDA",
    selectionEmpty: "Elige un diseño para hablar sobre tu proyecto.",
    selectionCta: "Hablemos del diseño",
    processIndex: "CÓMO TRABAJAMOS",
    processTitle: "De la primera charla al lanzamiento.",
    processIntro:
      "Un proceso claro y colaborativo para seguir las decisiones y la evolución del trabajo.",
    step1Title: "Conversación",
    step1Text:
      "Conocemos el objetivo, el público y las prioridades del proyecto.",
    step2Title: "Propuesta",
    step2Text: "Acordamos alcance, precio y calendario antes de empezar.",
    step3Title: "Creación",
    step3Text:
      "Desarrollamos por etapas y compartimos avances para ajustar a tiempo.",
    step4Title: "Entrega",
    step4Text:
      "Publicamos, explicamos cómo usarlo y seguimos disponibles para dudas.",
    statementLabel: "IDEAS EN MOVIMIENTO",
    statementTitle: "Del primer trazo al próximo paso.",
    statementCaption: "Creamos contigo, del concepto al lanzamiento.",
    contactIndex: "VAMOS A CREAR",
    formTitle: "Vamos a dar forma a tu idea.",
    formIntro:
      "Elige un punto de partida. Construimos el resto de la conversación juntos.",
    formType: "¿Qué vamos a crear?",
    typeSite: "Sitio",
    typeSystem: "Sistema",
    typeShop: "Tienda online",
    typeAutomation: "Automatización",
    formHint: "Objetivo, público, funciones... podemos empezar con una idea.",
    characterCount: "Caracteres utilizados",
    messageService: "Tipo de proyecto: ",
    contactTitle: "Tu próxima idea empieza con una conversación.",
    contactIntro:
      "Cuéntanos lo que imaginas. Si te gustó algún diseño, incluiremos tu elección en el mensaje.",
    formHeading: "/ NUEVO PROYECTO",
    formLayout: "Diseño de referencia",
    formLayoutNone: "Todavía no elegí",
    formMessage: "¿Qué tienes en mente?",
    formPlaceholder: "Cuéntanos un poco sobre tu proyecto...",
    formSubmitCopy: "Copiar resumen del proyecto",
    formSubmitWhatsApp: "Hablar por WhatsApp",
    formSubmitEmail: "Enviar por correo",
    contactMissing: "El botón prepara un mensaje para copiar y compartir.",
    contactReady: "Elige un canal abajo o usa el botón para enviar tu resumen.",
    contactCopyReady:
      "Copia el resumen y elige un canal para ponerte en contacto.",
    copySuccess: "Resumen copiado. Usa un canal de contacto para enviarlo.",
    copyFallback: "Selecciona y copia el resumen mostrado.",
    messageIntro:
      "¡Hola! Encontré el sitio de ByteLab y me gustaría hablar sobre un proyecto.",
    messageLayout: "Diseño de referencia: ",
    messageIdea: "Sobre el proyecto: ",
    messageNoIdea: "Me gustaría conversar sobre los detalles.",
    footerRights: "Todos los derechos reservados.",
    backTop: "Volver arriba",
    tags: [
      "WEB / DISEÑO",
      "WEB / PRODUCTO",
      "COMERCIO",
      "INTEGRACIÓN",
      "MÓVIL",
      "SOPORTE",
    ],
    marquee: ["DISEÑO", "DESARROLLO", "EXPERIENCIA"],
    mock: [
      "Ideas visibles.",
      "Descubrir más ↗",
      "Resumen",
      "Tu espacio,",
      "de un vistazo.",
      "Crecimiento",
      "Proyectos",
      "Objetos para",
      "cada día.",
      "Hecho para",
      "lo que viene.",
      "Explorar ↗",
    ],
  },
};

/* Elementos usados pelas interações da página. */
const doc = document;
const root = doc.documentElement;
const languagePicker = doc.getElementById("languagePicker");
const languageTrigger = doc.getElementById("languageTrigger");
const languageMenu = doc.getElementById("languageMenu");
const languageCode = doc.getElementById("languageCode");
const languageOptions = Array.from(doc.querySelectorAll("[data-lang]"));
const themeToggle = doc.getElementById("themeToggle");
const backToTop = doc.getElementById("backToTop");
const layoutChoice = doc.getElementById("layoutChoice");
const projectType = doc.getElementById("projectType");
const projectIdea = doc.getElementById("projectMessage");
const projectTypeButtons = Array.from(
  doc.querySelectorAll("[data-project-type]"),
);
const selectionText = doc.getElementById("selectionText");
const contactForm = doc.getElementById("contactForm");
const contactNote = doc.getElementById("contactNote");
const submitText = doc.getElementById("submitText");
const toast = doc.getElementById("toast");
let currentLanguage = "pt";
let toastTimer;

/* Preferências, idioma e conteúdo dinâmico. */
function saved(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {}
}
function t(key) {
  return translations[currentLanguage][key];
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2800);
}
function updateThemeLabel() {
  const label = t(root.dataset.theme === "dark" ? "themeLight" : "themeDark");
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}
function toggleLanguageMenu(open) {
  languageMenu.hidden = !open;
  languageTrigger.setAttribute("aria-expanded", String(open));
  languagePicker.classList.toggle("open", open);
  if (open) {
    const active = languageOptions.find(function (option) {
      return option.dataset.lang === currentLanguage;
    });
    if (active) active.focus();
  }
}
function selectedName() {
  return layoutChoice.value
    ? layoutChoice.options[layoutChoice.selectedIndex].text
    : "";
}
function updateSelection() {
  const name = selectedName();
  updateMessageCount();
  selectionText.textContent = name
    ? t("selectedLayout").replace("{name}", name)
    : t("selectionEmpty");
  doc.querySelectorAll(".layout-card").forEach(function (card) {
    const active = card.dataset.layout === layoutChoice.value;
    card.classList.toggle("selected", active);
    card
      .querySelector(".select-layout")
      .setAttribute("aria-pressed", String(active));
  });
}
function translateMockups() {
  const m = t("mock");
  doc.querySelector(".aurora-copy strong").textContent = m[0];
  doc.querySelector(".aurora-copy b").textContent = m[1];
  doc.querySelector(".flux-top span:first-child").textContent = m[2];
  doc
    .querySelector(".flux-title")
    .replaceChildren(m[3], doc.createElement("br"), m[4]);
  doc.querySelector(".flux-stats>div:first-child small").textContent = m[5];
  doc.querySelector(".flux-stats>div:nth-child(2) small").textContent = m[6];
  doc
    .querySelector(".vitrine-lead")
    .replaceChildren(m[7], doc.createElement("br"), m[8]);
  doc
    .querySelector(".nexo-layout strong")
    .replaceChildren(m[9], doc.createElement("br"), m[10]);
  doc.querySelector(".nexo-layout>div>span").textContent = m[11];
}
function setLanguage(lang) {
  currentLanguage = translations[lang] ? lang : "pt";
  root.lang = { pt: "pt-BR", en: "en", es: "es" }[currentLanguage];
  languageCode.textContent = currentLanguage.toUpperCase();
  languageOptions.forEach(function (option) {
    const active = option.dataset.lang === currentLanguage;
    option.setAttribute("aria-checked", String(active));
    option.classList.toggle("active", active);
  });
  save("bytelab-language", currentLanguage);
  doc.title = t("title");
  doc.querySelector('meta[name="description"]').content = t("description");
  doc.querySelectorAll("[data-i18n]").forEach(function (el) {
    const value = t(el.dataset.i18n);
    if (value === undefined) return;
    const textNode = Array.from(el.childNodes).find(function (node) {
      return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
    });
    if (textNode && el.children.length) textNode.textContent = value + " ";
    else el.textContent = value;
  });
  doc.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  doc.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  doc.querySelectorAll(".select-layout").forEach(function (button) {
    const name = button.closest(".layout-card").querySelector("h3").textContent;
    button.setAttribute("aria-label", t("selectLayout") + " " + name);
  });
  doc.querySelectorAll(".service-tag").forEach(function (el, index) {
    el.textContent = t("tags")[index];
  });
  doc.querySelectorAll(".marquee-track span").forEach(function (el, index) {
    el.textContent = t("marquee")[index % 3];
  });
  doc.querySelectorAll("[data-rotator]").forEach(function (el, index) {
    el.textContent = t("heroRotator")[index];
  });
  translateMockups();
  setupStudioTyping();
  updateThemeLabel();
  updateSelection();
  configureChannels();
  window.requestAnimationFrame(updateActiveSection);
  window.requestAnimationFrame(updateProcessTimeline);
}
/* Controles do cabeçalho e seleção de layouts. */
/* Revela caracteres sem trocar a marcação e as cores de sintaxe do painel. */
function setupStudioTyping() {
  const terminal = doc.querySelector(".studio-terminal");
  terminal.querySelectorAll(".code-letter").forEach(function (letter) {
    letter.replaceWith(doc.createTextNode(letter.textContent));
  });
  terminal.normalize();
  let index = 0;
  terminal.querySelectorAll(".studio-code-line").forEach(function (line) {
    const walker = doc.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!node.textContent.trim()) return;
      const fragment = doc.createDocumentFragment();
      Array.from(node.textContent.replace(/\s+/g, " ")).forEach(
        function (character) {
          const letter = doc.createElement("span");
          letter.className = "code-letter";
          letter.textContent = character;
          letter.style.setProperty("--type-delay", index * 18 + "ms");
          fragment.appendChild(letter);
          index += 1;
        },
      );
      node.replaceWith(fragment);
    });
  });
  terminal.classList.add("has-typewriter");
}

themeToggle.addEventListener("click", function () {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  save("bytelab-theme", root.dataset.theme);
  doc.querySelector('meta[name="theme-color"]').content =
    root.dataset.theme === "dark" ? "#080d20" : "#f4f7fc";
  updateThemeLabel();
});
languageTrigger.addEventListener("click", function () {
  toggleLanguageMenu(languageMenu.hidden);
});
languageOptions.forEach(function (option) {
  option.addEventListener("click", function () {
    setLanguage(option.dataset.lang);
    toggleLanguageMenu(false);
    languageTrigger.focus();
  });
});
doc.addEventListener("click", function (event) {
  if (!languagePicker.contains(event.target)) toggleLanguageMenu(false);
});
languagePicker.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    toggleLanguageMenu(false);
    languageTrigger.focus();
  }
});
backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
});
doc.querySelectorAll(".filter").forEach(function (button) {
  button.addEventListener("click", function () {
    doc.querySelectorAll(".filter").forEach(function (item) {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    doc.querySelectorAll(".layout-card").forEach(function (card) {
      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.category !== button.dataset.filter;
    });
  });
});
doc.querySelectorAll(".select-layout").forEach(function (button) {
  button.addEventListener("click", function () {
    layoutChoice.value = button.closest(".layout-card").dataset.layout;
    updateSelection();
    showToast(t("selectedToast").replace("{name}", selectedName()));
  });
});
layoutChoice.addEventListener("change", updateSelection);

/* O serviço escolhido e o layout acompanham o resumo de contato. */
function projectServiceName() {
  const button = projectTypeButtons.find(function (item) {
    return item.dataset.projectType === projectType.value;
  });
  return button ? t(button.dataset.i18n) : "";
}
function updateMessageCount() {
  doc.getElementById("messageCount").textContent =
    projectIdea.value.length + " / " + projectIdea.maxLength;
}
projectTypeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    projectType.value =
      projectType.value === button.dataset.projectType
        ? ""
        : button.dataset.projectType;
    projectTypeButtons.forEach(function (item) {
      item.setAttribute(
        "aria-pressed",
        String(item.dataset.projectType === projectType.value),
      );
    });
    updateMessageCount();
  });
});
projectIdea.addEventListener("input", updateMessageCount);

/* A malha alimenta o efeito parallax via :has() sem recalcular posições no JavaScript. */
doc.querySelectorAll(".layout-preview").forEach(function (preview) {
  const grid = doc.createElement("div");
  grid.className = "tilt-grid";
  grid.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 25; index += 1) {
    const cell = doc.createElement("span");
    cell.className = "tilt-cell";
    grid.appendChild(cell);
  }
  preview.appendChild(grid);
});

/* Skills: cada tecnologia abre uma explicação, com suporte a toque e teclado. */
doc.querySelector(".skills-grid").addEventListener("click", function (event) {
  const button = event.target.closest(".skill-trigger");
  if (!button) return;
  const shouldOpen = button.getAttribute("aria-expanded") !== "true";
  const card = button.closest(".skills-card");
  card.querySelectorAll(".skill-trigger").forEach(function (trigger) {
    const open = trigger === button && shouldOpen;
    trigger.setAttribute("aria-expanded", String(open));
    const panel = doc.getElementById(trigger.getAttribute("aria-controls"));
    panel.hidden = !open;
    if (open && !reduceMotion.matches && panel.animate) {
      panel.animate(
        [
          { opacity: 0, transform: "translateY(-5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 220, easing: "ease-out" },
      );
    }
  });
});

/* Luz discreta nos painéis ao acompanhar o cursor. */
doc.querySelectorAll(".studio-terminal, .skills-card").forEach(function (card) {
  card.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse" || reduceMotion.matches) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty(
      "--card-x",
      (((event.clientX - bounds.left) / bounds.width) * 100).toFixed(1) + "%",
    );
    card.style.setProperty(
      "--card-y",
      (((event.clientY - bounds.top) / bounds.height) * 100).toFixed(1) + "%",
    );
  });
  card.addEventListener("pointerleave", function () {
    card.style.removeProperty("--card-x");
    card.style.removeProperty("--card-y");
  });
});

/* Canais reais e mensagem de contato. */
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");
}
function validWhatsApp(number) {
  return /^\d{11,15}$/.test(number || "");
}
function validWorkana(url) {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      /(^|\.)workana\.com$/.test(u.hostname) &&
      !/seu-perfil/i.test(u.pathname)
    );
  } catch (error) {
    return false;
  }
}
function validInstagram(user) {
  return /^[a-zA-Z0-9._]{2,30}$/.test(user || "");
}
const channels = {
  whatsapp: validWhatsApp(CONTATO.whatsappNumero),
  workana: validWorkana(CONTATO.workana),
  instagram: validInstagram(CONTATO.instagram),
  email: validEmail(CONTATO.email),
};
function configureChannels() {
  const any = Object.values(channels).some(Boolean);
  const links = doc.getElementById("contactLinks");
  links.hidden = !any;
  links.querySelectorAll("a").forEach(function (link) {
    const key = link.dataset.channel;
    link.hidden = !channels[key];
    if (key === "whatsapp" && channels[key])
      link.href = "https://wa.me/" + CONTATO.whatsappNumero;
    if (key === "workana" && channels[key]) link.href = CONTATO.workana;
    if (key === "instagram" && channels[key])
      link.href = "https://www.instagram.com/" + CONTATO.instagram + "/";
    if (key === "email" && channels[key]) link.href = "mailto:" + CONTATO.email;
  });
  contactNote.textContent = any
    ? t(
        channels.whatsapp || channels.email
          ? "contactReady"
          : "contactCopyReady",
      )
    : t("contactMissing");
  submitText.textContent = t(
    channels.whatsapp
      ? "formSubmitWhatsApp"
      : channels.email
        ? "formSubmitEmail"
        : "formSubmitCopy",
  );
}
function projectMessage() {
  const parts = [t("messageIntro")];
  if (projectServiceName())
    parts.push(t("messageService") + projectServiceName());
  if (selectedName()) parts.push(t("messageLayout") + selectedName());
  parts.push(
    doc.getElementById("projectMessage").value.trim()
      ? t("messageIdea") + doc.getElementById("projectMessage").value.trim()
      : t("messageNoIdea"),
  );
  return parts.join("\n\n");
}
function copyMessage(message) {
  if (navigator.clipboard && window.isSecureContext)
    return navigator.clipboard.writeText(message);
  const field = doc.createElement("textarea");
  field.value = message;
  field.style.position = "fixed";
  field.style.opacity = "0";
  doc.body.appendChild(field);
  field.select();
  const copied = doc.execCommand("copy");
  field.remove();
  return copied
    ? Promise.resolve()
    : Promise.reject(new Error("copy unavailable"));
}
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const message = projectMessage();
  if (channels.whatsapp) {
    window.open(
      "https://wa.me/" +
        CONTATO.whatsappNumero +
        "?text=" +
        encodeURIComponent(message),
      "_blank",
      "noopener",
    );
    return;
  }
  if (channels.email) {
    window.location.href =
      "mailto:" +
      CONTATO.email +
      "?subject=" +
      encodeURIComponent("ByteLab — projeto") +
      "&body=" +
      encodeURIComponent(message);
    return;
  }
  copyMessage(message)
    .then(function () {
      showToast(t("copySuccess"));
    })
    .catch(function () {
      window.prompt(t("copyFallback"), message);
    });
});
/* Estado inicial e efeitos de rolagem. */
doc.getElementById("year").textContent = new Date().getFullYear();
setLanguage(saved("bytelab-language") || "pt");
if (root.dataset.theme !== "light") root.dataset.theme = "dark";
doc.querySelector('meta[name="theme-color"]').content =
  root.dataset.theme === "dark" ? "#080d20" : "#f4f7fc";
updateThemeLabel();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Fundo e círculo do portfólio de referência, com cores ByteLab.
   Os movimentos CSS pausam fora da tela e respeitam movimento reduzido. */
const contactSection = doc.getElementById("contato");
const contactProfile = doc.getElementById("contactProfileImage");
const contactParticles = doc.getElementById("contactParticles");
const codeSymbols = [
  "{",
  "}",
  "[",
  "]",
  "(",
  ")",
  "<",
  ">",
  "/",
  "*",
  "=",
  "+",
  "-",
  ";",
  ":",
  "&",
  "|",
  "%",
  "$",
  "#",
  "@",
];
for (let i = 0; i < 20; i++) {
  const particle = doc.createElement("div");
  particle.className = "particle";
  particle.textContent =
    codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDelay = Math.random() * 15 + "s";
  particle.style.animationDuration = 10 + Math.random() * 10 + "s";
  contactParticles.appendChild(particle);
}

/* As curvas reproduzem easeOutElastic(1, .8) e easeOutBack da referência. */
function contactElastic(progress) {
  if (progress === 0 || progress === 1) return progress;
  return (
    1 +
    Math.pow(2, -10 * progress) *
      Math.sin(((progress - 0.2) * 2 * Math.PI) / 0.8)
  );
}
function contactBack(progress) {
  const t = progress - 1;
  return 1 + t * t * (2.70158 * t + 1.70158);
}
function contactFrames(
  fromScale,
  toScale,
  fromRotate,
  toRotate,
  entrance,
  curve,
) {
  return Array.from({ length: 151 }, function (_, index) {
    const progress = index / 150;
    const eased = curve(progress);
    const frame = {
      offset: progress,
      transform:
        "scale(" +
        (fromScale + (toScale - fromScale) * eased) +
        ") rotate(" +
        (fromRotate + (toRotate - fromRotate) * eased) +
        "deg)",
    };
    if (entrance) frame.opacity = Math.max(0, Math.min(1, eased));
    return frame;
  });
}
let contactEntered = false;
const contactAnimations = [];
function enterContact() {
  if (contactEntered || reduceMotion.matches || !contactProfile.animate) return;
  contactEntered = true;
  contactAnimations.push(
    contactProfile.animate(
      contactFrames(0.8, 1, 180, 0, true, contactElastic),
      { duration: 1500, delay: 1000, fill: "backwards" },
    ),
  );
  contactSection
    .querySelectorAll(".floating-badge")
    .forEach(function (badge, index) {
      // A escala usa uma propriedade separada do movimento contínuo em CSS.
      const frames = contactFrames(0, 1, 0, 0, true, contactBack).map(
        function (frame) {
          return {
            offset: frame.offset,
            opacity: frame.opacity,
            scale: contactBack(frame.offset),
          };
        },
      );
      contactAnimations.push(
        badge.animate(frames, {
          duration: 800,
          delay: 1500 + index * 200,
          fill: "backwards",
        }),
      );
    });
}
if ("IntersectionObserver" in window) {
  const contactObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        contactSection.classList.toggle(
          "is-contact-visible",
          entry.isIntersecting,
        );
        if (entry.isIntersecting) enterContact();
        contactAnimations.forEach(function (animation) {
          if (
            animation.playState === "finished" ||
            animation.playState === "idle"
          )
            return;
          if (entry.isIntersecting) animation.play();
          else animation.pause();
        });
      });
    },
    { threshold: 0.02 },
  );
  contactObserver.observe(contactSection);
} else {
  contactSection.classList.add("is-contact-visible");
  enterContact();
}
let contactHoverAnimation;
function hoverContact(active) {
  if (reduceMotion.matches || !contactProfile.animate) return;
  if (contactHoverAnimation) contactHoverAnimation.cancel();
  contactHoverAnimation = contactProfile.animate(
    contactFrames(
      active ? 1 : 1.1,
      active ? 1.1 : 1,
      active ? 0 : 5,
      active ? 5 : 0,
      false,
      contactElastic,
    ),
    { duration: 500, fill: "forwards" },
  );
}
contactProfile.addEventListener("pointerenter", function (event) {
  if (event.pointerType === "mouse") hoverContact(true);
});
contactProfile.addEventListener("pointerleave", function (event) {
  if (event.pointerType === "mouse") hoverContact(false);
});
if (reduceMotion.addEventListener)
  reduceMotion.addEventListener("change", function () {
    if (!reduceMotion.matches) return;
    contactAnimations.forEach(function (animation) {
      animation.cancel();
    });
    if (contactHoverAnimation) contactHoverAnimation.cancel();
  });

/* A linha acompanha a leitura das etapas nos dois sentidos da rolagem. */
const processSection = doc.getElementById("processo");
const processTrack = processSection.querySelector(".process-track");
const processSteps = Array.from(processTrack.querySelectorAll(".process-step"));
let processFrame = 0;
function updateProcessTimeline() {
  processFrame = 0;
  const trackBounds = processTrack.getBoundingClientRect();
  const first = processSteps[0].querySelector("span").getBoundingClientRect();
  const last = processSteps[processSteps.length - 1]
    .querySelector("span")
    .getBoundingClientRect();
  const vertical = window.matchMedia("(max-width: 830px)").matches;
  const start = vertical
    ? first.top + first.height / 2
    : processSection.getBoundingClientRect().top +
      parseFloat(getComputedStyle(processSection).paddingTop);
  const end = vertical ? last.top + last.height / 2 : trackBounds.bottom;
  const progress = reduceMotion.matches
    ? 1
    : Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight * 0.65 - start) / Math.max(1, end - start),
        ),
      );
  const length = vertical
    ? last.top + last.height / 2 - first.top - first.height / 2
    : last.left + last.width / 2 - first.left - first.width / 2;
  processTrack.style.setProperty(
    "--rail-x",
    first.left + first.width / 2 - trackBounds.left + "px",
  );
  processTrack.style.setProperty(
    "--rail-y",
    first.top + first.height / 2 - trackBounds.top + "px",
  );
  processTrack.style.setProperty("--rail-length", Math.max(0, length) + "px");
  processTrack.style.setProperty("--process-progress", progress.toFixed(4));
  processTrack.classList.toggle("process-motion", !reduceMotion.matches);
  const current = Math.min(
    processSteps.length - 1,
    Math.floor(progress * (processSteps.length - 1)),
  );
  processSteps.forEach(function (step, index) {
    step.classList.toggle("is-lit", progress > 0 && index <= current);
    step.classList.toggle(
      "is-current",
      !reduceMotion.matches && progress > 0 && index === current,
    );
  });
}
function queueProcessTimeline() {
  if (!processFrame)
    processFrame = window.requestAnimationFrame(updateProcessTimeline);
}
window.addEventListener("scroll", queueProcessTimeline, { passive: true });
window.addEventListener("resize", queueProcessTimeline);
if (reduceMotion.addEventListener)
  reduceMotion.addEventListener("change", queueProcessTimeline);
if (document.fonts) document.fonts.ready.then(queueProcessTimeline);
queueProcessTimeline();

const statementText = doc.querySelector(".scroll-gradient-text");
if (statementText) {
  let gradientFrame = 0;
  function updateStatementGradient() {
    gradientFrame = 0;
    if (reduceMotion.matches) {
      statementText.style.removeProperty("--gradient-y");
      return;
    }
    const bounds = statementText.getBoundingClientRect();
    const progress = Math.max(
      0,
      Math.min(
        1,
        (window.innerHeight - bounds.top) /
          (window.innerHeight + bounds.height),
      ),
    );
    statementText.style.setProperty(
      "--gradient-y",
      (115 - progress * 130).toFixed(1) + "%",
    );
  }
  function queueStatementGradient() {
    if (!gradientFrame)
      gradientFrame = window.requestAnimationFrame(updateStatementGradient);
  }
  window.addEventListener("scroll", queueStatementGradient, { passive: true });
  window.addEventListener("resize", queueStatementGradient);
  if (reduceMotion.addEventListener)
    reduceMotion.addEventListener("change", queueStatementGradient);
  queueStatementGradient();
}
if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
  );
  doc.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });
  root.classList.add("motion-ready");
}
if (!reduceMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  const art = doc.querySelector(".hero-art");
  const windowCard = doc.getElementById("heroWindow");
  art.addEventListener("pointermove", function (event) {
    const box = art.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    windowCard.style.transform =
      "rotate(" +
      (-4 + x * 3) +
      "deg) translate(" +
      x * 10 +
      "px," +
      y * 10 +
      "px)";
  });
  art.addEventListener("pointerleave", function () {
    windowCard.style.transform = "";
  });
}
/* O menu acompanha a seção atual mesmo após trocar idioma ou largura. */
const navigationSections = [
  "sobre",
  "skills",
  "servicos",
  "layouts",
  "processo",
  "contato",
].map(function (id) {
  return doc.getElementById(id);
});
const navigationLinks = Array.from(doc.querySelectorAll(".main-nav a"));
let navigationFrame = 0;
function updateActiveSection() {
  navigationFrame = 0;
  const probe =
    doc.querySelector(".site-header").getBoundingClientRect().height + 90;
  let activeId = "";
  navigationSections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= probe) activeId = section.id;
  });
  navigationLinks.forEach(function (link) {
    const active = link.hash === "#" + activeId;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function queueActiveSection() {
  if (!navigationFrame)
    navigationFrame = window.requestAnimationFrame(updateActiveSection);
}
window.addEventListener("scroll", queueActiveSection, { passive: true });
window.addEventListener("resize", queueActiveSection);
queueActiveSection();

/* O cabeçalho acompanha a direção da rolagem sem alterar o espaço da página. */
const siteHeader = doc.querySelector(".site-header");
let lastHeaderScrollY = Math.max(0, window.scrollY);
let headerScrollDirection = 0;
let headerScrollDistance = 0;
let headerVisibilityFrame = 0;
let headerViewportWidth = window.innerWidth;
function showSiteHeader() {
  siteHeader.classList.remove("is-header-hidden");
  lastHeaderScrollY = Math.max(0, window.scrollY);
  headerScrollDirection = 0;
  headerScrollDistance = 0;
}
function updateHeaderVisibility() {
  headerVisibilityFrame = 0;
  // Limita a posição para ignorar o efeito elástico nas bordas em celulares.
  const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
  const currentY = Math.max(0, Math.min(window.scrollY, maxScroll));
  const delta = currentY - lastHeaderScrollY;
  lastHeaderScrollY = currentY;
  const focusedControl = doc.activeElement;
  const keyboardInHeader =
    siteHeader.contains(focusedControl) &&
    focusedControl.matches(":focus-visible");
  if (
    currentY <= siteHeader.offsetHeight ||
    !languageMenu.hidden ||
    keyboardInHeader
  ) {
    showSiteHeader();
    return;
  }
  if (!delta) return;
  const direction = delta > 0 ? 1 : -1;
  if (direction !== headerScrollDirection) {
    headerScrollDirection = direction;
    headerScrollDistance = 0;
  }
  headerScrollDistance += Math.abs(delta);
  // Pequenos movimentos não fazem o cabeçalho oscilar.
  if (headerScrollDistance < (direction > 0 ? 12 : 6)) return;
  siteHeader.classList.toggle("is-header-hidden", direction > 0);
  headerScrollDistance = 0;
}
function queueHeaderVisibility() {
  if (!headerVisibilityFrame) {
    headerVisibilityFrame = window.requestAnimationFrame(
      updateHeaderVisibility,
    );
  }
}
window.addEventListener("scroll", queueHeaderVisibility, { passive: true });
window.addEventListener("resize", function () {
  // A barra do navegador móvel muda a altura da tela durante a rolagem.
  if (window.innerWidth !== headerViewportWidth) {
    headerViewportWidth = window.innerWidth;
    showSiteHeader();
  } else {
    queueHeaderVisibility();
  }
});
window.addEventListener("pageshow", showSiteHeader);
siteHeader.addEventListener("focusin", showSiteHeader);

/* A onda acompanha o ponto do toque; o teclado usa o centro do botão. */
const animatedControlSelector =
  ".button, .filter, .select-layout, .project-type, .language-trigger, .theme-toggle, .back-top, .language-menu button";
const controlRipples = new Set();
function animateControlPress(event) {
  if (
    reduceMotion.matches ||
    (event.type === "pointerdown" && event.button !== 0)
  )
    return;
  if (event.type === "click" && event.detail !== 0) return;
  const control = event.target.closest(animatedControlSelector);
  if (!control || control.disabled || !control.animate) return;
  const bounds = control.getBoundingClientRect();
  const size = Math.hypot(bounds.width, bounds.height) * 2;
  const x =
    event.type === "click" ? bounds.width / 2 : event.clientX - bounds.left;
  const y =
    event.type === "click" ? bounds.height / 2 : event.clientY - bounds.top;
  const ripple = doc.createElement("span");
  ripple.className = "control-ripple";
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = x - size / 2 + "px";
  ripple.style.top = y - size / 2 + "px";
  control.appendChild(ripple);
  const animation = ripple.animate(
    [
      { transform: "scale(0)", opacity: 0.65 },
      { transform: "scale(1)", opacity: 0 },
    ],
    { duration: 600, easing: "cubic-bezier(.16, 1, .3, 1)" },
  );
  const effect = { ripple: ripple, animation: animation };
  controlRipples.add(effect);
  function clearRipple() {
    ripple.remove();
    controlRipples.delete(effect);
  }
  animation.onfinish = clearRipple;
  animation.oncancel = clearRipple;
}
doc.addEventListener("pointerdown", animateControlPress, { passive: true });
doc.addEventListener("click", animateControlPress);
if (reduceMotion.addEventListener)
  reduceMotion.addEventListener("change", function () {
    if (reduceMotion.matches)
      controlRipples.forEach(function (effect) {
        effect.animation.cancel();
      });
  });
