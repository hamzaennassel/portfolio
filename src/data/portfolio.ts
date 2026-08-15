// Toutes les informations ci-dessous proviennent du CV d'Ennassel Hamza
// et de son ancien portfolio (ennasselhamza.web.app). Aucune information
// n'est inventée — seules la mise en forme et la rédaction ont été adaptées.

export const profile = {
  name: 'Ennassel Hamza',
  title: 'Ingénieur Logiciel Full Stack',
  tagline: 'Spring Boot & React.js',
  location: 'Casablanca, Maroc',
  email: 'hamzaennassel@gmail.com',
  phone: '+212 6 29 60 77 17',
  summary:
    "Développeur Full Stack motivé en développement web, habitué à travailler sur des projets réels. Je souhaite continuer à évoluer et renforcer mes compétences au sein d'un environnement dynamique.",
  links: {
    github: 'https://github.com/ennasselhamza',
    linkedin: 'https://linkedin.com/in/hamza-ennassel',
    cv: '/CV-Ennassel-Hamza.pdf',
  },
}

export const stats = [
  { label: "Expérience professionnelle", value: '1+ an' },
  { label: 'Projets Full Stack réalisés', value: '3+' },
  { label: 'Certification IBM', value: 'React' },
]

export const softSkills = ['Ponctuel', 'Organisé', "Esprit d'équipe"]

export const languages = [
  { name: 'Arabe', level: 'Maternelle' },
  { name: 'Français', level: 'Avancé' },
  { name: 'Anglais', level: 'Intermédiaire' },
]

export type Experience = {
  role: string
  company: string
  period: string
  summary?: string
  bullets: string[]
  stack: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Développeur Full Stack Junior',
    company: 'Adria Business & Technology',
    period: 'Juillet 2025 — Présent',
    bullets: [
      "Participation au développement et à la maintenance d'applications métiers destinées au secteur bancaire.",
      'Développement de nouvelles fonctionnalités backend et frontend.',
      "Intégration des applications et participation aux phases de déploiement dans les environnements clients.",
      "Correction d'anomalies, optimisation des performances et amélioration continue.",
      'Travail en collaboration avec les équipes techniques et fonctionnelles.',
    ],
    stack: ['Spring Boot', 'React JS', 'Microservices', 'Oracle', 'Bitbucket', 'Jira', 'Keycloak'],
  },
  {
    role: 'Stage PFE',
    company: 'Adria Business & Technology',
    period: 'Février 2025 — Juin 2025',
    summary:
      'Conception et implémentation de solutions de reporting centralisé, intégrant des fonctionnalités de supervision et de sécurisation.',
    bullets: [
      'Génération automatique de rapports (PDF, Excel, CSV) à partir des transactions de signature et de cachetage électroniques.',
      "Intégration d'un système de notification par email aux personnes concernées.",
      'Rédaction de tests unitaires des services développés.',
      "Mise en place de la sécurité d'accès via Keycloak pour une gestion des rôles et des permissions.",
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Bitbucket', 'Vault', 'Keycloak'],
  },
]

export type SkillCategory = {
  title: string
  icon: 'code' | 'server' | 'database' | 'wrench' | 'workflow'
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: 'code',
    items: ['React.js', 'Angular', 'JavaScript', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: [
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Architecture microservices event-driven',
      'Java',
      'PHP',
      'Python',
      'C',
    ],
  },
  {
    title: 'Bases de données',
    icon: 'database',
    items: ['SQL', 'PL/SQL', 'NoSQL'],
  },
  {
    title: 'Outils',
    icon: 'wrench',
    items: ['Bitbucket', 'Jira', 'Vault', 'Keycloak', 'Git'],
  },
  {
    title: 'Méthodes & conception',
    icon: 'workflow',
    items: ['Merise', 'UML', 'Scrum'],
  },
]

export type Project = {
  title: string
  description: string
  stack: string[]
}

export const projects: Project[] = [
  {
    title: 'Plateforme de conférences internationales',
    description:
      'Application web dynamique pour organiser des conférences internationales sur les tendances émergentes : gestion des sessions, des intervenants et des participants.',
    stack: ['React.js', 'Spring Boot', 'MySQL'],
  },
  {
    title: 'Marketplace e-commerce multi-vendeurs',
    description:
      "Application web e-commerce dynamique multi-vendeurs pour la gestion de la vente de vêtements, avec espaces vendeurs et gestion du catalogue.",
    stack: ['Node.js', 'Express.js', 'React.js', 'MongoDB'],
  },
  {
    title: 'Gestion de finances personnelles',
    description:
      "Application web pour la gestion des finances personnelles, permettant aux utilisateurs de suivre leurs dépenses et d'optimiser leur budget.",
    stack: ['Angular', 'Spring Boot', 'PostgreSQL'],
  },
]

export type Education = {
  degree: string
  school: string
  period: string
}

export const education: Education[] = [
  {
    degree: "Cycle d'Ingénieur — Ingénierie en Réseaux et Systèmes d'Information",
    school: 'Faculté des Sciences et Techniques, Marrakech',
    period: '2022 — 2025',
  },
  {
    degree: 'DEUST — Mathématiques, Informatique, Physique',
    school: 'Faculté des Sciences et Techniques, Settat',
    period: '2020 — 2022',
  },
]

export type Certification = {
  title: string
  issuer: string
  date: string
}

export const certifications: Certification[] = [
  {
    title: "Certificat en développement d'applications front-end avec React",
    issuer: 'IBM',
    date: '2 novembre 2023',
  },
]

export const navLinks = [
  { href: '#about', label: 'À propos' },
  { href: '#experience', label: 'Expérience' },
  { href: '#skills', label: 'Compétences' },
  { href: '#projects', label: 'Projets' },
  { href: '#education', label: 'Formation' },
  { href: '#contact', label: 'Contact' },
]
