import { z } from 'zod/mini'

export const upsertSiteSettingsSchema = z.object({
  companyName: z
    .string()
    .check(
      z.minLength(1, 'Nama perusahaan harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  capacityPerMonthId: z
    .string()
    .check(
      z.minLength(1, 'Kapasitas Indonesia harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  capacityPerMonthEn: z
    .string()
    .check(
      z.minLength(1, 'Kapasitas Inggris harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  minimumOrderId: z
    .string()
    .check(
      z.minLength(1, 'Minimum order Indonesia harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  minimumOrderEn: z
    .string()
    .check(
      z.minLength(1, 'Minimum order Inggris harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  bagWeight: z
    .string()
    .check(z.minLength(1, 'Berat karung harus diisi'), z.maxLength(50, 'Maksimal 50 karakter')),
  shippingAreaId: z
    .string()
    .check(
      z.minLength(1, 'Area kirim Indonesia harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  shippingAreaEn: z
    .string()
    .check(
      z.minLength(1, 'Area kirim Inggris harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  whatsappNumber: z
    .string()
    .check(
      z.minLength(8, 'Nomor WhatsApp minimal 8 digit'),
      z.maxLength(64, 'Maksimal 64 karakter'),
      z.regex(/^[0-9]+$/, 'Gunakan angka saja')
    ),
  email: z.email('Email tidak valid'),
  addressId: z
    .string()
    .check(
      z.minLength(1, 'Alamat Indonesia harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  addressEn: z
    .string()
    .check(
      z.minLength(1, 'Alamat Inggris harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  legalNumber: z
    .string()
    .check(
      z.minLength(1, 'Nomor legalitas harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
})

export type UpsertSiteSettingsSchema = z.infer<typeof upsertSiteSettingsSchema>
