import type { Copy } from './types';

// Needs a check by a native speaker before it is published.
export const de: Copy = {
  lang: 'de',
  ui: {
    skip: 'Zum Inhalt springen',
    mainNav: 'Hauptnavigation',
    projects: 'Projekte',
    cv: 'Lebenslauf',
    otherLang: 'English',
    allProjects: 'Alle Projekte',
    next: 'Weiter:',
  },
  footer: {
    write: 'Schreiben Sie mir:',
    cv: 'Lebenslauf (PDF, Englisch)',
    hobbies: 'In meiner Freizeit spiele ich Gitarre, klettere und koche.',
    translation: 'Mein Deutsch ist noch auf dem Niveau A1. Diese Seite wurde mit Hilfe übersetzt.',
  },
  home: {
    title: 'Oleksandr Tarasiuk – Entwickler und Mathestudent in Würzburg',
    description:
      'Full-Stack-Entwickler (TypeScript, Node.js, NestJS, React) und Mathematikstudent in Würzburg sucht einen Werkstudenten- oder Teilzeitjob in der IT, bis zu 20 Stunden pro Woche.',
    h1: 'Entwickler und Mathestudent auf der Suche nach einem',
    h1Accent: 'Werkstudenten- oder Teilzeitjob in der IT',
    say: 'Fast drei Jahre lang habe ich als Full-Stack-Entwickler an Software für Banken und andere Unternehmen gearbeitet. Jetzt studiere ich Mathematik in Würzburg und möchte neben dem Studium weiterarbeiten.',
    email: 'E-Mail schreiben',
    downloadCv: 'Lebenslauf (Englisch)',
    facts: [
      ['Verfügbar', 'Ab sofort, bis zu 20 Stunden pro Woche'],
      ['Ort', 'Würzburg oder remote'],
      ['Sprachen', 'Englisch B2, Ukrainisch Muttersprache, Deutsch A1'],
    ],
    workTitle: 'Projekte im Beruf',
    ownTitle: 'Eigene Projekte',
    cards: {
      cashback: {
        h: 'Cashback-Plattform für Banken',
        p: 'Software, die entscheidet, wie viel Geld man bei Kartenzahlung zurückbekommt.',
        alt: 'Im Kreis angeordnete Münzen, ein Bild von der Produktseite',
      },
      bubbles: {
        h: 'Design with Bubbles',
        p: 'Eine App, die einen Grundriss in Echtzeit in eine 3D-Szene verwandelt.',
        alt: 'Titelbild von Design with Bubbles',
      },
      autoplovykla: {
        h: 'Autoplovykla',
        p: 'Ein Buchungsdienst für Autowaschanlagen in Litauen.',
        alt: 'Titelbild von Autoplovykla',
      },
      taskey: {
        h: 'Taskey',
        p: 'Eine mobile App, in der Coaches, Therapeuten und Lehrkräfte ihren Klienten persönliche Aufgaben geben.',
        alt: 'Titelbild von Taskey',
      },
      tagall: {
        h: 'TagAll',
        p: 'Eine Bibliothek für Filme, Bücher und Spiele, mit meinen Bewertungen und Vorschlägen für ähnliche Titel.',
        alt: 'TagAll-Bibliothek mit Filmcovern, Bewertungen und Status',
        note: 'Open Source, mit Live-Demo',
      },
      mytime: {
        h: 'MyTime',
        p: 'Geld, Essen, Training, Pläne und Zeit in einer App, damit ich sehe, wie sie sich gegenseitig beeinflussen.',
        alt: 'Startseite von MyTime: Gesundheit, Tagesplan, Aufgaben, Stimmung und Tracker',
        note: 'Code nicht öffentlich',
      },
    },
    experienceTitle: 'Berufserfahrung',
    jobs: [
      {
        h: '42flows.tech',
        long: '1 Jahr 2 Monate',
        when: 'Apr. 2025 – Mai 2026',
        p: [
          'Full-Stack-Entwickler an einer <b>Cashback-Plattform für Banken</b>: Zahlungsverarbeitung, Cashback-Regeln und Anmeldung.',
          'Außerdem habe ich <b>KI-Werkzeuge</b> rund um die Plattform gebaut.',
        ],
      },
      {
        h: 'CGS Team',
        long: '1 Jahr 5 Monate',
        when: 'Okt. 2023 – Feb. 2025',
        p: [
          'Full-Stack-Entwickler an <b>drei Kundenprodukten</b>, meist im Backend: Abonnements, Suche, Zugriffsrechte, Buchungen und Benachrichtigungen.',
        ],
      },
    ],
    skillsTitle: 'Kenntnisse',
    educationTitle: 'Studium',
    education: [
      {
        h: 'Mathematik, 1. Semester',
        p: 'Julius-Maximilians-Universität Würzburg, Freemover-Student im Programm UkrMath',
        when: 'Seit Okt. 2026',
      },
      {
        h: 'Systemanalyse, 120 ECTS',
        p: 'Nationale Taras-Schewtschenko-Universität Kyjiw, ohne Abschluss. Analysis, Algebra, Wahrscheinlichkeitstheorie, Datenbanken und Netzwerke.',
        when: 'Sept. 2021 – Nov. 2023',
      },
    ],
  },
  cashback: {
    title: 'Cashback-Plattform für Banken – Oleksandr Tarasiuk',
    description:
      'Meine Arbeit an einer Cashback-Plattform für Banken: Zahlungen, Erstattungen und Stornierungen, Cashback-Regeln, Anmeldung und der Umbau von einem Modul in einzelne Dienste.',
    h1: 'Cashback-Plattform für Banken',
    say: 'Man bezahlt mit Karte, und die Bank gibt einen Teil des Geldes zurück. Ich habe an der Software gearbeitet, die entscheidet, wie viel.',
    meta: 'Full-Stack-Entwickler bei 42flows.tech, Apr. 2025 – Mai 2026',
    button: 'Zur Produktseite',
    alt: 'Im Kreis angeordnete Münzen, ein Bild von der Produktseite',
    steps: [
      ['Eine Zahlung kommt an', 'Sie enthält die Art des Geschäfts, das Terminal und die Währung.'],
      ['Die Regeln werden geprüft', 'Jede Bank legt selbst fest, für welche Zahlungen es Cashback gibt und wie viel.'],
      ['Das Cashback wird gebucht', 'Gibt der Kunde die Ware zurück, muss auch die Erstattung verarbeitet werden.'],
    ],
    blocks: [
      {
        h: 'Von einer Bank zu vielen',
        p: [
          'Als ich dazukam, war das Modul für eine einzige Bank geschrieben. Das Team baute es zu einer Plattform um, die jede Bank selbst einrichten kann. Das Team war klein, und über längere Zeit war ich <b>einer der wichtigsten Entwickler</b>.',
          'Wir haben das Modul außerdem aus einem Monolithen herausgelöst und in einzelne Dienste aufgeteilt. Sie tauschen Aufgaben über Kafka, RabbitMQ und Bull aus.',
        ],
        nums: [['500+', 'Transaktionen pro Sekunde']],
      },
      {
        h: 'Woran ich gearbeitet habe',
        topics: [
          ['Zahlungen, Erstattungen und Stornierungen', 'Ich habe diesen Code so umgebaut, dass jede Art von Transaktion eine eigene Strategie hat. Neue Arten lassen sich ergänzen, ohne die anderen zu ändern.'],
          ['Cashback-Regeln', 'Ich habe an dem Teil mitgebaut, in dem Regeln konfiguriert werden. Eine neue Regel macht dadurch weniger Arbeit.'],
          ['Anmeldung für mehrere Banken', 'Jede Bank hat eigene Nutzer und Zugriffsrechte. Das habe ich mit Keycloak und LDAP umgesetzt.'],
          ['Drei Datenbanken', 'Die Plattform läuft mit PostgreSQL, Oracle und MS SQL. Ich habe für alle drei Transaktionen geschrieben und langsame Abfragen optimiert.'],
          ['Releases', 'Ich habe Deployments auf AWS mit Dokploy durchgeführt, CI/CD eingerichtet und die Logs in Kibana verfolgt.'],
        ],
      },
      {
        h: 'KI-Werkzeuge rund um die Plattform',
        p: ['Ich habe auch <b>KI-Werkzeuge</b> für die Plattform gebaut, darunter MCP-Server, die einen Chat-Assistenten mit einem echten System verbinden.'],
      },
      {
        h: 'Technologien',
        tags: ['TypeScript', 'NestJS', 'Kafka', 'RabbitMQ', 'Bull', 'PostgreSQL', 'Oracle', 'MS SQL', 'Redis', 'Keycloak', 'LDAP', 'AWS', 'Docker'],
        note: 'Kundennamen und interne Details fehlen hier mit Absicht.',
      },
    ],
  },
  cgs: {
    title: 'Drei Produkte bei CGS Team – Oleksandr Tarasiuk',
    description:
      'Design with Bubbles, Autoplovykla und Taskey: drei Kundenprodukte, an denen ich bei CGS Team gearbeitet habe, meist im Backend.',
    h1: 'Drei Produkte bei CGS Team',
    say: 'CGS Team entwickelt Software für andere Unternehmen. In anderthalb Jahren habe ich an drei recht unterschiedlichen Produkten gearbeitet, meist im Backend.',
    meta: 'Full-Stack-Entwickler, Okt. 2023 – Feb. 2025',
    jumpLabel: 'Produkte auf dieser Seite',
    products: {
      bubbles: {
        h: 'Design with Bubbles',
        p: [
          'Eine App, die einen Grundriss in Echtzeit in eine 3D-Szene verwandelt. Sie läuft auf Handys und Computern.',
          'Ich habe <b>kostenpflichtige Abonnements</b> mit Stripe, die Suche, die Anmeldung und einen Projektbaum mit verschachtelten Ordnern gebaut. Wer Zugriff auf einen Ordner bekommt, sieht auch alles darin.',
        ],
      },
      autoplovykla: {
        h: 'Autoplovykla',
        p: [
          'Ein Buchungsdienst für Autowaschanlagen in Litauen. Autofahrer finden eine Anlage in der Nähe und buchen einen Termin, die Betreiber verwalten ihre Buchungen in einem Dashboard.',
          'Ich habe an <b>Buchung und Terminplanung</b> gearbeitet, auch an den Zeitzonen, sowie an den SMS und Push-Benachrichtigungen.',
        ],
      },
      taskey: {
        h: 'Taskey',
        p: [
          'Eine mobile App, in der Coaches, Therapeuten und Lehrkräfte ihren Klienten persönliche Aufgaben geben.',
          'Ich war etwa drei Monate dabei und habe an der <b>zentralen API</b>, der Suche und dem Caching gearbeitet.',
        ],
      },
    },
    blocks: [
      {
        h: 'Zwei Verbesserungen',
        nums: [
          ['–40 %', 'Datenbanklast, nachdem ich das Caching in Redis überarbeitet habe'],
          ['+20 %', 'Suchgenauigkeit, nachdem ich Elasticsearch angepasst habe'],
        ],
        note: 'Beide Werte sind ungefähr.',
      },
    ],
  },
  tagall: {
    title: 'TagAll – Oleksandr Tarasiuk',
    description:
      'TagAll ist meine Open-Source-Bibliothek für Filme, Serien, Bücher, Mangas und Spiele. Ähnliche Titel findet sie mit Embeddings und pgvector.',
    h1: 'TagAll',
    say: 'Ein Ort für alle Filme, Serien, Bücher, Mangas und Spiele, die ich mir merken will. Ich habe die App für mich gebaut und nutze sie jeden Tag.',
    meta: 'Eigenes Projekt seit 2023, Open Source',
    demo: 'Live-Demo öffnen',
    code: 'Quellcode',
    alt: 'Startseite von TagAll mit einer Filmliste, Covern, Bewertungen und Status',
    caption: 'Meine eigene Bibliothek in der App.',
    blocks: [
      {
        h: 'Warum ich es gebaut habe',
        p: ['Für Filme gibt es einen Katalog, für Bücher einen anderen, für Brettspiele einen dritten. Ich wollte <b>eine einzige Bibliothek</b>, in der ich alles bewerten, eigene Tags vergeben, eine Tier-Liste erstellen oder für den Abend etwas zufällig auswählen kann.'],
        fig: { img: 'tagallTiers', alt: 'Tier-Liste in TagAll: Cover in Reihen, nach Bewertung geordnet', cap: 'Die Tier-Liste, geordnet nach meinen Bewertungen.' },
      },
      {
        h: 'Das Projekt, an dem ich gelernt habe',
        p: [
          'Mit TagAll habe ich 2023 angefangen, und an diesem Projekt habe ich <b>programmieren gelernt</b>. Heute ist es die dritte Version. Die ersten beiden sind nicht öffentlich, eine davon lief mit NestJS und GraphQL.',
          'Ältere Versionen haben die Seiten von IMDb und ähnlichen Websites ausgelesen, um die Angaben zu sammeln. Die aktuelle ist eine einzige Next.js-App mit tRPC und Prisma und fragt die Kataloge über deren APIs ab.',
        ],
      },
      {
        h: 'Wie es ähnliche Titel findet',
        p: [
          'Wenn ich einen Titel hinzufüge, wird seine Beschreibung in eine Liste von 1.536 Zahlen umgewandelt, ein sogenanntes Embedding. Titel mit ähnlicher Bedeutung bekommen ähnliche Zahlen.',
          'Für Vorschläge sucht die App die <b>nächsten Nachbarn</b>. Das erledigt PostgreSQL selbst, mit der Erweiterung pgvector und einem HNSW-Index. Die Freitextsuche funktioniert genauso: Auch die Anfrage wird zu einer Liste von Zahlen.',
        ],
      },
      {
        h: 'Elf Quellen, eine Schnittstelle',
        p: ['Jeder Katalog hat eine eigene API und eine eigene Vorstellung davon, was ein „Titel“ ist. Hinter jedem steht ein <b>Adapter mit derselben Schnittstelle</b>. Fehlt für eine Quelle der Zugangsschlüssel, wird sie abgeschaltet, und die Suche läuft weiter.'],
        pairs: [
          ['Filme und Serien', 'TMDB, Fanart.tv'],
          ['Bücher und Comics', 'Open Library, Hardcover'],
          ['Mangas', 'AniList, MangaDex'],
          ['Visual Novels', 'VNDB'],
          ['Videospiele', 'IGDB, RAWG, SteamGridDB'],
          ['Brettspiele', 'BoardGameGeek'],
        ],
      },
      {
        h: 'Technologien',
        tags: ['TypeScript', 'Next.js', 'React', 'tRPC', 'Prisma', 'PostgreSQL', 'pgvector', 'Redis', 'OpenAI API', 'Tailwind CSS', 'Vitest', 'Docker'],
      },
    ],
  },
  mytime: {
    title: 'MyTime – Oleksandr Tarasiuk',
    description:
      'MyTime ist meine persönliche App für Geld, Essen, Training, Gewohnheiten, Aufgaben und Zeit an einem Ort, mit einem MCP-Server für Claude.',
    h1: 'MyTime',
    say: 'Geld, Essen, Training, Pläne und Zeit stecken meist in getrennten Apps. Ich habe sie in einer zusammengeführt, damit ich sehe, wie sie sich gegenseitig beeinflussen.',
    meta: 'Eigenes Projekt seit November 2026, Code nicht öffentlich',
    alt: 'Startseite von MyTime: Schlaf und Aktivität, der Tagesplan neben dem tatsächlichen Ablauf, Aufgaben, Notizen, Stimmung und Tracker',
    caption: 'Die Startseite: mein Plan, was wirklich passiert ist und was noch offen ist. Die Daten auf allen Bildern sind erfunden.',
    features: [
      {
        img: 'mytimeInsights',
        h: 'Wie eine Woche aussah',
        alt: 'Auswertung einer Woche: drei Beobachtungen und eine Zeitleiste mit farbigen Blöcken für Studium, Arbeit, Freizeit, Gesundheit, Haushalt und Schlaf',
        p: [
          'Jede Stunde bekommt eine Farbe, vom Schlaf bis zur Arbeit.',
          'Die App <b>vergleicht die Woche auch mit der vorherigen</b> und zeigt, was sich geändert hat, zum Beispiel mehr Training oder eine vernachlässigte Gewohnheit.',
        ],
      },
      {
        img: 'mytimeDays',
        h: 'Alles nebeneinander',
        alt: 'Tabelle für sieben Tage: Gewohnheiten, Schlafenszeit, Stimmung, Energie, Meditation und Training untereinander',
        p: [
          'Gewohnheiten, Schlaf, Stimmung, Energie und Training stehen Tag für Tag untereinander.',
          'Genau deshalb ist alles an einem Ort: <b>Zusammenhänge zwischen verschiedenen Lebensbereichen</b> sieht man kaum, wenn jeder seine eigene App hat.',
        ],
      },
      {
        img: 'mytimeFinance',
        h: 'Geld',
        alt: 'Finanzseite: Einnahmen und Ausgaben, Vermögen, Sparziele, Ausgaben nach Kategorie und wiederkehrende Zahlungen',
        p: [
          'Was hereinkam, wohin es ging und wie es im Vergleich zum Vormonat aussieht. Sparziele und Abos sind auch dabei.',
          'Bankkonten lassen sich <b>direkt verbinden</b>, sodass ich nicht jede Zahlung eintippen muss.',
        ],
      },
    ],
    restTitle: 'Und der Rest des Tages',
    tiles: [
      { img: 'mytimeTraining', h: 'Training', p: 'Programme, ein Trainingsmodus und der Fortschritt bei jeder Übung.', alt: 'Trainingsseite mit Einheiten pro Woche, Kalender und Bestleistungen' },
      { img: 'mytimeFood', h: 'Essen und Wasser', p: 'Mahlzeiten mit Kalorien und Nährwerten, dazu Wasser über den Tag.', alt: 'Ernährungsseite mit Wasser pro Tag und Durchschnittswerten für Kalorien und Nährstoffe' },
      { img: 'mytimeTrackers', h: 'Gewohnheiten und Stimmung', p: 'Ziele, Grenzen und Serien. Manche Gewohnheiten werden aus der erfassten Zeit berechnet.', alt: 'Tracker-Seite mit Stimmung, Aktivitäten und Gewohnheiten über 30 Tage' },
      { img: 'mytimeTasks', h: 'Aufgaben', p: 'Einmalig oder wiederkehrend, mit Datum, Priorität und geschätzter Dauer.', alt: 'Aufgabenliste mit Datum, Priorität und Kategorie' },
      { img: 'mytimeSchedules', h: 'Stundenpläne', p: 'Vorlesungen, Kurse und alles andere, was sich jede Woche wiederholt.', alt: 'Wochenplan mit Vorlesungen, Sprachkurs und Training' },
      { img: 'mytimeEvents', h: 'Termine und Menschen', p: 'Was ansteht und wen ich treffe.', alt: 'Kalender für Dezember mit kommenden Terminen' },
    ],
    blocks: [
      {
        h: 'Woher die Daten kommen',
        p: ['Einen Teil trage ich selbst ein. Der Rest kommt von allein: <b>Hintergrunddienste</b> sammeln Aktivitäten von Computer und Handy, Wiederholungen aus Anki sowie Schlaf und Schritte von einem Fitnesstracker.'],
      },
      {
        h: 'Auch Claude arbeitet damit',
        p: ['Die App hat einen eigenen <b>MCP-Server</b>. Ich kann Claude fragen, wie mein Monat war, oder eine Aufgabe oder Mahlzeit eintragen lassen. Jede Änderung lässt sich rückgängig machen.'],
      },
      {
        h: 'Technologien',
        tags: ['TypeScript', 'React', 'Vite', 'Fastify', 'SQLite', 'Drizzle', 'Zod', 'OAuth', 'MCP'],
        note: 'Der Code ist nicht öffentlich, weil die App persönliche Daten enthält.',
      },
    ],
  },
};
