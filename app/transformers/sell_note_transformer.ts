import SellNoteItemTransformer from '#transformers/sell_note_item_transformer'
import { BaseTransformer } from '@adonisjs/core/transformers'

import type SellNote from '#models/sell_note'

export default class SellNoteTransformer extends BaseTransformer<SellNote> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'noteNumber', 'pricePerKg']),
      transactionDate: this.resource.transactionDate.toString(),
    }
  }

  async withItems() {
    return {
      ...this.toObject(),
      items: SellNoteItemTransformer.transform(this.whenLoaded(this.resource.items)),
      total: Number(this.resource.$extras.total ?? 0),
    }
  }
}
