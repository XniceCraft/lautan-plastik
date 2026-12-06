import { useCallback, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { router } from '@inertiajs/react'
import { ExclamationMarkIcon, MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import {
  OnChangeFn,
  PaginationState,
  useTable,
  type ColumnDef,
  type RowData,
} from '@tanstack/react-table'

import { features, type DataTableFeatures } from '@/lib/table/data-table'

import type { PaginationMetadata } from '@/types/paginate'

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  pagination: PaginationMetadata
  search?: {
    value?: string
    placeholder?: string
  }
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  pagination,
  search,
}: DataTableProps<TData>) {
  const onPaginationChange: OnChangeFn<PaginationState> = useCallback(
    (updater) => {
      const next =
        typeof updater === 'function'
          ? updater({
              pageIndex: pagination.currentPage - 1,
              pageSize: pagination.perPage,
            })
          : updater

      router.reload({
        method: 'get',
        data: {
          ...(search?.value ? { q: search.value } : {}),
          page: next.pageIndex + 1,
          pageSize: pagination.perPage,
        },
        replace: true,
      })
    },
    [pagination, search?.value]
  )

  const resetSearch = useCallback(() => {
    router.get(
      window.location.pathname,
      { page: 1, pageSize: pagination.perPage },
      { preserveState: true, replace: true }
    )
  }, [pagination.perPage])

  const submitSearch = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const value = new FormData(event.currentTarget).get('q')
      const query = typeof value === 'string' ? value.trim() : ''

      router.get(
        window.location.pathname,
        {
          ...(query ? { q: query } : {}),
          page: 1,
          pageSize: pagination.perPage,
        },
        { preserveState: true, replace: true }
      )
    },
    [pagination.perPage]
  )

  const table = useTable({
    features,
    data,
    columns,
    manualPagination: true,
    pageCount: pagination.lastPage,
    state: {
      pagination: {
        pageIndex: pagination.currentPage - 1,
        pageSize: pagination.perPage,
      },
    },
    onPaginationChange,
  })

  const from = pagination.total === 0 ? 0 : (pagination.currentPage - 1) * pagination.perPage + 1
  const to = Math.min(pagination.currentPage * pagination.perPage, pagination.total)

  return (
    <div className="bg-card overflow-hidden rounded-xl border shadow-xs">
      {search ? (
        <div className="bg-muted/30 flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={submitSearch} className="relative w-full sm:max-w-sm">
            <MagnifyingGlassIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              key={search.value}
              name="q"
              defaultValue={search.value ?? ''}
              placeholder={search.placeholder ?? 'Cari data...'}
              className="bg-background h-9 pl-9"
            />
          </form>
          <div className="flex items-center gap-2">
            <p className="text-muted-foreground text-xs">{pagination.total} data ditemukan</p>
            {search.value ? (
              <Button type="button" variant="ghost" size="xs" onClick={resetSearch}>
                Reset
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    style={{ width: `${header.getSize()}rem` }}
                    className="text-muted-foreground h-11 text-xs font-semibold tracking-wide uppercase"
                  >
                    {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="px-2 py-3">
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length} className="h-40 text-center">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <ExclamationMarkIcon />
                    </EmptyMedia>
                    <EmptyTitle>Tidak ada data</EmptyTitle>
                  </EmptyHeader>
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="bg-muted/20 flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-xs">
          Menampilkan {from}–{to} dari {pagination.total} data
        </p>
        <Pagination className="mx-0 w-auto justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={(e) => {
                  e.preventDefault()
                  table.previousPage()
                }}
                aria-disabled={!table.getCanPreviousPage()}
                className={!table.getCanPreviousPage() ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>

            {buildPageItems(pagination.currentPage, pagination.lastPage).map((item, i) =>
              item === 'ellipsis' ? (
                <PaginationItem key={`ellipsis-${i}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item}>
                  <PaginationLink
                    isActive={item === pagination.currentPage}
                    onClick={(e) => {
                      e.preventDefault()
                      table.setPageIndex(item - 1)
                    }}
                  >
                    {item}
                  </PaginationLink>
                </PaginationItem>
              )
            )}

            <PaginationItem>
              <PaginationNext
                onClick={(e) => {
                  e.preventDefault()
                  table.nextPage()
                }}
                aria-disabled={!table.getCanNextPage()}
                className={!table.getCanNextPage() ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}

/** Returns an array of page numbers and 'ellipsis' markers */
function buildPageItems(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const delta = 1 // pages around current
  const range: (number | 'ellipsis')[] = []

  const left = Math.max(2, current - delta)
  const right = Math.min(total - 1, current + delta)

  range.push(1)

  if (left > 2) range.push('ellipsis')
  for (let p = left; p <= right; p++) range.push(p)
  if (right < total - 1) range.push('ellipsis')

  range.push(total)

  return range
}
