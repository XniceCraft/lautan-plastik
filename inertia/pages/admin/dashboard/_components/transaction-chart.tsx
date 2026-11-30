'use client'

import { useMemo } from 'react'

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { formatCurrency } from '@/lib/utils/currency'

import type { ChartConfig } from '@/components/ui/chart'

type ChartResult = Record<string, number>

interface TransactionChartProps {
  incomeChart: ChartResult
  outcomeChart: ChartResult
}

const chartConfig = {
  outcome: { label: 'Pembelian', color: 'hsl(221 83% 53%)' },
  income: { label: 'Penjualan', color: 'hsl(32 95% 44%)' },
} satisfies ChartConfig

// Created once and reused
const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

const compactFormatter = new Intl.NumberFormat('id-ID', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const formatDate = (date: string) => dateFormatter.format(new Date(date))
const formatAxis = (value: number) => compactFormatter.format(value)

function toChartData(income: ChartResult, outcome: ChartResult) {
  const dates = Object.keys({ ...income, ...outcome }).sort()

  return dates.map((date) => ({
    date,
    income: income[date] ?? 0,
    outcome: outcome[date] ?? 0,
  }))
}

export function TransactionChart({ incomeChart, outcomeChart }: TransactionChartProps) {
  const data = useMemo(() => toChartData(incomeChart, outcomeChart), [incomeChart, outcomeChart])

  return (
    <ChartContainer config={chartConfig} className="h-52 w-full">
      <BarChart accessibilityLayer data={data} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
          tickFormatter={formatDate}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={72}
          tickFormatter={formatAxis}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(label) => formatDate(String(label))}
              formatter={(value, name) => (
                <div className="flex w-full items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: `var(--color-${name})` }}
                  />
                  <span className="text-muted-foreground">
                    {chartConfig[name as keyof typeof chartConfig]?.label ?? name}
                  </span>
                  <span className="ml-auto pl-3 font-medium tabular-nums">
                    {formatCurrency(Number(value), { currency: 'IDR', locale: 'id-ID' })}
                  </span>
                </div>
              )}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} verticalAlign="top" />
        <Bar dataKey="outcome" fill="var(--color-outcome)" radius={[3, 3, 0, 0]} maxBarSize={40} />
        <Bar dataKey="income" fill="var(--color-income)" radius={[3, 3, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ChartContainer>
  )
}
