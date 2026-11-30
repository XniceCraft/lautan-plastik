import PurchaseNote from '#models/purchase_note'
import { queryDashboardValidator } from '#validators/dashboard'
import { DateTime } from 'luxon'

import type { HttpContext } from '@adonisjs/core/http'
import type { Infer } from '@vinejs/vine/types'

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

    return inertia.render('admin/dashboard/dashboard', {
      outcome: Number(outcomeResult?.$extras.total ?? 0),
      outcomeKg: Number(outcomeTotalWeightResult?.$extras.total_weight_kg ?? 0),
      filters: { range: paramsQuery?.range ?? 'today' },
    })
  }
}
