export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Detail {
  title: string;
  text: string;
}

interface ContextualAchievement extends Detail {
  value: string;
}

export interface EngineeringProject {
  name: string;
  subtitle: string;
  category: string;
  description: string;
  visual: 'nodes' | 'layers' | 'modules';
  stack: readonly string[];
  achievements?: readonly ContextualAchievement[];
  details: readonly Detail[];
  image?: ImageAsset;
  repository?: string;
  demo?: string;
}

interface Certification {
  title: string;
  institution: string;
  period: string;
  text: string;
  asset?: string;
  verification?: string;
}

export const assets = {
  portrait: { src: 'images/profile.webp', alt: 'Retrato de Vini dos Santos' },
  resume: {
    path: 'documents/curriculo-vini-santos.pdf',
    filename: 'Vini_Santos_Software_Engineering_AI_CV.pdf',
  },
  enableThree: true,
  visualLoading: { delayMs: 220, timeoutMs: 3000 },
};

export const profile = {
  name: 'Vini dos Santos',
  title: 'Software Developer | AI Engineering',
  label: 'Software Engineering & Artificial Intelligence',
  introduction:
    'Engenheiro de Software e estudante de Inteligência Artificial na FIAP. Desenvolvo soluções que conectam engenharia, pensamento crítico, arquitetura e visão de negócio.',
  email: 'vini.dos.s.p@outlook.com.br',
  phone: '+55 11 94300-0509',
  whatsapp: 'https://wa.me/5511943000509',
  location: 'São Paulo — SP, Brasil',
  linkedin: 'https://www.linkedin.com/in/vini-dos-santos-pereira/',
  github: 'https://github.com/ViNiSanPe',
  contact:
    'Tenho interesse em oportunidades que conectem Engenharia de Software, Inteligência Artificial e desenvolvimento de soluções orientadas a problemas reais.',
};

export const navigation = [
  { id: 'sobre', title: 'Sobre' },
  { id: 'experiencia', title: 'Experiência' },
  { id: 'projetos', title: 'Projetos' },
  { id: 'competencias', title: 'Competências' },
  { id: 'formacao', title: 'Formação' },
  { id: 'contato', title: 'Contato' },
] as const;

export const about = {
  lead: 'A solução começa na compreensão do problema, e a escolha da tecnologia deve ser consequência.',
  paragraphs: [
    'Sou engenheiro de software e estudante de Inteligência Artificial na FIAP, com bolsa integral pelo ProUni e experiência no desenvolvimento, integração e evolução de sistemas em produção.',
    'Na engenharia, avalio trade-offs e fundamento decisões técnicas nas necessidades do negócio. Em sistemas financeiros e de seguros, trabalhei com automação, arquitetura, integridade de dados e otimização de pipelines CI/CD.',
    'Em AI Engineering, estudo como integrar modelos a sistemas e automatizar processos. Levantamento de requisitos, qualidade de software, UI/UX e segurança da informação orientam essa prática, que também desenvolvo em challenges, eventos e iniciativas colaborativas.',
  ],
};

export const experience = {
  employer: 'Representa Online',
  role: 'Software Engineer',
  period: 'Agosto de 2024 — Janeiro de 2025',
  description:
    'Atuação ponta a ponta na construção e evolução de um sistema interno financeiro e de seguros em produção, integrando regras de negócio, desenvolvimento, infraestrutura e experiência do usuário.',
  stack: ['TypeScript', 'Node.js', 'NestJS', 'Next.js', 'MongoDB', 'AWS'],
  achievements: [
    {
      title: 'Automação financeira',
      value: 'Até R$ 1 milhão por mês',
      text: 'em arquivos de operações financeiras e de seguros processados por fluxos integrados de busca, conferência e validação de apólices.',
    },
    {
      title: 'Eficiência de CI/CD',
      value: 'Pelo menos 32% de reaproveitamento',
      text: 'do cache da imagem-base após melhorias com builds multi-stage, versionamento de imagens e cache de camadas.',
    },
  ] satisfies ContextualAchievement[],
  details: [
    {
      title: 'Desenvolvimento e integração',
      text: 'Desenvolvi serviços backend, interfaces operacionais e integrações para evoluir o sistema conforme as regras de negócio.',
    },
    {
      title: 'Arquitetura e integridade de dados',
      text: 'Usei modelagem documental polimórfica no MongoDB, com schemas específicos em uma collection compartilhada. O registro de autoria e data das alterações ampliou a rastreabilidade e a auditabilidade das operações.',
    },
    {
      title: 'Cloud e DevOps',
      text: 'Integrei o Amazon S3 para centralizar documentos, mantive aplicações em produção na AWS EC2 e otimizei pipelines com GitHub Actions e Docker Hub.',
    },
    {
      title: 'Experiência do usuário e produtividade',
      text: 'Refatorei interfaces corporativas com foco em acessibilidade. Implementei atalhos de teclado para facilitar a navegação de funcionários treinados na operação da plataforma.',
    },
  ],
};

export const freelance = {
  title: 'Freelancer',
  field: 'Web Development, UI/UX e Design Digital',
  period: '2018 — Atualmente',
  description:
    'Desenvolvimento de landing pages, CMS e interfaces administrativas de conteúdo. Atuação com SEO, Google Search Console e Google Analytics, criação de identidades e materiais digitais, além de desdobramentos de campanhas para grandes marcas em projetos terceirizados com Celtra.',
};

export const projects: readonly EngineeringProject[] = [
  {
    name: 'VOX',
    subtitle: 'Plataforma de votação em tempo real',
    category: 'Sistemas em tempo real',
    description:
      'Plataforma Full Stack desenvolvida em equipe para viabilizar eleições presenciais, preservando a integridade dos votos e a consistência dos dados em operações concorrentes.',
    visual: 'nodes',
    stack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'WebSocket', 'STOMP', 'AWS EC2'],
    achievements: [
      {
        title: 'Uso real',
        value: 'Mais de 500 eleitores',
        text: 'participaram de uma eleição presencial que processou mais de 1.000 votos.',
      },
      {
        title: 'Teste de carga',
        value: '10.000 requisições e 100 acessos simultâneos',
        text: 'em um teste controlado na AWS EC2 t2.micro, com zero falhas e throughput de 106 requisições por segundo.',
      },
    ],
    details: [
      {
        title: 'Consistência sob concorrência',
        text: 'Locks pessimistas e validações transacionais protegeram a integridade dos votos. A sincronização por WebSocket e STOMP manteve os clientes atualizados em tempo real.',
      },
      {
        title: 'Produto e design',
        text: 'Desenvolvi a identidade visual e propostas para desktop e colaborei no alinhamento mobile com a equipe, integrando a experiência do usuário ao fluxo eleitoral.',
      },
    ],
  },
  {
    name: 'Fleet Force',
    subtitle: 'Inteligência operacional e financeira de frotas',
    category: 'Challenge FIAP × Sem Parar',
    description:
      'Serviço de análise em Python com CRUD, histórico mensal recuperável após reinício e comparação de seis categorias de despesas entre períodos.',
    visual: 'layers',
    stack: ['Python', 'JSON', 'Testes automatizados', 'Engenharia de produto'],
    achievements: [
      {
        title: 'Suíte de testes',
        value: '85 métodos de teste em oito arquivos',
        text: 'abrangendo cálculos, persistência, regras de negócio, relatórios e fluxos integrados.',
      },
    ],
    details: [
      {
        title: 'Persistência e recuperação',
        text: 'A gravação atômica em JSON usa arquivo temporário, flush, fsync e os.replace() para proteger o histórico de falhas de escrita. Arquivos corrompidos são preservados para diagnóstico.',
      },
      {
        title: 'Integridade de dados e indicadores',
        text: 'Validação centralizada, UUIDs imutáveis e prevenção de duplicidades protegem os registros. A comparação classifica tendências e calcula variações absolutas e percentuais, com tratamento de denominadores zero e rejeição de overflow, NaN e infinitos.',
      },
      {
        title: 'Engenharia de produto',
        text: 'O trabalho incluiu organização de sprints, requisitos, jornada do usuário, prototipação e validação de produto. As alternativas de telemetria foram avaliadas por custo, disponibilidade de APIs e qualidade dos dados.',
      },
    ],
  },
  {
    name: 'Gestão Camaleão',
    subtitle: 'Product Design & Software Architecture',
    category: 'Concepção de MVP',
    description:
      'Atuação na concepção de produto, na criação da identidade visual e do mascote e no direcionamento de comunicação e arquitetura do MVP.',
    visual: 'modules',
    stack: ['Arquitetura Evolucionária', 'YAGNI', 'Fitness Functions'],
    details: [
      {
        title: 'Recomendações para o MVP',
        text: 'A recomendação de Arquitetura Evolucionária, YAGNI e Fitness Functions orientou a discussão sobre mudanças arquiteturais conforme o produto evoluísse. C# e Tauri foram avaliados como opções para o estágio inicial.',
      },
    ],
  },
];

export const skills = [
  {
    title: 'Artificial Intelligence & Data',
    context: 'Formação acadêmica e desenvolvimento técnico',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'LLMs',
      'NLP',
      'RAG',
      'AI Agents',
      'Computer Vision',
      'Data Analytics',
      'Integração de IA a sistemas',
      'Automação inteligente',
    ],
  },
  {
    title: 'Frontend Engineering',
    items: [
      'JavaScript',
      'TypeScript',
      'Angular',
      'Next.js',
      'HTML',
      'CSS',
      'SCSS',
      'Tailwind CSS',
      'SSR',
    ],
  },
  {
    title: 'Backend Engineering',
    items: [
      'Python',
      'Node.js',
      'NestJS',
      'Java',
      'Spring Boot',
      'APIs RESTful',
      'WebSocket',
      'STOMP',
      'Autenticação',
      'Integração de sistemas',
    ],
  },
  {
    title: 'Databases & Software Quality',
    items: [
      'SQL',
      'MongoDB',
      'PostgreSQL',
      'JSON',
      'Modelagem documental polimórfica',
      'Integridade de dados',
      'Validação de dados',
      'Testes automatizados',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      'AWS EC2',
      'Amazon S3',
      'Linux',
      'Git',
      'Docker',
      'Docker Hub',
      'GitHub Actions',
      'CI/CD',
      'Cloud Computing',
    ],
  },
  {
    title: 'Architecture & Product Engineering',
    items: [
      'Arquitetura de software',
      'Avaliação de trade-offs',
      'Levantamento de requisitos',
      'Documentação técnica',
      'UI/UX',
      'Figma',
      'Prototipação',
      'MVP',
      'Scrum',
      'Gestão ágil',
      'Trello',
      'Acessibilidade',
      'SEO',
      'CMS',
      'Fundamentos de segurança da informação',
    ],
  },
];

export const education = [
  {
    institution: 'FIAP',
    course: 'Inteligência Artificial',
    period: '2026 — 2028 (previsão)',
    highlight: 'Bolsista integral pelo ProUni.',
    description:
      'Formação em Engenharia e Integração de Inteligência Artificial, conectando software, dados, infraestrutura e necessidades de negócio.',
    details: [
      {
        title: 'Áreas de estudo',
        text: 'AI Engineering, AI Integration, Cognitive Cybersecurity, Business Analytics, Data Analytics, computação distribuída, IoT, RPA, infraestrutura para workloads de IA, Machine Learning, Deep Learning e Generative AI.',
      },
      {
        title: 'Tecnologias estudadas',
        text: 'TensorFlow, PyTorch, Scikit-learn, Keras, Pandas, NumPy, OpenCV, YOLO, Microsoft Azure e Google Cloud.',
      },
    ],
  },
  {
    institution: 'ETEC de Guarulhos',
    course: 'Desenvolvimento de Sistemas',
    period: '2023 — 2025',
    description:
      'Formação técnica em algoritmos e estruturas de dados, programação orientada a objetos, desenvolvimento Android, análise de sistemas e sistemas embarcados. Participei de maratonas de programação e da aplicação da plataforma VOX em uma eleição na instituição.',
  },
];

export const certifications: readonly Certification[] = [
  {
    title: 'HUAWEI eKit SME Network Junior Engineer',
    institution: 'Huawei',
    period: 'Novembro de 2026 — Novembro de 2028',
    text: 'Redes, segurança de redes, switching, gateways, VLANs e gerenciamento em nuvem.',
  },
  {
    title: 'NoSQL',
    institution: 'FIAP Nano Course · 40 horas',
    period: 'Novembro de 2026',
    text: 'Modelagem documental, bancos colunares, chave-valor e grafos. Curso com MongoDB, Azure Cosmos DB, Apache Cassandra, Redis e Neo4j.',
  },
];

export const volunteering = [
  {
    title: 'AI Builder Tour',
    organization: 'HostGator América Latina · Cubo Itaú',
    period: 'Novembro de 2026',
    text: 'Apoio ao evento e imersão técnica em Agentic Engineering, Harness Engineering, RAG, AI Agents, segurança de LLMs, governança, observabilidade e automação de processos.',
  },
  {
    title: 'Vozes da JUTA',
    period: 'Outubro de 2026 — Atualmente',
    text: 'Criação de conteúdos, divulgação, organização e desenvolvimento de iniciativas comunitárias.',
  },
];

export const languages = [
  { name: 'Português', level: 'Nativo/Fluente' },
  { name: 'Inglês', level: 'avançado – C1' },
  { name: 'Libras', level: 'Básico' },
];
