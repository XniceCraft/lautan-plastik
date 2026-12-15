import '@adonisjs/inertia/types'

import type React from 'react'
import type { Prettify } from '@adonisjs/core/types/common'

type ExtractProps<T> =
  T extends React.FC<infer Props>
    ? Prettify<Omit<Props, 'children'>>
    : T extends React.Component<infer Props>
      ? Prettify<Omit<Props, 'children'>>
      : never

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'admin/accepted-plastics/_components/upsert-form': ExtractProps<(typeof import('../../inertia/pages/admin/accepted-plastics/_components/upsert-form.tsx'))['default']>
    'admin/accepted-plastics/create/create': ExtractProps<(typeof import('../../inertia/pages/admin/accepted-plastics/create/create.tsx'))['default']>
    'admin/accepted-plastics/edit/edit': ExtractProps<(typeof import('../../inertia/pages/admin/accepted-plastics/edit/edit.tsx'))['default']>
    'admin/accepted-plastics/index/_components/delete-modal': ExtractProps<(typeof import('../../inertia/pages/admin/accepted-plastics/index/_components/delete-modal.tsx'))['default']>
    'admin/accepted-plastics/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/accepted-plastics/index/index.tsx'))['default']>
    'admin/dashboard/_components/latest-transaction-table': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/latest-transaction-table.tsx'))['default']>
    'admin/dashboard/_components/range-filter': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/range-filter.tsx'))['default']>
    'admin/dashboard/_components/transaction-chart': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/transaction-chart.tsx'))['default']>
    'admin/dashboard/dashboard': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/dashboard.tsx'))['default']>
    'admin/inquiries/index/_components/delete-modal': ExtractProps<(typeof import('../../inertia/pages/admin/inquiries/index/_components/delete-modal.tsx'))['default']>
    'admin/inquiries/index/_components/upsert-modal': ExtractProps<(typeof import('../../inertia/pages/admin/inquiries/index/_components/upsert-modal.tsx'))['default']>
    'admin/inquiries/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/inquiries/index/index.tsx'))['default']>
    'admin/plastic-seed/index/_components/delete-modal': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/_components/delete-modal.tsx'))['default']>
    'admin/plastic-seed/index/_components/upsert-modal': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/_components/upsert-modal.tsx'))['default']>
    'admin/plastic-seed/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/index.tsx'))['default']>
    'admin/products/_components/upsert-form': ExtractProps<(typeof import('../../inertia/pages/admin/products/_components/upsert-form.tsx'))['default']>
    'admin/products/create/create': ExtractProps<(typeof import('../../inertia/pages/admin/products/create/create.tsx'))['default']>
    'admin/products/edit/edit': ExtractProps<(typeof import('../../inertia/pages/admin/products/edit/edit.tsx'))['default']>
    'admin/products/index/_components/delete-modal': ExtractProps<(typeof import('../../inertia/pages/admin/products/index/_components/delete-modal.tsx'))['default']>
    'admin/products/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/products/index/index.tsx'))['default']>
    'admin/purchase/_components/plastic-item': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/_components/plastic-item.tsx'))['default']>
    'admin/purchase/_components/upsert-form': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/_components/upsert-form.tsx'))['default']>
    'admin/purchase/create/create': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/create/create.tsx'))['default']>
    'admin/purchase/edit/edit': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/edit/edit.tsx'))['default']>
    'admin/purchase/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/index/index.tsx'))['default']>
    'admin/purchase/print/print': ExtractProps<(typeof import('../../inertia/pages/admin/purchase/print/print.tsx'))['default']>
    'admin/sale/_components/plastic-seed-field': ExtractProps<(typeof import('../../inertia/pages/admin/sale/_components/plastic-seed-field.tsx'))['default']>
    'admin/sale/_components/upsert-form': ExtractProps<(typeof import('../../inertia/pages/admin/sale/_components/upsert-form.tsx'))['default']>
    'admin/sale/create/create': ExtractProps<(typeof import('../../inertia/pages/admin/sale/create/create.tsx'))['default']>
    'admin/sale/edit/edit': ExtractProps<(typeof import('../../inertia/pages/admin/sale/edit/edit.tsx'))['default']>
    'admin/sale/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/sale/index/index.tsx'))['default']>
    'admin/sale/print/print': ExtractProps<(typeof import('../../inertia/pages/admin/sale/print/print.tsx'))['default']>
    'admin/site-settings/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/site-settings/index/index.tsx'))['default']>
    'auth/_components/password-field': ExtractProps<(typeof import('../../inertia/pages/auth/_components/password-field.tsx'))['default']>
    'auth/login': ExtractProps<(typeof import('../../inertia/pages/auth/login.tsx'))['default']>
    'errors/not-found': ExtractProps<(typeof import('../../inertia/pages/errors/not-found.tsx'))['default']>
    'errors/server-error': ExtractProps<(typeof import('../../inertia/pages/errors/server-error.tsx'))['default']>
    'errors/unauthenticated': ExtractProps<(typeof import('../../inertia/pages/errors/unauthenticated.tsx'))['default']>
    'errors/unauthorized': ExtractProps<(typeof import('../../inertia/pages/errors/unauthorized.tsx'))['default']>
    'home/_components/about': ExtractProps<(typeof import('../../inertia/pages/home/_components/about.tsx'))['default']>
    'home/_components/accepted-plastics': ExtractProps<(typeof import('../../inertia/pages/home/_components/accepted-plastics.tsx'))['default']>
    'home/_components/catalog': ExtractProps<(typeof import('../../inertia/pages/home/_components/catalog.tsx'))['default']>
    'home/_components/faq': ExtractProps<(typeof import('../../inertia/pages/home/_components/faq.tsx'))['default']>
    'home/_components/hero': ExtractProps<(typeof import('../../inertia/pages/home/_components/hero.tsx'))['default']>
    'home/_components/metrics': ExtractProps<(typeof import('../../inertia/pages/home/_components/metrics.tsx'))['default']>
    'home/_components/process': ExtractProps<(typeof import('../../inertia/pages/home/_components/process.tsx'))['default']>
    'home/_components/quote-field': ExtractProps<(typeof import('../../inertia/pages/home/_components/quote-field.tsx'))['default']>
    'home/_components/quote-form': ExtractProps<(typeof import('../../inertia/pages/home/_components/quote-form.tsx'))['default']>
    'home/_components/section': ExtractProps<(typeof import('../../inertia/pages/home/_components/section.tsx'))['default']>
    'home/_components/steps': ExtractProps<(typeof import('../../inertia/pages/home/_components/steps.tsx'))['default']>
    'home/_components/supplier-cta': ExtractProps<(typeof import('../../inertia/pages/home/_components/supplier-cta.tsx'))['default']>
    'home/_components/supplier-hero': ExtractProps<(typeof import('../../inertia/pages/home/_components/supplier-hero.tsx'))['default']>
    'home/_components/use-quote-form': ExtractProps<(typeof import('../../inertia/pages/home/_components/use-quote-form.ts'))['default']>
    'home/_components/whatsapp-link': ExtractProps<(typeof import('../../inertia/pages/home/_components/whatsapp-link.tsx'))['default']>
    'home/home': ExtractProps<(typeof import('../../inertia/pages/home/home.tsx'))['default']>
    'home/suppliers': ExtractProps<(typeof import('../../inertia/pages/home/suppliers.tsx'))['default']>
  }
}
