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
import {
  RecycleIcon,
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  HouseIcon,
  BeerBottleIcon,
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
    label: 'Benda',
    items: [{ label: 'Biji Plastik', href: 'admin.plastic-seed.index', icon: BeerBottleIcon }],
  },
]

export function AdminSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <RecycleIcon size={4} />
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
        {adminSidebarNavigations.map((item) => (
          <NavigationGroup key={item.label} label={item.label} items={item.items} />
        ))}
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <NavigationUser />
      </SidebarFooter>
    </Sidebar>
  )
}
