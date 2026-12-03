import { useCallback, useRef } from 'react'

import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DeleteDialog, DeleteDialogRef } from '@/components/responsive-dialog/delete-dialog'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link, useRouter } from '@adonisjs/inertia/react'
import { Head } from '@inertiajs/react'

import { usePurchaseColumns } from '@/lib/table/purchase'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'
import type { Data } from '@generated/data'

export default function PurchaseIndex({
  purchases,
}: InertiaProps<{ purchases: Paginate<Data.PurchaseNote.Variants['withItems'][]> }>) {
  const router = useRouter()
  const deleteDialogRef = useRef<DeleteDialogRef>(null)
  const columns = usePurchaseColumns({ deleteDialogRef })

  const onPurchaseDelete = useCallback(
    (identifier: string | number) => {
      router.visit(
        { route: 'admin.purchases.destroy', routeParams: { id: identifier } },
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
        { label: 'Pembelian', href: '/purchases' },
      ]}
    >
      <Head title="Nota Pembelian" />

      <PageHeader title="Nota Pembelian">
        <Button nativeButton={false} render={<Link route="admin.purchases.create" />}>
          Tambah Nota Pembelian
        </Button>
      </PageHeader>

      <DataTable columns={columns} data={purchases.data ?? []} pagination={purchases.metadata} />

      <DeleteDialog ref={deleteDialogRef} title="Pembelian" onDelete={onPurchaseDelete} />
    </AdminLayout>
  )
}
