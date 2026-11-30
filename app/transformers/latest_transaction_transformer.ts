import { BaseTransformer } from '@adonisjs/core/transformers'

import type { LatestTransaction } from '#types/latest_transaction'

export default class LatestTransactionTransformer extends BaseTransformer<LatestTransaction> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'note_number', 'transaction_date', 'type', 'total']),
      transaction_date: this.resource.transaction_date.toISOString(),
    }
  }
}
