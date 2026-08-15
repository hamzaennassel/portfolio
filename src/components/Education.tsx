import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { certifications, education } from '../data/portfolio'
import { AwardIcon, GraduationCapIcon } from './ui/icons'

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Formation" title="Parcours académique & certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-accent-300">
                <GraduationCapIcon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-semibold text-ink-50">Diplômes</h3>
            </div>
            <ul className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.degree} className="border-l-2 border-ink-800 pl-4">
                  <p className="font-mono text-xs text-accent-300">{e.period}</p>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-ink-100">{e.degree}</p>
                  <p className="mt-1 text-xs text-ink-400">{e.school}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card h-full p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-accent-300">
                <AwardIcon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-semibold text-ink-50">Certifications</h3>
            </div>
            <ul className="mt-6 space-y-6">
              {certifications.map((c) => (
                <li key={c.title} className="border-l-2 border-ink-800 pl-4">
                  <p className="font-mono text-xs text-accent-300">{c.date}</p>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-ink-100">{c.title}</p>
                  <p className="mt-1 text-xs text-ink-400">Délivré par {c.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
