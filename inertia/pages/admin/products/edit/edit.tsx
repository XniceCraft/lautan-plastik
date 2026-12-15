import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Head } from '@inertiajs/react'

import { UpsertForm } from '@/pages/admin/products/_components/upsert-form'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

export default function ProductsEdit({ product }: InertiaProps<{ product: Data.Product }>) {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Produk', href: '/products' },
        { label: 'Ubah Produk' },
      ]}
    >
      <Head title="Ubah Produk" />
      <PageHeader title="Ubah Produk" />
      <UpsertForm key={product.id} product={product} />
    </AdminLayout>
  )
}
