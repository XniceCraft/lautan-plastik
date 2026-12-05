import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'

import { WhatsappLink } from './whatsapp-link'

export function SupplierHero({
  locale,
  settings,
  types,
}: {
  locale: PublicLocale
  settings: PublicSettings
  types: string[]
}) {
  const t = PUBLIC_COPY[locale].supplierPage

  return (
    <section className="js-hero bg-brand text-brand-foreground relative isolate overflow-hidden">
      <p
        aria-hidden="true"
        className="js-pellets font-heading absolute inset-x-0 bottom-0 -z-10 translate-y-1/4 text-7xl leading-none font-bold tracking-tighter whitespace-nowrap text-white/10 select-none sm:text-9xl"
      >
        {types.join(' · ')}
      </p>
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-40 sm:px-6 sm:pt-24 sm:pb-56">
        <p className="js-intro inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-xs font-medium tracking-wide">
          <span className="bg-emerald-accent size-1.5 rounded-full" />
          {t.eyebrow}
        </p>
        <h1 className="js-intro font-heading mt-6 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]">
          {t.headline}
        </h1>
        <p className="js-intro mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-xl">
          {t.subheadline}
        </p>
        <div className="js-intro mt-8">
          <WhatsappLink
            number={settings.whatsappNumber}
            label={t.cta}
            className="bg-surface text-ink hover:bg-surface/90"
          />
        </div>
      </div>
    </section>
  )
}
