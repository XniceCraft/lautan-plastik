import { Section } from './section'
import { Button } from '@/components/ui/button'

import { localize, PUBLIC_COPY, type PublicLocale, type PublicProduct } from '@/lib/public-copy'

export function Catalog({
  locale,
  products,
  onSelect,
}: {
  locale: PublicLocale
  products: PublicProduct[]
  onSelect: (slug: string) => void
}) {
  const text = PUBLIC_COPY[locale].catalog

  return (
    <Section id="products" title={text.title} subtitle={text.subtitle}>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => {
          return (
            <article
              key={product.slug}
              className="js-reveal border-hairline bg-surface flex flex-col overflow-hidden rounded-2xl border"
            >
              <img
                src={product.imagePath ? `/uploads/${product.imagePath}` : '/images/plastic-pellets.webp'}
                alt={localize(locale, product.nameId, product.nameEn)}
              />

              <div className="flex flex-1 flex-col p-6">
                <p className="text-ink-muted text-sm font-medium">{product.grade}</p>
                <h3 className="font-heading text-ink mt-1 text-xl font-bold">
                  {localize(locale, product.nameId, product.nameEn)}
                </h3>
                <p className="text-ink-muted mt-3 text-sm leading-relaxed">
                  {localize(locale, product.descriptionId, product.descriptionEn)}
                </p>

                <dl className="mt-5 flex-1 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-muted">{text.colorLabel}</dt>
                    <dd className="text-ink font-medium">
                      {localize(locale, product.colorId, product.colorEn)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-muted">{text.applicationLabel}</dt>
                    <dd className="text-ink text-right font-medium">
                      {localize(locale, product.applicationId, product.applicationEn)}
                    </dd>
                  </div>
                  {product.specs.map((spec) => (
                    <div key={spec.labelEn} className="flex justify-between gap-4">
                      <dt className="text-ink-muted">
                        {localize(locale, spec.labelId, spec.labelEn)}
                      </dt>
                      <dd className="text-ink font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <Button
                  type="button"
                  onClick={() => onSelect(product.slug)}
                  className="bg-brand text-brand-foreground hover:bg-brand/90 mt-6 h-11 w-full text-sm font-semibold"
                >
                  {text.selectCta}
                </Button>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
