import { useRef } from 'react'

import { DeleteModal, DeleteInquiryModalRef } from './_components/delete-modal'
import { UpsertModal, UpsertInquiryModalRef } from './_components/upsert-modal'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { DataTable } from '@/components/table/data-table'
import { Button } from '@/components/ui/button'
import { Data } from '@generated/data'
import { Head } from '@inertiajs/react'
import { PlusIcon } from '@phosphor-icons/react/ssr'

import { useInquiryColumns } from '@/lib/table/inquiries'

import type { InertiaProps } from '@/types'
import type { Paginate } from '@/types/paginate'

export default function InquiriesIndex({
  inquiries,
  filters,
}: InertiaProps<{
  inquiries: Paginate<Data.Inquiry[]>
  filters: { q: string }
}>) {
  const upsertModalRef = useRef<UpsertInquiryModalRef>(null)
  const deleteModalRef = useRef<DeleteInquiryModalRef>(null)
  const columns = useInquiryColumns({ upsertModalRef, deleteModalRef })

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Permintaan', href: '/inquiries' },
      ]}
    >
      <Head title="Permintaan" />
      <PageHeader
        title="Permintaan"
        description="Daftar permintaan penawaran yang dikirim dari landing page."
      >
        <Button onClick={() => upsertModalRef.current?.open({ mode: 'create' })}>
          <PlusIcon />
          Tambah Permintaan
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={inquiries.data ?? []}
        pagination={inquiries.metadata}
        search={{ value: filters.q, placeholder: 'Cari nama, perusahaan, email, atau produk...' }}
      />
      <UpsertModal ref={upsertModalRef} />
      <DeleteModal ref={deleteModalRef} />
    </AdminLayout>
  )
}
