import { SellNoteSchema } from '#database/schema'
import SellNoteItem from '#models/sell_note_item'
import { hasMany } from '@adonisjs/lucid/orm'

import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class SellNote extends SellNoteSchema {
  @hasMany(() => SellNoteItem)
  declare items: HasMany<typeof SellNoteItem>
}
