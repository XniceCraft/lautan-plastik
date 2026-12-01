import { Fragment } from 'react'

import { AdminSidebar } from '@/components/sidebar/admin-sidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Link as InertiaLink } from '@inertiajs/react'

export type BreadcrumbEntry = {
  label: string
  href?: string
}

export function AdminLayout({
  breadcrumbs,
  children,
}: {
  breadcrumbs?: BreadcrumbEntry[]
  children?: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            {breadcrumbs ? (
              <Breadcrumb>
                <BreadcrumbList>
                  {breadcrumbs.map((entry, index) => {
                    const isLast = index === breadcrumbs.length - 1
                    return (
                      <Fragment key={`${entry.label}-${index}`}>
                        {index > 0 && <BreadcrumbSeparator />}
                        <BreadcrumbItem>
                          {isLast || !entry.href ? (
                            <BreadcrumbPage>{entry.label}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink
                              render={<InertiaLink href={entry.href} aria-label={entry.label} />}
                            >
                              {entry.label}
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      </Fragment>
                    )
                  })}
                </BreadcrumbList>
              </Breadcrumb>
            ) : null}
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
