import { useQuoteForm } from './_components/use-quote-form'
import { usePageMotion } from '@/hooks/use-page-motion'

import { About } from './_components/about'
import { Catalog } from './_components/catalog'
import { Faq } from './_components/faq'
import { Hero } from './_components/hero'
import { Metrics } from './_components/metrics'
import { Process } from './_components/process'
import { QuoteForm } from './_components/quote-form'
import { Footer } from '@/components/footer/footer'
import { Navbar } from '@/components/navbar/navbar'
import { Head } from '@inertiajs/react'

import {
  PUBLIC_COPY,
  type PublicLocale,
  type PublicProduct,
  type PublicSettings,
} from '@/lib/public-copy'

import type { InertiaProps } from '@/types'

export default function SalesPage({
  locale,
  settings,
  products,
}: InertiaProps<{
  locale: PublicLocale
  settings: PublicSettings
  products: PublicProduct[]
}>) {
  const quote = useQuoteForm({ locale, products })

  usePageMotion()

  return (
    <>
      <Navbar locale={locale} page="sales" settings={settings} />
      <main>
        <Head title={PUBLIC_COPY[locale].meta.salesTitle} />
        <Hero locale={locale} onRequestQuote={() => quote.focus()} />
        <Metrics locale={locale} settings={settings} />
        <Catalog
          locale={locale}
          products={products}
          onSelect={(slug) => quote.focus({ product: slug })}
        />
        <Process locale={locale} />
        <About locale={locale} settings={settings} />
        <Faq title={PUBLIC_COPY[locale].faq.title} items={PUBLIC_COPY[locale].faq.items} />
        <QuoteForm locale={locale} settings={settings} products={products} quote={quote} />
      </main>
      <Footer locale={locale} settings={settings} />
    </>
  )
}
