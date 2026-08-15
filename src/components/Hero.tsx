import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import { ArrowRightIcon, ChevronDownIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './ui/icons'

const roles = ['Développeur Full Stack', 'Spring Boot & React.js', 'Ingénieur Logiciel']

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-[8%] top-1/3 h-72 w-72 animate-blob rounded-full bg-accent-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-[10%] top-1/2 h-72 w-72 animate-blob rounded-full bg-cyan-glow/10 blur-[100px] [animation-delay:4s]" />

      <div className="section-wrap relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 font-mono text-xs text-accent-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Disponible pour de nouvelles opportunités
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-50 sm:text-5xl lg:text-6xl"
            >
              Salut, je suis{' '}
              <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-cyan-glow bg-clip-text text-transparent">
                {profile.name}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-lg text-ink-300 sm:text-xl"
            >
              <span className="text-ink-500">{'>'}</span>
              {roles.map((r, i) => (
                <span key={r} className="flex items-center gap-3">
                  <span className={i === 0 ? 'text-ink-100' : ''}>{r}</span>
                  {i < roles.length - 1 && <span className="text-ink-600">/</span>}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-300 sm:text-lg"
            >
              {profile.summary} Aujourd'hui, je conçois des applications métiers robustes avec{' '}
              <span className="text-ink-100">Spring Boot</span> et des interfaces modernes avec{' '}
              <span className="text-ink-100">React.js</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a href="#projects" className="btn-primary">
                Voir mes projets
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a href={profile.links.cv} download className="btn-secondary">
                <DownloadIcon className="h-4 w-4" />
                Télécharger le CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex items-center gap-5"
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-ink-400 transition-colors hover:text-accent-300"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-ink-400 transition-colors hover:text-accent-300"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-ink-400 transition-colors hover:text-accent-300"
              >
                <MailIcon className="h-5 w-5" />
              </a>
              <span className="h-4 w-px bg-ink-700" />
              <span className="font-mono text-xs text-ink-500">{profile.location}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto hidden w-full max-w-sm lg:block"
          >
            <div className="card relative overflow-hidden p-5 shadow-glow">
              <div className="flex items-center gap-1.5 border-b border-ink-800 pb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 font-mono text-[11px] text-ink-500">hamza.dev.ts</span>
              </div>
              <pre className="mt-4 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-ink-300">
                <code>
                  <span className="text-accent-300">const</span> <span className="text-ink-100">developer</span> = {'{'}
                  {'\n'}  name:{' '}
                  <span className="text-emerald-300">'Ennassel Hamza'</span>,{'\n'}  role:{' '}
                  <span className="text-emerald-300">'Full Stack Engineer'</span>,{'\n'}  stack: [{'\n'}
                  {'    '}
                  <span className="text-emerald-300">'Spring Boot'</span>,{'\n'}
                  {'    '}
                  <span className="text-emerald-300">'React.js'</span>,{'\n'}
                  {'    '}
                  <span className="text-emerald-300">'TypeScript'</span>,{'\n'}
                  {'    '}
                  <span className="text-emerald-300">'PostgreSQL'</span>,{'\n'}  ],{'\n'}
                  {'  '}focus:{' '}
                  <span className="text-emerald-300">'clean architecture'</span>,{'\n'}  location:{' '}
                  <span className="text-emerald-300">'Casablanca, MA'</span>,{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border border-ink-700/60 bg-ink-900/40" />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Défiler vers le bas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-500 sm:flex"
      >
        <span className="font-mono text-[11px] tracking-widest">SCROLL</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDownIcon className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
