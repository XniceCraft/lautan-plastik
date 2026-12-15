import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Head } from '@inertiajs/react'

import { UpsertForm } from '@/pages/admin/accepted-plastics/_components/upsert-form'

export default function AcceptedPlasticsCreate() {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Plastik Diterima', href: '/accepted-plastics' },
        { label: 'Tambah Plastik Diterima' },
      ]}
    >
      <Head title="Tambah Plastik Diterima" />
      <PageHeader title="Tambah Plastik Diterima" />
      <UpsertForm />
    </AdminLayout>
  )
}
