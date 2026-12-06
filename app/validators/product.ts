import { queryValidator } from '#validators/template/query'
import vine from '@vinejs/vine'

const text = () => vine.string().trim().minLength(1).maxLength(255)
const longText = () => vine.string().trim().minLength(1).maxLength(5000)

export const upsertProductValidator = vine.create({
  slug: vine
    .string()
    .trim()
    .minLength(1)
    .maxLength(255)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  plasticType: vine.string().trim().minLength(1).maxLength(50),
  nameId: text(),
  nameEn: text(),
  descriptionId: longText(),
  descriptionEn: longText(),
  colorId: text(),
  colorEn: text(),
  grade: text(),
  applicationId: longText(),
  applicationEn: longText(),
  bagWeightKg: vine.number().min(0.01),
  specs: vine.array(
    vine.object({
      labelId: text(),
      labelEn: text(),
      value: text(),
    })
  ),
  image: vine
    .file({ size: '2mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] })
    .optional(),
  sortOrder: vine.number().min(0).optional(),
  isPublished: vine.boolean().optional(),
})

export const queryProductValidator = vine.create({
  q: vine.string().trim().optional(),
  ...queryValidator(),
})
