export type FormatCurrencyOptions = Omit<Intl.NumberFormatOptions, 'style' | 'currency'> & {
  /** ISO 4217 code, e.g. "USD", "IDR", "EUR" */
  currency?: string
  /** BCP 47 locale, e.g. "en-US", "id-ID", "de-DE" */
  locale?: string
  /** Returned when the value is missing or not a finite number */
  fallback?: string
}

const cache = new Map<string, Intl.NumberFormat>()

export function formatCurrency(
  value: number | null | undefined,
  { currency = 'USD', locale = 'en-US', fallback = '-', ...options }: FormatCurrencyOptions = {}
): string {
  if (value == null || !Number.isFinite(value)) return fallback

  const key = JSON.stringify([locale, currency, options])
  let formatter = cache.get(key)

  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      ...options,
      style: 'currency',
      currency,
    })
    cache.set(key, formatter)
  }

  return formatter.format(value)
}
