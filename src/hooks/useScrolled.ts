import { useEffect, useState } from 'react'

/**
 * Tracks whether the user has scrolled past a given pixel threshold.
 * Used by Navbar to transition smoothly from a clean top surface to a
 * subtle frosted header with a bottom hairline border.
 */
export function useScrolled(threshold = 16): boolean {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > threshold,
  )

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
