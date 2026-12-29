# Site content, English (first round)

**Superseded:** the current copy is in `b2/*.html`.

Source of facts: `src/config/site.ts` and the TagAll README. Nothing here comes from anywhere else.
Mockups may shorten a sentence to fit a layout, but they may not add a fact.

---

## Home

**Name:** Oleksandr Tarasiuk

**Lead:** I’m a backend-focused full-stack developer in Würzburg, looking for a Werkstudent or part-time role.

**Proof:** I have built production systems in Node.js and NestJS for more than two and a half years. Most recently I led the move of a banking cashback module from a monolith to microservices. It processes more than 500 transactions per second.

**Actions:** Email · CV (PDF) · GitHub · LinkedIn · Telegram

### Projects

1. **Cashback platform** (42flows.tech, about a year)
   Cashback for banks and fintechs, calculated from card transactions. I led the backend move from a monolith to microservices. 500+ transactions per second.
2. **TagAll** (own project, open source)
   One library for films, books and games. It collects metadata from 11 external sources and finds similar titles with text embeddings and pgvector.
3. **Client products at CGS Team** (Oct 2023 – Feb 2025)
   Three products: 3D interior design, car wash booking and a task app for coaches. Billing, search, access control and caching.

### Experience

- **42flows.tech**, Full-stack Developer, Apr 2025 – May 2026.
  Microservices, message brokers, multi-tenant sign-in, and SQL on PostgreSQL, Oracle and MsSQL for a banking cashback module.
- **CGS Team**, Full-stack Developer, Oct 2023 – Feb 2025.
  Backend work on three client products: Stripe subscriptions, Elasticsearch, AWS Cognito, Redis.

Works with daily: TypeScript, Node.js, NestJS, PostgreSQL, Redis, Kafka, RabbitMQ, Docker.

### Mathematics and data

- **Julius-Maximilians-Universität Würzburg**, since Oct 2026.
  Mathematics, 1st semester; freemover student in UkrMath.
- **Taras Shevchenko National University of Kyiv**, Sep 2021 – Nov 2023.
  Computer Science, System Analysis. 120 ECTS completed, no degree.
  Courses included Mathematical Analysis, Algebra and Geometry, Discrete Mathematics, Differential Equations, Probabilistic Foundations in IT, Theory of Computation and Database Design.

In my projects the data side is mostly SQL: transactions and query tuning on production databases. TagAll adds vector search.

### Languages

Ukrainian (native), English B2 (TOEFL iBT 90/120), German A1 (learning).

### Outside work

Guitar, climbing, cooking.

---

## Project: Cashback platform

**Title:** Moving a banking cashback module from a monolith to microservices

**Facts:** 42flows.tech · Full-stack Developer, led the backend architecture · about a year · [product page](https://42flows.tech/rewards-platform/)

**Summary:** A cashback platform for banks and fintechs. I led the migration of its cashback module to microservices. It processes more than 500 transactions per second.

**Problem.** Banks and fintechs use the platform to work out cashback on card payments. Every transaction is evaluated by its merchant category code (MCC) and terminal ID, in several currencies. The cashback module was part of a monolith. The goal was to make it easier to scale and to maintain.

**Solution.** We split the module into microservices. They communicate through Kafka, RabbitMQ and Bull. Keycloak and LDAP handle authentication and authorization for multiple banking clients. The data lives in PostgreSQL, Oracle and MsSQL, so the services have to work with all three.

**My part.**
- Led the migration from the monolith to microservices.
- Integrated Kafka, RabbitMQ and Bull for communication between services.
- Implemented authentication and authorization with Keycloak and LDAP.
- Wrote complex SQL transactions and optimized queries on PostgreSQL, Oracle and MsSQL in production.
- Managed deployments with Dokploy on AWS, set up CI/CD pipelines and monitored logs in Kibana.

**Result.** The module runs as microservices and processes more than 500 transactions per second. It is easier to scale and to maintain than the monolith was.

**Note.** This page leaves out client names, internal diagrams and data.

**Stack:** NestJS, TypeScript, Kafka, RabbitMQ, Bull, PostgreSQL, Oracle, MsSQL, Redis, Keycloak, LDAP, AWS, Docker

---

## Project: TagAll

**Title:** One library for everything I watch, read and play

**Facts:** Own project · MIT license · [live demo](https://tagall.inanitionnn.space/) (read-only) · [source code](https://github.com/oltarasiuk/tagall)

**Summary:** TagAll keeps films, series, books, manga, comics, visual novels, video games and board games in one place. It pulls metadata and covers from external catalogues and recommends similar titles.

**Problem.** Each kind of media has its own catalogue, with its own API and data format. I wanted one library where I can rate, tag, sort and search all of them.

**Eleven sources, one interface.** Every catalogue is an adapter that implements the same interface and is reached through a registry. If a source has no credentials, it is switched off and search keeps working. Requests are rate limited per source. Results are deduplicated and ranked.
Sources: TMDB, AniList, Open Library, Hardcover, VNDB, IGDB, RAWG, BoardGameGeek, Fanart.tv, MangaDex, SteamGridDB.

**Finding similar titles.**
1. When I add a title, its description and other metadata go to OpenAI `text-embedding-3-small`. This runs in the background, so adding a title does not wait for it.
2. The 1536-dimensional vector is stored next to the item in PostgreSQL with pgvector and indexed with HNSW.
3. "Similar titles" is a nearest-neighbour query by L2 distance. Free-text search embeds the query and uses the same index.

**Limits.** The app is built for one user: sign-in is limited to an allowlist. The public demo is a read-only view of my own library.

**Stack:** TypeScript, Next.js, React, tRPC, Prisma, PostgreSQL with pgvector, Redis, OpenAI API, Cloudinary, Tailwind CSS, Vitest, Docker

---

## Project: CGS Team

**Title:** Three client products at CGS Team

**Facts:** Full-stack Developer · Oct 2023 – Feb 2025 · [cgsteam.io](https://cgsteam.io)

**Summary:** At CGS Team I worked on the backend of three products: a 3D interior design platform, a car wash booking service and a task app for coaches.

**Design with Bubbles: 3D interior design** (about a year)
The platform turns floor plans into real-time 3D scenes and runs on iOS, Android, Windows and Mac. I worked on the backend API: Stripe billing, sign-in with AWS Cognito, Elasticsearch search, and a project tree with nested folders, node copying and cascading permissions.

**Autoplovykla: car wash booking** (about a year)
A booking platform for Lithuania. Users find a car wash nearby, book a time and earn loyalty points. Partners get a management dashboard. I worked on booking and scheduling logic with time zones, SMS through Twilio, push notifications through Firebase and caching in Redis. [autoplovykla.lt](https://autoplovykla.lt/)

**Taskey: tasks for clients of coaches, therapists and educators** (about 3 months)
A mobile platform for assigning personal tasks and content to clients. I worked on the core API in NestJS and PostgreSQL, search in Elasticsearch and caching in Redis. [taskey.io](https://www.taskey.io/)

**Results across this work**
- Search result accuracy improved by about 20% after relevance tuning in Elasticsearch.
- Database load fell by about 40% after changes to Redis caching.

**Stack:** NestJS, TypeScript, PostgreSQL, MongoDB, Redis, Elasticsearch, Stripe, AWS Cognito, Twilio, Firebase, Docker
