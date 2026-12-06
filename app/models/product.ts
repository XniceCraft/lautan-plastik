import { ProductSchema } from '#database/schema'
import { column } from '@adonisjs/lucid/orm'

export type ProductSpec = {
  labelId: string
  labelEn: string
  value: string
}

export default class Product extends ProductSchema {
  @column({
    prepare: (value: ProductSpec[]) => JSON.stringify(value),
    consume: (value: string | ProductSpec[]): ProductSpec[] =>
      typeof value === 'string' ? (JSON.parse(value) as ProductSpec[]) : value,
  })
  declare specs: ProductSpec[]
}
