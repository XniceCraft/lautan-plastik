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

import { DeleteInquiryModalRef } from '@/pages/admin/inquiries/index/_components/delete-modal'
import { UpsertInquiryModalRef } from '@/pages/admin/inquiries/index/_components/upsert-modal'

import type { DataTableFeatures } from './data-table'
import type { Data } from '@generated/data'
import type { RefObject } from 'react'

const columnHelper = createColumnHelper<DataTableFeatures, Data.Inquiry>()

export function useInquiryColumns({
  upsertModalRef,
  deleteModalRef,
}: {
  upsertModalRef: RefObject<UpsertInquiryModalRef | null>
  deleteModalRef: RefObject<DeleteInquiryModalRef | null>
}) {
  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('createdAt', {
          header: 'Masuk',
          cell: ({ getValue }) => (
            <span className="text-muted-foreground text-xs tabular-nums">
              {new Date(getValue()).toLocaleString('id-ID', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </span>
          ),
        }),
        columnHelper.accessor('name', {
          header: 'Pengirim',
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
              <span className="font-medium">{row.original.name}</span>
              <span className="text-muted-foreground text-xs">
                {row.original.company ?? row.original.country}
              </span>
            </div>
          ),
        }),
        columnHelper.display({
          id: 'contact',
          header: 'Kontak',
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5 text-xs">
              {row.original.email ? <span>{row.original.email}</span> : null}
              {row.original.whatsapp ? (
                <span className="text-muted-foreground">{row.original.whatsapp}</span>
              ) : null}
            </div>
          ),
        }),
        columnHelper.accessor('productLabel', {
          header: 'Produk',
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
              <span className="line-clamp-1 max-w-xs">{row.original.productLabel}</span>
              <span className="text-muted-foreground text-xs tabular-nums">
                {row.original.quantity}
              </span>
            </div>
          ),
        }),
        columnHelper.accessor('wantsSample', {
          header: 'Sampel',
          cell: ({ getValue }) => (getValue() ? <Badge variant="outline">Diminta</Badge> : null),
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
                        upsertModalRef.current?.open({ mode: 'edit', inquiry: row.original })
                      }
                    >
                      <PencilIcon />
                      Ubah
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => deleteModalRef.current?.open({ inquiry: row.original })}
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
