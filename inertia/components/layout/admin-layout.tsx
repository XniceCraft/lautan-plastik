import { Fragment } from 'react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { Link } from '@adonisjs/inertia/react'
import { Link as InertiaLink, usePage } from '@inertiajs/react'
import { ArrowDownLeftIcon, ArrowUpRightIcon, HouseIcon, RecycleIcon } from '@phosphor-icons/react'

export type BreadcrumbEntry = {
  label: string
  href?: string
}

const navGroups = [
  {
    label: 'Ringkasan',
    items: [{ label: 'Dashboard', href: '/', icon: HouseIcon }],
  },
  {
    label: 'Transaksi',
    items: [
      { label: 'Pembelian (Masuk)', href: '/purchases', icon: ArrowDownLeftIcon },
      { label: 'Penjualan (Keluar)', href: '/sales', icon: ArrowUpRightIcon },
    ],
  },
]

export function AdminLayout({
  breadcrumbs,
  children,
}: {
  breadcrumbs?: BreadcrumbEntry[]
  children?: React.ReactNode
}) {
  const { url } = usePage()

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link route="admin.dashboard" />}
                tooltip="Lautan Plastik"
              >
                <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
                  <RecycleIcon />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Lautan Plastik</span>
                  <span className="text-muted-foreground text-xs">Trading Plastik</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          {navGroups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const Icon = item.icon
                    const isActive = url === item.href || url.startsWith(`${item.href}/`)

                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          isActive={isActive}
                          tooltip={item.label}
                          render={<InertiaLink href={item.href} aria-label={item.label} />}
                        >
                          <Icon />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        {/* <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <SidebarMenuButton size="lg" tooltip={user?.name ?? user?.email ?? 'Akun'} />
                  }
                >
                  <div className="bg-muted flex size-8 items-center justify-center rounded-lg text-xs font-semibold uppercase">
                    {(user?.name ?? user?.email ?? 'A').slice(0, 2)}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col text-left leading-tight">
                    <span className="truncate text-sm font-medium">{user?.name ?? 'Admin'}</span>
                    <span className="text-muted-foreground truncate text-xs">{user?.email}</span>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Akun Pengguna</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <SignOutIcon />
                      Keluar
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter> */}
        <SidebarRail />
      </Sidebar>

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
