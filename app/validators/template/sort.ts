import vine from '@vinejs/vine'

export const SORT_ORDERS = ['asc', 'desc'] as const

export function sortValidator<const T extends readonly string[]>(sortableFields: T) {
  return {
    sortBy: vine.enum(sortableFields).optional(),
    order: vine.enum(SORT_ORDERS).optional(),
  }
}
