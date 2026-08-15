import { useState } from 'react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { profile } from '../data/portfolio'
import { ArrowRightIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './ui/icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // silencieux : le clic sur le lien mailto reste disponible
    }
  }

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Discutons de votre projet"
      description="Actuellement en poste, mais toujours ouvert aux opportunités et aux collaborations intéressantes. N'hésitez pas à me contacter."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/10 blur-3xl" />
            <p className="font-mono text-sm text-accent-400">Envoyez-moi un message</p>
            <h3 className="mt-3 max-w-md font-display text-2xl font-semibold leading-snug text-ink-50">
              Une idée de projet, une offre, ou juste envie d'échanger ?
            </h3>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <MailIcon className="h-4 w-4" />
                M'écrire un email
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <button onClick={copyEmail} className="btn-secondary" type="button">
                {copied ? 'Email copié !' : "Copier l'adresse"}
              </button>
            </div>

            <div className="mt-10 grid gap-4 border-t border-ink-800 pt-8 sm:grid-cols-2">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-ink-300 transition-colors hover:text-accent-200"
              >
                <MailIcon className="h-4 w-4 text-ink-500" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-sm text-ink-300 transition-colors hover:text-accent-200"
              >
                <PhoneIcon className="h-4 w-4 text-ink-500" />
                {profile.phone}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid h-full gap-6">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="card card-hover flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-accent-300">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-50">LinkedIn</p>
                  <p className="font-mono text-xs text-ink-500">hamza-ennassel</p>
                </div>
              </div>
              <ArrowRightIcon className="h-4 w-4 text-ink-500" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="card card-hover flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-accent-300">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-50">GitHub</p>
                  <p className="font-mono text-xs text-ink-500">ennasselhamza</p>
                </div>
              </div>
              <ArrowRightIcon className="h-4 w-4 text-ink-500" />
            </a>

            <div className="card flex flex-1 flex-col justify-center p-6">
              <p className="font-mono text-xs text-ink-500">// localisation</p>
              <p className="mt-2 text-sm text-ink-300">{profile.location}</p>
              <p className="mt-4 font-mono text-xs text-ink-500">// disponibilité</p>
              <p className="mt-2 text-sm text-ink-300">Réponse sous 24 à 48h</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
