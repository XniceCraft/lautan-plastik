import { useRef } from 'react'

import { DeleteModal, type DeleteProductModalRef } from './_components/delete-modal'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link } from '@adonisjs/inertia/react'
import { Head } from '@inertiajs/react'
import { PlusIcon } from '@phosphor-icons/react/ssr'

import { useProductColumns } from '@/lib/table/products'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'
import type { Data } from '@generated/data'

export default function ProductsIndex({
  products,
  filters,
}: InertiaProps<{
  products: Paginate<Data.Product[]>
  filters: { q: string }
}>) {
  const deleteModalRef = useRef<DeleteProductModalRef>(null)
  const columns = useProductColumns({ deleteModalRef })

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Produk', href: '/products' },
      ]}
    >
      <Head title="Produk" />
      <PageHeader title="Produk" description="Kelola katalog produk biji plastik di landing page.">
        <Button render={<Link route="admin.products.create" />}>
          <PlusIcon />
          Tambah Produk
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={products.data ?? []}
        pagination={products.metadata}
        search={{ value: filters.q, placeholder: 'Cari nama atau jenis produk...' }}
      />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
