import { Data } from '@generated/data'
import { createColumnHelper } from '@tanstack/react-table'

import type { DataTableFeatures } from './data-table'

const columnHelper = createColumnHelper<
  DataTableFeatures,
  Data.PurchaseNote.Variants['withItems']
>()

export const purchaseColumns = columnHelper.columns([
  columnHelper.accessor('transactionDate', {
    header: 'Waktu Transaksi',
  }),
  columnHelper.accessor('noteNumber', {
    header: 'Nomor Nota',
  }),
  columnHelper.accessor('sellerName', {
    header: 'Nama Penjual',
  }),
])
