import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, MailIcon } from './ui/icons'

export default function Footer() {
  return (
    <footer className="border-t border-ink-800/80 py-10">
      <div className="section-wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-ink-500">
          © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink-500 hover:text-accent-300">
            <GithubIcon className="h-4 w-4" />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink-500 hover:text-accent-300">
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-ink-500 hover:text-accent-300">
            <MailIcon className="h-4 w-4" />
          </a>
        </div>
        <p className="font-mono text-xs text-ink-600">Conçu &amp; développé avec React, TypeScript &amp; Tailwind CSS</p>
      </div>
    </footer>
  )
}
