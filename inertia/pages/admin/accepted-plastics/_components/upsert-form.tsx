import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Link, useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { Controller, useForm } from 'react-hook-form'

import { upsertAcceptedPlasticSchema } from '@/lib/schema/accepted-plastic'

import type { UpsertAcceptedPlasticSchema } from '@/lib/schema/accepted-plastic'
import type { Data } from '@generated/data'
import type { Control } from 'react-hook-form'

export function UpsertForm({ acceptedPlastic }: { acceptedPlastic?: Data.AcceptedPlastic }) {
  const formId = useId()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { control, handleSubmit, setError } = useForm<UpsertAcceptedPlasticSchema>({
    resolver: zodResolver(upsertAcceptedPlasticSchema),
    defaultValues: {
      plasticType: acceptedPlastic?.plasticType ?? '',
      nameId: acceptedPlastic?.nameId ?? '',
      nameEn: acceptedPlastic?.nameEn ?? '',
      conditionId: acceptedPlastic?.conditionId ?? '',
      conditionEn: acceptedPlastic?.conditionEn ?? '',
      sortOrder: acceptedPlastic?.sortOrder ?? 0,
      isPublished: acceptedPlastic?.isPublished ?? true,
    },
  })

  function onSubmit(data: UpsertAcceptedPlasticSchema) {
    const visitOptions = {
      data,
      forceFormData: true,
      preserveState: true,
      onStart: () => setIsSubmitting(true),
      onFinish: () => setIsSubmitting(false),
      onError: (errors: Record<string, string>) => {
        Object.entries(errors).forEach(([field, message]) => {
          setError(field as keyof UpsertAcceptedPlasticSchema, { message })
        })
      },
    }

    if (acceptedPlastic) {
      router.visit(
        {
          route: 'admin.accepted-plastics.update',
          routeParams: { id: acceptedPlastic.id },
        },
        { method: 'put', ...visitOptions }
      )
    } else {
      router.visit({ route: 'admin.accepted-plastics.store' }, { method: 'post', ...visitOptions })
    }
  }

  return (
    <form className="space-y-7" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup className="grid gap-4 md:grid-cols-2">
        <InputField control={control} name="plasticType" label="Jenis plastik" id={formId} />
        <InputField control={control} name="nameId" label="Nama (Indonesia)" id={formId} />
        <InputField control={control} name="nameEn" label="Nama (Inggris)" id={formId} />
        <InputField
          control={control}
          name="sortOrder"
          label="Urutan tampil"
          id={formId}
          type="number"
        />
        <TextField control={control} name="conditionId" label="Kondisi (Indonesia)" id={formId} />
        <TextField control={control} name="conditionEn" label="Kondisi (Inggris)" id={formId} />
        {acceptedPlastic?.imagePath ? (
          <div className="md:col-span-2">
            <p className="text-muted-foreground mb-2 text-xs">Foto saat ini</p>
            <img
              src={`/uploads/${acceptedPlastic.imagePath}`}
              alt={acceptedPlastic.nameId}
              className="h-28 w-44 rounded-lg border object-cover"
            />
          </div>
        ) : null}
        <Controller
          control={control}
          name="image"
          render={({ field: { onChange, name, ref: inputRef }, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="md:col-span-2">
              <FieldLabel htmlFor={`${formId}-image`}>Foto (JPG, PNG, WebP, maks. 2 MB)</FieldLabel>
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
          <Button variant="outline" render={<Link route="admin.accepted-plastics.index" />}>
            <XIcon /> Batalkan
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}

function InputField({
  control,
  name,
  label,
  id,
  type = 'text',
}: {
  control: Control<UpsertAcceptedPlasticSchema>
  name: 'plasticType' | 'nameId' | 'nameEn' | 'sortOrder'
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
            aria-invalid={fieldState.invalid}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}

function TextField({
  control,
  name,
  label,
  id,
}: {
  control: Control<UpsertAcceptedPlasticSchema>
  name: 'conditionId' | 'conditionEn'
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
