import { cn } from '@/lib/utils'

export function Steps({
  steps,
  className,
}: {
  steps: ReadonlyArray<{ title: string; detail: string }>
  className?: string
}) {
  return (
    <ol className={cn('grid gap-8 lg:gap-6', className)}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="js-reveal before:bg-hairline relative pl-14 before:absolute before:top-10 before:bottom-[-2rem] before:left-5 before:w-px last:before:hidden last:[&>span]:bg-brand last:[&>span]:text-brand-foreground lg:pt-14 lg:pl-0 lg:before:top-5 lg:before:right-[-1.5rem] lg:before:bottom-auto lg:before:left-10 lg:before:h-px lg:before:w-auto"
        >
          <span className="border-brand bg-surface text-brand font-heading absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold">
            {index + 1}
          </span>
          <h3 className="font-heading text-ink text-lg font-bold">{step.title}</h3>
          <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">{step.detail}</p>
        </li>
      ))}
    </ol>
  )
}
