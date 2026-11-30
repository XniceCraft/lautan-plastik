import { SaleNoteSchema } from '#database/schema'
import SaleNoteItem from '#models/sale_note_item'
import { hasMany } from '@adonisjs/lucid/orm'

import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class SaleNote extends SaleNoteSchema {
  @hasMany(() => SaleNoteItem)
  declare items: HasMany<typeof SaleNoteItem>
}
