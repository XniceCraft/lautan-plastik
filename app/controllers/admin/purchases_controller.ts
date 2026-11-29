import PurchaseNote from '#models/purchase_note'
import { NoteService } from '#services/note_service'
import PurchaseNoteTransformer from '#transformers/purchase_note_transformer'
import { createPurchaseValidator, queryPurchaseValidator } from '#validators/purchases'

import type { HttpContext } from '@adonisjs/core/http'

export default class PurchasesController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryPurchaseValidator.tryValidate(request.qs())

    const start = paramsQuery?.startDate?.toSQLDate()
    const end = paramsQuery?.endDate?.toSQLDate()

    const purchaseQuery = PurchaseNote.query().preload('items', (itemsBuilder) => {
      if (paramsQuery?.plasticType) {
        itemsBuilder.whereLike('plastic_type', `%${paramsQuery.plasticType}%`)
      }
    })

    if (start && end) {
      purchaseQuery.whereBetween('transaction_date', [start, end])
    } else if (start) {
      purchaseQuery.where('transaction_date', '>=', start)
    } else if (end) {
      purchaseQuery.where('transaction_date', '<=', end)
    }

    if (paramsQuery?.sellerName) {
      purchaseQuery.whereLike('seller_name', `%${paramsQuery.sellerName}%`)
    }

    const purchaseResult = await purchaseQuery.paginate(paramsQuery?.page ?? 1, 25)

    return inertia.render('admin/purchase/index/index', {
      purchases: PurchaseNoteTransformer.paginate(purchaseResult.all(), purchaseResult.getMeta()),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/purchase/create/create', {})
  }

  async store({ request, response }: HttpContext) {
    const { sellerName, transactionDate, items } =
      await request.validateUsing(createPurchaseValidator)

    const purchaseNote = await PurchaseNote.create({
      noteNumber: NoteService.generateNote(),
      sellerName,
      transactionDate,
    })

    await purchaseNote.related('items').createMany(
      items.map(({ plasticType, weightKgs, pricePerKg }) => ({
        plasticType,
        weightKgs: JSON.stringify(weightKgs),
        pricePerKg: String(pricePerKg),
        subtotal: String(weightKgs.reduce((acc, item) => acc + item, 0) * pricePerKg),
      }))
    )

    return response.redirect().toRoute('admin.purchases.index')
  }
}
