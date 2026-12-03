import { Receipt } from '@/components/receipt/receipt'
import { Head } from '@inertiajs/react'

import { COMPANY, formatDate, sum } from '@/lib/receipt'

type Props = {
  note: {
    noteNumber: string
    buyerName: string
    transactionDate: string
    items: {
      id: number
      name: string
      pricePerKg: number
      weightKg: number
      subtotal: number
    }[]
  }
}

export default function SalePrint({ note }: Props) {
  return (
    <Receipt>
      <Head title={`Nota Penjualan ${note.noteNumber}`} />
      <Receipt.Toolbar />

      <Receipt.Header title={COMPANY.name}>
        <p>Nota Penjualan</p>
      </Receipt.Header>

      <Receipt.Info>
        <Receipt.Address>{COMPANY.address}</Receipt.Address>
        <Receipt.Meta>
          <Receipt.MetaRow label="No. Nota">{note.noteNumber}</Receipt.MetaRow>
          <Receipt.MetaRow label="Customer">{note.buyerName}</Receipt.MetaRow>
          <Receipt.MetaRow label="Tanggal">{formatDate(note.transactionDate)}</Receipt.MetaRow>
        </Receipt.Meta>
      </Receipt.Info>

      <Receipt.Items>
        <Receipt.Body>
          {note.items.map((item, index) => (
            <Receipt.Item
              key={item.id}
              no={index + 1}
              name={item.name}
              price={item.pricePerKg}
              qty={item.weightKg}
              total={item.subtotal}
            />
          ))}
        </Receipt.Body>
        <Receipt.Summary>
          <Receipt.Totals
            totalKg={sum(note.items, (item) => item.weightKg)}
            totalAmount={sum(note.items, (item) => item.subtotal)}
          />
        </Receipt.Summary>
      </Receipt.Items>
    </Receipt>
  )
}
