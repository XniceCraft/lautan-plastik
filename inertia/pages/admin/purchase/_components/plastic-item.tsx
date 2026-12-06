import { useCallback } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { zodResolver } from '@hookform/resolvers/zod'
import { PlusIcon, TrashIcon } from '@phosphor-icons/react/ssr'
import { Control, Controller, useFieldArray, useForm } from 'react-hook-form'

import {
  createPlasticItemSchema,
  CreatePlasticItemSchema,
  UpsertPurchaseSchema,
} from '@/lib/schema/purchase'

function NewItemField({ onSubmit }: { onSubmit: (data: CreatePlasticItemSchema) => void }) {
  const { control, handleSubmit, reset } = useForm<CreatePlasticItemSchema>({
    resolver: zodResolver(createPlasticItemSchema),
    defaultValues: {
      value: 0,
    },
  })

  const onFormSubmit = useCallback(
    (data: CreatePlasticItemSchema) => {
      onSubmit(data)
      reset()
    },
    [onSubmit, reset]
  )

  return (
    <Controller
      name="value"
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name}>Karung Baru</FieldLabel>
          <div className="flex gap-3">
            <InputGroup>
              <InputGroupInput
                {...field}
                id={field.name}
                type="number"
                min={0}
                placeholder="0.00"
                required
                aria-invalid={fieldState.invalid}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText>Kg.</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <Button type="button" onClick={handleSubmit(onFormSubmit)}>
              <PlusIcon />
              Tambah
            </Button>
          </div>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}

export function PlasticItem({
  index,
  control,
}: {
  index: number
  control: Control<UpsertPurchaseSchema>
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `items.${index}.weightKgs`,
  })

  return (
    <section className="space-y-3">
      <NewItemField onSubmit={({ value }) => append({ value })} />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {fields.map((field, weightIndex) => (
          <Controller
            key={field.id}
            name={`items.${index}.weightKgs.${weightIndex}.value`}
            control={control}
            render={({ field: controllerField, fieldState }) => (
              <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                <InputGroup>
                  <InputGroupInput
                    {...controllerField}
                    id={`items.${index}.weightKgs.${weightIndex}`}
                    type="number"
                    min={0}
                    placeholder="0.00"
                    required
                    aria-invalid={fieldState.invalid}
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>Kg.</InputGroupText>
                    <InputGroupButton
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      onClick={() => remove(weightIndex)}
                    >
                      <TrashIcon />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        ))}
      </div>
    </section>
  )
}
