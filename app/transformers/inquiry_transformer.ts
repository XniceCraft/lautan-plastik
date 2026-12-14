import { BaseTransformer } from '@adonisjs/core/transformers'

import type Inquiry from '#models/inquiry'

export default class InquiryTransformer extends BaseTransformer<Inquiry> {
  toObject() {
    return {
      ...this.pick(this.resource, [
        'id',
        'name',
        'company',
        'country',
        'email',
        'whatsapp',
        'productLabel',
        'quantity',
        'wantsSample',
        'message',
      ]),
      createdAt: this.resource.createdAt?.toString() ?? '',
    }
  }
}
