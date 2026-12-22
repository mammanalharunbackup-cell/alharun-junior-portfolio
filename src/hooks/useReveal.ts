import { useEffect, useRef, useState } from 'react'

/**
 * Observes when an element enters the viewport so subtle fade-up animations
 * trigger once as the visitor scrolls. Respects prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (typeof IntersectionObserver === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isVisible) return

    const node = ref.current
    if (!node) return

    const revealIfPastViewport = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight - 20) {
        setIsVisible(true)
        return true
      }
      return false
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) =>
              entry.isIntersecting ||
              entry.boundingClientRect.top < window.innerHeight,
          )
        ) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    )

    const onScroll = () => {
      if (revealIfPastViewport()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }

    observer.observe(node)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [isVisible])

  return { ref, isVisible }
}
