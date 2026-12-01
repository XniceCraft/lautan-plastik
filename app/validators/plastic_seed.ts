import { queryValidator } from '#validators/template/query'
import { sortValidator } from '#validators/template/sort'
import vine from '@vinejs/vine'

const string = () => vine.string().trim().minLength(1).maxLength(255)

export const upsertPlasticSeedValidator = vine.create({
  name: string(),
})

export const queryPlasticSeedValidator = vine.create({
  name: string().optional(),
  ...queryValidator(),
  ...sortValidator(['name']),
})
