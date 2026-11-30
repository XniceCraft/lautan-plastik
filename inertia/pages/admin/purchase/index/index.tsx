import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'

import { purchaseColumns } from '@/lib/table/purchase'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function PurchaseIndex({
  purchases,
}: InertiaProps<{ purchases: Paginate<Data.PurchaseNote.Variants['withItems'][]> }>) {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Pembelian', href: '/purchases' },
      ]}
    >
      <Head title="Nota Pembelian" />

      <PageHeader title="Nota Pembelian">
        <Button nativeButton={false} render={<Link route="admin.purchases.create" />}>
          Tambah Nota Pembelian
        </Button>
      </PageHeader>

      <DataTable
        columns={purchaseColumns}
        data={purchases.data ?? []}
        pagination={purchases.metadata}
      />
    </AdminLayout>
  )
}
