import { BaseTransformer } from '@adonisjs/core/transformers'

import type SellNoteItem from '#models/sell_note_item'

export default class SellNoteItemTransformer extends BaseTransformer<SellNoteItem> {
  toObject() {
    return this.pick(this.resource, ['id', 'weightKg', 'subtotal'])
  }
}
