import { ArrowUpRight, Layers, Sparkles } from 'lucide-react'
import { siteIdentity } from './data/site'

/**
 * Phase 1 application entry point.
 * Confirms React, TypeScript, Tailwind CSS v4, Lucide icons, and our
 * deep navy, white, and teal editorial design tokens are wired up correctly.
 */
function App() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Minimal top editorial bar */}
      <header className="w-full border-b border-border-subtle">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-lg font-medium tracking-tight text-navy-900 transition-colors hover:text-teal-700"
          >
            {siteIdentity.brandName}
            <span className="text-teal-600">.</span>
          </a>

          <span className="text-xs font-medium uppercase tracking-[0.18em] text-navy-600">
            Phase 1 &middot; Foundation
          </span>
        </div>
      </header>

      {/* Main editorial foundation canvas */}
      <main id="top" className="flex-1">
        <section className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
          {/* Identity & positioning */}
          <div className="lg:col-span-7 animate-fade-up">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              {siteIdentity.currentRole}, {siteIdentity.organization}
            </p>

            <h1 className="text-4xl leading-[1.1] font-medium text-navy-900 sm:text-5xl lg:text-[3.5rem]">
              {siteIdentity.fullName}
            </h1>

            <div className="my-7 h-px w-16 bg-teal-600" aria-hidden="true" />

            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {siteIdentity.positioning}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-navy-800">
                <Layers className="h-4 w-4 text-teal-400" aria-hidden="true" />
                Project foundation ready
              </span>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Next: Hero, portrait &amp; portfolio sections
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Editorial portrait frame reserved for the user's real photo */}
          <div className="lg:col-span-5 animate-fade-up [animation-delay:120ms]">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-sm bg-navy-900"
                aria-hidden="true"
              />
              <div className="relative flex aspect-[4/5] flex-col items-center justify-center rounded-sm border border-border-subtle bg-paper-soft p-8 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-teal-600/30 bg-teal-50 font-display text-2xl font-medium text-navy-900">
                  AJ
                </div>
                <p className="font-display text-xl text-navy-900">
                  Portrait Frame
                </p>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-ink-muted">
                  Reserved for your professional portrait in{' '}
                  <code className="rounded bg-paper-muted px-1.5 py-0.5 text-xs text-navy-900">
                    public/images/
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-border-subtle bg-navy-950 text-paper/80">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            &copy; {new Date().getFullYear()} {siteIdentity.fullName} (
            {siteIdentity.brandName})
          </p>
          <p className="text-teal-400">
            React &middot; Vite &middot; TypeScript &middot; Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
