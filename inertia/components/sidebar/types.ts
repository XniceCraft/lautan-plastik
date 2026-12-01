import type { urlFor } from '@/client'
import type { Icon } from '@phosphor-icons/react'

export type NavigationGroupProps = {
  label: string
  items: { label: string; href: Parameters<typeof urlFor>[0]; icon: Icon }[]
}
