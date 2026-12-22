interface SectionLabelProps {
  index?: string
  label: string
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * Reusable editorial eyebrow label with an optional section number
 * and thin teal rule—keeps visual rhythm consistent across sections.
 */
export function SectionLabel({
  index,
  label,
  tone = 'light',
  className = '',
}: SectionLabelProps) {
  const textTone = tone === 'dark' ? 'text-teal-300' : 'text-teal-700'
  const indexTone = tone === 'dark' ? 'text-paper/55' : 'text-navy-600/70'
  const ruleTone = tone === 'dark' ? 'bg-teal-400/70' : 'bg-teal-600'

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`.trim()}>
      {index ? (
        <span className={`text-xs font-medium tracking-[0.14em] ${indexTone}`}>
          {index}
        </span>
      ) : null}
      <span className={`h-px w-6 shrink-0 sm:w-8 ${ruleTone}`} aria-hidden="true" />
      <span
        className={`text-[10.5px] font-semibold uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.2em] ${textTone}`}
      >
        {label}
      </span>
    </div>
  )
}
