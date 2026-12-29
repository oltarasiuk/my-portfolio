import type { CardKey, Lang, WorkProduct } from '@/i18n/types';

/** Facts and links that are the same in every language. */
export const site = {
  name: 'Oleksandr Tarasiuk',
  email: 'tarolv3@gmail.com',
  cv: '/CV_Nodejs_Tarasiuk.pdf',
  github: 'https://github.com/oltarasiuk',
  linkedin: 'https://www.linkedin.com/in/oltarasiuk/',
  telegram: 'https://t.me/oltarasiuk',
  cashbackProduct: 'https://42flows.tech/rewards-platform/',
  tagallDemo: 'https://tagall.inanitionnn.space/',
  tagallCode: 'https://github.com/oltarasiuk/tagall',
};

export type PageKey = 'home' | 'cashback' | 'cgs' | 'tagall' | 'mytime';

export const path = (lang: Lang, page: PageKey) =>
  `${lang === 'de' ? '/de' : ''}/${page === 'home' ? '' : `${page}/`}`;

export const workCards: CardKey[] = ['cashback', 'bubbles', 'autoplovykla', 'taskey'];
export const ownCards: CardKey[] = ['tagall', 'mytime'];

export const cardPage: Record<CardKey, { page: PageKey; hash?: string }> = {
  cashback: { page: 'cashback' },
  bubbles: { page: 'cgs', hash: '#bubbles' },
  autoplovykla: { page: 'cgs', hash: '#autoplovykla' },
  taskey: { page: 'cgs', hash: '#taskey' },
  tagall: { page: 'tagall' },
  mytime: { page: 'mytime' },
};

export const cardTags: Record<CardKey, string[]> = {
  cashback: ['NestJS', 'Kafka', 'PostgreSQL', 'AWS'],
  bubbles: ['NestJS', 'Stripe', 'Elasticsearch'],
  autoplovykla: ['NestJS', 'PostgreSQL', 'Twilio', 'Firebase'],
  taskey: ['NestJS', 'Elasticsearch', 'Redis'],
  tagall: ['Next.js', 'tRPC', 'PostgreSQL', 'pgvector'],
  mytime: ['React', 'Fastify', 'SQLite', 'MCP'],
};

export const products: { key: WorkProduct; tags: string[]; url?: string; label?: string }[] = [
  { key: 'bubbles', tags: ['NestJS', 'Stripe', 'Elasticsearch', 'AWS Cognito'] },
  {
    key: 'autoplovykla',
    tags: ['NestJS', 'PostgreSQL', 'Twilio', 'Firebase'],
    url: 'https://autoplovykla.lt/',
    label: 'autoplovykla.lt',
  },
  {
    key: 'taskey',
    tags: ['NestJS', 'PostgreSQL', 'Elasticsearch', 'Redis'],
    url: 'https://www.taskey.io/',
    label: 'taskey.io',
  },
];

/** From the most to the least important; each row is set smaller than the one before. */
export const skills = (lang: Lang) => [
  ['TypeScript', 'Node.js', 'NestJS', 'SQL', 'React', 'Docker'],
  [
    'PostgreSQL', 'Next.js', 'Redis', 'Kafka', 'AWS', 'Elasticsearch',
    ...(lang === 'de' ? ['MCP-Server', 'REST-APIs'] : ['MCP servers', 'REST APIs']),
  ],
  [
    'Oracle', 'MS SQL', 'RabbitMQ', 'GraphQL', 'Prisma', 'Drizzle', 'tRPC', 'Fastify',
    'Python', 'CI/CD', 'Keycloak', 'OAuth', 'OpenAI API', 'Stripe',
  ],
  [
    'SQLite', 'pgvector', 'Bull', 'LDAP', 'AWS Cognito', 'Firebase', 'Twilio',
    'Tailwind CSS', 'Vite', 'Vitest', 'Zod', 'Kibana', 'Dokploy', 'Git',
  ],
];
