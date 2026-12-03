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

export default function PurchaseCreate() {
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
      sellerName: '',
      transactionDate: new Date(),
      items: [],
    },
  })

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
        { route: 'admin.purchases.store' },
        {
          method: 'post',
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
    [router, setError]
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Pembelian', href: '/purchases' },
        { label: 'Buat Nota' },
      ]}
    >
      <Head title="Buat Nota Pembelian" />

      <PageHeader title="Buat Nota Barang Masuk" />

      <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
        <UpsertForm control={control} errors={errors} reset={reset} isSubmitting={isSubmitting} />
      </form>
    </AdminLayout>
  )
}
