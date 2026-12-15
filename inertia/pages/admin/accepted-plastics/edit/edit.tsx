import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Head } from '@inertiajs/react'

import { UpsertForm } from '@/pages/admin/accepted-plastics/_components/upsert-form'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

export default function AcceptedPlasticsEdit({
  acceptedPlastic,
}: InertiaProps<{ acceptedPlastic: Data.AcceptedPlastic }>) {
  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Plastik Diterima', href: '/accepted-plastics' },
        { label: 'Ubah Plastik Diterima' },
      ]}
    >
      <Head title="Ubah Plastik Diterima" />
      <PageHeader title="Ubah Plastik Diterima" />
      <UpsertForm key={acceptedPlastic.id} acceptedPlastic={acceptedPlastic} />
    </AdminLayout>
  )
}
