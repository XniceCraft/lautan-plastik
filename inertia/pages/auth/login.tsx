import { useCallback } from 'react'

import { PasswordField } from './_components/password-field'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useRouter } from '@adonisjs/inertia/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Head } from '@inertiajs/react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod/mini'

import { loginSchema, type LoginSchema } from '@/lib/schema/auth'

const formId = 'login-form'

export default function Login() {
  const router = useRouter()
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    setError,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const onSubmit = useCallback(
    function onSubmit(data: LoginSchema) {
      router.visit(
        { route: 'auth.login.store' },
        {
          method: 'post',
          data,
          preserveState: true,
          onError: (errors) => {
            Object.entries(errors).forEach(([field, message]) => {
              setError(field as keyof z.infer<typeof loginSchema>, { message })
            })
          },
        }
      )
    },
    [router, setError]
  )

  return (
    <>
      <Head title="Login" />

      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm space-y-6 md:max-w-4xl">
          <Card className="overflow-hidden p-0">
            <CardContent className="grid p-0 md:grid-cols-2">
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 md:p-8">
                <FieldGroup>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="font-heading text-2xl font-bold tracking-tight text-slate-900">
                      Masuk
                    </h1>
                    <p className="text-muted-foreground text-sm text-balance">
                      Masukkan identitasmu untuk melanjutkan
                    </p>
                  </div>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={`${formId}-${field.name}`}>Email</FieldLabel>
                        <Input
                          {...field}
                          id={`${formId}-${field.name}`}
                          type="email"
                          max={255}
                          required
                          placeholder="Email kamu"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                  <Controller
                    name="password"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={`${formId}-${field.name}`}>Kata Sandi</FieldLabel>
                        <PasswordField
                          {...field}
                          id={`${formId}-${field.name}`}
                          required
                          placeholder="Kata sandi kamu"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                  <Controller
                    name="rememberMe"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                        <Checkbox
                          id={`${formId}-${field.name}`}
                          ref={field.ref}
                          name={field.name}
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={field.disabled}
                          aria-invalid={fieldState.invalid}
                        />
                        <FieldLabel
                          htmlFor={`${formId}-${field.name}`}
                          className="text-xs font-medium text-slate-600"
                        >
                          Ingat Saya
                        </FieldLabel>
                      </Field>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    Masuk
                  </Button>
                </FieldGroup>
              </form>
              <div className="bg-muted relative hidden md:block">
                <img
                  src="assets/image/login-image.webp"
                  loading="lazy"
                  alt="Login Image"
                  className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
