import { z } from 'zod/mini'

export const upsertPlasticSeedSchema = z.object({
  name: z
    .string()
    .check(
      z.minLength(1, 'Nama penjual harus diisi'),
      z.maxLength(255, 'Nama penjual maksimal 255 karakter')
    ),
})

export type UpsertPlasticSeedSchema = z.infer<typeof upsertPlasticSeedSchema>
