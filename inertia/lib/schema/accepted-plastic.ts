import { z } from 'zod/mini'

export const upsertAcceptedPlasticSchema = z.object({
  plasticType: z
    .string()
    .check(z.minLength(1, 'Jenis plastik harus diisi'), z.maxLength(50, 'Maksimal 50 karakter')),
  nameId: z
    .string()
    .check(z.minLength(1, 'Nama Indonesia harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  nameEn: z
    .string()
    .check(z.minLength(1, 'Nama Inggris harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  conditionId: z
    .string()
    .check(
      z.minLength(1, 'Syarat Indonesia harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  conditionEn: z
    .string()
    .check(
      z.minLength(1, 'Syarat Inggris harus diisi'),
      z.maxLength(5000, 'Maksimal 5000 karakter')
    ),
  image: z.optional(z.instanceof(File)),
  sortOrder: z.coerce.number<number>().check(z.gte(0, 'Urutan tidak boleh negatif')),
  isPublished: z.boolean(),
})

export type UpsertAcceptedPlasticSchema = z.infer<typeof upsertAcceptedPlasticSchema>
