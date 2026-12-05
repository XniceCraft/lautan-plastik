import { WhatsappLogo } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

export function WhatsappLink({
  number,
  label,
  className,
}: {
  number: string
  label: string
  className?: string
}) {
  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold transition-colors',
        className
      )}
    >
      <WhatsappLogo className="size-5" />
      {label}
    </a>
  )
}
