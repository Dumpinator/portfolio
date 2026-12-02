export type Language = "en" | "fr";

type PortfolioCopy = {
  profile: string;
  skills: string;
  role: string;
  positioning: string;
  documentTitle: string;
  description: string;
  languageAction: string;
  copyEmail: string;
  emailCopied: string;
  closeProject: string;
  viewProject: string;
  statLabels: [string, string, string];
  bio: string[];
  skillGroups: { title: string; lines: string[] }[];
};

export const portfolioCopy: Record<Language, PortfolioCopy> = {
  en: {
    profile: "Profile",
    skills: "Skills",
    role: "Fullstack Engineer",
    positioning: "Product-minded · AI-augmented",
    documentTitle: "Jonathan de BOISVILLIERS | Fullstack Engineer",
    description: "Jonathan de BOISVILLIERS, product-minded full-stack engineer working with TypeScript, React and Node.js, with a background in UX/UI design.",
    languageAction: "Switch to French",
    copyEmail: "Copy email address",
    emailCopied: "Copied!",
    closeProject: "Close project",
    viewProject: "View project",
    statLabels: ["Years of experience", "Projects", "Years with AI"],
    bio: [
      "I'm a product-minded full-stack engineer with 5+ years of experience building web applications with TypeScript, React and Node.js.",
      "With a background in UX/UI design, I care as much about what I build as how I build it: understanding user needs, simplifying complex workflows and reducing friction.",
      "My experience combines enterprise software engineering with the autonomy and ownership of building SaaS products from scratch.",
      "For over a year, I've integrated AI agents into my daily engineering workflow, accelerating development while maintaining technical ownership, architectural consistency, security and code quality.",
      "I enjoy building useful products, iterating quickly and making technical decisions that hold up over time.",
    ],
    skillGroups: [
      { title: "Frontend", lines: ["TypeScript · React", "Tailwind · Radix UI"] },
      { title: "Backend", lines: ["Node.js · Express · Hono", "REST · GraphQL"] },
      { title: "Databases", lines: ["PostgreSQL · SQLite", "MongoDB · Redis"] },
      { title: "AI Engineering", lines: ["Context Engineering", "Agentic Workflows", "Code Review · Testing"] },
      { title: "Product", lines: ["UX/UI · User Flows", "Product Thinking", "Rapid Iteration"] },
      { title: "Software Engineering", lines: ["Modular Architecture", "Security · CI/CD", "SaaS Architecture"] },
    ],
  },
  fr: {
    profile: "Profil",
    skills: "Compétences",
    role: "Ingénieur full-stack",
    positioning: "Approche produit · Développement avec l’IA",
    documentTitle: "Jonathan de BOISVILLIERS | Ingénieur full-stack",
    description: "Jonathan de BOISVILLIERS, ingénieur full-stack avec une approche produit et un parcours en UX/UI design. TypeScript, React et Node.js.",
    languageAction: "Passer en anglais",
    copyEmail: "Copier l’adresse e-mail",
    emailCopied: "Adresse copiée !",
    closeProject: "Fermer la fiche projet",
    viewProject: "Voir le projet",
    statLabels: ["Années d’expérience", "Projets", "Années avec l’IA"],
    bio: [
      "Ingénieur logiciel full-stack, je développe et mets en production des applications métier depuis plus de cinq ans, principalement avec TypeScript, React et Node.js.",
      "Pour Amundi, j’ai piloté le développement frontend d’un parcours de vente et de son tableau de bord, et mis en place les flux de données GraphQL. Pour BNP Paribas, j’ai développé un outil d’exploration de graphes interactifs utilisé par les analystes et introduit TypeScript lors de la migration de l’application vers Vite.",
      "Chez Sogeti, j’ai développé une chaîne de collecte de données en Node.js et assuré le déploiement et la maintenance d’un outil interne via Azure DevOps.",
      "J’ai également conçu, développé et déployé seul Curcuma, un SaaS de recrutement. Mon passé de designer UX/UI m’a aidé à penser le parcours du recruteur dans son ensemble, de la consultation d’un profil à sa mise en relation avec une offre. J’ai développé l’interface, l’API REST et l’algorithme qui réalise ce rapprochement.",
      "Pour que les applications puissent grandir et évoluer, je m’appuie sur une architecture modulaire, des tests automatisés et des déploiements reproductibles. J’utilise les agents IA pour explorer des pistes et accélérer l’implémentation, avec les mêmes exigences de revue de code et de sécurité que pour le reste du développement.",
    ],
    skillGroups: [
      { title: "Frontend", lines: ["TypeScript · React", "Tailwind · Radix UI"] },
      { title: "Backend", lines: ["Node.js · Express · Hono", "REST · GraphQL"] },
      { title: "Bases de données", lines: ["PostgreSQL · SQLite", "MongoDB · Redis"] },
      { title: "Ingénierie IA", lines: ["Gestion du contexte", "Flux de travail avec des agents", "Revue de code · Tests"] },
      { title: "Produit", lines: ["UX/UI · Parcours utilisateurs", "Réflexion produit", "Itération rapide"] },
      { title: "Génie logiciel", lines: ["Architecture modulaire", "Sécurité · CI/CD", "Architecture SaaS"] },
    ],
  },
};

type ProjectCopy = {
  date: string;
  duration: string;
  info: string;
  highlights: string[];
  details?: string;
};

type ProjectIdentity = {
  id: number;
  title: string[];
  company: string;
  stack: string[];
  link?: string;
  image?: string;
};

export type Project = ProjectIdentity & ProjectCopy;

export const projectEntries: (ProjectIdentity & { copy: Record<Language, ProjectCopy> })[] = [
  {
    id: 1,
    title: ["Curcuma"],
    company: "Startup",
    stack: ["React", "TypeScript", "Bun", "SQLite", "Tailwind", "Nginx"],
    link: "https://beta.curcuma.ovh/",
    copy: {
      en: {
        date: "Jul 2025 – Dec 2025",
        duration: "6 months",
        info: "Centralizes your talent, optimizes your matching, and accelerates your placements.",
        highlights: [
          "Designed and built the full product from scratch, solo",
          "Built a REST API with Bun + Hono and a SQLite database",
          "Deployed on a VPS with Nginx, SSL and automated backups",
          "Implemented matching algorithm between candidates and job offers",
        ],
      },
      fr: {
        date: "Juil. 2025 – déc. 2025",
        duration: "6 mois",
        info: "Centralise les profils, facilite leur mise en relation avec les offres et accélère les placements.",
        highlights: [
          "Conçu et développé l’ensemble du produit en solo, à partir de zéro",
          "Créé une API REST avec Bun et Hono, et une base SQLite",
          "Déployé le produit sur un VPS avec Nginx, SSL et des sauvegardes automatisées",
          "Implémenté un algorithme de mise en relation entre candidats et offres",
        ],
      },
    },
  },
  {
    id: 2,
    title: ["FASST"],
    company: "Capgemini",
    stack: ["React", "Node", "GraphQL", "Ramda", "Tailwind", "Radix-UI", "GitLab"],
    link: "https://fasst.io/",
    copy: {
      en: {
        date: "Oct 2024 – Mar 2025",
        duration: "6 months",
        info: "Sales path and Dashboard for AMUNDI distributors",
        highlights: [
          "Lead frontend development for a major financial client (AMUNDI)",
          "Built complex GraphQL data flows with Ramda for functional transformations",
          "Focused on accessibility and performance optimizations with Radix-UI and custom hooks",
          "Building a sales path and dashboard used by distributors",
        ],
      },
      fr: {
        date: "Oct. 2024 – mars 2025",
        duration: "6 mois",
        info: "Parcours de vente et tableau de bord pour les distributeurs d’Amundi.",
        highlights: [
          "Piloté le développement frontend pour Amundi, client du secteur financier",
          "Construit des flux GraphQL complexes avec Ramda pour transformer les données",
          "Travaillé sur l’accessibilité et les performances avec Radix UI et des hooks dédiés",
          "Développé un parcours de vente et un tableau de bord utilisés par les distributeurs",
        ],
      },
    },
  },
  {
    id: 3,
    title: ["PATHFINDER"],
    company: "BNP Paribas",
    stack: ["React", "React Router", "D3.JS", "TypeScript", "Vite", "Zustand", "GitLab"],
    copy: {
      en: {
        date: "Jun – Nov 2024",
        duration: "6 months",
        info: "Graph Visualization Tool for BNP Paribas",
        highlights: [
          "Built an interactive graph visualization tool used by BNP Paribas analysts",
          "Integrated D3.js for dynamic force-directed graph rendering",
          "Managed complex client-side state with Zustand",
          "Migrated the project from CRA to Vite + React v19, added TypeScript and good development practices",
        ],
      },
      fr: {
        date: "Juin – nov. 2024",
        duration: "6 mois",
        info: "Outil de visualisation de graphes pour BNP Paribas.",
        highlights: [
          "Développé un outil de visualisation interactive de graphes utilisé par les analystes de BNP Paribas",
          "Intégré D3.js pour afficher des graphes dynamiques à disposition par forces",
          "Géré un état client complexe avec Zustand",
          "Migré le projet de CRA vers Vite et React 19, et introduit TypeScript",
        ],
      },
    },
  },
  {
    id: 4,
    title: ["LOAD AO"],
    company: "Sogeti",
    stack: ["React", "TypeScript", "MUI", "TanStack", "Puppeteer", "Node", "AzureDevOps"],
    copy: {
      en: {
        date: "Oct 2023 – Feb 2025",
        duration: "1 year and 5 months",
        info: "Tool Managment for Sogeti",
        highlights: [
          "Built an internal tool to mesure and optimize the time spent by consultants on AO (Appel d'Offres) processes",
          "Developed a Node.js scraping pipeline with Puppeteer",
          "Integrated TanStack Query for server state management",
          "Deployed and maintained via Azure DevOps CI/CD pipeline",
        ],
      },
      fr: {
        date: "Oct. 2023 – févr. 2025",
        duration: "1 an et 5 mois",
        info: "Outil interne de suivi des appels d’offres chez Sogeti.",
        highlights: [
          "Développé un outil interne pour mesurer et optimiser le temps consacré par les consultants aux appels d’offres",
          "Créé une chaîne de collecte de données avec Node.js et Puppeteer",
          "Intégré TanStack Query pour la gestion des données serveur",
          "Déployé et maintenu l’outil avec Azure DevOps CI/CD",
        ],
      },
    },
  },
  {
    id: 5,
    title: ["ABLA"],
    company: "Startup",
    stack: ["React", "React-DnD", "Chart.JS", "Chakra-UI", "GitHub"],
    copy: {
      en: {
        date: "Mar 2023 – Dec 2024",
        duration: "1 year and 10 months",
        info: "AI transcription for UX Repository",
        highlights: [
          "Built a UX research repository with AI-powered transcription",
          "Implemented drag-and-drop interview organization with React-DnD",
          "Created data visualization dashboards with Chart.js",
          "Integrated a third-party AI transcription API and structured the output",
          "Migrated the codebase to Vite and added TypeScript for better maintainability",
        ],
      },
      fr: {
        date: "Mars 2023 – déc. 2024",
        duration: "1 an et 10 mois",
        info: "Répertoire de recherche UX avec transcription par IA.",
        highlights: [
          "Développé un répertoire de recherche UX intégrant la transcription par IA",
          "Permis de réorganiser les entretiens par glisser-déposer avec React DnD",
          "Créé des tableaux de bord de visualisation avec Chart.js",
          "Intégré une API de transcription et structuré les résultats",
          "Migré le code vers Vite et ajouté TypeScript pour faciliter la maintenance",
        ],
      },
    },
  },
];
