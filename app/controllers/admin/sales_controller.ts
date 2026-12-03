import PlasticSeed from '#models/plastic_seed'
import SaleNote from '#models/sale_note'
import { NoteService } from '#services/note_service'
import PlasticSeedTransformer from '#transformers/plastic_seed_transformer'
import SaleNoteTransformer from '#transformers/sale_note_transformer'
import { createSaleValidator, querySaleValidator } from '#validators/sale'
import db from '@adonisjs/lucid/services/db'

import type { HttpContext } from '@adonisjs/core/http'

export default class SalesController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await querySaleValidator.tryValidate(request.qs())

    const start = paramsQuery?.startDate?.toSQLDate()
    const end = paramsQuery?.endDate?.toSQLDate()

    const saleQuery = SaleNote.query()
      .preload('items')
      .withAggregate('items', (query) => {
        query.sum('subtotal').as('total')
      })

    if (start && end) {
      saleQuery.whereBetween('transaction_date', [start, end])
    } else if (start) {
      saleQuery.where('transaction_date', '>=', start)
    } else if (end) {
      saleQuery.where('transaction_date', '<=', end)
    }

    if (paramsQuery?.buyerName) {
      saleQuery.whereLike('buyerName', `%${paramsQuery.buyerName}%`)
    }
    const saleResult = await saleQuery.paginate(paramsQuery?.page ?? 1, paramsQuery?.pageSize ?? 25)

    return inertia.render('admin/sale/index/index', {
      sales: SaleNoteTransformer.paginate(saleResult.all(), saleResult.getMeta()).useVariant(
        'withItems'
      ),
    })
  }

  async create({ inertia }: HttpContext) {
    const plasticSeeds = await PlasticSeed.query().orderBy('name', 'desc')

    return inertia.render('admin/sale/create/create', {
      plasticSeeds: PlasticSeedTransformer.transform(plasticSeeds),
    })
  }

  async store({ request, response }: HttpContext) {
    const { buyerName, transactionDate, items } = await request.validateUsing(createSaleValidator)

    await db.transaction(async (trx) => {
      const saleNote = await SaleNote.create(
        {
          noteNumber: NoteService.generateNote({ type: 'income' }),
          buyerName,
          transactionDate,
        },
        { client: trx }
      )

      const newSeedCache = new Map<string, number>()
      const saleItems = []

      for (const { weightKg, pricePerKg, plasticSeed } of items) {
        let plasticSeedId: number

        if (plasticSeed.type === 'new') {
          const seedName = plasticSeed.value.trim()
          const cachedId = newSeedCache.get(seedName)

          if (cachedId !== undefined) {
            plasticSeedId = cachedId
          } else {
            const createdSeed = await PlasticSeed.firstOrCreate(
              { name: seedName },
              { name: seedName },
              { client: trx }
            )
            newSeedCache.set(seedName, createdSeed.id)
            plasticSeedId = createdSeed.id
          }
        } else {
          plasticSeedId = plasticSeed.value
        }

        saleItems.push({
          plasticSeedId,
          weightKg,
          pricePerKg: String(pricePerKg),
          subtotal: String(weightKg * pricePerKg),
        })
      }

      await saleNote.related('items').createMany(saleItems)
    })

    return response.redirect().toRoute('admin.sales.index')
  }

  async destroy({ params, response }: HttpContext) {
    const note = await SaleNote.findOrFail(params.id)
    await note.delete()

    return response.redirect().toRoute('admin.sales.index')
  }

  async print({ inertia, params }: HttpContext) {
    const note = await SaleNote.query()
      .where('id', params.id)
      .preload('items', (items) => items.preload('plastic').orderBy('id'))
      .firstOrFail()

    return inertia.render('admin/sale/print/print', {
      note: {
        noteNumber: note.noteNumber,
        buyerName: note.buyerName,
        transactionDate: note.transactionDate.toISODate()!,
        items: note.items.map((item) => ({
          id: item.id,
          name: item.plastic.name,
          pricePerKg: Number(item.pricePerKg),
          weightKg: Number(item.weightKg),
          subtotal: Number(item.subtotal),
        })),
      },
    })
  }
}
