import { ArrowDown, ArrowDownRight } from 'lucide-react'
import { SectionLabel } from '../ui/SectionLabel'
import type { SiteIdentity } from '../../types/portfolio'

interface HeroProps {
  identity: SiteIdentity
}

/**
 * Premium editorial hero section featuring verified identity copy and the
 * owner's unmodified professional portrait framed in deep navy and teal accents.
 */
export function Hero({ identity }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative scroll-mt-[76px] bg-paper pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial copy column */}
          <div className="lg:col-span-7 animate-fade-up">
            <SectionLabel
              label={`${identity.currentRole} · ${identity.organization}`}
              tone="light"
            />

            <h1 className="mt-7 text-[2.65rem] leading-[1.05] font-medium text-navy-900 sm:text-6xl lg:text-[4.25rem]">
              {identity.firstLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block italic text-navy-900">
                {identity.lastLine}
              </span>
            </h1>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-navy-600">
              {identity.brandName}
            </p>

            <div className="my-7 h-px w-16 bg-teal-600" aria-hidden="true" />

            <p className="max-w-xl text-base leading-[1.75] text-ink-muted sm:text-lg">
              {identity.positioning}
            </p>

            {/* Primary actions */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#introduction"
                id="hero-cta-introduction"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-navy-900 px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-paper transition-colors duration-200 hover:bg-navy-800"
              >
                <span>Explore Introduction</span>
                <ArrowDownRight
                  className="h-4 w-4 text-teal-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#about"
                id="hero-cta-about"
                className="border-b border-navy-900/30 pb-1 text-sm font-medium text-navy-900 transition-colors duration-200 hover:border-teal-600 hover:text-teal-700"
              >
                About Me
              </a>
            </div>
          </div>

          {/* Portrait column — uses exact uploaded portrait untouched */}
          <figure className="lg:col-span-5 animate-fade-up [animation-delay:140ms]">
            <div className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              {/* Deep navy architectural backing plate */}
              <div
                className="absolute -bottom-3.5 -right-3.5 h-full w-full rounded-sm bg-navy-900 sm:-bottom-4 sm:-right-4"
                aria-hidden="true"
              />
              {/* Subtle teal accent rule */}
              <div
                className="absolute -top-2.5 -left-2.5 h-10 w-10 border-t-2 border-l-2 border-teal-600"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-sm border border-border-subtle bg-navy-950 shadow-[0_20px_50px_-24px_rgba(10,25,47,0.35)]">
                <img
                  src={identity.portraitSrc}
                  alt={identity.portraitAlt}
                  width={936}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="aspect-[936/1024] w-full object-cover object-top"
                />
              </div>
            </div>

            <figcaption className="mx-auto mt-7 flex max-w-[380px] items-center justify-between gap-4 border-t border-border-subtle pt-3 text-xs lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              <span className="font-medium text-navy-900">
                {identity.brandName}
              </span>
              <span className="text-ink-muted">
                {identity.currentRole}, {identity.organization}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Quiet editorial scroll cue */}
        <div className="mt-16 hidden items-center justify-between border-t border-border-subtle pt-6 md:flex lg:mt-20">
          <a
            href="#introduction"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy-600 transition-colors hover:text-teal-700"
          >
            <ArrowDown className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span>Scroll to read</span>
          </a>
          <span className="text-xs tracking-[0.06em] text-ink-muted">
            Personal Portfolio &middot; {identity.fullName}
          </span>
        </div>
      </div>
    </section>
  )
}
