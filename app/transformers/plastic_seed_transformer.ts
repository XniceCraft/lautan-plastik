import { BaseTransformer } from '@adonisjs/core/transformers'

import type PlasticSeed from '#models/plastic_seed'

export default class PlasticSeedTransformer extends BaseTransformer<PlasticSeed> {
  toObject() {
    return this.pick(this.resource, ['id', 'name'])
  }
}
