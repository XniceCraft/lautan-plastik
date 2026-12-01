import PlasticSeed from '#models/plastic_seed'
import PlasticSeedTransformer from '#transformers/plastic_seed_transformer'
import { queryPlasticSeedValidator, upsertPlasticSeedValidator } from '#validators/plastic_seed'

import type { HttpContext } from '@adonisjs/core/http'

export default class PlasticSeedsController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryPlasticSeedValidator.tryValidate(request.qs())

    const seedQuery = PlasticSeed.query()
    if (paramsQuery?.name) {
      seedQuery.whereLike('name', `%${paramsQuery.name}%`)
    }
    const seedResult = await seedQuery.paginate(paramsQuery?.page ?? 1, paramsQuery?.pageSize ?? 25)

    return inertia.render('admin/plastic-seed/index/index', {
      plasticSeeds: PlasticSeedTransformer.paginate(seedResult.all(), seedResult.getMeta()),
    })
  }

  async store({ request, response, session }: HttpContext) {
    const { name } = await request.validateUsing(upsertPlasticSeedValidator)

    const exist = await PlasticSeed.findBy('name', name)
    if (exist) {
      session.flash('inputErrorsBag', {
        name: 'Duplicated name',
      })
      return response.redirect().back()
    }

    await PlasticSeed.create({ name })

    return response.redirect().back()
  }

  async update({ params, request, response }: HttpContext) {
    const seed = await PlasticSeed.findOrFail(params.id)
    const { name } = await request.validateUsing(upsertPlasticSeedValidator)

    seed.merge({ name })
    await seed.save()

    return response.redirect().back()
  }

  async destroy({ params, response }: HttpContext) {
    const seed = await PlasticSeed.findOrFail(params.id)
    await seed.delete()

    return response.redirect().toRoute('admin.plastic-seed.index')
  }
}
