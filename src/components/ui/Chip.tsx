type ChipProps = {
  children: string
  active?: boolean
}

export default function Chip({ children, active }: ChipProps) {
  return (
    <span
      className={`chip ${
        active ? 'border-accent-500/50 bg-accent-500/10 text-accent-200' : ''
      }`}
    >
      {children}
    </span>
  )
}
