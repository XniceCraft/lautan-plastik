import Inquiry from '#models/inquiry'
import InquiryTransformer from '#transformers/inquiry_transformer'
import { upsertInquiryValidator, queryInquiryValidator } from '#validators/inquiry'

import type { HttpContext } from '@adonisjs/core/http'

export default class InquiriesController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryInquiryValidator.tryValidate(request.qs())

    const inquiryQuery = Inquiry.query().orderBy('createdAt', 'desc').orderBy('id', 'desc')
    if (paramsQuery?.q) {
      inquiryQuery.where((query) => {
        query
          .whereLike('name', `%${paramsQuery.q}%`)
          .orWhereLike('company', `%${paramsQuery.q}%`)
          .orWhereLike('email', `%${paramsQuery.q}%`)
          .orWhereLike('productLabel', `%${paramsQuery.q}%`)
      })
    }

    const inquiries = await inquiryQuery.paginate(
      paramsQuery?.page ?? 1,
      paramsQuery?.pageSize ?? 25
    )

    return inertia.render('admin/inquiries/index/index', {
      inquiries: InquiryTransformer.paginate(inquiries.all(), inquiries.getMeta()),
      filters: { q: paramsQuery?.q ?? '' },
    })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(upsertInquiryValidator)

    await Inquiry.create({
      ...payload,
      wantsSample: payload.wantsSample ?? false,
    })

    return response.redirect().toRoute('admin.inquiries.index')
  }

  async update({ params, request, response }: HttpContext) {
    const inquiry = await Inquiry.findOrFail(params.id)
    const payload = await request.validateUsing(upsertInquiryValidator)

    inquiry.merge({
      ...payload,
      wantsSample: payload.wantsSample ?? false,
    })
    await inquiry.save()

    return response.redirect().toRoute('admin.inquiries.index')
  }

  async destroy({ params, response }: HttpContext) {
    const inquiry = await Inquiry.findOrFail(params.id)
    await inquiry.delete()

    return response.redirect().toRoute('admin.inquiries.index')
  }
}
