import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'
import { DownloadIcon, MenuIcon, CloseIcon } from './ui/icons'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-950/80 backdrop-blur-lg border-b border-ink-800/80' : 'bg-transparent'
      }`}
    >
      <nav className="section-wrap flex h-[68px] items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-semibold text-ink-50">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 text-sm font-bold text-ink-950 shadow-glow-sm">
            HE
          </span>
          <span className="hidden sm:inline">Ennassel Hamza</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`link-underline font-mono text-sm transition-colors ${
                  active === link.href ? 'text-accent-300 after:w-full' : 'text-ink-300 hover:text-ink-50'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a href={profile.links.cv} download className="btn-secondary !px-4 !py-2.5 text-xs">
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>
          <a href="#contact" className="btn-primary !px-4 !py-2.5 text-xs">
            Me contacter
          </a>
        </div>

        <button
          aria-label="Ouvrir le menu"
          className="grid h-10 w-10 place-items-center rounded-lg border border-ink-700 text-ink-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-ink-800 bg-ink-950/95 backdrop-blur-lg md:hidden"
          >
            <ul className="section-wrap flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 font-mono text-sm text-ink-200 hover:bg-ink-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex gap-3 px-3">
                <a href={profile.links.cv} download className="btn-secondary flex-1 !py-2.5 text-xs">
                  <DownloadIcon className="h-4 w-4" /> CV
                </a>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2.5 text-xs">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
