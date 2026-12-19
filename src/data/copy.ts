export type Language = "pt" | "en";

const pt = {
  meta: {
    title: "Leo Alves | Desenvolvedor Full-Stack React & Node.js",
    description:
      "Portfólio de Leo Alves (Frost), desenvolvedor web full-stack especializado em React, Next.js, TypeScript e Node.js. Projetos com foco em produto, performance e boa experiência de uso.",
    ogDescription:
      "Projetos reais em React, Next.js, TypeScript e Node.js — do frontend ao backend.",
  },
  nav: {
    home: "Início",
    projects: "Projetos",
    contact: "Contato",
    mainLabel: "Navegação principal",
    mobileLabel: "Navegação mobile",
    backToTop: "Voltar ao início",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchToEnglish: "Mudar idioma para inglês",
    switchToPortuguese: "Mudar idioma para português",
  },
  modern: {
    selected: "Projetos selecionados",
    projectsTitle: "Produtos e aplicações que construí",
    projectsLead:
      "Destaques primeiro, com contexto e decisões técnicas. O resto da vitrine fica logo abaixo.",
    other: "Outros projetos",
    moreGithub: "Mais no GitHub",
    moreGithubLead: "Repositórios, experimentos e estudos.",
    workLabel: "Como eu trabalho",
    availability: "Disponível para freelas, PJ e CLT.",
    workflow: [
      {
        title: "Visão de produto",
        description: "Entendo o problema antes de escolher a solução.",
      },
      {
        title: "Qualidade desde o início",
        description: "Tipagem, estados reais e acessibilidade no fluxo.",
      },
      {
        title: "Entrega explicada",
        description: "Decisões e código documentados para evoluir depois.",
      },
    ],
  },
  profile: {
    role: "Desenvolvedor Full-Stack · React & Node.js",
    imageAlt: "Foto de Leo Alves",
    location: "Brasil · Remoto",
    available: "Disponível para projetos",
    years: "6 anos construindo produtos web",
    headline: "Interfaces e APIs que funcionam de verdade.",
    introLead: "Foco em",
    introTech: "React, Next.js, TypeScript e Node.js",
    introTail:
      ". Vou do problema à entrega: UI cuidada, API bem definida e código que dá para manter.",
    goLead: "Também estou aprofundando em",
    goTail: "para backend e arquitetura de sistemas.",
    viewProjects: "Ver projetos",
    contact: "Entrar em contato",
    downloadCv: "Baixar CV",
    projectsPublic: "projetos públicos",
    fullstack: "do front ao banco",
    uiDx: "produto e código",
  },
  stackPanel: {
    title: "Stack em foco",
    subtitle: "Ferramentas que uso para entregar",
    core: "core",
    also: "Também trabalho com",
    note: "Backend e arquitetura com Go estão em estudo — já aplico em projetos pessoais.",
  },
  contact: {
    label: "Contato",
    title: "Vamos construir algo juntos?",
    body: "Estou aberto a novos projetos, freelas, PJ e oportunidades CLT. Se você tem uma ideia, um problema para resolver ou só quer trocar ideias sobre desenvolvimento, me chama. Costumo responder em até 24h.",
    preferTitle: "Prefere falar agora?",
    preferBody:
      "Envie uma mensagem no WhatsApp e me conte rapidamente o que você precisa.",
    whatsapp: "Chamar no WhatsApp",
    email: "Abrir email",
    subject: "Contato via frost.dev",
    emailBody:
      "Olá, Léo!\n\nVi seu portfólio (frost.dev) e gostei bastante do seu trabalho. Gostaria de conversar sobre uma possível oportunidade ou projeto.\n\nFico à disposição para falarmos melhor.\n\nAbraços!",
    whatsappMessage:
      "Olá, Léo! Tudo bem?\nVi seu portfólio (frost.dev) e curti muito seu trabalho. Gostaria de conversar sobre uma possível oportunidade ou projeto.",
  },
  case: {
    preview: "Preview do projeto",
    featured: "Destaque",
    live: "Demo ao vivo",
    view: "Ver case →",
    close: "Fechar detalhes do projeto",
    dialogContext: "Contexto, decisões e resultado do projeto",
    overview: "Visão geral",
    delivered: "O que foi entregue",
    decisions: "Decisões técnicas",
    stack: "Stack",
    demoVideo: "Vídeo de demonstração",
    viewProject: "Ver projeto",
  },
  classic: {
    stacks: "Stacks",
    projects: "Projetos",
    contact: "Contato",
    imageAlt: "Imagem de perfil",
    introStart: "Me chamo Leo Alves, sou Desenvolvedor Web com cerca de",
    years: "6 anos de experiência",
    introMiddle: ", atuando principalmente com",
    tech: "React.js, Next.js, TypeScript, Tailwind CSS e Node.js.",
    focusStart: "Forte foco em",
    focusEnd:
      ", performance e organização de código, buscando soluções eficientes e bem estruturadas.",
    learningStart: "Atualmente aprofundando conhecimentos em",
    learningEnd:
      ", com foco em backend e arquitetura de sistemas, além de atuar com design no Figma.",
    contactBody:
      "Se quiser conversar sobre projetos, oportunidades PJ, freelas, CLT ou trocar ideias sobre desenvolvimento, é só me chamar.",
    contactTitle: "Vamos construir algo juntos?",
    contactAvailability:
      "Estou aberto a freelas, PJ, CLT e projetos interessantes.",
    availability: "Disponível para freelas, PJ e CLT.",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "Leo Alves | Full-Stack Developer React & Node.js",
    description:
      "Portfolio of Leo Alves (Frost), a full-stack web developer specialized in React, Next.js, TypeScript, and Node.js. Projects focused on product, performance, and great user experience.",
    ogDescription:
      "Real projects in React, Next.js, TypeScript, and Node.js — from frontend to backend.",
  },
  nav: {
    home: "Home",
    projects: "Projects",
    contact: "Contact",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchToEnglish: "Switch language to English",
    switchToPortuguese: "Switch language to Portuguese",
  },
  modern: {
    selected: "Selected projects",
    projectsTitle: "Products and applications I built",
    projectsLead:
      "Highlights first, with context and technical decisions. The rest of the showcase is right below.",
    other: "Other projects",
    moreGithub: "More on GitHub",
    moreGithubLead: "Repositories, experiments, and studies.",
    workLabel: "How I work",
    availability: "Available for freelance, PJ, and full-time roles.",
    workflow: [
      {
        title: "Product mindset",
        description: "I understand the problem before choosing the solution.",
      },
      {
        title: "Quality from the start",
        description: "Typing, real states, and accessibility in the flow.",
      },
      {
        title: "Explained delivery",
        description: "Documented decisions and code so it can evolve later.",
      },
    ],
  },
  profile: {
    role: "Full-Stack Developer · React & Node.js",
    imageAlt: "Photo of Leo Alves",
    location: "Brazil · Remote",
    available: "Available for projects",
    years: "6 years building web products",
    headline: "Interfaces and APIs that really work.",
    introLead: "Focus on",
    introTech: "React, Next.js, TypeScript, and Node.js",
    introTail:
      ". I take it from problem to delivery: careful UI, well-defined API, and maintainable code.",
    goLead: "Also diving deeper into",
    goTail: "for backend and system architecture.",
    viewProjects: "View projects",
    contact: "Get in touch",
    downloadCv: "Download CV",
    projectsPublic: "public projects",
    fullstack: "from frontend to database",
    uiDx: "product and code",
  },
  stackPanel: {
    title: "Stack in focus",
    subtitle: "Tools I use to deliver",
    core: "core",
    also: "Also work with",
    note: "Backend and architecture with Go are in progress — already applied in personal projects.",
  },
  contact: {
    label: "Contact",
    title: "Let's build something together?",
    body: "I'm open to new projects, freelance work, PJ, and full-time roles. If you have an idea, a problem to solve, or just want to talk about development, reach out. I usually reply within 24h.",
    preferTitle: "Prefer to talk now?",
    preferBody: "Send a WhatsApp message and quickly tell me what you need.",
    whatsapp: "Chat on WhatsApp",
    email: "Open email",
    subject: "Contact via frost.dev",
    emailBody:
      "Hi, Leo!\n\nI visited your portfolio (frost.dev) and really liked your work. I'd like to talk about a possible opportunity or project.\n\nHappy to discuss it in more detail.\n\nBest!",
    whatsappMessage:
      "Hi, Leo! How are you?\nI visited your portfolio (frost.dev) and really liked your work. I'd like to talk about a possible opportunity or project.",
  },
  case: {
    preview: "Project preview",
    featured: "Featured",
    live: "Live demo",
    view: "View case →",
    close: "Close project details",
    dialogContext: "Context, decisions, and project outcome",
    overview: "Overview",
    delivered: "What was delivered",
    decisions: "Technical decisions",
    stack: "Stack",
    demoVideo: "Demo video",
    viewProject: "View project",
  },
  classic: {
    stacks: "Stacks",
    projects: "Projects",
    contact: "Contact",
    imageAlt: "Profile picture",
    introStart: "My name is Leo Alves, I'm a Web Developer with about",
    years: "6 years of experience",
    introMiddle: ", working mainly with",
    tech: "React.js, Next.js, TypeScript, Tailwind CSS, and Node.js.",
    focusStart: "Strong focus on",
    focusEnd:
      ", performance, and code organization, looking for efficient and well-structured solutions.",
    learningStart: "Currently diving deeper into",
    learningEnd:
      ", focused on backend and system architecture, plus design work in Figma.",
    contactBody:
      "If you want to talk about projects, PJ opportunities, freelance work, full-time roles, or exchange ideas about development, just reach out.",
    contactTitle: "Let's build something together?",
    contactAvailability:
      "I'm open to freelance, PJ, full-time roles, and interesting projects.",
    availability: "Available for freelance, PJ, and full-time roles.",
  },
};

export const dictionaries: Record<Language, Dictionary> = { pt, en };
