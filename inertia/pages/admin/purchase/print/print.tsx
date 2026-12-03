import { Receipt } from '@/components/receipt/receipt'
import { Head } from '@inertiajs/react'

import { COMPANY, formatDate, sum } from '@/lib/receipt'

type Props = {
  note: {
    noteNumber: string
    sellerName: string
    transactionDate: string
    items: {
      id: number
      name: string
      pricePerKg: number
      weightKgs: number[]
      subtotal: number
    }[]
  }
}

export default function PurchasePrint({ note }: Props) {
  const items = note.items.map((item) => ({
    ...item,
    totalKg: sum(item.weightKgs, (weight) => weight),
  }))

  return (
    <Receipt>
      <Head title={`Nota Pembelian ${note.noteNumber}`} />
      <Receipt.Toolbar />

      <Receipt.Header title={COMPANY.name}>
        <p>Nota Pembelian</p>
      </Receipt.Header>

      <Receipt.Info>
        <Receipt.Address>{COMPANY.address}</Receipt.Address>
        <Receipt.Meta>
          <Receipt.MetaRow label="No. Nota">{note.noteNumber}</Receipt.MetaRow>
          <Receipt.MetaRow label="Penjual">{note.sellerName}</Receipt.MetaRow>
          <Receipt.MetaRow label="Tanggal">{formatDate(note.transactionDate)}</Receipt.MetaRow>
        </Receipt.Meta>
      </Receipt.Info>

      <Receipt.Items>
        <Receipt.Body>
          {items.map((item, index) => (
            <Receipt.Item
              key={item.id}
              no={index + 1}
              name={item.name}
              price={item.pricePerKg}
              qty={item.totalKg}
              total={item.subtotal}
            >
              <Receipt.Weights values={item.weightKgs} />
            </Receipt.Item>
          ))}
        </Receipt.Body>
        <Receipt.Summary>
          <Receipt.Totals
            totalKg={sum(items, (item) => item.totalKg)}
            totalAmount={sum(items, (item) => item.subtotal)}
          />
        </Receipt.Summary>
      </Receipt.Items>
    </Receipt>
  )
}
