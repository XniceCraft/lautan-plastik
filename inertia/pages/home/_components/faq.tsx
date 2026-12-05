import { CaretDownIcon } from '@phosphor-icons/react/ssr'

export function Faq({
  title,
  items,
}: {
  title: string
  items: ReadonlyArray<{ q: string; a: string }>
}) {
  return (
    <section className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <h2 className="js-reveal font-heading text-ink text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:col-span-4">
          {title}
        </h2>
        <div className="js-reveal divide-hairline border-hairline divide-y border-y lg:col-span-8">
          {items.map((item, index) => (
            <details key={item.q} name="faq" open={index === 0} className="group">
              <summary className="font-heading text-ink flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <CaretDownIcon className="text-ink-muted size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="text-ink-muted pb-6 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
