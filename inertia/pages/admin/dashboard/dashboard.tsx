import { LatestTransactionTable } from './_components/latest-transaction-table'
import { RangeFilter } from './_components/range-filter'
import { TransactionChart } from './_components/transaction-chart'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Head } from '@inertiajs/react'
import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  ExclamationMarkIcon,
  PackageIcon,
  ScalesIcon,
} from '@phosphor-icons/react/ssr'

import { formatCurrency } from '@/lib/utils/currency'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'
import type { Icon } from '@phosphor-icons/react'

export default function Dashboard({
  outcome,
  outcomeKg,
  income,
  incomeKg,
  latestTransaction,
  incomeChart,
  outcomeChart,
  filters: { range },
}: InertiaProps<{
  outcome: number
  outcomeKg: number
  income: number
  incomeKg: number
  latestTransaction: Data.LatestTransaction[]
  incomeChart: Record<string, number>
  outcomeChart: Record<string, number>
  filters: { range: 'today' | 'week' | 'month' }
}>) {
  return (
    <AdminLayout breadcrumbs={[{ label: 'Dashboard', href: '/' }]}>
      <Head title="Dashboard" />

      <PageHeader title="Dashboard" description="Ringkasan transaksi dan aktivitas Lautan Plastik.">
        <RangeFilter range={range} />
      </PageHeader>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Pembelian"
          value={formatCurrency(outcome, { currency: 'IDR', locale: 'id-ID' })}
          icon={ArrowDownLeftIcon}
          tone="rose"
        />
        <StatCard
          label="Penjualan"
          value={formatCurrency(income, { currency: 'IDR', locale: 'id-ID' })}
          icon={ArrowUpRightIcon}
          tone="emerald"
        />
        <StatCard
          label="Pembelian (KG)"
          value={`${outcomeKg} kg`}
          icon={PackageIcon}
          tone="amber"
        />
        <StatCard label="Penjualan (KG)" value={`${incomeKg} kg`} icon={ScalesIcon} tone="sky" />
      </section>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>
            <h2 className="text-base font-semibold">Grafik Transaksi</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionChart incomeChart={incomeChart} outcomeChart={outcomeChart} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>
            <h2 className="text-base font-semibold">Transaksi Terbaru</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {latestTransaction.length === 0 ? (
            <Empty className="border border-dashed bg-white">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <ExclamationMarkIcon />
                </EmptyMedia>
                <EmptyTitle>Belum ada transaksi terkini</EmptyTitle>
              </EmptyHeader>
            </Empty>
          ) : (
            <LatestTransactionTable data={latestTransaction} />
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  )
}

const statTones = {
  rose: 'bg-rose-50 text-rose-600 ring-rose-100',
  emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  sky: 'bg-sky-50 text-sky-600 ring-sky-100',
} as const

function StatCard({
  label,
  value,
  icon: IconComponent,
  tone,
}: {
  label: string
  value: string
  icon: Icon
  tone: keyof typeof statTones
}) {
  return (
    <div className="bg-card flex items-start justify-between gap-4 rounded-xl border p-5 shadow-xs">
      <div className="flex flex-col gap-1">
        <span className="text-muted-foreground text-sm font-medium">{label}</span>
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{value}</span>
      </div>
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 ${statTones[tone]}`}
      >
        <IconComponent className="size-5" />
      </div>
    </div>
  )
}
