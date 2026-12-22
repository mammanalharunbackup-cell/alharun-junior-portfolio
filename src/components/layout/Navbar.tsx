import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import type { NavItem } from '../../types/portfolio'

interface NavbarProps {
  brandName: string
  items: NavItem[]
}

/**
 * Responsive, sticky navigation bar.
 * - Transitions to a frosted white surface with a hairline border on scroll.
 * - Highlights the active section with aria-current="location".
 * - Renders the mobile drawer absolutely below the header so opening or
 *   closing it never shifts document flow or causes anchor-scroll jumps.
 */
export function Navbar({ brandName, items }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isScrolled = useScrolled(16)
  const sectionIds = items
    .map((item) => item.href.replace(/^#/, ''))
    .filter(Boolean)
  const activeSection = useActiveSection(sectionIds, 120)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled || menuOpen
          ? 'border-b border-border-subtle bg-paper/95 backdrop-blur-md shadow-[0_1px_16px_rgba(10,25,47,0.05)]'
          : 'border-b border-transparent bg-paper'
      }`}
    >
      <div className="relative mx-auto flex h-[76px] max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10">
        {/* Brand wordmark */}
        <a
          href="#hero"
          onClick={closeMenu}
          className="font-display text-xl font-medium tracking-tight text-navy-900 transition-colors hover:text-teal-700"
        >
          {brandName}
          <span className="text-teal-600">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {items.map((item) => {
              const targetId = item.href.replace(/^#/, '')
              const isActive = activeSection === targetId

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                      isActive
                        ? 'text-navy-900'
                        : 'text-navy-600 hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-teal-600 transition-transform duration-300 ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          id="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle text-navy-900 transition-colors hover:border-teal-600/50 hover:bg-paper-soft md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer — positioned out of flow to prevent scroll jumps */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`absolute inset-x-0 top-full z-40 overflow-hidden border-b border-border-subtle bg-paper shadow-[0_14px_32px_-12px_rgba(10,25,47,0.16)] transition-all duration-300 md:hidden ${
          menuOpen
            ? 'pointer-events-auto visible max-h-72 opacity-100'
            : 'pointer-events-none invisible max-h-0 border-b-transparent opacity-0'
        }`}
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3 sm:px-8">
          {items.map((item) => {
            const targetId = item.href.replace(/^#/, '')
            const isActive = activeSection === targetId

            return (
              <li
                key={item.href}
                className="border-b border-border-subtle/70 last:border-b-0"
              >
                <a
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={closeMenu}
                  className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-teal-700'
                      : 'text-navy-900 hover:text-teal-700'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-teal-600' : 'bg-teal-600/35'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
