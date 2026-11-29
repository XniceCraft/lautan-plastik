import { BaseTransformer } from '@adonisjs/core/transformers'

import type PurchaseNoteItem from '#models/purchase_note_item'

export default class PurchaseNoteItemTransformer extends BaseTransformer<PurchaseNoteItem> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'plasticType', 'pricePerKg', 'subtotal']),
      weightKgs: JSON.parse(this.resource.weightKgs) as number[],
    }
  }
}
