import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { useProductColumns } from '@/lib/table/products'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'
import { PlusIcon } from '@phosphor-icons/react/ssr'
import { useRef } from 'react'

import { DeleteModal, DeleteProductModalRef } from './_components/delete-modal'
import { UpsertModal, UpsertProductModalRef } from './_components/upsert-modal'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function ProductsIndex({
  products,
  filters,
}: InertiaProps<{
  products: Paginate<Data.Product[]>
  filters: { q: string }
}>) {
  const upsertModalRef = useRef<UpsertProductModalRef>(null)
  const deleteModalRef = useRef<DeleteProductModalRef>(null)
  const columns = useProductColumns({ upsertModalRef, deleteModalRef })

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Produk', href: '/products' },
      ]}
    >
      <Head title="Produk" />
      <PageHeader title="Produk" description="Kelola katalog produk biji plastik di landing page.">
        <Button onClick={() => upsertModalRef.current?.open({ mode: 'create' })}>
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
      <UpsertModal ref={upsertModalRef} />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
