import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'

import { WhatsappLink } from './whatsapp-link'

export function SupplierCta({
  locale,
  settings,
}: {
  locale: PublicLocale
  settings: PublicSettings
}) {
  const t = PUBLIC_COPY[locale].supplierPage

  return (
    <section className="bg-ink text-white">
      <div className="js-reveal mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.bottomTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">{t.bottomBody}</p>
        </div>
        <WhatsappLink
          number={settings.whatsappNumber}
          label={t.cta}
          className="bg-emerald-accent text-emerald-ink hover:bg-emerald-accent/90 shrink-0"
        />
      </div>
    </section>
  )
}
