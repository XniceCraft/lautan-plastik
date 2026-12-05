import type { ComponentProps } from 'react'
import { useId } from 'react'

import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, type Control } from 'react-hook-form'

import type { InquiryFormValues } from '@/lib/schema/inquiry'

export function QuoteField({
  control,
  name,
  label,
  ...input
}: {
  control: Control<InquiryFormValues>
  name: 'name' | 'company' | 'country' | 'quantity' | 'email' | 'whatsapp'
  label: string
} & Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'onBlur' | 'ref'>) {
  const id = useId()

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-2">
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <Input
            {...field}
            {...input}
            id={id}
            aria-invalid={fieldState.invalid}
            className="h-11"
          />
          {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
        </Field>
      )}
    />
  )
}
