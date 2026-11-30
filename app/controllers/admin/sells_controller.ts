import SellNote from '#models/sell_note'
import { NoteService } from '#services/note_service'
import SellNoteTransformer from '#transformers/sell_note_transformer'
import { createSellValidator, querySellValidator } from '#validators/sell'

import type { HttpContext } from '@adonisjs/core/http'

export default class SellsController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await querySellValidator.tryValidate(request.qs())

    const start = paramsQuery?.startDate?.toSQLDate()
    const end = paramsQuery?.endDate?.toSQLDate()

    const sellQuery = SellNote.query()
      .preload('items')
      .withAggregate('items', (query) => {
        query.sum('subtotal').as('total')
      })

    if (start && end) {
      sellQuery.whereBetween('transaction_date', [start, end])
    } else if (start) {
      sellQuery.where('transaction_date', '>=', start)
    } else if (end) {
      sellQuery.where('transaction_date', '<=', end)
    }

    if (paramsQuery?.buyerName) {
      sellQuery.whereLike('buyerName', `%${paramsQuery.buyerName}%`)
    }
    const sellResult = await sellQuery.paginate(paramsQuery?.page ?? 1, paramsQuery?.pageSize ?? 25)

    return inertia.render('admin/sell/index/index', {
      sells: SellNoteTransformer.paginate(sellResult.all(), sellResult.getMeta()).useVariant(
        'withItems'
      ),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/sell/create/create', {})
  }

  async store({ request, response }: HttpContext) {
    const { buyerName, transactionDate, items, pricePerKg } =
      await request.validateUsing(createSellValidator)

    const purchaseNote = await SellNote.create({
      noteNumber: NoteService.generateNote({ type: 'income' }),
      buyerName,
      pricePerKg: String(pricePerKg),
      transactionDate,
    })

    await purchaseNote.related('items').createMany(
      items.map(({ weightKg }) => ({
        weightKg,
        subtotal: String(weightKg * pricePerKg),
      }))
    )

    return response.redirect().toRoute('admin.sells.index')
  }
}
