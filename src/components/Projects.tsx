import Section from './ui/Section'
import Reveal from './ui/Reveal'
import Chip from './ui/Chip'
import { profile, projects } from '../data/portfolio'
import { ArrowRightIcon, GithubIcon } from './ui/icons'

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Réalisations"
      title="Projets marquants"
      description="Une sélection de projets Full Stack réalisés en autonomie, couvrant conception, backend, frontend et base de données."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.1} className="h-full">
            <article className="card card-hover flex h-full flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500/20 to-accent-700/10 font-mono text-sm font-semibold text-accent-300">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-50">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3} className="mt-10">
        <div className="card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-300">
            D'autres projets et expérimentations sont disponibles sur mon profil GitHub.
          </p>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-secondary shrink-0">
            <GithubIcon className="h-4 w-4" />
            Voir sur GitHub
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
