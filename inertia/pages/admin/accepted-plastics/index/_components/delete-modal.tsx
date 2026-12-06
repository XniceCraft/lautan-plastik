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
import { useCallback, useImperativeHandle, useState, type Ref } from 'react'

type DeleteAcceptedPlasticModalState = null | { acceptedPlastic: Data.AcceptedPlastic }

export type DeleteAcceptedPlasticModalRef = {
  open: (arg: DeleteAcceptedPlasticModalState) => void
}

export function DeleteModal({ ref }: { ref: Ref<DeleteAcceptedPlasticModalRef> }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [state, setState] = useState<DeleteAcceptedPlasticModalState>()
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
    if (!state) return
    setIsDeleting(true)
    router.visit(
      {
        route: 'admin.accepted-plastics.destroy',
        routeParams: { id: state.acceptedPlastic.id },
      },
      {
        method: 'delete',
        preserveState: true,
        onSuccess: () => {
          setOpen(false)
          setState(null)
          setIsDeleting(false)
        },
        onError: () => setIsDeleting(false),
      }
    )
  }, [state, router])

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogContent>
        <ResponsiveDialogHeader>
          <ResponsiveDialogTitle>Hapus Jenis Plastik</ResponsiveDialogTitle>
          <ResponsiveDialogDescription>
            Data &quot;{state?.acceptedPlastic.nameId}&quot; akan dihapus permanen dan tidak dapat
            dibatalkan.
          </ResponsiveDialogDescription>
        </ResponsiveDialogHeader>
        <ResponsiveDialogFooter>
          <Button variant="destructive" onClick={onDelete} disabled={isDeleting}>
            {isDeleting && <SpinnerIcon className="size-4 animate-spin" />}
            Hapus
          </Button>
          <ResponsiveDialogClose render={<Button variant="outline">Batal</Button>} />
        </ResponsiveDialogFooter>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  )
}
