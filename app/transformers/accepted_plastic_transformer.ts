import { BaseTransformer } from '@adonisjs/core/transformers'

import type AcceptedPlastic from '#models/accepted_plastic'

export default class AcceptedPlasticTransformer extends BaseTransformer<AcceptedPlastic> {
  toObject() {
    return this.pick(this.resource, [
      'id',
      'plasticType',
      'nameId',
      'nameEn',
      'conditionId',
      'conditionEn',
      'imagePath',
      'sortOrder',
      'isPublished',
    ])
  }
}
