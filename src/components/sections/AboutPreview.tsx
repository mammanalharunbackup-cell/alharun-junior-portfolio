import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import type { AboutPreviewContent } from '../../types/portfolio'

interface AboutPreviewProps {
  content: AboutPreviewContent
}

/**
 * Editorial About Me preview combining concise, honest prose with a
 * hairline-ruled profile snapshot built strictly from verified facts.
 */
export function AboutPreview({ content }: AboutPreviewProps) {
  return (
    <section
      id="about"
      className="scroll-mt-[76px] bg-paper py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading & structured verified facts */}
          <Reveal className="lg:col-span-5">
            <SectionLabel
              index={content.index}
              label={content.label}
              tone="light"
            />

            <h2 className="mt-6 text-3xl leading-[1.18] font-medium text-navy-900 sm:text-4xl">
              {content.heading}
            </h2>

            <dl className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
              {content.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700 sm:col-span-4 sm:pt-0.5">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-navy-900 sm:col-span-8">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Editorial preview prose */}
          <Reveal className="lg:col-span-7 lg:pt-12" delayMs={60}>
            <div className="space-y-6 text-base leading-[1.85] text-ink-muted sm:text-[1.0625rem]">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Restrained editorial progress note */}
            <aside className="mt-10 border-l-2 border-teal-600 bg-paper-soft px-6 py-5 sm:px-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-900">
                {content.noteTitle}
              </p>
              <p className="mt-2 text-sm leading-[1.75] text-ink-muted">
                {content.noteBody}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
