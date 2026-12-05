import { Section } from './section'

import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'
import { cn } from '@/lib/utils'

const galleryStyles = [
  {
    background: 'bg-ink',
    tones: [
      { className: 'fill-surface/80 stroke-ink/40', weight: 3 },
      { className: 'fill-brand stroke-ink/40', weight: 2 },
    ],
    layout: 'sm:col-span-2 sm:row-span-2',
  },
  {
    background: 'bg-brand',
    tones: [
      { className: 'fill-brand-soft stroke-ink/30', weight: 2 },
      { className: 'fill-ink stroke-ink/30', weight: 1 },
    ],
    layout: '',
  },
  {
    background: 'bg-brand-soft',
    tones: [
      { className: 'fill-ink-muted stroke-ink/30', weight: 2 },
      { className: 'fill-emerald-accent stroke-ink/30', weight: 1 },
      { className: 'fill-surface stroke-ink/30', weight: 2 },
    ],
    layout: '',
  },
]

export function About({ locale, settings }: { locale: PublicLocale; settings: PublicSettings }) {
  const text = PUBLIC_COPY[locale]

  return (
    <Section id="about" title={text.about.title} subtitle={text.about.body}>
      <div className="grid gap-4 sm:h-112 sm:grid-cols-3 sm:grid-rows-2">
        {text.about.gallery.map((content, index) => (
          <figure
            key={content.label}
            className={cn(
              'js-reveal relative aspect-4/3 overflow-hidden rounded-2xl sm:aspect-auto',
              galleryStyles[index].background,
              galleryStyles[index].layout
            )}
          >
            <img src={content.image} alt={content.label} />
            <figcaption className="bg-surface text-ink absolute bottom-4 left-4 rounded-md px-3 py-1.5 text-sm font-medium">
              {content.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="js-reveal mt-16">
        <h3 className="font-heading text-ink text-xl font-bold">{text.legality.title}</h3>
        <dl className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-ink-muted text-sm">{text.legality.entityLabel}</dt>
            <dd className="font-heading text-ink mt-1 text-lg font-semibold">
              {settings.companyName}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted text-sm">{text.legality.numberLabel}</dt>
            <dd className="font-heading text-ink mt-1 text-lg font-semibold">
              {settings.legalNumber}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted text-sm">{text.legality.locationLabel}</dt>
            <dd className="text-ink mt-1 text-base leading-relaxed">{settings.address[locale]}</dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}
