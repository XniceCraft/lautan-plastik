import { Data } from '@generated/data'
import { createColumnHelper } from '@tanstack/react-table'
import { format, parseISO } from 'date-fns'

import { formatCurrency } from '@/lib/utils/currency'

import type { DataTableFeatures } from './data-table'

const columnHelper = createColumnHelper<DataTableFeatures, Data.SaleNote.Variants['withItems']>()

export const salesColumns = columnHelper.columns([
  columnHelper.accessor('transactionDate', {
    header: 'Waktu Transaksi',
    cell: ({ row }) => format(parseISO(row.getValue('transactionDate')), 'yyyy-MM-dd'),
  }),
  columnHelper.accessor('noteNumber', {
    header: 'Nomor Nota',
  }),
  columnHelper.accessor('buyerName', {
    header: 'Nama Pembeli',
  }),
  columnHelper.accessor('total', {
    header: 'Total Transaksi',
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('total'))

      return (
        <div className="text-right font-medium">
          {formatCurrency(amount, { currency: 'IDR', locale: 'id-ID' })}
        </div>
      )
    },
  }),
])
