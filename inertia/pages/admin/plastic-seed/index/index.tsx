import { useMemo, useRef } from 'react'

import { UpsertModal, UpsertPlasticSeedModalRef } from './_components/upsert-modal'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'

import { getPlasticSeedColumns } from '@/lib/table/plastic-seed'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function PlasticSeedIndex({
  plasticSeeds,
}: InertiaProps<{ plasticSeeds: Paginate<Data.PlasticSeed[]> }>) {
  const modalRef = useRef<UpsertPlasticSeedModalRef>(null)

  const columns = useMemo(
    () =>
      getPlasticSeedColumns((plasticSeed: Data.PlasticSeed) => {
        modalRef.current?.open({ mode: 'edit', plasticSeed })
      }),
    []
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Biji Plastic', href: '/plastic-seed' },
      ]}
    >
      <Head title="Biji Plastik" />

      <PageHeader title="Biji Plastik">
        <Button onClick={() => modalRef.current?.open({ mode: 'create' })}>
          Tambah Biji Plastik
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={plasticSeeds.data ?? []}
        pagination={plasticSeeds.metadata}
      />

      <UpsertModal ref={modalRef} />
    </AdminLayout>
  )
}
