import { queryValidator } from '#validators/template/query'
import { sortValidator } from '#validators/template/sort'
import vine from '@vinejs/vine'

const string = () => vine.string().trim().minLength(1).maxLength(255)
const positiveNumber = () => vine.number().positive()

const plasticSeedGroup = vine.group([
  vine.group.if((data) => data.type === 'existing', {
    type: vine.literal('existing'),
    value: vine.number({ strict: true }),
  }),
  vine.group.if((data) => data.type === 'new', {
    type: vine.literal('new'),
    value: vine.string(),
  }),
])

export const createSaleValidator = vine.create({
  buyerName: string(),
  transactionDate: vine.date(),
  items: vine
    .array(
      vine.object({
        plasticSeed: vine
          .object({
            type: vine.enum(['existing', 'new']),
          })
          .merge(plasticSeedGroup),
        pricePerKg: positiveNumber(),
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
