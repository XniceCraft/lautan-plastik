import { useCallback } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { zodResolver } from '@hookform/resolvers/zod'
import { PlusIcon, TrashIcon } from '@phosphor-icons/react/ssr'
import { Control, Controller, useFieldArray, useForm } from 'react-hook-form'

import {
  createPlasticItemSchema,
  CreatePlasticItemSchema,
  CreatePurchaseSchema,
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
  control: Control<CreatePurchaseSchema>
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `items.${index}.weightKgs`,
  })

  return (
    <FieldGroup>
      <NewItemField onSubmit={({ value }) => append({ value })} />
      {fields.map((field, weightIndex) => (
        <Controller
          key={field.id}
          name={`items.${index}.weightKgs.${weightIndex}.value`}
          control={control}
          render={({ field: controllerField, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border">
                {weightIndex + 1}
              </div>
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
                </InputGroupAddon>
              </InputGroup>
              <Button
                type="button"
                variant="destructive"
                size="icon"
                onClick={() => remove(weightIndex)}
              >
                <TrashIcon />
              </Button>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      ))}
    </FieldGroup>
  )
}
