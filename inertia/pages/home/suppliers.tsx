import { usePageMotion } from '@/hooks/use-page-motion'

import { AcceptedPlastics } from './_components/accepted-plastics'
import { Faq } from './_components/faq'
import { Section } from './_components/section'
import { Steps } from './_components/steps'
import { SupplierCta } from './_components/supplier-cta'
import { SupplierHero } from './_components/supplier-hero'
import { Footer } from '@/components/footer/footer'
import { Navbar } from '@/components/navbar/navbar'
import { Head } from '@inertiajs/react'

import {
  PUBLIC_COPY,
  type AcceptedPlasticItem,
  type PublicLocale,
  type PublicSettings,
} from '@/lib/public-copy'

import type { InertiaProps } from '@/types'

export default function SuppliersPage({
  locale,
  settings,
  acceptedPlastics,
}: InertiaProps<{
  locale: PublicLocale
  settings: PublicSettings
  acceptedPlastics: AcceptedPlasticItem[]
}>) {
  const t = PUBLIC_COPY[locale].supplierPage
  usePageMotion()

  return (
    <>
      <Navbar locale={locale} page="suppliers" settings={settings} />
      <main>
        <Head title={PUBLIC_COPY[locale].meta.suppliersTitle} />
        <SupplierHero
          locale={locale}
          settings={settings}
          types={acceptedPlastics.map((item) => item.plasticType)}
        />
        <AcceptedPlastics locale={locale} items={acceptedPlastics} />
        <Section title={t.flowTitle} className="bg-surface-warm">
          <Steps steps={t.flowSteps} className="lg:grid-cols-4" />
        </Section>
        <Faq title={t.faqTitle} items={t.faqs} />
        <SupplierCta locale={locale} settings={settings} />
      </main>
      <Footer locale={locale} settings={settings} />
    </>
  )
}
