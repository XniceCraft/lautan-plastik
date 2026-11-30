import vine from '@vinejs/vine'

export const queryDashboardValidator = vine.create({
  range: vine.enum(['today', '7days', '1month']).optional(),
})
