import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Head } from '@inertiajs/react'

import { formatCurrency } from '@/lib/utils/currency'

import type { InertiaProps } from '@/types'

export default function Dashboard({
  outcome,
  outcomeKg,
}: InertiaProps<{ outcome: number; outcomeKg: number }>) {
  return (
    <AdminLayout breadcrumbs={[{ label: 'Dashboard', href: '/' }]}>
      <Head title="Dashboard" />

      <PageHeader title="Dashboard" description="Lautan Plastik" />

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
    </AdminLayout>
  )
}
