import { ArrowUp } from 'lucide-react'
import type { FooterContent, NavItem, SiteIdentity } from '../../types/portfolio'

interface FooterProps {
  identity: SiteIdentity
  navItems: NavItem[]
  content: FooterContent
}

/**
 * Responsive deep navy footer closing the editorial page rhythm.
 * Includes smooth back-to-top navigation without placeholder links.
 */
export function Footer({ identity, navItems, content }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a
              href="#hero"
              className="font-display text-2xl font-medium tracking-tight text-paper transition-colors hover:text-teal-300"
            >
              {identity.brandName}
              <span className="text-teal-400">.</span>
            </a>
            <p className="mt-3 text-sm font-medium text-paper/90">
              {identity.fullName}
            </p>
            <p className="mt-1 text-sm text-paper/65">{content.roleLine}</p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-paper/75 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Honest phase status note (no fake emails/socials) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300">
              Next Updates
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.75] text-paper/70">
              {content.upcomingNote}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-paper/12 pt-7 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {identity.fullName} ({identity.brandName}). All
            rights reserved.
          </p>

          <a
            href="#hero"
            id="footer-back-to-top"
            className="group inline-flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.16em] text-paper/75 transition-colors hover:text-teal-300 sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-teal-400 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
