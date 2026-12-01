import { LatestTransactionTable } from './_components/latest-transaction-table'
import { RangeFilter } from './_components/range-filter'
import { TransactionChart } from './_components/transaction-chart'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Head } from '@inertiajs/react'
import { ExclamationMarkIcon } from '@phosphor-icons/react/ssr'

import { formatCurrency } from '@/lib/utils/currency'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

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

      <PageHeader title="Dashboard" description="Lautan Plastik">
        <RangeFilter range={range} />
      </PageHeader>

      <section className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-red-50">
          <CardHeader>
            <CardTitle>
              <h2>Pembelian</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {formatCurrency(outcome, { currency: 'IDR', locale: 'id-ID' })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-emerald-50">
          <CardHeader>
            <CardTitle>
              <h2>Penjualan</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {formatCurrency(income, { currency: 'IDR', locale: 'id-ID' })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-red-50">
          <CardHeader>
            <CardTitle>
              <h2>Pembelian (KG)</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{outcomeKg}kg</p>
          </CardContent>
        </Card>
        <Card className="bg-emerald-50">
          <CardHeader>
            <CardTitle>
              <h2>Penjualan (KG)</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{incomeKg}kg</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Grafik Transaksi</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionChart incomeChart={incomeChart} outcomeChart={outcomeChart} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Transaksi Terbaru</h2>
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
