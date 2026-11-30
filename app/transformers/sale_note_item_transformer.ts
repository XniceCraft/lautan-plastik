import { BaseTransformer } from '@adonisjs/core/transformers'

import type SaleNoteItem from '#models/sale_note_item'

export default class SaleNoteItemTransformer extends BaseTransformer<SaleNoteItem> {
  toObject() {
    return this.pick(this.resource, ['id', 'weightKg', 'subtotal'])
  }
}
