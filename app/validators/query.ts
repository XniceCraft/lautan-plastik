import vine from '@vinejs/vine'

export function queryValidator() {
  return {
    page: vine.number().optional(),
    pageSize: vine.number().optional(),
  }
}
