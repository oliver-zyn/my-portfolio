// Dados dos projetos, separados do layout: trocar a direção visual mexe só nos componentes.
// As imagens ficam em public/projects e são servidas pelo próprio site.
// `color` é a cor do projeto, tirada do print e clareada para ter contraste sobre o fundo do site.

export type ProjectCategory =
  | 'Projeto pessoal'
  | 'Projeto em equipe'
  | 'Cliente'
  | 'TCC'
  | 'Estudo'

export interface Project {
  slug: string
  title: string
  description: string
  category: ProjectCategory
  year: number
  stack: string[]
  imgUrl: string
  imgAlt: string
  color: string
  codeUrl: string
  demoUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'setupscape',
    title: 'Setupscape',
    description:
      'Monte o setup dos sonhos num quarto 3D: escolha cada peça por formato, tamanho, estilo e cor, veja o quarto de dia ou de noite e compartilhe por link ou imagem.',
    category: 'Projeto pessoal',
    year: 2026,
    stack: [
      'Next.js',
      'React Three Fiber',
      'TypeScript',
      'Zustand',
      'PostgreSQL',
    ],
    imgUrl: '/projects/setupscape.webp',
    imgAlt:
      'Setupscape: editor com o cartão do monitor aberto nas opções de formato, tamanho e cor, ao lado do quarto 3D à noite em luz vermelha, com mesa, monitor ultrawide curvo, gabinete de vidro e cadeira gamer',
    color: '#FF5A5F',
    codeUrl: 'https://github.com/oliver-zyn/setupscape',
    demoUrl: 'https://setupscape.oliverzyn.com',
  },
  {
    slug: 'geocoleta',
    title: 'GeoColeta',
    description:
      'Sistema de gestão da coleta de lixo urbana: o motorista registra o trajeto pelo app, e o painel web mostra no mapa as rotas e os incidentes. Projeto em equipe na UTFPR, em que fui o dev principal do painel e contribuí com a API.',
    category: 'Projeto em equipe',
    year: 2025,
    stack: ['React', 'TypeScript', 'Leaflet', 'Tailwind CSS', 'Spring Boot'],
    imgUrl: '/projects/geocoleta.webp',
    imgAlt:
      'GeoColeta: dashboard escuro com os números de trajetos do período, o mapa com a rota do caminhão em verde e os incidentes, e o resumo da última rota',
    color: '#3D7AFF',
    codeUrl: 'https://github.com/projetorotasoficina/rotas-web',
  },
  {
    slug: 'synapse',
    title: 'Synapse',
    description:
      'Chatbot corporativo com RAG: responde perguntas em linguagem natural sobre os documentos carregados, com nota de confiança em cada resposta. Projeto do meu TCC.',
    category: 'TCC',
    year: 2025,
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'OpenAI'],
    imgUrl: '/projects/synapse.webp',
    imgAlt: 'Synapse: tela de login do sistema de consulta a documentos',
    color: '#CFD8DF',
    codeUrl: 'https://github.com/oliver-zyn/chatbot-tcc-rag',
  },
  {
    slug: 'datadefender',
    title: 'DataDefender',
    description:
      'Vê e remove metadados de imagens e PDFs direto no navegador, sem enviar o arquivo para nenhum servidor. Funciona como app web e como extensão do Chrome.',
    category: 'Projeto pessoal',
    year: 2025,
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    imgUrl: '/projects/datadefender.webp',
    imgAlt:
      'DataDefender: tela de envio de arquivo do sanitizador de metadados, em tons de roxo',
    color: '#C084FC',
    codeUrl: 'https://github.com/oliver-zyn/datadefender',
    demoUrl: 'https://data-defender.netlify.app',
  },
  {
    slug: 'aureus-agency',
    title: 'Aureus Agency',
    description:
      'Landing page da agência de marketing digital Aureus: apresenta a agência, os serviços e os canais de contato.',
    category: 'Cliente',
    year: 2024,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    imgUrl: '/projects/aureus-agency.webp',
    imgAlt:
      'Aureus Agency: página roxa com a chamada "Decole sua presença digital" e a ilustração de um foguete',
    color: '#F2C465',
    codeUrl: 'https://github.com/oliver-zyn/aureus-agency-v2',
    demoUrl: 'https://aureus-agency-v2.vercel.app',
  },
  {
    slug: 'trackdle',
    title: 'Trackdle',
    description:
      'Jogo diário de adivinhar a música por um trecho de áudio. A cada erro o trecho fica mais longo e a capa do álbum menos borrada.',
    category: 'Projeto pessoal',
    year: 2026,
    stack: ['Node.js', 'Express', 'JavaScript', 'API do Deezer'],
    imgUrl: '/projects/trackdle.webp',
    imgAlt:
      'Trackdle: tela do jogo no celular, com a capa borrada, o player e as tentativas',
    color: '#EBA12A',
    codeUrl: 'https://github.com/oliver-zyn/trackdle',
    demoUrl: 'https://trackdle.com.br',
  },
  {
    slug: 'skal',
    title: 'Skål',
    description:
      'Landing page para divulgar o Skål, projeto de venda e controle de ingressos tokenizados.',
    category: 'Estudo',
    year: 2022,
    stack: ['React', 'TypeScript', 'Vite'],
    imgUrl: '/projects/skal.webp',
    imgAlt:
      'Skål: landing page escura com a chamada sobre ingressos tokenizados e detalhes em verde',
    color: '#5DBB3A',
    codeUrl: 'https://github.com/oliver-zyn/skal',
    demoUrl: 'https://skal-lading.netlify.app',
  },
  {
    slug: 'reaction-time',
    title: 'Reaction Time',
    description:
      'Teste de reflexo: clique no círculo assim que ele mudar de cor e veja o seu tempo de reação.',
    category: 'Estudo',
    year: 2022,
    stack: ['React', 'TypeScript', 'React Router'],
    imgUrl: '/projects/reaction-time.webp',
    imgAlt:
      'Reaction Time: fundo roxo com o resultado "O seu tempo foi de 0.28 segundos"',
    color: '#8F6BFF',
    codeUrl: 'https://github.com/oliver-zyn/reaction-time',
    demoUrl: 'https://time-reaction.netlify.app',
  },
]
