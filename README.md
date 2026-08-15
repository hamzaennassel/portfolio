# Portfolio — Ennassel Hamza

Portfolio personnel d'Ennassel Hamza, Ingénieur Logiciel Full Stack (Spring Boot & React.js).

## Stack technique

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) — build tool
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Framer Motion](https://www.framer.com/motion/) — animations

## Développement

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/       # Sections du portfolio (Hero, About, Experience, Skills, Projects, Education, Contact)
  components/ui/     # Composants réutilisables (Section, Reveal, Chip, icônes)
  data/portfolio.ts  # Contenu du portfolio (issu du CV)
```

## Déploiement

Déployé automatiquement sur [Vercel](https://vercel.com) à chaque push sur `main`.
