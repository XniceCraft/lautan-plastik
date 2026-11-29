import { z } from 'zod/mini'

export const createPurchaseSchema = z.object({
  sellerName: z
    .string()
    .check(
      z.minLength(1, 'Nama penjual harus diisi'),
      z.maxLength(255, 'Nama penjual maksimal 255 karakter')
    ),
  transactionDate: z.date(),
  items: z
    .array(
      z.object({
        plasticType: z
          .string()
          .check(
            z.minLength(1, 'Tipe plastik harus diisi'),
            z.maxLength(255, 'Tipe plastik maksimal 255 karakter')
          ),
        weightKgs: z
          .array(
            z.object({
              value: z.coerce.number<number>().check(z.gt(0, 'Berat harus valid')),
            })
          )
          .check(z.minLength(1, 'Minimal terdapat 1 item')),
        pricePerKg: z.coerce.number<number>().check(z.gt(0, 'Harga per kilogram harus valid')),
      })
    )
    .check(z.minLength(1, 'Minimal harus ada 1 item')),
})

export const createPlasticItemSchema = z.object({
  value: z.coerce.number<number>().check(z.gt(0, 'Berat harus valid')),
})

export type CreatePurchaseSchema = z.infer<typeof createPurchaseSchema>
export type CreatePlasticItemSchema = z.infer<typeof createPlasticItemSchema>
