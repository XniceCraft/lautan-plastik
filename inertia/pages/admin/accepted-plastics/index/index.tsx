import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { useAcceptedPlasticColumns } from '@/lib/table/accepted-plastics'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'
import { PlusIcon } from '@phosphor-icons/react/ssr'
import { useRef } from 'react'

import { DeleteModal, DeleteAcceptedPlasticModalRef } from './_components/delete-modal'
import { UpsertModal, UpsertAcceptedPlasticModalRef } from './_components/upsert-modal'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function AcceptedPlasticsIndex({
  acceptedPlastics,
  filters,
}: InertiaProps<{
  acceptedPlastics: Paginate<Data.AcceptedPlastic[]>
  filters: { q: string }
}>) {
  const upsertModalRef = useRef<UpsertAcceptedPlasticModalRef>(null)
  const deleteModalRef = useRef<DeleteAcceptedPlasticModalRef>(null)
  const columns = useAcceptedPlasticColumns({ upsertModalRef, deleteModalRef })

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
        <Button onClick={() => upsertModalRef.current?.open({ mode: 'create' })}>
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
      <UpsertModal ref={upsertModalRef} />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
