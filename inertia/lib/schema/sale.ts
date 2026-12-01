import { z } from 'zod/mini'

export const createSaleItemSchema = z.object({
  plasticSeed: z.discriminatedUnion('type', [
    z.object({ type: z.literal('existing'), value: z.number() }),
    z.object({ type: z.literal('new'), value: z.string().check(z.minLength(1), z.maxLength(255)) }),
  ]),
  weightKg: z.coerce.number<number>().check(z.gt(0, 'Berat harus valid')),
  pricePerKg: z.coerce.number<number>().check(z.gt(0, 'Harga per kilogram harus valid')),
})

export const createSaleSchema = z.object({
  buyerName: z
    .string()
    .check(
      z.minLength(1, 'Nama penjual harus diisi'),
      z.maxLength(255, 'Nama penjual maksimal 255 karakter')
    ),
  transactionDate: z.date(),
  items: z.array(createSaleItemSchema).check(z.minLength(1, 'Minimal harus ada 1 item')),
})

export type CreateSaleSchema = z.infer<typeof createSaleSchema>
export type CreateSaleItemSchema = z.infer<typeof createSaleItemSchema>
