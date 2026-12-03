export const COMPANY = {
  name: 'LP. Lautan Plastik',
  address: 'Jln. Raya Srono, Desa Mangir, Rogojampi',
}

const kg = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 })

export const formatKg = (value: number) => kg.format(value)

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value))

export const sum = <T>(rows: T[], pick: (row: T) => number) =>
  rows.reduce((total, row) => total + pick(row), 0)
