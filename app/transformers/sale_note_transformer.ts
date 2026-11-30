import SaleNoteItemTransformer from '#transformers/sale_note_item_transformer'
import { BaseTransformer } from '@adonisjs/core/transformers'

import type SaleNote from '#models/sale_note'

export default class SaleNoteTransformer extends BaseTransformer<SaleNote> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'noteNumber', 'pricePerKg']),
      transactionDate: this.resource.transactionDate.toString(),
    }
  }

  async withItems() {
    return {
      ...this.toObject(),
      items: SaleNoteItemTransformer.transform(this.whenLoaded(this.resource.items)),
      total: Number(this.resource.$extras.total ?? 0),
    }
  }
}
