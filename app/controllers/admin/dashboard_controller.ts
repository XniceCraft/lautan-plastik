import PurchaseNote from '#models/purchase_note'
import SaleNote from '#models/sale_note'
import LatestTransactionTransformer from '#transformers/latest_transaction_transformer'
import { queryDashboardValidator } from '#validators/dashboard'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

import type { LatestTransaction } from '#types/latest_transaction'
import type { HttpContext } from '@adonisjs/core/http'
import type { Infer } from '@vinejs/vine/types'

type ChartResult = Record<string, number>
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

    const incomeResult = await SaleNote.query()
      .join('sale_note_items', 'sale_note_items.sale_note_id', 'sale_notes.id')
      .whereBetween('sale_notes.transaction_date', getBetween(paramsQuery?.range ?? 'today'))
      .sum('sale_note_items.subtotal as total')
      .first()

    const incomeTotalWeightResult = await SaleNote.query()
      .join('sale_note_items', 'sale_note_items.sale_note_id', 'sale_notes.id')
      .whereBetween('sale_notes.transaction_date', getBetween(paramsQuery?.range ?? 'today'))
      .sum('sale_note_items.weight_kg as total_weight_kg')
      .first()

    const incomeQuery = SaleNote.query()
      .join('sale_note_items', 'sale_note_items.sale_note_id', 'sale_notes.id')
      .select(
        'sale_notes.id',
        'sale_notes.note_number',
        'sale_notes.transaction_date',
        db.raw(`'income' as type`),
        db.raw('SUM(sale_note_items.subtotal) as total')
      )
      .groupBy('sale_notes.id')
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

    const [incomeChart] = await db.rawQuery<DBRawQueryType<{ date: string; total: string }[]>>(
      `
      SELECT
        DATE_FORMAT(sale_notes.transaction_date, '%Y-%m-%d') AS date,
        CAST(SUM(sale_note_items.subtotal) AS DECIMAL(15,2)) AS total
      FROM sale_notes
      JOIN sale_note_items ON sale_note_items.sale_note_id = sale_notes.id
      WHERE sale_notes.transaction_date BETWEEN ? AND ?
      GROUP BY DATE_FORMAT(sale_notes.transaction_date, '%Y-%m-%d')
      ORDER BY date ASC
    `,
      getBetween(paramsQuery?.range ?? 'today')
    )

    const [outcomeChart] = await db.rawQuery<DBRawQueryType<{ date: string; total: string }[]>>(
      `
      SELECT
        DATE_FORMAT(purchase_notes.transaction_date, '%Y-%m-%d') AS date,
        CAST(SUM(purchase_note_items.subtotal) AS DECIMAL(15,2)) AS total
      FROM purchase_notes
      JOIN purchase_note_items ON purchase_note_items.purchase_note_id = purchase_notes.id
      WHERE purchase_notes.transaction_date BETWEEN ? AND ?
      GROUP BY DATE_FORMAT(purchase_notes.transaction_date, '%Y-%m-%d')
      ORDER BY date ASC
    `,
      getBetween(paramsQuery?.range ?? 'today')
    )

    const incomeChartResult: ChartResult = Object.fromEntries(
      incomeChart.map((row) => [row.date, Number(row.total)])
    )

    const outcomeChartResult: ChartResult = Object.fromEntries(
      outcomeChart.map((row) => [row.date, Number(row.total)])
    )

    return inertia.render('admin/dashboard/dashboard', {
      outcome: Number(outcomeResult?.$extras.total ?? 0),
      outcomeKg: Number(outcomeTotalWeightResult?.$extras.total_weight_kg ?? 0),
      income: Number(incomeResult?.$extras.total ?? 0),
      incomeKg: Number(incomeTotalWeightResult?.$extras.total_weight_kg ?? 0),
      latestTransaction: LatestTransactionTransformer.transform(latestTransaction),
      incomeChart: incomeChartResult,
      outcomeChart: outcomeChartResult,
      filters: { range: paramsQuery?.range ?? 'today' },
    })
  }
}
