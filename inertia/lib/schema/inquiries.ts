import { z } from 'zod/mini'

export const upsertInquirySchema = z.object({
  name: z
    .string()
    .check(z.minLength(1, 'Nama harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  company: z.string().check(z.maxLength(255, 'Maksimal 255 karakter')),
  country: z
    .string()
    .check(z.minLength(1, 'Negara harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  email: z.string().check(
    z.refine((value) => value.trim() === '' || z.safeParse(z.email(), value.trim()).success, {
      message: 'Masukkan email yang valid',
    })
  ),
  whatsapp: z.string().check(z.maxLength(64, 'Maksimal 64 karakter')),
  productLabel: z
    .string()
    .check(z.minLength(1, 'Produk harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  quantity: z
    .string()
    .check(z.minLength(1, 'Jumlah harus diisi'), z.maxLength(255, 'Maksimal 255 karakter')),
  wantsSample: z.boolean(),
  message: z.string().check(z.maxLength(2000, 'Maksimal 2000 karakter')),
})

export type UpsertInquirySchema = z.infer<typeof upsertInquirySchema>
