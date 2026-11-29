import { BaseTransformer } from '@adonisjs/core/transformers'

import PurchaseNoteItemTransformer from './purchase_note_item_transformer.ts'

import type PurchaseNote from '#models/purchase_note'

export default class PurchaseNoteTransformer extends BaseTransformer<PurchaseNote> {
  toObject() {
    return this.pick(this.resource, ['id', 'noteNumber', 'sellerName', 'transactionDate'])
  }

  async withItems() {
    return {
      ...this.toObject(),
      items: PurchaseNoteItemTransformer.transform(this.whenLoaded(this.resource.items)),
    }
  }
}
