import { ComponentProps } from 'react'

import { NavigationGroup } from './navigation-group'
import { NavigationUser } from './navigation-user'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import {
  RecycleIcon,
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  HouseIcon,
  BeerBottleIcon,
  PackageIcon,
  RecycleIcon as RecycleOutlineIcon,
  GearIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react/ssr'

import type { NavigationGroupProps } from './types'

const adminSidebarNavigations: NavigationGroupProps[] = [
  {
    label: 'Ringkasan',
    items: [{ label: 'Dashboard', href: 'admin.dashboard', icon: HouseIcon }],
  },
  {
    label: 'Transaksi',
    items: [
      { label: 'Pembelian (Masuk)', href: 'admin.purchases.index', icon: ArrowDownLeftIcon },
      { label: 'Penjualan (Keluar)', href: 'admin.sales.index', icon: ArrowUpRightIcon },
    ],
  },
  {
    label: 'Master Data',
    items: [{ label: 'Biji Plastik', href: 'admin.plastic-seed.index', icon: BeerBottleIcon }],
  },
  {
    label: 'Konten Landing Page',
    items: [
      { label: 'Produk', href: 'admin.products.index', icon: PackageIcon },
      {
        label: 'Plastik Diterima',
        href: 'admin.accepted-plastics.index',
        icon: RecycleOutlineIcon,
      },
      { label: 'Pengaturan Situs', href: 'admin.site-settings.index', icon: GearIcon },
      { label: 'Permintaan', href: 'admin.inquiries.index', icon: EnvelopeSimpleIcon },
    ],
  },
]

export function AdminSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <TooltipProvider>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader className="border-b">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div className="bg-primary text-primary-foreground flex aspect-square size-9 items-center justify-center rounded-lg shadow-sm">
                  <RecycleIcon className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Lautan Plastik</span>
                  <span className="text-muted-foreground text-xs">Admin Panel</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent className="gap-2 py-2">
          {adminSidebarNavigations.map((item) => (
            <NavigationGroup key={item.label} label={item.label} items={item.items} />
          ))}
        </SidebarContent>
        <SidebarRail />
        <SidebarFooter className="border-t">
          <NavigationUser />
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  )
}
