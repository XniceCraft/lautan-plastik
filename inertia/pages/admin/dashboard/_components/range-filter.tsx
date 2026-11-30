import { useCallback, useState } from 'react'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { router } from '@inertiajs/core'

type Range = 'today' | 'week' | 'month'

export function RangeFilter({ range: currentRange = 'today' }: { range?: Range }) {
  const [range, setRange] = useState(currentRange)

  const onRangeChange = useCallback(
    (value: string[]) => {
      router.reload({
        method: 'get',
        data: { range: value[0] },
        replace: true,
      })

      setRange(value[0] as Range)
    },
    [setRange]
  )

  return (
    <ToggleGroup
      variant="outline"
      spacing={0}
      value={[range]}
      onValueChange={onRangeChange}
      aria-label="Date range"
    >
      <ToggleGroupItem
        value="today"
        className="text-muted-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
      >
        Hari ini
      </ToggleGroupItem>
      <ToggleGroupItem
        value="week"
        className="text-muted-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
      >
        Minggu ini
      </ToggleGroupItem>
      <ToggleGroupItem
        value="month"
        className="text-muted-foreground data-pressed:bg-primary data-pressed:text-primary-foreground"
      >
        Bulan ini
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
