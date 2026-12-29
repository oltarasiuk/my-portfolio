import type { Copy } from './types';

export const en: Copy = {
  lang: 'en',
  ui: {
    skip: 'Skip to content',
    mainNav: 'Main',
    projects: 'Projects',
    cv: 'CV',
    otherLang: 'Deutsch',
    allProjects: 'All projects',
    next: 'Next:',
  },
  footer: {
    write: 'Write to me:',
    cv: 'CV (PDF)',
    hobbies: 'Outside work I play guitar, climb and cook.',
  },
  home: {
    title: 'Oleksandr Tarasiuk – developer and maths student in Würzburg',
    description:
      'Full-stack developer (TypeScript, Node.js, NestJS, React) and mathematics student in Würzburg, looking for a Werkstudent or part-time IT job, up to 20 hours a week.',
    h1: 'Developer and maths student looking for a',
    h1Accent: 'Werkstudent or part-time IT job',
    say: 'I spent almost three years as a full-stack developer, working on software for banks and other companies. Now I study mathematics in Würzburg and want to keep working alongside it.',
    email: 'Email me',
    downloadCv: 'Download CV',
    facts: [
      ['Available', 'Now, up to 20 hours a week'],
      ['Where', 'Würzburg or remote'],
      ['Languages', 'English B2, Ukrainian native, German A1'],
    ],
    workTitle: 'Projects at work',
    ownTitle: 'My own projects',
    cards: {
      cashback: {
        h: 'Cashback platform for banks',
        p: 'Software that decides how much money you get back when you pay by card.',
        alt: 'Coins arranged in a circle, a picture from the product page',
      },
      bubbles: {
        h: 'Design with Bubbles',
        p: 'An app that turns a floor plan into a 3D scene in real time.',
        alt: 'Design with Bubbles cover',
      },
      autoplovykla: {
        h: 'Autoplovykla',
        p: 'A booking service for car washes in Lithuania.',
        alt: 'Autoplovykla cover',
      },
      taskey: {
        h: 'Taskey',
        p: 'A mobile app where coaches, therapists and teachers give their clients personal tasks.',
        alt: 'Taskey cover',
      },
      tagall: {
        h: 'TagAll',
        p: 'One library for films, books and games, with my ratings and suggestions of similar titles.',
        alt: 'TagAll library with film covers, ratings and status',
        note: 'Open source, with a live demo',
      },
      mytime: {
        h: 'MyTime',
        p: 'Money, food, training, plans and time in one app, so I can see how they affect each other.',
        alt: 'MyTime home screen: health, the day plan, tasks, mood and trackers',
        note: 'Private code',
      },
    },
    experienceTitle: 'Experience',
    jobs: [
      {
        h: '42flows.tech',
        long: '1 yr 2 mos',
        when: 'Apr 2025 – May 2026',
        p: [
          'Full-stack developer on a <b>cashback platform for banks</b>: payment processing, cashback rules and sign-in.',
          'I also built <b>AI tools</b> around the platform.',
        ],
      },
      {
        h: 'CGS Team',
        long: '1 yr 5 mos',
        when: 'Oct 2023 – Feb 2025',
        p: [
          'Full-stack developer on <b>three client products</b>. I mostly worked on the backend: subscriptions, search, permissions, booking and notifications.',
        ],
      },
    ],
    skillsTitle: 'Skills',
    educationTitle: 'Education',
    education: [
      {
        h: 'Mathematics, 1st semester',
        p: 'Julius-Maximilians-Universität Würzburg, freemover student in UkrMath',
        when: 'Since Oct 2026',
      },
      {
        h: 'System Analysis, 120 ECTS',
        p: 'Taras Shevchenko National University of Kyiv, no degree. Analysis, algebra, probability, databases and networks.',
        when: 'Sep 2021 – Nov 2023',
      },
    ],
  },
  cashback: {
    title: 'Cashback platform for banks – Oleksandr Tarasiuk',
    description:
      'How I worked on a cashback platform for banks: payments, refunds and reversals, cashback rules, sign-in, and the move from one module to separate services.',
    h1: 'Cashback platform for banks',
    say: 'You pay for something by card, and your bank gives part of the money back. I worked on the software that decides how much.',
    meta: 'Full-stack developer at 42flows.tech, Apr 2025 – May 2026',
    button: 'See the product page',
    alt: 'Coins arranged in a circle, a picture from the product page',
    steps: [
      ['A payment arrives', 'It carries the type of shop, the terminal and the currency.'],
      ['The rules are checked', 'Each bank sets its own: which payments earn cashback, and how much.'],
      ['Cashback is recorded', 'If the customer returns the goods, the refund has to be handled too.'],
    ],
    blocks: [
      {
        h: 'From one bank to many',
        p: [
          'When I joined, the module had been written for a single bank. The team was turning it into a platform that any bank could set up for itself. It was a small team, and for long stretches I was <b>one of its main developers</b>.',
          'We also moved the module out of a monolith and into separate services. They pass work to each other through Kafka, RabbitMQ and Bull.',
        ],
        nums: [['500+', 'transactions per second']],
      },
      {
        h: 'What I worked on',
        topics: [
          ['Payments, refunds and reversals', 'I reorganised this code so that each type of transaction has its own strategy. A new type can be added without touching the others.'],
          ['Cashback rules', 'I helped build the part where rules are configured, so adding a new rule takes less work.'],
          ['Sign-in for several banks', 'Every bank has its own users and access rights. I built this with Keycloak and LDAP.'],
          ['Three databases', 'The platform runs on PostgreSQL, Oracle and MS SQL. I wrote transactions and tuned slow queries on all three.'],
          ['Releases', 'I ran deployments on AWS with Dokploy, set up CI/CD and followed the logs in Kibana.'],
        ],
      },
      {
        h: 'AI tools around the platform',
        p: ['I also built <b>AI tools</b> for the platform, including MCP servers, which connect a chat assistant to a real system.'],
      },
      {
        h: 'Built with',
        tags: ['TypeScript', 'NestJS', 'Kafka', 'RabbitMQ', 'Bull', 'PostgreSQL', 'Oracle', 'MS SQL', 'Redis', 'Keycloak', 'LDAP', 'AWS', 'Docker'],
        note: 'Client names and internal details are left out on purpose.',
      },
    ],
  },
  cgs: {
    title: 'Three products at CGS Team – Oleksandr Tarasiuk',
    description:
      'Design with Bubbles, Autoplovykla and Taskey: three client products I worked on at CGS Team, mostly on the backend.',
    h1: 'Three products at CGS Team',
    say: 'CGS Team builds software for other companies. In a year and a half I worked on three quite different products, mostly on the backend.',
    meta: 'Full-stack developer, Oct 2023 – Feb 2025',
    jumpLabel: 'Products on this page',
    products: {
      bubbles: {
        h: 'Design with Bubbles',
        p: [
          'An app that turns a floor plan into a 3D scene in real time. It runs on phones and computers.',
          'I built <b>paid subscriptions</b> with Stripe, search, sign-in, and a project tree with nested folders. Access given to a folder also applies to everything inside it.',
        ],
      },
      autoplovykla: {
        h: 'Autoplovykla',
        p: [
          'A booking service for car washes in Lithuania. Drivers find one nearby and book a time, and car washes manage their bookings in a dashboard.',
          'I worked on <b>booking and scheduling</b>, including time zones, and on the text messages and push notifications around it.',
        ],
      },
      taskey: {
        h: 'Taskey',
        p: [
          'A mobile app where coaches, therapists and teachers give their clients personal tasks.',
          'I joined for about three months and worked on the <b>main API</b>, search and caching.',
        ],
      },
    },
    blocks: [
      {
        h: 'Two things I improved',
        nums: [
          ['–40%', 'database load, after I reworked caching in Redis'],
          ['+20%', 'search accuracy, after I tuned Elasticsearch'],
        ],
        note: 'Both figures are approximate.',
      },
    ],
  },
  tagall: {
    title: 'TagAll – Oleksandr Tarasiuk',
    description:
      'TagAll is my open-source library for films, series, books, manga and games. It finds similar titles with embeddings and pgvector.',
    h1: 'TagAll',
    say: 'One place for every film, series, book, manga and game I want to remember. I built it for myself and use it every day.',
    meta: 'Own project since 2023, open source',
    demo: 'Open the live demo',
    code: 'Source code',
    alt: 'TagAll home page with a list of films, their covers, ratings and status',
    caption: 'My own library in the app.',
    blocks: [
      {
        h: 'Why I built it',
        p: ['Films have one catalogue, books another, board games a third. I wanted <b>one library</b> where I can rate everything, add my own tags, sort it into a tier list, or pick something at random for the evening.'],
        fig: { img: 'tagallTiers', alt: 'TagAll tier list: rows of covers grouped by rating', cap: 'The tier list, sorted by my ratings.' },
      },
      {
        h: 'The project I learned on',
        p: [
          'I started TagAll in 2023, and it is the project that <b>taught me to program</b>. What you see now is the third version. The first two are private, and one of them ran on NestJS and GraphQL.',
          'Older versions read the pages of IMDb and similar sites to collect the details. The current one is a single Next.js app with tRPC and Prisma, and it asks the catalogues through their APIs.',
        ],
      },
      {
        h: 'How it finds similar titles',
        p: [
          'When I add a title, its description is turned into a list of 1,536 numbers, called an embedding. Titles with a similar meaning get similar numbers.',
          'To suggest something similar, the app looks for the <b>nearest neighbours</b>. PostgreSQL does this itself with the pgvector extension and an HNSW index. Free-text search works the same way: the query becomes a list of numbers too.',
        ],
      },
      {
        h: 'Eleven sources, one interface',
        p: ['Every catalogue has its own API and its own idea of what a “title” is. Each one sits behind an <b>adapter with the same interface</b>. If a source has no access key, it is switched off and search keeps working.'],
        pairs: [
          ['Films and series', 'TMDB, Fanart.tv'],
          ['Books and comics', 'Open Library, Hardcover'],
          ['Manga', 'AniList, MangaDex'],
          ['Visual novels', 'VNDB'],
          ['Video games', 'IGDB, RAWG, SteamGridDB'],
          ['Board games', 'BoardGameGeek'],
        ],
      },
      {
        h: 'Built with',
        tags: ['TypeScript', 'Next.js', 'React', 'tRPC', 'Prisma', 'PostgreSQL', 'pgvector', 'Redis', 'OpenAI API', 'Tailwind CSS', 'Vitest', 'Docker'],
      },
    ],
  },
  mytime: {
    title: 'MyTime – Oleksandr Tarasiuk',
    description:
      'MyTime is my personal app for money, food, training, habits, tasks and time in one place, with an MCP server for Claude.',
    h1: 'MyTime',
    say: 'Money, food, training, plans and time usually live in separate apps. I put them in one, so I can see how they affect each other.',
    meta: 'Own project since November 2026, private code',
    alt: 'MyTime home screen: sleep and activity, the day plan next to what really happened, tasks, notes, mood and trackers',
    caption: 'The home screen: my plan, what really happened, and everything that is still open. The data in all the pictures is made up.',
    features: [
      {
        img: 'mytimeInsights',
        h: 'What a week looked like',
        alt: 'Insights for one week: three observations and a timeline of seven days with coloured blocks for study, work, leisure, health, home and sleep',
        p: [
          'Every hour gets a colour, from sleep to work.',
          'The app also <b>compares the week with the one before</b> and points out what changed, for example more training or a habit that slipped.',
        ],
      },
      {
        img: 'mytimeDays',
        h: 'Everything side by side',
        alt: 'Table for seven days: habits, bedtime, mood, energy, meditation and training under each other',
        p: [
          'Habits, sleep, mood, energy and training stand under each other, day by day.',
          'This is the reason to keep it all in one place: <b>patterns across different parts of life</b> are hard to see when each has its own app.',
        ],
      },
      {
        img: 'mytimeFinance',
        h: 'Money',
        alt: 'Finance page: cash flow, capital, savings goals, spending by category and recurring payments',
        p: [
          'What came in, where it went, and how it compares with last month. Savings goals and subscriptions are there too.',
          'Bank accounts can be <b>connected directly</b>, so I do not have to type in every payment.',
        ],
      },
    ],
    restTitle: 'And the rest of the day',
    tiles: [
      { img: 'mytimeTraining', h: 'Training', p: 'Programmes, a workout mode, and progress in every exercise.', alt: 'Training page with sessions per week, a calendar and milestones' },
      { img: 'mytimeFood', h: 'Food and water', p: 'Meals with calories and nutrients, and water through the day.', alt: 'Food page with water per day and averages for calories and nutrients' },
      { img: 'mytimeTrackers', h: 'Habits and mood', p: 'Goals, limits and streaks. Some habits are counted from tracked time.', alt: 'Trackers page with mood, activities and habits over 30 days' },
      { img: 'mytimeTasks', h: 'Tasks', p: 'One-off and repeating, with a date, a priority and a time estimate.', alt: 'Task list with dates, priorities and categories' },
      { img: 'mytimeSchedules', h: 'Schedules', p: 'Lectures, courses and anything else that repeats every week.', alt: 'Week schedule with lectures, a language course and training' },
      { img: 'mytimeEvents', h: 'Events and people', p: 'What is coming up, and who I am going to see.', alt: 'Event calendar for December with upcoming events' },
    ],
    blocks: [
      {
        h: 'Where the data comes from',
        p: ['I write some of it down myself. The rest arrives on its own: <b>background collectors</b> bring in activity from my computer and phone, reviews from Anki, and sleep and steps from a fitness tracker.'],
      },
      {
        h: 'Claude works with it too',
        p: ['The app has its own <b>MCP server</b>. I can ask Claude how my month went, or have it add a task or log a meal. Every change it makes can be undone.'],
      },
      {
        h: 'Built with',
        tags: ['TypeScript', 'React', 'Vite', 'Fastify', 'SQLite', 'Drizzle', 'Zod', 'OAuth', 'MCP'],
        note: 'The code is private because the app holds personal data.',
      },
    ],
  },
};
