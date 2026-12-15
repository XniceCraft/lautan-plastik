import Product from '#models/product'
import ProductTransformer from '#transformers/product_transformer'
import { queryProductValidator, upsertProductValidator } from '#validators/product'
import drive from '@adonisjs/drive/services/main'
import { randomUUID } from 'node:crypto'

import type { HttpContext } from '@adonisjs/core/http'

export default class ProductsController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryProductValidator.tryValidate(request.qs())

    const productQuery = Product.query().orderBy('sortOrder').orderBy('id')
    if (paramsQuery?.q) {
      productQuery.where((query) => {
        query
          .whereLike('nameId', `%${paramsQuery.q}%`)
          .orWhereLike('nameEn', `%${paramsQuery.q}%`)
          .orWhereLike('plasticType', `%${paramsQuery.q}%`)
      })
    }

    const products = await productQuery.paginate(
      paramsQuery?.page ?? 1,
      paramsQuery?.pageSize ?? 25
    )

    return inertia.render('admin/products/index/index', {
      products: ProductTransformer.paginate(products.all(), products.getMeta()),
      filters: { q: paramsQuery?.q ?? '' },
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/products/create/create', {})
  }

  async store({ request, response, session }: HttpContext) {
    const { image, ...payload } = await request.validateUsing(upsertProductValidator)

    const exist = await Product.findBy('slug', payload.slug)
    if (exist) {
      session.flash('inputErrorsBag', { slug: 'Slug sudah digunakan' })
      return response.redirect().back()
    }

    let imagePath: string | null = null
    if (image) {
      imagePath = `products/${randomUUID()}.${image.extname}`
      await drive.use().moveFromFs(image.tmpPath!, imagePath)
    }

    await Product.create({
      ...payload,
      bagWeightKg: String(payload.bagWeightKg),
      imagePath,
      sortOrder: payload.sortOrder ?? 0,
      isPublished: payload.isPublished ?? true,
    })

    return response.redirect().toRoute('admin.products.index')
  }

  async edit({ inertia, params }: HttpContext) {
    const product = await Product.findOrFail(params.id)

    return inertia.render('admin/products/edit/edit', {
      product: ProductTransformer.transform(product),
    })
  }

  async update({ params, request, response, session }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    const { image, ...payload } = await request.validateUsing(upsertProductValidator)

    const exist = await Product.query()
      .where('slug', payload.slug)
      .whereNot('id', product.id)
      .first()
    if (exist) {
      session.flash('inputErrorsBag', { slug: 'Slug sudah digunakan' })
      return response.redirect().back()
    }

    const previousImagePath = product.imagePath
    let imagePath = previousImagePath
    if (image) {
      imagePath = `products/${randomUUID()}.${image.extname}`
      await drive.use().moveFromFs(image.tmpPath!, imagePath)
    }

    product.merge({
      ...payload,
      bagWeightKg: String(payload.bagWeightKg),
      imagePath,
      sortOrder: payload.sortOrder ?? 0,
      isPublished: payload.isPublished ?? true,
    })
    await product.save()

    if (image && previousImagePath) {
      await drive.use().delete(previousImagePath)
    }

    return response.redirect().toRoute('admin.products.index')
  }

  async destroy({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    if (product.imagePath) {
      await drive.use().delete(product.imagePath)
    }
    await product.delete()

    return response.redirect().toRoute('admin.products.index')
  }
}
