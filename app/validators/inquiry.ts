import vine from '@vinejs/vine'

const text = () => vine.string().trim().minLength(1).maxLength(255)

export const createInquiryValidator = vine.create({
  name: text(),
  company: vine.string().trim().maxLength(255).optional(),
  country: text(),
  email: vine.string().trim().email().maxLength(255).optional(),
  whatsapp: vine.string().trim().maxLength(64).optional(),
  productLabel: text(),
  quantity: text(),
  wantsSample: vine.boolean().optional(),
  message: vine.string().trim().maxLength(2000).optional(),
  website: vine.string().trim().maxLength(255).optional(),
})
