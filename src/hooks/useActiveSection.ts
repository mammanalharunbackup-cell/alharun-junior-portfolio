import { useEffect, useState } from 'react'

/**
 * Tracks which page section is currently in view so navigation links can
 * reflect the reader's position accurately (including aria-current="location").
 */
export function useActiveSection(
  sectionIds: string[],
  offsetPx = 110,
): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '')

  useEffect(() => {
    if (sectionIds.length === 0) return

    const updateActiveSection = () => {
      if (window.scrollY < 40) {
        setActiveId(sectionIds[0])
        return
      }

      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 24) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offsetPx) {
          current = id
        }
      }

      setActiveId(current)
    }

    let frameId = 0
    const onScrollOrResize = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        updateActiveSection()
      })
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    window.addEventListener('hashchange', onScrollOrResize)
    // Run once asynchronously via rAF so React lint rules stay clean
    frameId = window.requestAnimationFrame(() => {
      frameId = 0
      updateActiveSection()
    })

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('hashchange', onScrollOrResize)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [sectionIds, offsetPx])

  return activeId
}
