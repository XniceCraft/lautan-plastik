import { Button } from '@/components/ui/button'
import { createColumnHelper } from '@tanstack/react-table'

import type { DataTableFeatures } from './data-table'
import type { Data } from '@generated/data'

const columnHelper = createColumnHelper<DataTableFeatures, Data.PlasticSeed>()

export function getPlasticSeedColumns(onEdit: (plasticSeed: Data.PlasticSeed) => void) {
  return columnHelper.columns([
    columnHelper.accessor('name', {
      header: 'Nama',
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Aksi',
      size: 8,
      maxSize: 8,
      cell: ({ row }) => (
        <Button variant="outline" size="sm" onClick={() => onEdit(row.original)}>
          Ubah
        </Button>
      ),
    }),
  ])
}
