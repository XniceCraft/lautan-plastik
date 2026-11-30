export class NoteService {
  static generateNote({ type }: { type: 'income' | 'outcome' }): string {
    const now = new Date()

    const year = now.getFullYear().toString().slice(-2)
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')

    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const seconds = String(now.getSeconds()).padStart(2, '0')

    const random = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')

    const prefix = type === 'income' ? 'INC' : 'OUT'

    return `LP-${prefix}-${year}${month}${day}${hours}${minutes}${seconds}${random}`
  }
}
