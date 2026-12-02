import { useRef } from 'react'

import { DeleteModal, DeletePlasticSeedModalRef } from './_components/delete-modal'
import { UpsertModal, UpsertPlasticSeedModalRef } from './_components/upsert-modal'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'

import { usePlasticSeedColumns } from '@/lib/table/plastic-seed'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function PlasticSeedIndex({
  plasticSeeds,
}: InertiaProps<{ plasticSeeds: Paginate<Data.PlasticSeed[]> }>) {
  const upsertModalRef = useRef<UpsertPlasticSeedModalRef>(null)
  const deleteModalRef = useRef<DeletePlasticSeedModalRef>(null)

  const columns = usePlasticSeedColumns({ upsertModalRef, deleteModalRef })

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Biji Plastik', href: '/plastic-seed' },
      ]}
    >
      <Head title="Biji Plastik" />

      <PageHeader title="Biji Plastik">
        <Button onClick={() => upsertModalRef.current?.open({ mode: 'create' })}>
          Tambah Biji Plastik
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={plasticSeeds.data ?? []}
        pagination={plasticSeeds.metadata}
      />

      <UpsertModal ref={upsertModalRef} />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
