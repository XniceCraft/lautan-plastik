import './css/app.css'
import { hydrateRoot } from 'react-dom/client'

import { client } from './client'
import { TooltipProvider } from '@/components/ui/tooltip'
import { resolvePageComponent } from '@adonisjs/inertia/helpers'
import { TuyauProvider } from '@adonisjs/inertia/react'
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react'
import { Toaster } from 'react-hot-toast'

const appName = import.meta.env.VITE_APP_NAME

createInertiaApp({
  title: (title) => (title ? `${title} - ${appName}` : appName),
  resolve: async (name) => {
    const page = await resolvePageComponent(
      `./pages/${name}.tsx`,
      import.meta.glob<{ default: ResolvedComponent }>('./pages/**/*.tsx')
    )
    return page.default
  },
  setup({ el, App, props }) {
    hydrateRoot(
      el,
      <TooltipProvider>
        <TuyauProvider client={client}>
          <App {...props} />
          <Toaster position="top-right" />
        </TuyauProvider>
      </TooltipProvider>
    )
  },
  progress: {
    color: '#4B5563',
  },
})
