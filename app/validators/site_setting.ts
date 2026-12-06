import vine from '@vinejs/vine'

const text = () => vine.string().trim().minLength(1).maxLength(255)
const longText = () => vine.string().trim().minLength(1).maxLength(5000)

export const upsertSiteSettingValidator = vine.create({
  companyName: text(),
  capacityPerMonthId: text(),
  capacityPerMonthEn: text(),
  minimumOrderId: text(),
  minimumOrderEn: text(),
  bagWeight: vine.string().trim().minLength(1).maxLength(50),
  shippingAreaId: text(),
  shippingAreaEn: text(),
  whatsappNumber: vine
    .string()
    .trim()
    .minLength(8)
    .maxLength(64)
    .regex(/^[0-9]+$/),
  email: vine.string().trim().email().maxLength(255),
  addressId: longText(),
  addressEn: longText(),
  legalNumber: text(),
})
