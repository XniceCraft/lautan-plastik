import { PUBLIC_COPY, type PublicLocale } from '@/lib/public-copy'

import { Section } from './section'
import { Steps } from './steps'

export function Process({ locale }: { locale: PublicLocale }) {
  const t = PUBLIC_COPY[locale].process

  return (
    <Section id="process" title={t.title} subtitle={t.subtitle} className="bg-surface-warm">
      <Steps steps={t.steps} className="lg:grid-cols-6" />
    </Section>
  )
}
