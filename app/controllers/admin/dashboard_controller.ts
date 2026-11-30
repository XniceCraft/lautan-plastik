import PurchaseNote from '#models/purchase_note'
import SellNote from '#models/sell_note'
import LatestTransactionTransformer from '#transformers/latest_transaction_transformer'
import { queryDashboardValidator } from '#validators/dashboard'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

import type { LatestTransaction } from '#types/latest_transaction'
import type { HttpContext } from '@adonisjs/core/http'
import type { Infer } from '@vinejs/vine/types'

type DBRawQueryType<T> = [T, string]

function getBetween(
  range: Exclude<Infer<typeof queryDashboardValidator>['range'], undefined>
): [string, string] {
  switch (range) {
    case 'today':
      return [DateTime.now().startOf('day').toISODate(), DateTime.now().endOf('day').toISODate()]
    case 'week':
      return [
        DateTime.now().minus({ weeks: 1 }).startOf('day').toISODate(),
        DateTime.now().endOf('day').toISODate(),
      ]
    case 'month':
      return [
        DateTime.now().minus({ months: 1 }).startOf('day').toISODate(),
        DateTime.now().endOf('day').toISODate(),
      ]
  }
}

export default class DashboardController {
  async index({ inertia, request }: HttpContext) {
    const [_, paramsQuery] = await queryDashboardValidator.tryValidate(request.qs())

    const outcomeResult = await PurchaseNote.query()
      .join('purchase_note_items', 'purchase_note_items.purchase_note_id', 'purchase_notes.id')
      .whereBetween('purchase_notes.transaction_date', getBetween(paramsQuery?.range ?? 'today'))
      .sum('purchase_note_items.subtotal as total')
      .first()

    const outcomeTotalWeightResult = await PurchaseNote.query()
      .join('purchase_note_items', 'purchase_note_items.purchase_note_id', 'purchase_notes.id')
      .joinRaw(`
        CROSS JOIN JSON_TABLE(
          purchase_note_items.weight_kgs,
          '$[*]' COLUMNS (weight_kg DECIMAL(12,3) PATH '$')
        ) AS jt
      `)
      .whereBetween('purchase_notes.transaction_date', getBetween(paramsQuery?.range ?? 'today'))
      .sum('jt.weight_kg as total_weight_kg')
      .first()

    const incomeQuery = SellNote.query()
      .join('sell_note_items', 'sell_note_items.sell_note_id', 'sell_notes.id')
      .select(
        'sell_notes.id',
        'sell_notes.note_number',
        'sell_notes.transaction_date',
        db.raw(`'income' as type`),
        db.raw('SUM(sell_note_items.subtotal) as total')
      )
      .groupBy('sell_notes.id')
      .toSQL()

    const outcomeQuery = PurchaseNote.query()
      .join('purchase_note_items', 'purchase_note_items.purchase_note_id', 'purchase_notes.id')
      .select(
        'purchase_notes.id',
        'purchase_notes.note_number',
        'purchase_notes.transaction_date',
        db.raw(`'outcome' as type`),
        db.raw('SUM(purchase_note_items.subtotal) as total')
      )
      .groupBy('purchase_notes.id')
      .toSQL()

    const [latestTransaction] = await db.rawQuery<DBRawQueryType<LatestTransaction[]>>(
      `
      (${incomeQuery.sql})
      UNION ALL
      (${outcomeQuery.sql})
      ORDER BY transaction_date DESC
      LIMIT 10
    `,
      [...incomeQuery.bindings, ...outcomeQuery.bindings]
    )

    return inertia.render('admin/dashboard/dashboard', {
      outcome: Number(outcomeResult?.$extras.total ?? 0),
      outcomeKg: Number(outcomeTotalWeightResult?.$extras.total_weight_kg ?? 0),
      latestTransaction: LatestTransactionTransformer.transform(latestTransaction),
      filters: { range: paramsQuery?.range ?? 'today' },
    })
  }
}
