import { useMemo } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PencilIcon, TrashIcon, DotsThreeVerticalIcon } from '@phosphor-icons/react/ssr'
import { createColumnHelper } from '@tanstack/react-table'

import { DeletePlasticSeedModalRef } from '@/pages/admin/plastic-seed/index/_components/delete-modal'
import { UpsertPlasticSeedModalRef } from '@/pages/admin/plastic-seed/index/_components/upsert-modal'

import type { DataTableFeatures } from './data-table'
import type { Data } from '@generated/data'
import type { RefObject } from 'react'

const columnHelper = createColumnHelper<DataTableFeatures, Data.PlasticSeed>()

export function usePlasticSeedColumns({
  upsertModalRef,
  deleteModalRef,
}: {
  upsertModalRef: RefObject<UpsertPlasticSeedModalRef | null>
  deleteModalRef: RefObject<DeletePlasticSeedModalRef | null>
}) {
  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('name', {
          header: 'Nama',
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
                    onClick={() =>
                      upsertModalRef.current?.open({ mode: 'edit', plasticSeed: row.original })
                    }
                  >
                    <PencilIcon />
                    Ubah
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => deleteModalRef.current?.open({ plasticSeed: row.original })}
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
    [upsertModalRef, deleteModalRef]
  )
}
