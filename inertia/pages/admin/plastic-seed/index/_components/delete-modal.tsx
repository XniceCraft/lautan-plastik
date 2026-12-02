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
import { useRouter } from '@adonisjs/inertia/react'
import { Data } from '@generated/data'
import { SpinnerIcon } from '@phosphor-icons/react/ssr'

type DeletePlasticSeedModalState = null | { plasticSeed: Data.PlasticSeed }

export type DeletePlasticSeedModalRef = {
  open: (arg: DeletePlasticSeedModalState) => void
}

export function DeleteModal({ ref }: { ref: Ref<DeletePlasticSeedModalRef> }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [state, setState] = useState<DeletePlasticSeedModalState>()
  const [open, setOpen] = useState(false)

  useImperativeHandle(
    ref,
    () => ({
      open: (arg) => {
        setState(arg)
        setOpen(true)
      },
    }),
    []
  )

  const onDelete = useCallback(() => {
    setIsDeleting(true)
    if (state)
      router.visit(
        { route: 'admin.plastic-seed.destroy', routeParams: { id: state.plasticSeed.id } },
        {
          method: 'delete',
          preserveState: true,
          onSuccess: () => {
            setOpen(false)
            setState(null)
          },
        }
      )
    setIsDeleting(false)
  }, [setIsDeleting, state, setOpen, setState, router])

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Hapus Benih Plastik</ResponsiveDialogTitle>
          <ResponsiveDialogDescription>
            Hal ini akan menghapus secara permanen &quot;{state?.plasticSeed.name}&quot;. Aksi tidak
            dapat dibatalkan
          </ResponsiveDialogDescription>
        </ResponsiveDialogHeader>
        <ResponsiveDialogFooter>
          <ResponsiveDialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button variant="destructive" onClick={onDelete} disabled={isDeleting}>
            {isDeleting && <SpinnerIcon className="size-4 animate-spin" />}
            Delete
          </Button>
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  )
}
