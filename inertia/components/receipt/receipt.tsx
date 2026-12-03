import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { formatKg } from '@/lib/receipt'
import { cn } from '@/lib/utils'
import { formatCurrency } from '@/lib/utils/currency'

import type { ComponentProps, ReactNode } from 'react'

function Root({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div className="bg-muted min-h-screen p-4 print:min-h-0 print:bg-white print:p-0">
      <style>{'@page { size: A5 landscape; margin: 8mm; }'}</style>
      <div
        className={cn(
          'mx-auto max-w-3xl bg-white p-6 text-sm text-black shadow print:max-w-none print:p-0 print:text-xs print:shadow-none',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}

function Toolbar({ children }: { children?: ReactNode }) {
  return (
    <div className="mx-auto mb-4 flex max-w-3xl justify-end gap-2 print:hidden">
      {children}
      <Button type="button" onClick={() => window.print()}>
        Cetak Struk
      </Button>
    </div>
  )
}

function Header({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="text-center">
      <h1 className="text-xl font-bold uppercase">{title}</h1>
      {children}
      <Separator className="my-3 bg-black" />
    </header>
  )
}

function Info({ children }: { children: ReactNode }) {
  return <section className="mb-3 flex justify-between gap-6">{children}</section>
}

function Address({ children }: { children: ReactNode }) {
  return <address className="max-w-[55%] whitespace-pre-line not-italic">{children}</address>
}

function Meta({ children }: { children: ReactNode }) {
  return <dl className="grid grid-cols-[auto_1fr] content-start gap-x-3">{children}</dl>
}

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt>{label}</dt>
      <dd className="font-medium">: {children}</dd>
    </>
  )
}

function Items({ children }: { children: ReactNode }) {
  return (
    <Table className="text-sm print:text-xs">
      <TableHeader>
        <TableRow className="border-black">
          <TableHead className="w-10 text-black">NO</TableHead>
          <TableHead className="text-black">NAMA BARANG</TableHead>
          <TableHead className="text-right text-black">HARGA SATUAN</TableHead>
          <TableHead className="text-right text-black">QTY KG</TableHead>
          <TableHead className="text-right text-black">TOTAL</TableHead>
        </TableRow>
      </TableHeader>
      {children}
    </Table>
  )
}

function Body({ children }: { children: ReactNode }) {
  return <TableBody>{children}</TableBody>
}

type ItemProps = {
  no: number
  name: string
  price: number
  qty: number
  total: number
  children?: ReactNode
}

function Item({ no, name, price, qty, total, children }: ItemProps) {
  return (
    <TableRow className="break-inside-avoid">
      <TableCell className="align-top">{no}</TableCell>
      <TableCell className="align-top whitespace-normal">
        <div className="font-medium">{name}</div>
        {children}
      </TableCell>
      <TableCell className="text-right align-top">
        {formatCurrency(price, { currency: 'IDR', locale: 'id-ID' })}
      </TableCell>
      <TableCell className="text-right align-top">{formatKg(qty)}</TableCell>
      <TableCell className="text-right align-top">
        {formatCurrency(total, { currency: 'IDR', locale: 'id-ID' })}
      </TableCell>
    </TableRow>
  )
}

/** Rincian timbangan, dipakai sebagai child dari <Receipt.Item>. */
function Weights({ values }: { values: number[] }) {
  if (values.length <= 1) return null

  return <div className="text-xs text-neutral-600">({values.map(formatKg).join(' + ')})</div>
}

function Summary({ children }: { children: ReactNode }) {
  return <TableFooter className="border-t border-black bg-transparent">{children}</TableFooter>
}

function Totals({ totalKg, totalAmount }: { totalKg: number; totalAmount: number }) {
  return (
    <TableRow className="font-bold">
      <TableCell colSpan={3}>TOTAL</TableCell>
      <TableCell className="text-right">{formatKg(totalKg)} kg</TableCell>
      <TableCell className="text-right">
        {formatCurrency(totalAmount, { currency: 'IDR', locale: 'id-ID' })}
      </TableCell>
    </TableRow>
  )
}

export const Receipt = Object.assign(Root, {
  Toolbar,
  Header,
  Info,
  Address,
  Meta,
  MetaRow,
  Items,
  Body,
  Item,
  Weights,
  Summary,
  Totals,
})
