import type { Language } from "./copy";

export type Project = {
  title: string;
  summary: string;
  summaryEn: string;
  stack: string[];
  stackEn?: string[];
  image: string;
  posterUrl?: string;
  videoUrl?: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  description: string;
  descriptionEn: string;
  highlights: string[];
  highlightsEn: string[];
  decisions: string[];
  decisionsEn: string[];
};

export const projects: Project[] = [
  {
    title: "Webhook Inspector",
    summary:
      "Plataforma para capturar e inspecionar webhooks em tempo real, com geração de handlers em TypeScript usando IA.",
    summaryEn:
      "Platform for capturing and inspecting webhooks in real time, with AI-generated TypeScript handlers.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "AI SDK",
    ],
    image: "/projects/webhook-inspector-banner.png",
    posterUrl: "/projects/webhook-inspector-poster.jpg",
    videoUrl: "/projects/webhook-inspector-demo.mp4",
    githubUrl: "https://github.com/frosttlink/webhook-inspector",
    featured: true,
    description:
      "Uma ferramenta para times que precisam depurar integrações sem depender de serviços de terceiros. O inspector recebe requisições de diferentes fontes, organiza os payloads por endpoint e permite analisar headers, query params e corpo da requisição em uma interface única.",
    descriptionEn:
      "A tool for teams that need to debug integrations without relying on third-party services. The inspector receives requests from different sources, groups payloads by endpoint, and lets you analyze headers, query params, and request bodies in a single interface.",
    highlights: [
      "Captura e armazenamento de webhooks em tempo real",
      "Visualização detalhada de headers, query params e body",
      "Geração automática de handlers em TypeScript com IA",
      "Histórico organizado por endpoint",
      "API em Node/Fastify com persistência em PostgreSQL",
    ],
    highlightsEn: [
      "Real-time webhook capture and storage",
      "Detailed view of headers, query params, and body",
      "Automatic TypeScript handler generation with AI",
      "History organized by endpoint",
      "Node/Fastify API with PostgreSQL persistence",
    ],
    decisions: [
      "Separei a API do frontend para que a captura de requisições continue independente da interface.",
      "Modelei os eventos com tipagem forte para reduzir retrabalho ao interpretar payloads diferentes.",
      "Usei IA apenas como acelerador: o handler gerado serve de ponto de partida e o usuário revisa antes de usar.",
    ],
    decisionsEn: [
      "I separated the API from the frontend so request capture stays independent from the interface.",
      "I modeled events with strong typing to reduce rework when interpreting different payloads.",
      "I used AI only as an accelerator: the generated handler is a starting point and the user reviews it before using it.",
    ],
  },
  {
    title: "Coffee Shop",
    summary:
      "E-commerce de cafés com catálogo, carrinho, checkout e confirmação de pedido em uma SPA completa.",
    summaryEn:
      "Coffee e-commerce with catalog, cart, checkout, and order confirmation in a complete SPA.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
    ],
    image: "/projects/coffee-shop-banner.png",
    githubUrl: "https://github.com/frosttlink/coffee-shop",
    liveUrl: "https://coffee-shop-chi-puce.vercel.app/",
    featured: true,
    description:
      "Uma loja fictícia construída para demonstrar um fluxo de compra completo e bem cuidado. O projeto cobre desde a vitrine de produtos até a confirmação final, com estado do carrinho persistido e navegação entre páginas.",
    descriptionEn:
      "A fictional store built to demonstrate a complete, polished purchase flow. The project covers everything from the product listing to final confirmation, with persisted cart state and navigation between pages.",
    highlights: [
      "Catálogo de cafés carregado via dados locais",
      "Fluxo completo de carrinho e checkout",
      "Estado global do carrinho com Context API",
      "Rotas com React Router",
      "Tema claro/escuro com CSS variables",
      "Interface responsiva e acessível",
    ],
    highlightsEn: [
      "Catalog of coffees loaded from local data",
      "Complete cart and checkout flow",
      "Global cart state with Context API",
      "Routes with React Router",
      "Light/dark theme with CSS variables",
      "Responsive and accessible interface",
    ],
    decisions: [
      "Escolhi Context API para manter o carrinho simples e sem dependência de uma biblioteca de estado.",
      "Organizei os dados do catálogo separadamente da UI para facilitar a troca por uma API real depois.",
      "Implementei tema com CSS variables para trocar a aparência sem duplicar estilos.",
    ],
    decisionsEn: [
      "I chose Context API to keep the cart simple and avoid a state-management dependency.",
      "I organized catalog data separately from the UI to make it easy to swap in a real API later.",
      "I implemented theming with CSS variables to change the appearance without duplicating styles.",
    ],
  },
  {
    title: "Ignite Shop",
    summary:
      "E-commerce de camisetas com catálogo, carrinho e checkout integrado ao Stripe.",
    summaryEn: "T-shirt e-commerce with catalog, cart, and Stripe checkout.",
    stack: ["Next.js", "React", "Stitches", "Stripe", "SSR/SSG"],
    image: "/projects/ignite-shop-banner.png",
    githubUrl: "https://github.com/frosttlink/ignite-shop",
    featured: true,
    description:
      "Projeto de loja digital com foco em checkout real e boa experiência de compra. As páginas usam recursos do Next.js para entregar catálogo rápido e integrar o fluxo de pagamento com o Stripe.",
    descriptionEn:
      "A digital store project focused on real checkout and a good purchase experience. The pages use Next.js features to deliver a fast catalog and integrate the payment flow with Stripe.",
    highlights: [
      "Catálogo de produtos com páginas estáticas",
      "Carrinho de compras com React Hooks",
      "Checkout integrado ao Stripe",
      "Estilização com Stitches",
      "SSR/SSG com Next.js",
    ],
    highlightsEn: [
      "Product catalog with static pages",
      "Shopping cart with React Hooks",
      "Checkout integrated with Stripe",
      "Styling with Stitches",
      "SSR/SSG with Next.js",
    ],
    decisions: [
      "Usei SSG para as páginas de produto e SSR para dados que dependem da requisição.",
      "Isolei a integração com Stripe para manter a regra de pagamento fora dos componentes visuais.",
      "Centralizei os tokens de design com Stitches para consistência entre as páginas.",
    ],
    decisionsEn: [
      "I used SSG for product pages and SSR for data that depends on the request.",
      "I isolated the Stripe integration to keep payment rules out of visual components.",
      "I centralized design tokens with Stitches for consistency across pages.",
    ],
  },
  {
    title: "DT Money",
    summary:
      "Aplicação de controle financeiro para registrar transações e visualizar entradas, saídas e saldo.",
    summaryEn:
      "Finance tracking app to record transactions and view income, expenses, and balance.",
    stack: ["React", "TypeScript", "Vite", "Context API"],
    image: "https://opengraph.githubassets.com/1/frosttlink/dt-money",
    githubUrl: "https://github.com/frosttlink/dt-money",
    description:
      "Uma forma prática de acompanhar o fluxo de caixa pessoal. O usuário cadastra entradas e saídas, vê o saldo atualizado na hora e acompanha o resumo financeiro em uma interface limpa.",
    descriptionEn:
      "A practical way to track personal cash flow. Users add income and expenses, see the updated balance instantly, and follow a financial summary in a clean interface.",
    highlights: [
      "Cadastro e remoção de transações",
      "Resumo de entradas, saídas e saldo",
      "Estado global via Context API",
      "Formatação de moeda e datas",
      "Modal para criação de novas transações",
    ],
    highlightsEn: [
      "Add and remove transactions",
      "Summary of income, expenses, and balance",
      "Global state via Context API",
      "Currency and date formatting",
      "Modal for creating new transactions",
    ],
    decisions: [
      "Modelei transação como uma entidade única com tipo, valor e categoria para simplificar cálculos.",
      "Usei derivação de estado para o saldo, evitando duplicar dados que podem sair de sincronia.",
      "Separei componentes de resumo, lista e formulário para facilitar testes e manutenção.",
    ],
    decisionsEn: [
      "I modeled transactions as a single entity with type, amount, and category to simplify calculations.",
      "I derived the balance from state to avoid duplicating data that could go out of sync.",
      "I separated summary, list, and form components to make testing and maintenance easier.",
    ],
  },
  {
    title: "Ignite Timer",
    summary:
      "Aplicação Pomodoro para gerenciar ciclos de foco e pausas com uma interface minimalista.",
    summaryEn:
      "Pomodoro app to manage focus cycles and breaks with a minimalist interface.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    image: "https://opengraph.githubassets.com/1/frosttlink/ignite-timer",
    githubUrl: "https://github.com/frosttlink/ignite-timer",
    liveUrl: "https://ignite-timer-beryl.vercel.app/",
    description:
      "Uma ferramenta simples para aplicar a técnica Pomodoro. O timer controla ciclos de foco e descanso, registra a sequência de sessões concluídas e mantém o estado mesmo após recarregar a página.",
    descriptionEn:
      "A simple tool for applying the Pomodoro technique. The timer controls focus and rest cycles, tracks completed sessions, and keeps state even after a page reload.",
    highlights: [
      "Ciclos de foco e pausa configuráveis",
      "Contador de sessões concluídas",
      "Persistência do estado no navegador",
      "Interface responsiva e tema escuro",
      "Feedback visual e sonoro ao trocar de ciclo",
    ],
    highlightsEn: [
      "Configurable focus and break cycles",
      "Completed session counter",
      "State persistence in the browser",
      "Responsive interface and dark theme",
      "Visual and sound feedback when the cycle changes",
    ],
    decisions: [
      "Implementei o contador com base em timestamps para evitar drift quando a aba fica em segundo plano.",
      "Persisti o estado no navegador para não perder o progresso em recarregamentos.",
      "Mantive a interface enxuta para que a ferramenta não vire distração.",
    ],
    decisionsEn: [
      "I implemented the counter using timestamps to avoid drift when the tab is in the background.",
      "I persisted state in the browser so progress is not lost on reloads.",
      "I kept the interface lean so the tool does not become a distraction.",
    ],
  },
  {
    title: "User Hub",
    summary:
      "Painel para consulta e gerenciamento de usuários com consumo de API e interface responsiva.",
    summaryEn:
      "Panel for browsing and managing users with API data and a responsive interface.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "https://opengraph.githubassets.com/1/frosttlink/user-hub",
    githubUrl: "https://github.com/frosttlink/user-hub",
    description:
      "Um hub de usuários que centraliza a consulta a dados de perfis em uma tabela organizada e responsiva. O projeto explora estados de carregamento, erro e listas vazias para deixar a experiência previsível.",
    descriptionEn:
      "A user hub that centralizes profile data in an organized, responsive table. The project explores loading, error, and empty states to keep the experience predictable.",
    highlights: [
      "Listagem de usuários a partir de API pública",
      "Busca e filtros na tabela",
      "Estados de loading, erro e empty state",
      "Layout responsivo para mobile e desktop",
      "Tipagem dos dados consumidos",
    ],
    highlightsEn: [
      "User listing from a public API",
      "Search and table filters",
      "Loading, error, and empty states",
      "Responsive layout for mobile and desktop",
      "Typing for consumed data",
    ],
    decisions: [
      "Tratei estados assíncronos explicitamente para evitar interfaces que parecem quebradas.",
      "Centralizei o cliente da API para isolar a camada de dados dos componentes de UI.",
      "Usei tipagem forte nas respostas para detectar mudanças de contrato em desenvolvimento.",
    ],
    decisionsEn: [
      "I handled asynchronous states explicitly to avoid interfaces that look broken.",
      "I centralized the API client to isolate the data layer from UI components.",
      "I used strong typing on responses to detect contract changes during development.",
    ],
  },
  {
    title: "Currency Converter",
    summary:
      "Conversor de moedas com cotações atualizadas e experiência rápida em uma interface enxuta.",
    summaryEn:
      "Currency converter with up-to-date rates and a fast experience in a lean interface.",
    stack: ["React", "TypeScript", "Vite", "API de câmbio"],
    stackEn: ["React", "TypeScript", "Vite", "Exchange rate API"],
    image: "https://opengraph.githubassets.com/1/frosttlink/currency-converter",
    githubUrl: "https://github.com/frosttlink/currency-converter",
    description:
      "Ferramenta para converter valores entre moedas usando cotações atualizadas. O foco foi entregar uma interação direta: escolher origem, destino, digitar o valor e ver o resultado sem etapas extras.",
    descriptionEn:
      "A tool for converting amounts between currencies using current exchange rates. The focus was a direct interaction: pick source, target, enter the amount, and see the result with no extra steps.",
    highlights: [
      "Conversão entre múltiplas moedas",
      "Cotações obtidas de API externa",
      "Troca rápida entre moedas de origem e destino",
      "Formatação de valores por localidade",
      "Tratamento de erro de rede e estados de carregamento",
    ],
    highlightsEn: [
      "Conversion between multiple currencies",
      "Rates fetched from an external API",
      "Quick swap between source and target currencies",
      "Locale-based amount formatting",
      "Network error handling and loading states",
    ],
    decisions: [
      "Mantive a conversão como uma função pura, separada da chamada de rede.",
      "Implementei fallback para falhas de API para não deixar o usuário sem feedback.",
      "Usei Intl para formatação de moeda e evitar implementação manual de máscaras.",
    ],
    decisionsEn: [
      "I kept conversion as a pure function, separate from the network call.",
      "I added a fallback for API failures so users always get feedback.",
      "I used Intl for currency formatting to avoid hand-rolled masks.",
    ],
  },
  {
    title: "GitHub Blog",
    summary:
      "Blog que consome posts do GitHub e renderiza Markdown com syntax highlighting.",
    summaryEn:
      "Blog that consumes GitHub posts and renders Markdown with syntax highlighting.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Marked",
      "Highlight.js",
    ],
    image: "https://opengraph.githubassets.com/1/frosttlink/github-blog",
    githubUrl: "https://github.com/frosttlink/github-blog",
    description:
      "Um blog alimentado por posts hospedados no GitHub. A aplicação busca o conteúdo via API, processa Markdown, aplica destaque de sintaxe e organiza a navegação em uma SPA.",
    descriptionEn:
      "A blog powered by posts hosted on GitHub. The app fetches content through the API, processes Markdown, applies syntax highlighting, and organizes navigation in an SPA.",
    highlights: [
      "Consumo de posts do GitHub via API",
      "Renderização de Markdown com syntax highlighting",
      "Página de listagem e página de post",
      "Navegação SPA com React Router",
      "Estilização com Tailwind CSS",
    ],
    highlightsEn: [
      "GitHub post fetching via API",
      "Markdown rendering with syntax highlighting",
      "Listing page and post page",
      "SPA navigation with React Router",
      "Styling with Tailwind CSS",
    ],
    decisions: [
      "Separei a transformação de Markdown da camada de apresentação para reutilizar o processador.",
      "Adicionei estados de carregamento e erro para lidar com falhas da API do GitHub.",
      "Mantive a navegação em React Router para uma leitura fluida entre posts.",
    ],
    decisionsEn: [
      "I separated Markdown transformation from the presentation layer to reuse the processor.",
      "I added loading and error states to handle GitHub API failures.",
      "I kept navigation in React Router for smooth reading between posts.",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const otherProjects = projects.filter((project) => !project.featured);

export function getProjectCopy(project: Project, language: Language) {
  if (language === "en") {
    return {
      summary: project.summaryEn,
      description: project.descriptionEn,
      highlights: project.highlightsEn,
      decisions: project.decisionsEn,
      stack: project.stackEn ?? project.stack,
    };
  }

  return {
    summary: project.summary,
    description: project.description,
    highlights: project.highlights,
    decisions: project.decisions,
    stack: project.stack,
  };
}
