import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'

export function Metrics({ locale, settings }: { locale: PublicLocale; settings: PublicSettings }) {
  const t = PUBLIC_COPY[locale].metrics
  const items = [
    [t.capacity, settings.capacityPerMonth[locale]],
    [t.moq, settings.minimumOrder[locale]],
    [t.bagWeight, settings.bagWeight],
    [t.shipping, settings.shippingArea[locale]],
  ]

  return (
    <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6">
      <dl className="js-reveal bg-hairline ring-hairline grid grid-cols-2 gap-px overflow-hidden rounded-2xl ring-1 lg:grid-cols-4">
        {items.map(([label, value]) => (
          <div key={label} className="bg-surface p-5 sm:p-6">
            <dt className="text-ink-muted text-sm">{label}</dt>
            <dd className="font-heading text-ink mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
