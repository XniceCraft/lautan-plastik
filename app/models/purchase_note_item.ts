import { PurchaseNoteItemSchema } from '#database/schema'
import { column } from '@adonisjs/lucid/orm'

export default class PurchaseNoteItem extends PurchaseNoteItemSchema {
  @column({
    prepare: (value: number[]) => {
      return JSON.stringify(value)
    },
    consume: (value: string): number[] => {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value
      return parsed.map(Number)
    },
  })
  declare weightKgs: number[]
}
