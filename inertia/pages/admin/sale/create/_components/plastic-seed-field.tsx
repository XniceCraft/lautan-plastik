import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CaretUpDownIcon, CheckIcon, PlusIcon } from '@phosphor-icons/react/ssr'

import { cn } from '@/lib/utils'

import type { CreateSaleItemSchema } from '@/lib/schema/sale'
import type { Data } from '@generated/data'

type PlasticSeedValue = CreateSaleItemSchema['plasticSeed']

interface PlasticSeedComboboxProps {
  id?: string
  value: PlasticSeedValue
  onChange: (value: PlasticSeedValue) => void
  options: Data.PlasticSeed[]
  invalid?: boolean
}

export function PlasticSeedCombobox({
  id,
  value,
  onChange,
  options,
  invalid,
}: PlasticSeedComboboxProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const trimmed = query.trim()
  const hasExactMatch = options.some((o) => o.name.toLowerCase() === trimmed.toLowerCase())

  const selectedLabel =
    value.type === 'existing' ? options.find((o) => o.id === value.value)?.name : value.value

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) setQuery('')
  }

  function select(next: PlasticSeedValue) {
    onChange(next)
    handleOpenChange(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            id={id}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-invalid={invalid}
            className="w-full justify-between font-normal"
          >
            <span className={cn('truncate', !selectedLabel && 'text-muted-foreground')}>
              {selectedLabel || 'Pilih atau ketik jenis plastik'}
            </span>
            {value.type === 'new' && value.value && (
              <span className="text-muted-foreground text-xs">(baru)</span>
            )}
            <CaretUpDownIcon className="ml-auto shrink-0 opacity-50" />
          </Button>
        }
      />
      <PopoverContent className="w-(--anchor-width) p-0" align="start">
        <Command>
          <CommandInput
            placeholder="Cari atau tambah jenis plastik..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>Tidak ada jenis plastik.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const selected = value.type === 'existing' && value.value === option.id
                return (
                  <CommandItem
                    key={option.id}
                    value={option.name}
                    onSelect={() => select({ type: 'existing', value: option.id })}
                  >
                    {option.name}
                    <CheckIcon className={cn('ml-auto', selected ? 'opacity-100' : 'opacity-0')} />
                  </CommandItem>
                )
              })}
              {trimmed && !hasExactMatch && (
                <CommandItem
                  forceMount
                  value={`__new__${trimmed}`}
                  onSelect={() => select({ type: 'new', value: trimmed })}
                >
                  <PlusIcon />
                  Tambah &quot;{trimmed}&quot;
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
