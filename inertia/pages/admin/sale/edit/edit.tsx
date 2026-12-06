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

export default function SaleEdit({
  sale,
  plasticSeeds,
}: InertiaProps<{ sale: Data.SaleNote.Variants['withItems']; plasticSeeds: Data.PlasticSeed[] }>) {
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
      buyerName: sale.buyerName,
      transactionDate: new Date(sale.transactionDate),
      items:
        sale.items?.map((item) => ({
          plasticSeed: { type: 'existing', value: item.plasticSeedId },
          pricePerKg: Number(item.pricePerKg),
          weightKg: item.weightKg,
        })) ?? [],
    },
  })

  const onSubmit = useCallback(
    async function onSubmit(data: UpsertSaleSchema) {
      const newData = {
        ...data,
        transactionDate: format(data.transactionDate, 'yyyy-MM-dd'),
      }

      router.visit(
        { route: 'admin.sales.update', routeParams: { id: sale.id } },
        {
          method: 'put',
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
    [router, setError, sale]
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Penjualan', href: '/sales' },
        { label: 'Ubah Nota Penjualan' },
      ]}
    >
      <Head title="Ubah Nota Penjualan" />

      <PageHeader title="Ubah Nota Penjualan" />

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
