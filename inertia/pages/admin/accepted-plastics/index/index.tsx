import { useRef } from 'react'

import { DeleteModal, type DeleteAcceptedPlasticModalRef } from './_components/delete-modal'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Link } from '@adonisjs/inertia/react'
import { Head } from '@inertiajs/react'
import { PlusIcon } from '@phosphor-icons/react/ssr'

import { useAcceptedPlasticColumns } from '@/lib/table/accepted-plastics'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'
import type { Data } from '@generated/data'

export default function AcceptedPlasticsIndex({
  acceptedPlastics,
  filters,
}: InertiaProps<{
  acceptedPlastics: Paginate<Data.AcceptedPlastic[]>
  filters: { q: string }
}>) {
  const deleteModalRef = useRef<DeleteAcceptedPlasticModalRef>(null)
  const columns = useAcceptedPlasticColumns({ deleteModalRef })

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Plastik Diterima', href: '/accepted-plastics' },
      ]}
    >
      <Head title="Plastik Diterima" />
      <PageHeader
        title="Plastik Diterima"
        description="Atur jenis plastik bekas yang diterima dari pemasok."
      >
        <Button render={<Link route="admin.accepted-plastics.create" />}>
          <PlusIcon />
          Tambah Plastik
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={acceptedPlastics.data ?? []}
        pagination={acceptedPlastics.metadata}
        search={{ value: filters.q, placeholder: 'Cari nama atau jenis plastik...' }}
      />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
