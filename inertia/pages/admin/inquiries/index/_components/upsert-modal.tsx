import { useCallback, useImperativeHandle, useState, type Ref } from 'react'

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
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { Controller, useForm, type Control } from 'react-hook-form'

import { upsertInquirySchema, type UpsertInquirySchema } from '@/lib/schema/inquiries'

type ModalState = null | { mode: 'create' } | { mode: 'edit'; inquiry: Data.Inquiry }
export type UpsertInquiryModalRef = { open: (arg: ModalState) => void }

const emptyValues: UpsertInquirySchema = {
  name: '',
  company: '',
  country: 'Indonesia',
  email: '',
  whatsapp: '',
  productLabel: '',
  quantity: '',
  wantsSample: false,
  message: '',
}

export function UpsertModal({ ref }: { ref: Ref<UpsertInquiryModalRef> }) {
  const router = useRouter()
  const [state, setState] = useState<ModalState>()
  const [open, setOpen] = useState(false)
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting },
  } = useForm<UpsertInquirySchema>({
    resolver: zodResolver(upsertInquirySchema),
    defaultValues: emptyValues,
  })

  const onSubmit = useCallback(
    (data: UpsertInquirySchema) => {
      const options = {
        data,
        preserveState: true,
        onError: (errors: Record<string, string>) =>
          Object.entries(errors).forEach(([field, message]) =>
            setError(field as keyof UpsertInquirySchema, { message })
          ),
        onSuccess: () => {
          setOpen(false)
          setState(null)
          reset(emptyValues)
        },
      }
      if (state?.mode === 'create')
        router.visit({ route: 'admin.inquiries.store' }, { method: 'post', ...options })
      else if (state?.mode === 'edit')
        router.visit(
          { route: 'admin.inquiries.update', routeParams: { id: state.inquiry.id } },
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
            name: arg.inquiry.name,
            company: arg.inquiry.company ?? '',
            country: arg.inquiry.country,
            email: arg.inquiry.email ?? '',
            whatsapp: arg.inquiry.whatsapp ?? '',
            productLabel: arg.inquiry.productLabel,
            quantity: arg.inquiry.quantity,
            wantsSample: arg.inquiry.wantsSample,
            message: arg.inquiry.message ?? '',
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
            {state?.mode === 'create' ? 'Tambah Permintaan' : 'Ubah Permintaan'}
          </ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <InputField control={control} name="name" label="Nama pengirim" />
            <InputField control={control} name="company" label="Perusahaan" />
            <InputField control={control} name="country" label="Negara" />
            <InputField control={control} name="productLabel" label="Produk" />
            <InputField control={control} name="quantity" label="Jumlah" />
            <InputField control={control} name="email" label="Email" type="email" />
            <InputField control={control} name="whatsapp" label="WhatsApp" type="tel" />
            <Controller
              control={control}
              name="message"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="md:col-span-2">
                  <FieldLabel htmlFor="inquiry-message">Pesan</FieldLabel>
                  <Textarea
                    {...field}
                    id="inquiry-message"
                    rows={3}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              control={control}
              name="wantsSample"
              render={({ field }) => (
                <FieldLabel className="flex items-center gap-2 text-sm md:col-span-2">
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                  />
                  Meminta sampel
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

function InputField({
  control,
  name,
  label,
  type = 'text',
}: {
  control: Control<UpsertInquirySchema>
  name: 'name' | 'company' | 'country' | 'email' | 'whatsapp' | 'productLabel' | 'quantity'
  label: string
  type?: 'text' | 'email' | 'tel'
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`inquiry-${name}`}>{label}</FieldLabel>
          <Input {...field} id={`inquiry-${name}`} type={type} aria-invalid={fieldState.invalid} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
