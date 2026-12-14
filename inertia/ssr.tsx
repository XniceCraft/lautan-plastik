import ReactDOMServer from 'react-dom/server'

import { TooltipProvider } from '@/components/ui/tooltip'
import { resolvePageComponent } from '@adonisjs/inertia/helpers'
import { TuyauProvider } from '@adonisjs/inertia/react'
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react'
import { Toaster } from 'react-hot-toast'

import { client } from '@/client'

export default function render(page: any) {
  return createInertiaApp({
    page,
    render: ReactDOMServer.renderToString,
    resolve: async (name) => {
      const resolvedPage = await resolvePageComponent(
        `./pages/${name}.tsx`,
        import.meta.glob<{ default: ResolvedComponent }>('./pages/**/*.tsx', { eager: true })
      )
      return resolvedPage.default
    },
    setup: ({ App, props }) => {
      return (
        <TooltipProvider>
          <TuyauProvider client={client}>
            <App {...props} />
            <Toaster position="top-right" />
          </TuyauProvider>
        </TooltipProvider>
      )
    },
  })
}
