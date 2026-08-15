// Petite collection d'icônes SVG inline (dessinées à la main, sans dépendance
// externe) utilisées dans toute l'interface. Le style suit un trait unique de
// 1.75, cohérent avec l'esthétique "developer" du portfolio.

type IconProps = {
  className?: string
}

const base = 'stroke-current fill-none'
const strokeProps = {
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function GithubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        className={base}
        {...strokeProps}
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.6 1.9 5.5 2.2 5.5 2.2a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.1 8.6c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V20"
      />
    </svg>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="M7.5 10.5v6M7.5 7.8v.01M11.5 16.5v-3.6c0-1.3 1-2.4 2.3-2.4 1.3 0 2.2 1 2.2 2.4v3.6" />
    </svg>
  )
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        className={base}
        {...strokeProps}
        d="M6.5 3.5h2.7l1.3 4-2 1.3a11.5 11.5 0 0 0 5.2 5.2l1.3-2 4 1.3v2.7c0 1.1-.9 2-2.1 1.9A16 16 0 0 1 4.6 5.6c-.1-1.2.8-2.1 1.9-2.1Z"
      />
    </svg>
  )
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M12 4v11m0 0-4-4m4 4 4-4M5 19.5h14" />
    </svg>
  )
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" />
    </svg>
  )
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function CodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="m9 8-4 4 4 4m6-8 4 4-4 4" />
    </svg>
  )
}

export function ServerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="6" rx="1.5" className={base} {...strokeProps} />
      <rect x="4" y="14" width="16" height="6" rx="1.5" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="M8 7h.01M8 17h.01" />
    </svg>
  )
}

export function DatabaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="3" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  )
}

export function WrenchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        className={base}
        {...strokeProps}
        d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7V20h3.3l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2-2 2.6-2.6Z"
      />
    </svg>
  )
}

export function WorkflowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="4" width="6" height="5" rx="1.2" className={base} {...strokeProps} />
      <rect x="15" y="4" width="6" height="5" rx="1.2" className={base} {...strokeProps} />
      <rect x="9" y="15" width="6" height="5" rx="1.2" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="M6 9v3a3 3 0 0 0 3 3m9-6v3a3 3 0 0 1-3 3" />
    </svg>
  )
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" className={base} {...strokeProps} />
    </svg>
  )
}

export function BriefcaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="7.5" width="18" height="12" rx="2" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M3 12.5h18" />
    </svg>
  )
}

export function GraduationCapIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="m2 8 10-4 10 4-10 4-10-4Z" />
      <path className={base} {...strokeProps} d="M6 10.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5M22 8v6" />
    </svg>
  )
}

export function AwardIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="5" className={base} {...strokeProps} />
      <path className={base} {...strokeProps} d="m8.5 12.8-1.3 7.2 4.8-2.6 4.8 2.6-1.3-7.2" />
    </svg>
  )
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path className={base} {...strokeProps} d="M14 4h6v6M20 4l-9 9M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}
