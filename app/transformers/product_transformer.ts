import { BaseTransformer } from '@adonisjs/core/transformers'

import type Product from '#models/product'

export default class ProductTransformer extends BaseTransformer<Product> {
  toObject() {
    return {
      ...this.pick(this.resource, [
        'id',
        'slug',
        'plasticType',
        'nameId',
        'nameEn',
        'descriptionId',
        'descriptionEn',
        'colorId',
        'colorEn',
        'grade',
        'applicationId',
        'applicationEn',
        'imagePath',
        'sortOrder',
        'isPublished',
      ]),
      bagWeightKg: Number(this.resource.bagWeightKg),
      specs: this.resource.specs,
    }
  }
}
