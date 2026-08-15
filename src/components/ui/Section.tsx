import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionProps = {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, index, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className ?? ''}`}>
      <div className="section-wrap">
        <Reveal>
          <p className="heading-eyebrow">
            <span className="text-ink-500">{index}</span> {eyebrow}
          </p>
          <h2 className="heading-title mt-3">{title}</h2>
          {description && <p className="mt-4 max-w-2xl text-ink-300 leading-relaxed">{description}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
