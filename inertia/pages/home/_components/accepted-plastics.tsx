import {
  localize,
  PUBLIC_COPY,
  type AcceptedPlasticItem,
  type PublicLocale,
} from '@/lib/public-copy'

import { Section } from './section'

export function AcceptedPlastics({
  locale,
  items,
}: {
  locale: PublicLocale
  items: AcceptedPlasticItem[]
}) {
  const t = PUBLIC_COPY[locale].supplierPage

  return (
    <Section title={t.acceptedTitle} subtitle={t.acceptedSubtitle}>
      <div className="divide-hairline border-hairline divide-y border-y">
        {items.map((item) => (
          <article key={item.id} className="js-reveal grid gap-3 py-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="font-heading text-brand text-4xl font-bold tracking-tight md:text-5xl">
                {item.plasticType}
              </p>
              {item.imagePath ? (
                <img
                  src={`/uploads/${item.imagePath}`}
                  alt={localize(locale, item.nameId, item.nameEn)}
                  className="mt-4 aspect-4/3 w-full rounded-xl object-cover"
                />
              ) : null}
            </div>
            <h3 className="font-heading text-ink text-xl font-bold md:col-span-4">
              {localize(locale, item.nameId, item.nameEn)}
            </h3>
            <div className="md:col-span-5">
              <p className="text-ink-muted text-sm">{t.conditionLabel}</p>
              <p className="text-ink mt-1 leading-relaxed">
                {localize(locale, item.conditionId, item.conditionEn)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
