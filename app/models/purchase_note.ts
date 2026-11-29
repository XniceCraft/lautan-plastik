import { PurchaseNoteSchema } from '#database/schema'
import PurchaseNoteItem from '#models/purchase_note_item'
import { hasMany } from '@adonisjs/lucid/orm'

import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class PurchaseNote extends PurchaseNoteSchema {
  @hasMany(() => PurchaseNoteItem)
  declare items: HasMany<typeof PurchaseNoteItem>
}
