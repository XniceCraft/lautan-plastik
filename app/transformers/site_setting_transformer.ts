import { BaseTransformer } from '@adonisjs/core/transformers'

import type SiteSetting from '#models/site_setting'

export default class SiteSettingTransformer extends BaseTransformer<SiteSetting> {
  toObject() {
    return {
      id: this.resource.id,
      companyName: this.resource.companyName,
      capacityPerMonth: {
        id: this.resource.capacityPerMonthId,
        en: this.resource.capacityPerMonthEn,
      },
      minimumOrder: {
        id: this.resource.minimumOrderId,
        en: this.resource.minimumOrderEn,
      },
      bagWeight: this.resource.bagWeight,
      shippingArea: {
        id: this.resource.shippingAreaId,
        en: this.resource.shippingAreaEn,
      },
      whatsappNumber: this.resource.whatsappNumber,
      email: this.resource.email,
      address: {
        id: this.resource.addressId,
        en: this.resource.addressEn,
      },
      legalNumber: this.resource.legalNumber,
    }
  }
}
