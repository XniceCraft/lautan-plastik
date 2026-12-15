import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Link, useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

import { upsertProductSchema } from '@/lib/schema/product'

import type { UpsertProductSchema } from '@/lib/schema/product'
import type { Data } from '@generated/data'
import type { Control, FieldPath, FieldPathByValue } from 'react-hook-form'

export function UpsertForm({ product }: { product?: Data.Product }) {
  const formId = useId()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { control, handleSubmit, setError } = useForm<UpsertProductSchema>({
    resolver: zodResolver(upsertProductSchema),
    defaultValues: {
      slug: product?.slug ?? '',
      plasticType: product?.plasticType ?? '',
      nameId: product?.nameId ?? '',
      nameEn: product?.nameEn ?? '',
      descriptionId: product?.descriptionId ?? '',
      descriptionEn: product?.descriptionEn ?? '',
      colorId: product?.colorId ?? '',
      colorEn: product?.colorEn ?? '',
      grade: product?.grade ?? '',
      applicationId: product?.applicationId ?? '',
      applicationEn: product?.applicationEn ?? '',
      bagWeightKg: product?.bagWeightKg ?? 25,
      specs: product?.specs ?? [],
      sortOrder: product?.sortOrder ?? 0,
      isPublished: product?.isPublished ?? true,
    },
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'specs' })

  function onSubmit(data: UpsertProductSchema) {
    const visitOptions = {
      data,
      forceFormData: true,
      preserveState: true,
      onStart: () => setIsSubmitting(true),
      onFinish: () => setIsSubmitting(false),
      onError: (errors: Record<string, string>) => {
        Object.entries(errors).forEach(([field, message]) => {
          setError(field as FieldPath<UpsertProductSchema>, { message })
        })
      },
    }

    if (product) {
      router.visit(
        { route: 'admin.products.update', routeParams: { id: product.id } },
        { method: 'put', ...visitOptions }
      )
    } else {
      router.visit({ route: 'admin.products.store' }, { method: 'post', ...visitOptions })
    }
  }

  return (
    <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup className="grid gap-4 md:grid-cols-2">
        <SectionHeading
          title="Informasi Produk"
          description="Nama dan identitas produk yang tampil di katalog."
        />
        <FormInput control={control} name="slug" label="Slug" id={formId} />
        <FormInput control={control} name="plasticType" label="Jenis plastik" id={formId} />
        <FormInput control={control} name="nameId" label="Nama (Indonesia)" id={formId} />
        <FormInput control={control} name="nameEn" label="Nama (Inggris)" id={formId} />
        <FormTextarea
          control={control}
          name="descriptionId"
          label="Deskripsi (Indonesia)"
          id={formId}
        />
        <FormTextarea
          control={control}
          name="descriptionEn"
          label="Deskripsi (Inggris)"
          id={formId}
        />
        <SectionHeading
          title="Detail Produk"
          description="Spesifikasi teknis dan aplikasi produk."
        />
        <FormInput control={control} name="colorId" label="Warna (Indonesia)" id={formId} />
        <FormInput control={control} name="colorEn" label="Warna (Inggris)" id={formId} />
        <FormInput control={control} name="grade" label="Grade" id={formId} />
        <FormTextarea
          control={control}
          name="applicationId"
          label="Aplikasi (Indonesia)"
          id={formId}
        />
        <FormTextarea
          control={control}
          name="applicationEn"
          label="Aplikasi (Inggris)"
          id={formId}
        />
        <FormInput
          control={control}
          name="bagWeightKg"
          label="Berat karung (kg)"
          id={formId}
          type="number"
        />
        <FormInput
          control={control}
          name="sortOrder"
          label="Urutan tampil"
          id={formId}
          type="number"
        />
        <SectionHeading
          title="Media & Publikasi"
          description="Foto produk dan pengaturan tampil di landing page."
        />
        {product?.imagePath ? (
          <div className="md:col-span-2">
            <p className="text-muted-foreground mb-2 text-xs">Foto saat ini</p>
            <img
              src={`/uploads/${product.imagePath}`}
              alt={product.nameId}
              className="h-28 w-44 rounded-lg border object-cover"
            />
          </div>
        ) : null}
        <Controller
          control={control}
          name="image"
          render={({ field: { onChange, name, ref: inputRef }, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-image`}>
                Foto produk (JPG, PNG, WebP, maks. 2 MB)
              </FieldLabel>
              <Input
                id={`${formId}-image`}
                name={name}
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => onChange(event.target.files?.[0])}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="space-y-2 md:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium">Spesifikasi produk</span>
              <p className="text-muted-foreground text-xs">
                Pasangan label dan nilai yang tampil di katalog.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ labelId: '', labelEn: '', value: '' })}
            >
              Tambah spesifikasi
            </Button>
          </div>
          {fields.map((spec, index) => (
            <div className="grid items-start gap-2 md:grid-cols-[1fr_1fr_1fr_auto]" key={spec.id}>
              <FormInput
                control={control}
                name={`specs.${index}.labelId`}
                label="Label ID"
                id={formId}
              />
              <FormInput
                control={control}
                name={`specs.${index}.labelEn`}
                label="Label EN"
                id={formId}
              />
              <FormInput
                control={control}
                name={`specs.${index}.value`}
                label="Nilai"
                id={formId}
              />
              <Button
                type="button"
                variant="ghost"
                className="mt-7"
                aria-label="Hapus spesifikasi"
                onClick={() => remove(index)}
              >
                ×
              </Button>
            </div>
          ))}
        </div>
        <Controller
          control={control}
          name="isPublished"
          render={({ field }) => (
            <FieldLabel className="flex items-center gap-2 text-sm md:col-span-2">
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              Tampilkan di landing page
            </FieldLabel>
          )}
        />
        <div className="mt-2 flex gap-2 border-t pt-4 md:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            <FloppyDiskIcon /> Simpan
          </Button>
          <Button variant="outline" render={<Link route="admin.products.index" />}>
            <XIcon /> Batalkan
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}

function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mt-2 border-b pb-2 md:col-span-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && <p className="text-muted-foreground text-xs">{description}</p>}
    </div>
  )
}

function FormInput({
  control,
  name,
  label,
  id,
  type = 'text',
}: {
  control: Control<UpsertProductSchema>
  name: FieldPathByValue<UpsertProductSchema, string | number>
  label: string
  id: string
  type?: 'text' | 'number'
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`${id}-${name}`}>{label}</FieldLabel>
          <Input
            {...field}
            id={`${id}-${name}`}
            type={type}
            min={type === 'number' ? 0 : undefined}
            step={name === 'bagWeightKg' ? '0.01' : undefined}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}

function FormTextarea({
  control,
  name,
  label,
  id,
}: {
  control: Control<UpsertProductSchema>
  name: FieldPathByValue<UpsertProductSchema, string>
  label: string
  id: string
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`${id}-${name}`}>{label}</FieldLabel>
          <Textarea {...field} id={`${id}-${name}`} aria-invalid={fieldState.invalid} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
