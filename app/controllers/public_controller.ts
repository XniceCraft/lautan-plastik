import AcceptedPlastic from '#models/accepted_plastic'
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

  async submitInquiry({ params, request, response, session }: HttpContext) {
    const locale: Locale = params.locale === 'en' ? 'en' : 'id'
    const payload = await request.validateUsing(createInquiryValidator)

    if (payload.website && payload.website.length > 0) {
      session.flash(
        'success',
        locale === 'en' ? 'We have received your request.' : 'Permintaan Anda sudah kami terima.'
      )
      return response.redirect().back()
    }

    if (!payload.email && !payload.whatsapp) {
      session.flash(
        'error',
        locale === 'en'
          ? 'Provide an email or WhatsApp number.'
          : 'Isi minimal satu dari email atau nomor WhatsApp.'
      )
      return response.redirect().back()
    }

    session.flash(
      'success',
      locale === 'en' ? 'We have received your request.' : 'Permintaan Anda sudah kami terima.'
    )
    return response.redirect().back()
  }
}
