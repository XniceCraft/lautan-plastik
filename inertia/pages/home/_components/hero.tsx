import { Button } from '@/components/ui/button'
import { ArrowRightIcon } from '@phosphor-icons/react/ssr'

import { PUBLIC_COPY, type PublicLocale } from '@/lib/public-copy'

export function Hero({
  locale,
  onRequestQuote,
}: {
  locale: PublicLocale
  onRequestQuote: () => void
}) {
  const text = PUBLIC_COPY[locale].hero

  return (
    <section className="js-hero relative isolate h-screen max-h-screen overflow-hidden bg-[url(/images/hero.webp)] text-white">
      <div className="size-full bg-black/50">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-72 sm:px-6 sm:pt-16 sm:pb-80">
          <h1 className="js-intro font-heading mt-6 max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]">
            {text.headline}
          </h1>
          <p className="js-intro mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {text.subheadline}
          </p>
          <div className="js-intro mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={onRequestQuote}
              className="bg-emerald-accent text-emerald-ink hover:bg-emerald-accent/90 h-12 px-6"
            >
              {text.primaryCta}
              <ArrowRightIcon />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
