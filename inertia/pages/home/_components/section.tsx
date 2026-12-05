import { cn } from '@/lib/utils'

import type { ReactNode } from 'react'

export function Section({
  id,
  title,
  subtitle,
  className,
  children,
}: {
  id?: string
  title?: string
  subtitle?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn('scroll-mt-16 py-16 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title ? (
          <div className="js-reveal mb-8 max-w-2xl">
            <h2 className="font-heading text-ink text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="text-ink-muted mt-2 text-base leading-relaxed sm:text-lg">{subtitle}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
