import { queryValidator } from '#validators/template/query'
import { sortValidator } from '#validators/template/sort'
import vine from '@vinejs/vine'

const string = () => vine.string().trim().minLength(1).maxLength(255)

export const upsertPurchaseValidator = vine.create({
  sellerName: string(),
  transactionDate: vine.date(),
  items: vine
    .array(
      vine.object({
        plasticType: string(),
        weightKgs: vine.array(vine.number().positive()),
        pricePerKg: vine.number().positive(),
      })
    )
    .minLength(1),
})

export const queryPurchaseValidator = vine.create({
  sellerName: string().optional(),
  plasticType: string().optional(),
  startDate: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
  endDate: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
  ...queryValidator(),
  ...sortValidator(['transactionDate', 'sellerName', 'plasticType', 'total']),
})
