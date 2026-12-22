import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import type { IntroContent } from '../../types/portfolio'

interface IntroductionProps {
  content: IntroContent
}

/**
 * Contrasting deep navy editorial band introducing the owner's positioning
 * and three core focus pillars without inventing unverified claims.
 */
export function Introduction({ content }: IntroductionProps) {
  return (
    <section
      id="introduction"
      className="scroll-mt-[76px] bg-navy-900 py-20 text-paper sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel
              index={content.index}
              label={content.label}
              tone="dark"
            />
          </Reveal>

          <Reveal className="lg:col-span-8" delayMs={60}>
            <h2 className="text-3xl leading-[1.2] font-normal text-paper sm:text-4xl lg:text-[2.65rem]">
              {content.leadStatement}
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-[1.8] text-paper/75 sm:text-lg">
              {content.summary}
            </p>
          </Reveal>
        </div>

        {/* Hairline-ruled editorial focus pillars */}
        <div className="mt-16 grid gap-10 border-t border-paper/15 pt-12 md:grid-cols-3 md:gap-8 lg:mt-20">
          {content.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delayMs={idx * 50}
              className="flex flex-col"
            >
              <span className="text-xs font-medium tracking-[0.18em] text-teal-300">
                {pillar.index}
              </span>
              <h3 className="mt-4 text-xl font-medium text-paper sm:text-[1.35rem]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-paper/70">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
