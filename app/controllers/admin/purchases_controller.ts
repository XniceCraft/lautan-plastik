import PurchaseNote from '#models/purchase_note'
import { NoteService } from '#services/note_service'
import PurchaseNoteTransformer from '#transformers/purchase_note_transformer'
import { upsertPurchaseValidator, queryPurchaseValidator } from '#validators/purchases'
import db from '@adonisjs/lucid/services/db'

import type { HttpContext } from '@adonisjs/core/http'

export default class PurchasesController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryPurchaseValidator.tryValidate(request.qs())

    const start = paramsQuery?.startDate?.toSQLDate()
    const end = paramsQuery?.endDate?.toSQLDate()

    const purchaseQuery = PurchaseNote.query()
      .preload('items', (itemsBuilder) => {
        if (paramsQuery?.plasticType) {
          itemsBuilder.whereLike('plastic_type', `%${paramsQuery.plasticType}%`)
        }
        if (paramsQuery?.sortBy === 'plasticType') {
          itemsBuilder.orderBy('plastic_type', paramsQuery?.order ?? 'asc')
        }
      })
      .withAggregate('items', (query) => {
        query.sum('subtotal').as('total')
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

    if (paramsQuery?.sortBy && paramsQuery.sortBy !== 'plasticType') {
      purchaseQuery.orderBy(paramsQuery?.sortBy, paramsQuery?.order ?? 'asc')
    }

    const purchaseResult = await purchaseQuery.paginate(
      paramsQuery?.page ?? 1,
      paramsQuery?.pageSize ?? 25
    )

    return inertia.render('admin/purchase/index/index', {
      purchases: PurchaseNoteTransformer.paginate(
        purchaseResult.all(),
        purchaseResult.getMeta()
      ).useVariant('withItems'),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('admin/purchase/create/create', {})
  }

  async store({ request, response }: HttpContext) {
    const { sellerName, transactionDate, items } =
      await request.validateUsing(upsertPurchaseValidator)

    const purchaseNote = await PurchaseNote.create({
      noteNumber: NoteService.generateNote({ type: 'outcome' }),
      sellerName,
      transactionDate,
    })

    await purchaseNote.related('items').createMany(
      items.map(({ plasticType, weightKgs, pricePerKg }) => ({
        plasticType,
        weightKgs,
        pricePerKg: String(pricePerKg),
        subtotal: String(weightKgs.reduce((acc, item) => acc + item, 0) * pricePerKg),
      }))
    )

    return response.redirect().toRoute('admin.purchases.index')
  }

  async edit({ inertia, params }: HttpContext) {
    const purchase = await PurchaseNote.query()
      .where('id', params.id)
      .preload('items')
      .firstOrFail()

    return inertia.render('admin/purchase/edit/edit', {
      purchase: PurchaseNoteTransformer.transform(purchase).useVariant('withItems'),
    })
  }

  async update({ params, request, response }: HttpContext) {
    const { sellerName, transactionDate, items } =
      await request.validateUsing(upsertPurchaseValidator)

    await db.transaction(async (trx) => {
      const purchaseNote = await PurchaseNote.query({ client: trx })
        .where('id', params.id)
        .firstOrFail()

      purchaseNote.merge({ sellerName, transactionDate })
      await purchaseNote.save()

      await purchaseNote.related('items').query().delete()
      await purchaseNote.related('items').createMany(
        items.map(({ plasticType, weightKgs, pricePerKg }) => ({
          plasticType,
          weightKgs,
          pricePerKg: String(pricePerKg),
          subtotal: String(weightKgs.reduce((acc, item) => acc + item, 0) * pricePerKg),
        }))
      )
    })

    return response.redirect().toRoute('admin.purchases.index')
  }

  async destroy({ params, response }: HttpContext) {
    const note = await PurchaseNote.findOrFail(params.id)
    await note.delete()

    return response.redirect().toRoute('admin.purchases.index')
  }

  async print({ params, inertia }: HttpContext) {
    const note = await PurchaseNote.query()
      .where('id', params.id)
      .preload('items', (items) => items.orderBy('id'))
      .firstOrFail()

    return inertia.render('admin/purchase/print/print', {
      note: {
        noteNumber: note.noteNumber,
        sellerName: note.sellerName,
        transactionDate: note.transactionDate.toISODate()!,
        items: note.items.map((item) => ({
          id: item.id,
          name: item.plasticType,
          pricePerKg: Number(item.pricePerKg),
          weightKgs: item.weightKgs,
          subtotal: Number(item.subtotal),
        })),
      },
    })
  }
}
