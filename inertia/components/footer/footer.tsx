import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr'

import { PUBLIC_COPY, type PublicLocale, type PublicSettings } from '@/lib/public-copy'

export function Footer({ locale, settings }: { locale: PublicLocale; settings: PublicSettings }) {
  const text = PUBLIC_COPY[locale]

  return (
    <footer className="border-hairline bg-surface-warm border-t">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="font-heading text-ink flex items-center gap-2 text-base font-bold">
            <span className="bg-brand text-brand-foreground flex size-7 items-center justify-center rounded-md text-xs font-bold">
              LP
            </span>
            <span>{settings.companyName}</span>
          </div>
          <p className="text-ink-muted mt-3 text-sm leading-relaxed">{text.about.body}</p>
        </div>

        <div>
          <p className="font-heading text-ink-muted text-xs font-semibold tracking-wider uppercase">
            {text.footer.addressLabel} & {text.footer.contactLabel}
          </p>
          <p className="text-ink mt-3 text-sm leading-relaxed">{settings.address[locale]}</p>
          <div className="text-ink-muted mt-3 flex flex-col gap-1 text-sm">
            <a href={`mailto:${settings.email}`} className="hover:text-ink">
              {settings.email}
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink inline-flex items-center gap-1.5"
            >
              <WhatsappLogoIcon className="text-brand size-4" />
              <span>+{settings.whatsappNumber}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
