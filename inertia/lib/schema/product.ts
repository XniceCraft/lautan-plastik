import { z } from 'zod/mini'

export const upsertProductSchema = z.object({
  slug: z
    .string()
    .check(
      z.minLength(1, 'Slug harus diisi'),
      z.maxLength(255, 'Slug maksimal 255 karakter'),
      z.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Gunakan huruf kecil, angka, dan tanda hubung')
    ),
  plasticType: z
    .string()
    .check(z.minLength(1, 'Jenis plastik harus diisi'), z.maxLength(50, 'Maksimal 50 karakter')),
  nameId: z
    .string()
    .check(z.minLength(1, 'Nama Indonesia harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  nameEn: z
    .string()
    .check(z.minLength(1, 'Nama Inggris harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  descriptionId: z
    .string()
    .check(
      z.minLength(1, 'Deskripsi Indonesia harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  descriptionEn: z
    .string()
    .check(
      z.minLength(1, 'Deskripsi Inggris harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  colorId: z
    .string()
    .check(
      z.minLength(1, 'Warna Indonesia harus diisi'),
      z.maxLength(255, 'Maksimal 255 karakter')
    ),
  colorEn: z
    .string()
    .check(z.minLength(1, 'Warna Inggris harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  grade: z
    .string()
    .check(z.minLength(1, 'Grade harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  applicationId: z
    .string()
    .check(
      z.minLength(1, 'Aplikasi Indonesia harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  applicationEn: z
    .string()
    .check(
      z.minLength(1, 'Aplikasi Inggris harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  bagWeightKg: z.coerce.number<number>().check(z.gt(0, 'Berat karung harus lebih dari 0')),
  specs: z.array(
    z.object({
      labelId: z.string().check(z.minLength(1, 'Label Indonesia harus diisi')),
      labelEn: z.string().check(z.minLength(1, 'Label Inggris harus diisi')),
      value: z.string().check(z.minLength(1, 'Nilai harus diisi')),
    })
  ),
  image: z.optional(z.instanceof(File)),
  sortOrder: z.coerce.number<number>().check(z.gte(0, 'Urutan tidak boleh negatif')),
  isPublished: z.boolean(),
})

export type UpsertProductSchema = z.infer<typeof upsertProductSchema>
