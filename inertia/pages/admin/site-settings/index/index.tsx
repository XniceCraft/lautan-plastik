import { FormSection } from '@/components/admin/form-section'
import { PageHeader } from '@/components/header/page-header'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { upsertSiteSettingsSchema, type UpsertSiteSettingsSchema } from '@/lib/schema/site-settings'
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { zodResolver } from '@hookform/resolvers/zod'
import { Head } from '@inertiajs/react'
import { FloppyDiskIcon } from '@phosphor-icons/react/ssr'
import { useCallback } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { InertiaProps } from '@/types'

export default function SiteSettingsIndex({
  settings,
}: InertiaProps<{ settings: Data.SiteSetting }>) {
  const router = useRouter()
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, isDirty },
  } = useForm<UpsertSiteSettingsSchema>({
    resolver: zodResolver(upsertSiteSettingsSchema),
    defaultValues: {
      companyName: settings.companyName,
      capacityPerMonthId: settings.capacityPerMonth.id,
      capacityPerMonthEn: settings.capacityPerMonth.en,
      minimumOrderId: settings.minimumOrder.id,
      minimumOrderEn: settings.minimumOrder.en,
      bagWeight: settings.bagWeight,
      shippingAreaId: settings.shippingArea.id,
      shippingAreaEn: settings.shippingArea.en,
      whatsappNumber: settings.whatsappNumber,
      email: settings.email,
      addressId: settings.address.id,
      addressEn: settings.address.en,
      legalNumber: settings.legalNumber,
    },
  })

  const onSubmit = useCallback(
    (data: UpsertSiteSettingsSchema) => {
      router.visit(
        { route: 'admin.site-settings.update' },
        {
          method: 'put',
          data,
          preserveState: true,
          onError: (errors: Record<string, string>) =>
            Object.entries(errors).forEach(([field, message]) =>
              setError(field as keyof UpsertSiteSettingsSchema, { message })
            ),
        }
      )
    },
    [router, setError]
  )

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Dashboard', href: '/' },
        { label: 'Pengaturan Situs', href: '/site-settings' },
      ]}
    >
      <Head title="Pengaturan Situs" />
      <PageHeader
        title="Pengaturan Situs"
        description="Informasi ini ditampilkan di navbar, footer, dan bagian kontak landing page."
      >
        <Button type="submit" form="site-settings-form" disabled={isSubmitting || !isDirty}>
          <FloppyDiskIcon />
          Simpan perubahan
        </Button>
      </PageHeader>

      <form id="site-settings-form" onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        <FormSection
          title="Informasi Perusahaan"
          description="Identitas resmi dan kontak utama yang tampil di seluruh halaman."
        >
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <SettingField control={control} name="companyName" label="Nama perusahaan" />
            <SettingField control={control} name="legalNumber" label="Nomor legalitas" />
            <SettingField control={control} name="email" label="Email" type="email" />
            <SettingField
              control={control}
              name="whatsappNumber"
              label="Nomor WhatsApp"
              placeholder="628xxxxxxxxxx"
            />
          </FieldGroup>
        </FormSection>

        <FormSection
          title="Operasional"
          description="Kapasitas produksi dan ketentuan pengiriman yang ditampilkan pada ringkasan."
        >
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <SettingField
              control={control}
              name="capacityPerMonthId"
              label="Kapasitas per bulan (Indonesia)"
            />
            <SettingField
              control={control}
              name="capacityPerMonthEn"
              label="Kapasitas per bulan (Inggris)"
            />
            <SettingField
              control={control}
              name="minimumOrderId"
              label="Minimum order (Indonesia)"
            />
            <SettingField control={control} name="minimumOrderEn" label="Minimum order (Inggris)" />
            <SettingField
              control={control}
              name="shippingAreaId"
              label="Area pengiriman (Indonesia)"
            />
            <SettingField
              control={control}
              name="shippingAreaEn"
              label="Area pengiriman (Inggris)"
            />
            <SettingField control={control} name="bagWeight" label="Berat karung" />
          </FieldGroup>
        </FormSection>

        <FormSection
          title="Alamat"
          description="Alamat pabrik yang ditampilkan di footer dan halaman kontak."
        >
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            <SettingTextarea control={control} name="addressId" label="Alamat (Indonesia)" />
            <SettingTextarea control={control} name="addressEn" label="Alamat (Inggris)" />
          </FieldGroup>
        </FormSection>

        <div className="flex items-center justify-end gap-2 rounded-xl border bg-muted/30 px-6 py-3">
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            <FloppyDiskIcon />
            Simpan perubahan
          </Button>
        </div>
      </form>
    </AdminLayout>
  )
}

function SettingField({
  control,
  name,
  label,
  type = 'text',
  placeholder,
}: {
  control: any
  name: keyof UpsertSiteSettingsSchema
  label: string
  type?: string
  placeholder?: string
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`setting-${name}`}>{label}</FieldLabel>
          <Input
            {...field}
            id={`setting-${name}`}
            type={type}
            placeholder={placeholder}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}

function SettingTextarea({
  control,
  name,
  label,
}: {
  control: any
  name: keyof UpsertSiteSettingsSchema
  label: string
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`setting-${name}`}>{label}</FieldLabel>
          <Textarea {...field} id={`setting-${name}`} aria-invalid={fieldState.invalid} />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
