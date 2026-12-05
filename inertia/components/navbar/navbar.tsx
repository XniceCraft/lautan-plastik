import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Link } from '@adonisjs/inertia/react'
import { GlobeIcon, ListIcon, XIcon } from '@phosphor-icons/react/dist/ssr'

import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'
import { cn } from '@/lib/utils'

export function Navbar({
  locale,
  page,
  settings,
}: {
  locale: PublicLocale
  page: 'sales' | 'suppliers'
  settings: PublicSettings
}) {
  const [open, setOpen] = useState(false)
  const t = PUBLIC_COPY[locale]

  const otherLocale = locale === 'id' ? 'en' : 'id'
  const linkClass = 'text-ink-muted hover:text-ink py-1 transition-colors md:py-0'

  return (
    <header className="border-hairline bg-surface/95 sticky top-0 z-40 border-b backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          route={`public.sales.${locale}`}
          className="font-heading text-ink flex items-center gap-2.5 text-base font-bold tracking-tight"
        >
          <span className="bg-brand text-brand-foreground flex size-8 items-center justify-center rounded-md text-xs font-bold">
            LP
          </span>
          {settings.companyName}
        </Link>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon className="size-5" /> : <ListIcon className="size-5" />}
        </Button>

        <nav
          className={cn(
            'border-hairline bg-surface absolute inset-x-0 top-16 flex-col gap-4 border-b p-4 text-sm font-medium',
            'md:static md:flex md:flex-1 md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0',
            open ? 'flex' : 'hidden'
          )}
        >
          <div className="flex flex-col gap-3 md:mx-auto md:flex-row md:items-center md:gap-6">
            <a href={`/${locale}#products`} onClick={() => setOpen(false)} className={linkClass}>
              {t.nav.products}
            </a>
            <a href={`/${locale}#process`} onClick={() => setOpen(false)} className={linkClass}>
              {t.nav.process}
            </a>
            <a href={`/${locale}#about`} onClick={() => setOpen(false)} className={linkClass}>
              {t.nav.about}
            </a>
            <Link
              route={`public.suppliers.${locale}`}
              onClick={() => setOpen(false)}
              aria-current={page === 'suppliers' ? 'page' : undefined}
              className={cn(
                linkClass,
                page === 'suppliers' && 'text-brand hover:text-brand font-semibold'
              )}
            >
              {t.nav.suppliers}
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              route={`public.${page}.${otherLocale}`}
              className="border-hairline text-ink-muted hover:bg-surface-warm hover:text-ink inline-flex h-10 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors md:h-9 md:px-2.5"
            >
              <GlobeIcon className="size-4" />
              {otherLocale.toUpperCase()}
            </Link>
            <a
              href={`/${locale}#quote-form`}
              onClick={() => setOpen(false)}
              className="bg-brand text-brand-foreground inline-flex h-10 flex-1 items-center justify-center rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90 active:translate-y-px md:h-9 md:flex-none"
            >
              {t.nav.cta}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
