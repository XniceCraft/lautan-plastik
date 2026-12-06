import SiteSetting from '#models/site_setting'
import SiteSettingTransformer from '#transformers/site_setting_transformer'
import { upsertSiteSettingValidator } from '#validators/site_setting'

import type { HttpContext } from '@adonisjs/core/http'

export default class SiteSettingsController {
  async index({ inertia }: HttpContext) {
    const settings = await SiteSetting.firstOrFail()

    return inertia.render('admin/site-settings/index/index', {
      settings: SiteSettingTransformer.transform(settings),
    })
  }

  async update({ request, response }: HttpContext) {
    const payload = await request.validateUsing(upsertSiteSettingValidator)
    const settings = await SiteSetting.first()

    if (settings) {
      settings.merge(payload)
      await settings.save()
    } else {
      await SiteSetting.create(payload)
    }

    return response.redirect().back()
  }
}
