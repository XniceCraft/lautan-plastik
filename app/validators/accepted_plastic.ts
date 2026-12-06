import { queryValidator } from '#validators/template/query'
import vine from '@vinejs/vine'

const text = () => vine.string().trim().minLength(1).maxLength(255)
const longText = () => vine.string().trim().minLength(1).maxLength(5000)

export const upsertAcceptedPlasticValidator = vine.create({
  plasticType: vine.string().trim().minLength(1).maxLength(50),
  nameId: text(),
  nameEn: text(),
  conditionId: longText(),
  conditionEn: longText(),
  image: vine
    .file({ size: '2mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] })
    .optional(),
  sortOrder: vine.number().min(0).optional(),
  isPublished: vine.boolean().optional(),
})

export const queryAcceptedPlasticValidator = vine.create({
  q: vine.string().trim().optional(),
  ...queryValidator(),
})
