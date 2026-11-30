import { useCallback } from 'react'

import { PlasticItem } from './_components/plastic-item'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field, FieldError, FieldLabel, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Head } from '@inertiajs/react'
import { BooksIcon, FloppyDiskIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react/ssr'
import { format } from 'date-fns'
import { Controller, useFieldArray, useForm, Watch } from 'react-hook-form'

import { createPurchaseSchema, type CreatePurchaseSchema } from '@/lib/schema/purchase'

export default function PurchaseCreate() {
  const router = useRouter()
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<CreatePurchaseSchema>({
    resolver: zodResolver(createPurchaseSchema),
    defaultValues: {
      sellerName: '',
      transactionDate: new Date(),
      items: [],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  })

  const onSubmit = useCallback(
    async function onSubmit(data: CreatePurchaseSchema) {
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
              setError(field as keyof CreatePurchaseSchema, { message })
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
        <FieldSet className="gap-3">
          <h2 className="text-lg font-semibold">Data Transaksi</h2>
          <Card>
            <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Controller
                name="sellerName"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Nama Penjual</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="text"
                      max={255}
                      placeholder="Masukkan nama penjual"
                      required
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Controller
                name="transactionDate"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Tanggal Transaksi</FieldLabel>
                    <Popover>
                      <PopoverTrigger
                        render={
                          <Button
                            variant="outline"
                            id={field.name}
                            className="justify-start font-normal"
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pilih tanggal</span>}
                          </Button>
                        }
                      />
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          defaultMonth={field.value}
                        />
                      </PopoverContent>
                    </Popover>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </CardContent>
          </Card>
        </FieldSet>

        <FieldSet className="gap-3">
          <h2 className="text-lg font-semibold">Data Plastik</h2>
          {fields.length === 0 && (
            <Empty className="border border-dashed bg-white">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <BooksIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak ada plastik</EmptyTitle>
                <EmptyDescription>Belum ada plastik yang ditambahkan</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
          {fields.map((field, index) => (
            <Card key={field.id}>
              <CardHeader>
                <CardTitle className="space-x-5">
                  <h3 className="inline-block">Plastik {index + 1}</h3>
                  <Watch
                    control={control}
                    name={[`items.${index}.weightKgs`]}
                    render={([weightKgs]) => (
                      <div className="inline-block space-x-1">
                        <Badge variant="outline">{weightKgs.length} plastik</Badge>
                        <Badge variant="outline">
                          {weightKgs.reduce((acc, val) => acc + Number(val.value), 0)} kg
                        </Badge>
                      </div>
                    )}
                  />
                </CardTitle>
                <CardAction>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => remove(index)}
                  >
                    <TrashIcon />
                  </Button>
                </CardAction>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <Controller
                    name={`items.${index}.plasticType`}
                    control={control}
                    render={({ field: controllerField, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={controllerField.name}>Nama Plastik</FieldLabel>
                        <Input
                          {...controllerField}
                          id={controllerField.name}
                          type="text"
                          max={255}
                          placeholder="Masukkan nama plastik"
                          required
                          aria-invalid={fieldState.invalid}
                        />
                      </Field>
                    )}
                  />

                  <Controller
                    name={`items.${index}.pricePerKg`}
                    control={control}
                    render={({ field: controllerField, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={controllerField.name}>Harga Per Kilogram</FieldLabel>
                        <InputGroup>
                          <InputGroupAddon>
                            <InputGroupText>Rp.</InputGroupText>
                          </InputGroupAddon>
                          <InputGroupInput
                            {...controllerField}
                            id={controllerField.name}
                            type="number"
                            min={0}
                            step={1}
                            required
                            aria-invalid={fieldState.invalid}
                          />
                        </InputGroup>
                      </Field>
                    )}
                  />
                </div>
                <Separator />
                <PlasticItem index={index} control={control} />
              </CardContent>
            </Card>
          ))}
          <Button
            type="button"
            onClick={() => append({ plasticType: '', weightKgs: [], pricePerKg: 0 })}
          >
            <PlusIcon />
            Tambah Item Baru
          </Button>
        </FieldSet>
        {errors.items?.root && <FieldError errors={[errors.items.root]} />}
        <Separator />
        <Field orientation="horizontal">
          <Button type="submit" disabled={isSubmitting}>
            <FloppyDiskIcon />
            Simpan
          </Button>
          <Button type="button" variant="outline" disabled={isSubmitting} onClick={() => reset()}>
            Reset
          </Button>
        </Field>
      </form>
    </AdminLayout>
  )
}
