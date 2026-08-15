import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { languages, profile, softSkills, stats } from '../data/portfolio'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="À propos" title="Qui suis-je ?">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal delay={0.1}>
          <div className="card p-6 sm:p-8">
            <p className="font-mono text-xs text-ink-500">// résumé</p>
            <p className="mt-3 text-base leading-relaxed text-ink-200">
              Actuellement <span className="text-ink-50">Développeur Full Stack Junior</span> chez{' '}
              <span className="text-ink-50">Adria Business & Technology</span>, je participe au développement et à la
              maintenance d'applications métiers destinées au secteur bancaire — de la conception backend avec Spring
              Boot jusqu'aux interfaces React.js livrées en production.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-200">
              Formé en <span className="text-ink-50">Ingénierie des Réseaux et Systèmes d'Information</span>, j'aime
              autant résoudre des problèmes d'architecture backend que soigner l'expérience utilisateur côté
              frontend. Je carry aussi une certification IBM en développement front-end React, obtenue en 2023.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-ink-800 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-semibold text-accent-300">{s.value}</p>
                  <p className="mt-1 text-xs leading-snug text-ink-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card p-6">
              <p className="heading-eyebrow !text-xs">Ce qui me caractérise</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <p className="heading-eyebrow !text-xs">Langues</p>
              <ul className="mt-4 space-y-2.5">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between text-sm">
                    <span className="text-ink-200">{l.name}</span>
                    <span className="font-mono text-xs text-ink-500">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:col-span-2">
              <p className="heading-eyebrow !text-xs">Où me trouver</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900/40 px-4 py-3 text-sm text-ink-200 transition-colors hover:border-accent-500/40 hover:text-accent-200"
                >
                  Email
                  <span className="font-mono text-xs text-ink-500">{profile.email}</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900/40 px-4 py-3 text-sm text-ink-200 transition-colors hover:border-accent-500/40 hover:text-accent-200"
                >
                  LinkedIn
                  <span className="font-mono text-xs text-ink-500">hamza-ennassel</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
