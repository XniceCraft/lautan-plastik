import AcceptedPlastic from '#models/accepted_plastic'
import AcceptedPlasticTransformer from '#transformers/accepted_plastic_transformer'
import {
  queryAcceptedPlasticValidator,
  upsertAcceptedPlasticValidator,
} from '#validators/accepted_plastic'
import drive from '@adonisjs/drive/services/main'
import { randomUUID } from 'node:crypto'

import type { HttpContext } from '@adonisjs/core/http'

export default class AcceptedPlasticsController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryAcceptedPlasticValidator.tryValidate(request.qs())

    const plasticQuery = AcceptedPlastic.query().orderBy('sortOrder').orderBy('id')
    if (paramsQuery?.q) {
      plasticQuery.where((query) => {
        query
          .whereLike('nameId', `%${paramsQuery.q}%`)
          .orWhereLike('nameEn', `%${paramsQuery.q}%`)
          .orWhereLike('plasticType', `%${paramsQuery.q}%`)
      })
    }

    const plastics = await plasticQuery.paginate(
      paramsQuery?.page ?? 1,
      paramsQuery?.pageSize ?? 25
    )

    return inertia.render('admin/accepted-plastics/index/index', {
      acceptedPlastics: AcceptedPlasticTransformer.paginate(plastics.all(), plastics.getMeta()),
      filters: { q: paramsQuery?.q ?? '' },
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/accepted-plastics/create/create', {})
  }

  async store({ request, response }: HttpContext) {
    const { image, ...payload } = await request.validateUsing(upsertAcceptedPlasticValidator)

    let imagePath: string | null = null
    if (image) {
      imagePath = `accepted-plastics/${randomUUID()}.${image.extname}`
      await drive.use().moveFromFs(image.tmpPath!, imagePath)
    }

    await AcceptedPlastic.create({
      ...payload,
      imagePath,
      sortOrder: payload.sortOrder ?? 0,
      isPublished: payload.isPublished ?? true,
    })

    return response.redirect().toRoute('admin.accepted-plastics.index')
  }

  async edit({ inertia, params }: HttpContext) {
    const plastic = await AcceptedPlastic.findOrFail(params.id)

    return inertia.render('admin/accepted-plastics/edit/edit', {
      acceptedPlastic: AcceptedPlasticTransformer.transform(plastic),
    })
  }

  async update({ params, request, response }: HttpContext) {
    const plastic = await AcceptedPlastic.findOrFail(params.id)
    const { image, ...payload } = await request.validateUsing(upsertAcceptedPlasticValidator)

    const previousImagePath = plastic.imagePath
    let imagePath = previousImagePath
    if (image) {
      imagePath = `accepted-plastics/${randomUUID()}.${image.extname}`
      await drive.use().moveFromFs(image.tmpPath!, imagePath)
    }

    plastic.merge({
      ...payload,
      imagePath,
      sortOrder: payload.sortOrder ?? 0,
      isPublished: payload.isPublished ?? true,
    })
    await plastic.save()

    if (image && previousImagePath) {
      await drive.use().delete(previousImagePath)
    }

    return response.redirect().toRoute('admin.accepted-plastics.index')
  }

  async destroy({ params, response }: HttpContext) {
    const plastic = await AcceptedPlastic.findOrFail(params.id)
    if (plastic.imagePath) {
      await drive.use().delete(plastic.imagePath)
    }
    await plastic.delete()

    return response.redirect().toRoute('admin.accepted-plastics.index')
  }
}
