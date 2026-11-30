import { Badge } from '@/components/ui/badge'
import {
  TableCell,
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from 'cn'
import { format, parseISO } from 'date-fns'

import { formatCurrency } from '@/lib/utils/currency'

import type { Data } from '@generated/data'

const typeString: Record<Data.LatestTransaction['type'], string> = {
  income: 'Pemasukan',
  outcome: 'Pengeluaran',
}

function TransactionTypeBadge({ type }: { type: Data.LatestTransaction['type'] }) {
  return (
    <Badge
      variant="outline"
      className={cn(type === 'income' && 'bg-emerald-100', type === 'outcome' && 'bg-red-100')}
    >
      {typeString[type]}
    </Badge>
  )
}

export function LatestTransactionTable({ data }: { data: Data.LatestTransaction[] }) {
  return (
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Nomor Transaksi</TableHead>
            <TableHead>Tanggal Transaksi</TableHead>
            <TableHead>Tipe</TableHead>
            <TableHead className="text-right">Jumlah</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">{transaction.note_number}</TableCell>
              <TableCell>{format(parseISO(transaction.transaction_date), 'yyyy-MM-dd')}</TableCell>
              <TableCell>
                <TransactionTypeBadge type={transaction.type} />
              </TableCell>
              <TableCell className="text-right">
                {formatCurrency(Number(transaction.total), { currency: 'IDR', locale: 'id-ID' })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
