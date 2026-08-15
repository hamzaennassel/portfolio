import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { skillCategories } from '../data/portfolio'
import { CodeIcon, DatabaseIcon, ServerIcon, WorkflowIcon, WrenchIcon } from './ui/icons'

const iconMap = {
  code: CodeIcon,
  server: ServerIcon,
  database: DatabaseIcon,
  wrench: WrenchIcon,
  workflow: WorkflowIcon,
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Boîte à outils"
      title="Compétences techniques"
      description="Un socle Full Stack construit autour de Spring Boot et React.js, complété par des outils de collaboration et de sécurité utilisés en environnement professionnel."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = iconMap[cat.icon]
          return (
            <Reveal key={cat.title} delay={i * 0.08}>
              <div className="card card-hover h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-accent-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink-50">{cat.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-ink-800 bg-ink-900/60 px-2.5 py-1 text-xs text-ink-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
