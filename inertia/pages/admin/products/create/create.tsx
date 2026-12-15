import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Head } from '@inertiajs/react'

import { UpsertForm } from '@/pages/admin/products/_components/upsert-form'

export default function ProductsCreate() {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Produk', href: '/products' },
        { label: 'Tambah Produk' },
      ]}
    >
      <Head title="Tambah Produk" />
      <PageHeader title="Tambah Produk" />
      <UpsertForm />
    </AdminLayout>
  )
}
