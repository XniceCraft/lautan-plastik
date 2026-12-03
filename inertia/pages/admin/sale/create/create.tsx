import { useCallback } from 'react'

import { UpsertForm } from '../_components/upsert-form'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Head } from '@inertiajs/react'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'

import { upsertSaleSchema, type UpsertSaleSchema } from '@/lib/schema/sale'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

export default function SaleCreate({
  plasticSeeds,
}: InertiaProps<{ plasticSeeds: Data.PlasticSeed[] }>) {
  const router = useRouter()
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<UpsertSaleSchema>({
    resolver: zodResolver(upsertSaleSchema),
    defaultValues: {
      buyerName: '',
      transactionDate: new Date(),
      items: [],
    },
  })

  const onSubmit = useCallback(
    async function onSubmit(data: UpsertSaleSchema) {
      const newData = {
        ...data,
        transactionDate: format(data.transactionDate, 'yyyy-MM-dd'),
      }

      router.visit(
        { route: 'admin.sales.store' },
        {
          method: 'post',
          data: newData,
          preserveState: true,
          onError: (errors) => {
            Object.entries(errors).forEach(([field, message]) => {
              setError(field as keyof UpsertSaleSchema, { message })
            })
          },
        }
      )
    },
    [router, setError]
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Penjualan', href: '/sales' },
        { label: 'Buat Nota' },
      ]}
    >
      <Head title="Buat Nota Penjualan" />

      <PageHeader title="Buat Nota Penjualan" />

      <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
        <UpsertForm
          control={control}
          errors={errors}
          reset={reset}
          isSubmitting={isSubmitting}
          plasticSeeds={plasticSeeds}
        />
      </form>
    </AdminLayout>
  )
}
