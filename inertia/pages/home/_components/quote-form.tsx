import { useId } from 'react'

import { QuoteField } from './quote-field'
import type { useQuoteForm } from './use-quote-form'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { usePage } from '@inertiajs/react'
import { CheckCircle, WhatsappLogo } from '@phosphor-icons/react'
import { Controller, useFormState } from 'react-hook-form'

import {
  localize,
  PUBLIC_COPY,
  type PublicLocale,
  type PublicProduct,
  type PublicSettings,
} from '@/lib/public-copy'

export function QuoteForm({
  locale,
  settings,
  products,
  quote,
}: {
  locale: PublicLocale
  settings: PublicSettings
  products: PublicProduct[]
  quote: ReturnType<typeof useQuoteForm>
}) {
  const t = PUBLIC_COPY[locale].form
  const { flash } = usePage()
  const sampleId = useId()
  const { control, handleSubmit, register } = quote.form
  const { isSubmitting, errors } = useFormState({ control })

  const options = [
    ...products.map((product) => ({
      value: product.slug,
      label: localize(locale, product.nameId, product.nameEn),
    })),
    { value: 'other', label: t.otherProduct },
  ]

  const serverError = errors.root?.message ?? flash?.error

  return (
    <section ref={quote.sectionRef} id="quote-form" className="bg-ink scroll-mt-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12">
        <div className="js-reveal self-start lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">{t.subtitle}</p>
          <a
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md border border-white/30 px-5 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            <WhatsappLogo className="size-5" />
            {t.whatsappCta}
          </a>
        </div>

        <div className="js-reveal bg-surface text-ink rounded-2xl p-6 sm:p-8 lg:col-span-7">
          {quote.submitted ? (
            <div className="flex flex-col items-start gap-4 py-6">
              <CheckCircle className="text-brand size-12" weight="fill" />
              <h3 className="font-heading text-2xl font-bold">{t.successTitle}</h3>
              <p className="text-ink-muted leading-relaxed">{t.successBody}</p>
              <Button type="button" variant="outline" onClick={quote.reset} className="mt-2 h-11">
                {t.sendAnother}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(quote.submit)} noValidate>
              <FieldGroup className="gap-5">
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...register('website')}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <QuoteField
                    control={control}
                    name="name"
                    label={t.nameLabel}
                    placeholder={t.namePlaceholder}
                    autoComplete="name"
                  />
                  <QuoteField
                    control={control}
                    name="company"
                    label={t.companyLabel}
                    placeholder={t.companyPlaceholder}
                    autoComplete="organization"
                  />
                  <QuoteField
                    control={control}
                    name="country"
                    label={t.countryLabel}
                    placeholder={t.countryPlaceholder}
                    autoComplete="country-name"
                  />
                  <QuoteField
                    control={control}
                    name="quantity"
                    label={t.quantityLabel}
                    placeholder={t.quantityPlaceholder}
                  />
                </div>

                <Controller
                  control={control}
                  name="product"
                  render={({ field, fieldState }) => (
                    <FieldSet className="gap-3">
                      <FieldLegend variant="label" className="mb-0">
                        {t.productLabel}
                      </FieldLegend>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {options.map((option) => (
                          <label
                            key={option.value}
                            className="border-input has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:ring-ring/50 flex min-h-11 cursor-pointer items-center rounded-md border px-3 py-2 text-sm font-medium transition-colors has-focus-visible:ring-3"
                          >
                            <input
                              type="radio"
                              name={field.name}
                              value={option.value}
                              checked={field.value === option.value}
                              onChange={() => field.onChange(option.value)}
                              onBlur={field.onBlur}
                              className="sr-only"
                            />
                            {option.label}
                          </label>
                        ))}
                      </div>
                      {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
                    </FieldSet>
                  )}
                />

                <FieldSet className="gap-2">
                  <FieldDescription>{t.contactHint}</FieldDescription>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <QuoteField
                      control={control}
                      name="email"
                      type="email"
                      label={t.emailLabel}
                      placeholder={t.emailPlaceholder}
                      autoComplete="email"
                    />
                    <QuoteField
                      control={control}
                      name="whatsapp"
                      type="tel"
                      label={t.whatsappLabel}
                      placeholder={t.whatsappPlaceholder}
                      autoComplete="tel"
                    />
                  </div>
                </FieldSet>

                <Controller
                  control={control}
                  name="wantsSample"
                  render={({ field }) => (
                    <Field orientation="horizontal">
                      <Checkbox
                        id={sampleId}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                      <FieldLabel htmlFor={sampleId} className="font-normal">
                        {t.sampleLabel}
                      </FieldLabel>
                    </Field>
                  )}
                />

                <Controller
                  control={control}
                  name="message"
                  render={({ field }) => (
                    <Field className="gap-2">
                      <FieldLabel htmlFor={field.name}>{t.messageLabel}</FieldLabel>
                      <Textarea
                        {...field}
                        id={field.name}
                        rows={3}
                        placeholder={t.messagePlaceholder}
                      />
                    </Field>
                  )}
                />

                {serverError ? <FieldError>{serverError}</FieldError> : null}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand text-brand-foreground hover:bg-brand/90 h-12 w-full text-base font-semibold"
                >
                  {isSubmitting ? t.submittingCta : t.submitCta}
                </Button>
              </FieldGroup>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
