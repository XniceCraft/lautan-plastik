import { SaleNoteItemSchema } from '#database/schema'
import PlasticSeed from '#models/plastic_seed'
import { belongsTo } from '@adonisjs/lucid/orm'

import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class SaleNoteItem extends SaleNoteItemSchema {
  @belongsTo(() => PlasticSeed)
  declare plastic: BelongsTo<typeof PlasticSeed>
}
