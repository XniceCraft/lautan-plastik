import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'

import { salesColumns } from '@/lib/table/sales'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function SalesIndex({
  sales,
}: InertiaProps<{ sales: Paginate<Data.SaleNote.Variants['withItems'][]> }>) {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Penjualan', href: '/sales' },
      ]}
    >
      <Head title="Nota Penjualan" />

      <PageHeader title="Nota Penjualan">
        <Button nativeButton={false} render={<Link route="admin.sales.create" />}>
          Tambah Nota Penjualan
        </Button>
      </PageHeader>

      <DataTable columns={salesColumns} data={sales.data ?? []} pagination={sales.metadata} />
    </AdminLayout>
  )
}
