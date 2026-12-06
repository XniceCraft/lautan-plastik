import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from '@/components/ui/responsive-dialog'
import { Textarea } from '@/components/ui/textarea'
import { upsertProductSchema, type UpsertProductSchema } from '@/lib/schema/product'
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { useCallback, useImperativeHandle, useState, type Ref } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

type UpsertProductModalState = null | { mode: 'create' } | { mode: 'edit'; product: Data.Product }

export type UpsertProductModalRef = {
  open: (arg: UpsertProductModalState) => void
}

const formId = 'upsert-product'
const emptyValues: UpsertProductSchema = {
  slug: '',
  plasticType: '',
  nameId: '',
  nameEn: '',
  descriptionId: '',
  descriptionEn: '',
  colorId: '',
  colorEn: '',
  grade: '',
  applicationId: '',
  applicationEn: '',
  bagWeightKg: 25,
  specs: [],
  sortOrder: 0,
  isPublished: true,
}

export function UpsertModal({ ref }: { ref: Ref<UpsertProductModalRef> }) {
  const router = useRouter()
  const [state, setState] = useState<UpsertProductModalState>()
  const [open, setOpen] = useState(false)
  const {
    control,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { isSubmitting },
  } = useForm<UpsertProductSchema>({
    resolver: zodResolver(upsertProductSchema),
    defaultValues: emptyValues,
  })
  const specs = watch('specs')
  const { append, remove } = useFieldArray({ control, name: 'specs' })

  const onSubmit = useCallback(
    (data: UpsertProductSchema) => {
      const visitOptions = {
        data,
        forceFormData: true,
        preserveState: true,
        onError: (errors: Record<string, string>) => {
          Object.entries(errors).forEach(([field, message]) =>
            setError(field as keyof UpsertProductSchema, { message })
          )
        },
        onSuccess: () => {
          setOpen(false)
          setState(null)
          reset(emptyValues)
        },
      }
      if (state?.mode === 'create') {
        router.visit({ route: 'admin.products.store' }, { method: 'post', ...visitOptions })
      } else if (state?.mode === 'edit') {
        router.visit(
          { route: 'admin.products.update', routeParams: { id: state.product.id } },
          { method: 'put', ...visitOptions }
        )
      }
    },
    [router, reset, setError, state]
  )

  useImperativeHandle(
    ref,
    () => ({
      open: (arg) => {
        setState(arg)
        setOpen(true)
        if (arg?.mode === 'edit') {
          reset({
            slug: arg.product.slug,
            plasticType: arg.product.plasticType,
            nameId: arg.product.nameId,
            nameEn: arg.product.nameEn,
            descriptionId: arg.product.descriptionId,
            descriptionEn: arg.product.descriptionEn,
            colorId: arg.product.colorId,
            colorEn: arg.product.colorEn,
            grade: arg.product.grade,
            applicationId: arg.product.applicationId,
            applicationEn: arg.product.applicationEn,
            bagWeightKg: arg.product.bagWeightKg,
            specs: arg.product.specs,
            sortOrder: arg.product.sortOrder,
            isPublished: arg.product.isPublished,
          })
        } else {
          reset(emptyValues)
        }
      },
    }),
    [reset]
  )

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>
            {state?.mode === 'create' ? 'Tambah Produk' : 'Ubah Produk'}
          </ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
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
            {state?.mode === 'edit' && state.product.imagePath ? (
              <div className="md:col-span-2">
                <p className="text-muted-foreground mb-2 text-xs">Foto saat ini</p>
                <img
                  src={`/uploads/${state.product.imagePath}`}
                  alt={state.product.nameId}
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
              {specs.map((_, index) => (
                <div className="grid items-start gap-2 md:grid-cols-[1fr_1fr_1fr_auto]" key={index}>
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
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setOpen(false)
                  setState(null)
                  reset(emptyValues)
                }}
              >
                <XIcon /> Batalkan
              </Button>
            </div>
          </FieldGroup>
        </form>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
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

function FormInput({ control, name, label, id, type = 'text' }: any) {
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

function FormTextarea({ control, name, label, id }: any) {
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
