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
import {
  upsertAcceptedPlasticSchema,
  type UpsertAcceptedPlasticSchema,
} from '@/lib/schema/accepted-plastic'
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { useCallback, useImperativeHandle, useState, type Ref } from 'react'
import { Controller, useForm } from 'react-hook-form'

type ModalState =
  | null
  | { mode: 'create' }
  | { mode: 'edit'; acceptedPlastic: Data.AcceptedPlastic }
export type UpsertAcceptedPlasticModalRef = { open: (arg: ModalState) => void }
const emptyValues: UpsertAcceptedPlasticSchema = {
  plasticType: '',
  nameId: '',
  nameEn: '',
  conditionId: '',
  conditionEn: '',
  sortOrder: 0,
  isPublished: true,
}

export function UpsertModal({ ref }: { ref: Ref<UpsertAcceptedPlasticModalRef> }) {
  const router = useRouter()
  const [state, setState] = useState<ModalState>()
  const [open, setOpen] = useState(false)
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting },
  } = useForm<UpsertAcceptedPlasticSchema>({
    resolver: zodResolver(upsertAcceptedPlasticSchema),
    defaultValues: emptyValues,
  })
  const onSubmit = useCallback(
    (data: UpsertAcceptedPlasticSchema) => {
      const options = {
        data,
        forceFormData: true,
        preserveState: true,
        onError: (errors: Record<string, string>) =>
          Object.entries(errors).forEach(([field, message]) =>
            setError(field as keyof UpsertAcceptedPlasticSchema, { message })
          ),
        onSuccess: () => {
          setOpen(false)
          setState(null)
          reset(emptyValues)
        },
      }
      if (state?.mode === 'create')
        router.visit({ route: 'admin.accepted-plastics.store' }, { method: 'post', ...options })
      else if (state?.mode === 'edit')
        router.visit(
          {
            route: 'admin.accepted-plastics.update',
            routeParams: { id: state.acceptedPlastic.id },
          },
          { method: 'put', ...options }
        )
    },
    [router, reset, setError, state]
  )

  useImperativeHandle(
    ref,
    () => ({
      open: (arg) => {
        setState(arg)
        setOpen(true)
        if (arg?.mode === 'edit')
          reset({
            plasticType: arg.acceptedPlastic.plasticType,
            nameId: arg.acceptedPlastic.nameId,
            nameEn: arg.acceptedPlastic.nameEn,
            conditionId: arg.acceptedPlastic.conditionId,
            conditionEn: arg.acceptedPlastic.conditionEn,
            sortOrder: arg.acceptedPlastic.sortOrder,
            isPublished: arg.acceptedPlastic.isPublished,
          })
        else reset(emptyValues)
      },
    }),
    [reset]
  )

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>
            {state?.mode === 'create' ? 'Tambah Plastik Diterima' : 'Ubah Plastik Diterima'}
          </ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <InputField control={control} name="plasticType" label="Jenis plastik" />
            <InputField control={control} name="nameId" label="Nama (Indonesia)" />
            <InputField control={control} name="nameEn" label="Nama (Inggris)" />
            <InputField control={control} name="sortOrder" label="Urutan tampil" type="number" />
            <TextField control={control} name="conditionId" label="Kondisi (Indonesia)" />
            <TextField control={control} name="conditionEn" label="Kondisi (Inggris)" />
            {state?.mode === 'edit' && state.acceptedPlastic.imagePath ? (
              <div className="md:col-span-2">
                <p className="text-muted-foreground mb-2 text-xs">Foto saat ini</p>
                <img
                  src={`/uploads/${state.acceptedPlastic.imagePath}`}
                  alt={state.acceptedPlastic.nameId}
                  className="h-28 w-44 rounded-lg border object-cover"
                />
              </div>
            ) : null}
            <Controller
              control={control}
              name="image"
              render={({ field: { onChange, name, ref: inputRef }, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="md:col-span-2">
                  <FieldLabel htmlFor="accepted-plastic-image">
                    Foto (JPG, PNG, WebP, maks. 2 MB)
                  </FieldLabel>
                  <Input
                    id="accepted-plastic-image"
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

function InputField({ control, name, label, type = 'text' }: any) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`accepted-${name}`}>{label}</FieldLabel>
          <Input
            {...field}
            id={`accepted-${name}`}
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
function TextField({ control, name, label }: any) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`accepted-${name}`}>{label}</FieldLabel>
          <Textarea {...field} id={`accepted-${name}`} aria-invalid={fieldState.invalid} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
