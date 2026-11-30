import { queryValidator } from '#validators/template/query'
import { sortValidator } from '#validators/template/sort'
import vine from '@vinejs/vine'

const string = () => vine.string().trim().minLength(1).maxLength(255)
const positiveNumber = () => vine.number().positive()

export const createSaleValidator = vine.create({
  buyerName: string(),
  pricePerKg: positiveNumber(),
  transactionDate: vine.date(),
  items: vine
    .array(
      vine.object({
        weightKg: positiveNumber(),
      })
    )
    .minLength(1),
})

export const querySaleValidator = vine.create({
  buyerName: string().optional(),
  startDate: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
  endDate: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
  ...queryValidator(),
  ...sortValidator(['transactionDate', 'pricePerKg', 'total']),
})
