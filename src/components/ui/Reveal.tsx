import type { ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  className?: string
  delayMs?: number
}

/**
 * Wraps content with a gentle editorial reveal animation when scrolled into view.
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
