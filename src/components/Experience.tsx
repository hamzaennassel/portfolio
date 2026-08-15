import Section from './ui/Section'
import Reveal from './ui/Reveal'
import Chip from './ui/Chip'
import { experiences } from '../data/portfolio'
import { BriefcaseIcon } from './ui/icons'

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Parcours"
      title="Expérience professionnelle"
      description="De mon stage de fin d'études à mon poste actuel, une progression construite sur des projets réels en environnement bancaire."
    >
      <div className="relative">
        <div className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent-500/60 via-ink-700 to-transparent sm:block" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.role + exp.period} delay={i * 0.1}>
              <div className="relative sm:pl-14">
                <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-full border border-accent-500/40 bg-ink-900 text-accent-300 shadow-glow-sm sm:flex">
                  <BriefcaseIcon className="h-4 w-4" />
                </div>

                <div className="card card-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-50">{exp.role}</h3>
                      <p className="mt-1 text-sm text-accent-300">{exp.company}</p>
                    </div>
                    <span className="chip !text-[11px]">{exp.period}</span>
                  </div>

                  {exp.summary && <p className="mt-4 text-sm leading-relaxed text-ink-300">{exp.summary}</p>}

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm leading-relaxed text-ink-300">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink-800 pt-5">
                    {exp.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
