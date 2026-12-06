export function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="bg-card overflow-hidden rounded-xl border shadow-xs">
      <div className="border-b px-6 py-4">
        <h2 className="text-base font-semibold">{title}</h2>
        {description && <p className="text-muted-foreground mt-0.5 text-sm">{description}</p>}
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}
