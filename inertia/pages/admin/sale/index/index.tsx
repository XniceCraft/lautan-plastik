import { useCallback, useRef } from 'react'

import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DeleteDialog, type DeleteDialogRef } from '@/components/responsive-dialog/delete-dialog'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link, useRouter } from '@adonisjs/inertia/react'
import { Head } from '@inertiajs/react'

import { useSaleColumns } from '@/lib/table/sales'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'
import type { Data } from '@generated/data'

export default function SalesIndex({
  sales,
}: InertiaProps<{ sales: Paginate<Data.SaleNote.Variants['withItems'][]> }>) {
  const router = useRouter()
  const deleteDialogRef = useRef<DeleteDialogRef>(null)
  const columns = useSaleColumns({ deleteDialogRef })

  const onSaleDelete = useCallback(
    (identifier: string | number) => {
      router.visit(
        { route: 'admin.sales.destroy', routeParams: { id: identifier } },
        {
          method: 'delete',
          preserveState: true,
        }
      )
    },
    [router]
  )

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

      <DataTable columns={columns} data={sales.data ?? []} pagination={sales.metadata} />

      <DeleteDialog ref={deleteDialogRef} title="Penjualan" onDelete={onSaleDelete} />
    </AdminLayout>
  )
}
