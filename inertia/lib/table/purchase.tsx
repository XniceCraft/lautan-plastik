import { type RefObject, useMemo } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Link } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import {
  DotsThreeVerticalIcon,
  TrashIcon,
  PencilIcon,
  PrinterIcon,
} from '@phosphor-icons/react/ssr'
import { createColumnHelper } from '@tanstack/react-table'
import { format, parseISO } from 'date-fns'

import { formatCurrency } from '@/lib/utils/currency'

import type { DataTableFeatures } from './data-table'
import type { DeleteDialogRef } from '@/components/responsive-dialog/delete-dialog'

const columnHelper = createColumnHelper<
  DataTableFeatures,
  Data.PurchaseNote.Variants['withItems']
>()

export function usePurchaseColumns({
  deleteDialogRef,
}: {
  deleteDialogRef: RefObject<DeleteDialogRef | null>
}) {
  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('transactionDate', {
          header: 'Waktu Transaksi',
          cell: ({ row }) => format(parseISO(row.getValue('transactionDate')), 'yyyy-MM-dd'),
        }),
        columnHelper.accessor('noteNumber', {
          header: 'Nomor Nota',
        }),
        columnHelper.accessor('sellerName', {
          header: 'Nama Penjual',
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
        columnHelper.display({
          id: 'actions',
          header: 'Aksi',
          size: 8,
          maxSize: 8,
          cell: ({ row }) => (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
                <DotsThreeVerticalIcon />
                Aksi
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    render={
                      <Link route="admin.purchases.print" routeParams={{ id: row.original.id }} />
                    }
                  >
                    <PrinterIcon />
                    Cetak
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={
                      <Link route="admin.purchases.edit" routeParams={{ id: row.original.id }} />
                    }
                  >
                    <PencilIcon />
                    Ubah
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => deleteDialogRef?.current?.open(row.original.id)}
                    variant="destructive"
                  >
                    <TrashIcon />
                    Hapus
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ),
        }),
      ]),
    [deleteDialogRef]
  )
}
