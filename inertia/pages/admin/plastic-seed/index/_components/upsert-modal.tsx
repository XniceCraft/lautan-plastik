import { useCallback, useImperativeHandle, useState, type Ref } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from '@/components/ui/responsive-dialog'
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { zodResolver } from '@hookform/resolvers/zod'
import { FloppyDiskIcon, XIcon } from '@phosphor-icons/react/ssr'
import { Controller, useForm } from 'react-hook-form'

import { upsertPlasticSeedSchema, type UpsertPlasticSeedSchema } from '@/lib/schema/plastic-seed'

type UpsertPlasticSeedModalState =
  | null
  | { mode: 'create' }
  | { mode: 'edit'; plasticSeed: Data.PlasticSeed }

export type UpsertPlasticSeedModalRef = {
  open: (arg: UpsertPlasticSeedModalState) => void
}

const formId = 'upsert-plastic-seed-'

export function UpsertModal({ ref }: { ref: Ref<UpsertPlasticSeedModalRef> }) {
  const router = useRouter()
  const [state, setState] = useState<UpsertPlasticSeedModalState>()
  const [open, setOpen] = useState(false)

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
    setError,
  } = useForm<UpsertPlasticSeedSchema>({
    resolver: zodResolver(upsertPlasticSeedSchema),
    defaultValues: {
      name: '',
    },
  })

  const onSubmit = useCallback(
    function onSubmit(data: UpsertPlasticSeedSchema) {
      if (state?.mode === 'create') {
        router.visit(
          { route: 'admin.plastic-seed.store' },
          {
            method: 'post',
            data,
            preserveState: true,
            onError: (errors) => {
              Object.entries(errors).forEach(([field, message]) => {
                setError(field as keyof UpsertPlasticSeedSchema, { message })
              })
            },
            onSuccess: () => {
              setOpen(false)
              setState(null)
              reset()
            },
          }
        )
      }

      if (state?.mode === 'edit') {
        router.visit(
          { route: 'admin.plastic-seed.update', routeParams: { id: state.plasticSeed.id } },
          {
            method: 'put',
            data,
            preserveState: true,
            onError: (errors) => {
              Object.entries(errors).forEach(([field, message]) => {
                setError(field as keyof UpsertPlasticSeedSchema, { message })
              })
            },
            onSuccess: () => {
              setOpen(false)
              setState(null)
              reset()
            },
          }
        )
      }
    },
    [router, setError, state, reset]
  )

  useImperativeHandle(
    ref,
    () => ({
      open: (arg) => {
        setState(arg)
        setOpen(true)

        if (arg?.mode === 'edit') {
          reset({ name: arg.plasticSeed.name })
        } else {
          reset()
        }
      },
    }),
    [reset]
  )

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>
            {state?.mode === 'create' ? 'Buat' : 'Edit'} Benih Plastik
          </ResponsiveDialogTitle>
        </ResponsiveDialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`${formId}-${field.name}`}>Nama Benih Plastik</FieldLabel>
                  <Input
                    {...field}
                    id={`${formId}-${field.name}`}
                    type="text"
                    max={255}
                    required
                    placeholder="Masukkan nama benih plastik"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <div className="space-y-3">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                <FloppyDiskIcon />
                Simpan
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setOpen(false)
                  setState(null)
                  reset()
                }}
              >
                <XIcon />
                Batalkan
              </Button>
            </div>
          </FieldGroup>
        </form>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  )
}
