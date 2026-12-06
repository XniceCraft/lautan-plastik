import { BaseTransformer } from '@adonisjs/core/transformers'

import PurchaseNoteItemTransformer from './purchase_note_item_transformer.js'

import type PurchaseNote from '#models/purchase_note'

export default class PurchaseNoteTransformer extends BaseTransformer<PurchaseNote> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'noteNumber', 'sellerName']),
      transactionDate: this.resource.transactionDate.toString(),
    }
  }

  async withItems() {
    return {
      ...this.toObject(),
      items: PurchaseNoteItemTransformer.transform(this.whenLoaded(this.resource.items)),
      total: Number(this.resource.$extras.total ?? 0),
    }
  }
}
