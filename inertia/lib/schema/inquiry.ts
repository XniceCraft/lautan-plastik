import { z } from 'zod/mini'

export function createInquirySchema(locale: 'id' | 'en') {
  const requiredMsg = locale === 'en' ? 'This field is required' : 'Wajib diisi'
  const emailMsg = locale === 'en' ? 'Enter a valid email address' : 'Masukkan email yang valid'
  const contactMsg =
    locale === 'en'
      ? 'Provide at least an email or WhatsApp number'
      : 'Isi minimal satu: email atau WhatsApp'

  return z
    .object({
      name: z.string().check(z.minLength(1, requiredMsg)),
      company: z.string(),
      country: z.string().check(z.minLength(1, requiredMsg)),
      product: z.string().check(z.minLength(1, requiredMsg)),
      quantity: z.string().check(z.minLength(1, requiredMsg)),
      email: z.string().check(
        z.refine((value) => value.trim() === '' || z.safeParse(z.email(), value.trim()).success, {
          message: emailMsg,
        })
      ),
      whatsapp: z.string(),
      wantsSample: z.boolean(),
      message: z.string(),
      website: z.string(),
    })
    .check(
      z.refine((data) => data.email.trim().length > 0 || data.whatsapp.trim().length > 0, {
        message: contactMsg,
        path: ['whatsapp'],
      })
    )
}

export type InquiryFormValues = z.infer<ReturnType<typeof createInquirySchema>>
