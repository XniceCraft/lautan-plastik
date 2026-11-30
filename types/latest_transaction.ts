export type LatestTransaction = {
  id: number
  note_number: string
  transaction_date: Date
  type: 'income' | 'outcome'
  total: string
}
