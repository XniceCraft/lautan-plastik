import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Link } from '@adonisjs/inertia/react'
import { usePage } from '@inertiajs/react'

import { urlFor } from '@/client'

import type { NavigationGroupProps } from './types'

function isActiveUrl(currentUrl: string, href: string) {
  const path = currentUrl.split('?')[0].replace(/\/$/, '') || '/'
  const target = href.replace(/\/$/, '') || '/'

  if (target === '/') return path === '/'
  return path === target || path.startsWith(`${target}/`)
}

export function NavigationGroup({ label, items }: NavigationGroupProps) {
  const { url } = usePage()

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-muted-foreground text-[0.7rem] font-semibold tracking-wider uppercase">
        {label}
      </SidebarGroupLabel>
      <SidebarMenu className="gap-1">
        {items.map((item) => {
          const isActive = isActiveUrl(url, urlFor(item.href))

          return (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                isActive={isActive}
                tooltip={item.label}
                render={<Link route={item.href} />}
                className="data-active:bg-primary/10 data-active:text-primary data-active:hover:bg-primary/15 data-active:[&_svg]:text-primary h-9 rounded-lg font-medium"
              >
                <item.icon className="size-4.5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
