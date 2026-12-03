import { useCallback, useImperativeHandle, useState, type Ref } from 'react'

import { Button } from '@/components/ui/button'
import {
  ResponsiveDialog,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogFooter,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
} from '@/components/ui/responsive-dialog'
import { SpinnerIcon } from '@phosphor-icons/react/ssr'

export type DeleteDialogRef = {
  open: (identifier: string | number) => void
}

type DeleteDialogProps = {
  ref: Ref<DeleteDialogRef>
  title: string
  onDelete: (identifier: string | number) => void
}

export function DeleteDialog({ ref, title, onDelete }: DeleteDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [identifier, setIdentifier] = useState<null | string | number>(null)
  const [open, setOpen] = useState(false)

  useImperativeHandle(
    ref,
    () => ({
      open: (identifier: string | number) => {
        setIdentifier(identifier)
        setOpen(true)
      },
    }),
    [setIdentifier, setOpen]
  )

  const handleDelete = useCallback(() => {
    setIsDeleting(true)
    if (identifier) onDelete(identifier)
    setIsDeleting(false)
    setOpen(false)
    setIdentifier(false)
  }, [setIsDeleting, onDelete, identifier])

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Hapus {title}</ResponsiveDialogTitle>
          <ResponsiveDialogDescription>
            Hal ini akan menghapus secara permanen. Aksi tidak dapat dibatalkan
          </ResponsiveDialogDescription>
        </ResponsiveDialogHeader>
        <ResponsiveDialogFooter>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting && <SpinnerIcon className="size-4 animate-spin" />}
            Delete
          </Button>
          <ResponsiveDialogClose render={<Button variant="outline">Cancel</Button>} />
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  )
}
