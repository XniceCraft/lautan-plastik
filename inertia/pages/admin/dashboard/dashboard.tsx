import { LatestTransactionTable } from './_components/latest-transaction-table'
import { RangeFilter } from './_components/range-filter'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Head } from '@inertiajs/react'

import { formatCurrency } from '@/lib/utils/currency'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

export default function Dashboard({
  outcome,
  outcomeKg,
  latestTransaction,
  filters: { range },
}: InertiaProps<{
  outcome: number
  outcomeKg: number
  latestTransaction: Data.LatestTransaction[]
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
              {formatCurrency(outcome, { currency: 'IDR', locale: 'id-ID' })}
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
            <p className="text-2xl font-semibold">{outcomeKg}kg</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Transaksi Terbaru</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LatestTransactionTable data={latestTransaction} />
        </CardContent>
      </Card>
    </AdminLayout>
  )
}
