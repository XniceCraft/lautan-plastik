import { useMemo } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DotsThreeVerticalIcon, PencilIcon, TrashIcon } from '@phosphor-icons/react/ssr'
import { createColumnHelper } from '@tanstack/react-table'

import { DeleteProductModalRef } from '@/pages/admin/products/index/_components/delete-modal'
import { UpsertProductModalRef } from '@/pages/admin/products/index/_components/upsert-modal'

import type { DataTableFeatures } from './data-table'
import type { Data } from '@generated/data'
import type { RefObject } from 'react'

const columnHelper = createColumnHelper<DataTableFeatures, Data.Product>()

export function useProductColumns({
  upsertModalRef,
  deleteModalRef,
}: {
  upsertModalRef: RefObject<UpsertProductModalRef | null>
  deleteModalRef: RefObject<DeleteProductModalRef | null>
}) {
  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.display({
          id: 'image',
          header: 'Foto',
          size: 7,
          cell: ({ row }) =>
            row.original.imagePath ? (
              <img
                src={`/uploads/${row.original.imagePath}`}
                alt={row.original.nameId}
                className="size-10 rounded-lg border object-cover"
              />
            ) : (
              <div className="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-lg border text-[10px]">
                N/A
              </div>
            ),
        }),
        columnHelper.accessor('nameId', {
          header: 'Nama Produk',
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
              <span className="font-medium">{row.original.nameId}</span>
              <span className="text-muted-foreground text-xs">{row.original.nameEn}</span>
            </div>
          ),
        }),
        columnHelper.accessor('plasticType', {
          header: 'Jenis',
          cell: ({ getValue }) => <Badge variant="outline">{getValue()}</Badge>,
        }),
        columnHelper.accessor('grade', {
          header: 'Grade',
          cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
        }),
        columnHelper.accessor('bagWeightKg', {
          header: 'Berat',
          cell: ({ getValue }) => <span className="tabular-nums">{getValue()} kg</span>,
        }),
        columnHelper.accessor('sortOrder', {
          header: 'Urutan',
          cell: ({ getValue }) => (
            <span className="text-muted-foreground tabular-nums">{getValue()}</span>
          ),
        }),
        columnHelper.accessor('isPublished', {
          header: 'Status',
          cell: ({ getValue }) =>
            getValue() ? (
              <Badge
                className="border-emerald-200 bg-emerald-50 text-emerald-700"
                variant="outline"
              >
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Tayang
              </Badge>
            ) : (
              <Badge variant="secondary">
                <span className="bg-muted-foreground size-1.5 rounded-full" />
                Draft
              </Badge>
            ),
        }),
        columnHelper.display({
          id: 'actions',
          header: '',
          size: 4,
          maxSize: 4,
          cell: ({ row }) => (
            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" />}>
                  <DotsThreeVerticalIcon />
                  <span className="sr-only">Aksi</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() =>
                        upsertModalRef.current?.open({ mode: 'edit', product: row.original })
                      }
                    >
                      <PencilIcon />
                      Ubah
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => deleteModalRef.current?.open({ product: row.original })}
                    >
                      <TrashIcon />
                      Hapus
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ),
        }),
      ]),
    [upsertModalRef, deleteModalRef]
  )
}
