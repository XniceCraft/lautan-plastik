import AcceptedPlastic from '#models/accepted_plastic'
import Inquiry from '#models/inquiry'
import Product from '#models/product'
import SiteSetting from '#models/site_setting'
import AcceptedPlasticTransformer from '#transformers/accepted_plastic_transformer'
import ProductTransformer from '#transformers/product_transformer'
import SiteSettingTransformer from '#transformers/site_setting_transformer'
import { createInquiryValidator } from '#validators/inquiry'

import type { HttpContext } from '@adonisjs/core/http'

type Locale = 'id' | 'en'

function resolveLocale(url: string): Locale {
  return url.startsWith('/en') ? 'en' : 'id'
}

export default class PublicController {
  async sales({ inertia, request }: HttpContext) {
    const locale = resolveLocale(request.url())
    const settings = await SiteSetting.firstOrFail()
    const products = await Product.query()
      .where('is_published', true)
      .orderBy('sort_order')
      .orderBy('id')

    return inertia.render('home/home', {
      locale,
      settings: SiteSettingTransformer.transform(settings),
      products: ProductTransformer.transform(products),
    })
  }

  async suppliers({ inertia, request }: HttpContext) {
    const locale = resolveLocale(request.url())
    const settings = await SiteSetting.firstOrFail()
    const acceptedPlastics = await AcceptedPlastic.query()
      .where('is_published', true)
      .orderBy('sort_order')
      .orderBy('id')

    return inertia.render('home/suppliers', {
      locale,
      settings: SiteSettingTransformer.transform(settings),
      acceptedPlastics: AcceptedPlasticTransformer.transform(acceptedPlastics),
    })
  }

  async submitInquiry({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createInquiryValidator)

    const inquiry = payload
    await Inquiry.create({
      ...inquiry,
      wantsSample: inquiry.wantsSample ?? false,
    })

    return response.redirect().back()
  }
}
