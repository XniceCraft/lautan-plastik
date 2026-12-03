import PlasticSeedTransformer from '#transformers/plastic_seed_transformer'
import { BaseTransformer } from '@adonisjs/core/transformers'

import type SaleNoteItem from '#models/sale_note_item'

export default class SaleNoteItemTransformer extends BaseTransformer<SaleNoteItem> {
  toObject() {
    return this.pick(this.resource, ['id', 'weightKg', 'pricePerKg', 'subtotal', 'plasticSeedId'])
  }

  async withPlastic() {
    return {
      ...this.toObject(),
      plastic: PlasticSeedTransformer.transform(this.whenLoaded(this.resource.plastic)),
    }
  }
}
