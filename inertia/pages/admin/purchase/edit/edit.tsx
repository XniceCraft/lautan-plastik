import { useCallback } from 'react'

import { UpsertForm } from '../_components/upsert-form'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Head } from '@inertiajs/react'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'

import { upsertPurchaseSchema, type UpsertPurchaseSchema } from '@/lib/schema/purchase'

import type { InertiaProps } from '@/types'
import type { Data } from '@generated/data'

export default function PurchaseEdit({
  purchase,
}: InertiaProps<{ purchase: Data.PurchaseNote.Variants['withItems'] }>) {
  const router = useRouter()
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<UpsertPurchaseSchema>({
    resolver: zodResolver(upsertPurchaseSchema),
    defaultValues: {
      sellerName: purchase.sellerName,
      transactionDate: new Date(purchase.transactionDate),
      items:
        purchase.items?.map((item) => ({
          plasticType: item.plasticType,
          pricePerKg: Number(item.pricePerKg),
          weightKgs: item.weightKgs.map((value) => ({ value })),
        })) ?? [],
    },
  })

  console.log(purchase)

  const onSubmit = useCallback(
    async function onSubmit(data: UpsertPurchaseSchema) {
      const newData = {
        ...data,
        transactionDate: format(data.transactionDate, 'yyyy-MM-dd'),
        items: data.items.map((item) => ({
          ...item,
          weightKgs: item.weightKgs.map((value) => value.value),
        })),
      }

      router.visit(
        { route: 'admin.purchases.update', routeParams: { id: purchase.id } },
        {
          method: 'put',
          data: newData,
          preserveState: true,
          onError: (errors) => {
            Object.entries(errors).forEach(([field, message]) => {
              setError(field as keyof UpsertPurchaseSchema, { message })
            })
          },
        }
      )
    },
    [router, setError, purchase]
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Pembelian', href: '/purchases' },
        { label: 'Ubah Nota Pembelian' },
      ]}
    >
      <Head title="Ubah Nota Pembelian" />

      <PageHeader title="Ubah Nota Pembelian" />

      <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
        <UpsertForm control={control} errors={errors} reset={reset} isSubmitting={isSubmitting} />
      </form>
    </AdminLayout>
  )
}
