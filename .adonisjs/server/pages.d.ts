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
    'admin/dashboard/_components/latest-transaction-table': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/latest-transaction-table.tsx'))['default']>
    'admin/dashboard/_components/range-filter': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/range-filter.tsx'))['default']>
    'admin/dashboard/_components/transaction-chart': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/_components/transaction-chart.tsx'))['default']>
    'admin/dashboard/dashboard': ExtractProps<(typeof import('../../inertia/pages/admin/dashboard/dashboard.tsx'))['default']>
    'admin/plastic-seed/index/_components/delete-modal': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/_components/delete-modal.tsx'))['default']>
    'admin/plastic-seed/index/_components/upsert-modal': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/_components/upsert-modal.tsx'))['default']>
    'admin/plastic-seed/index/index': ExtractProps<(typeof import('../../inertia/pages/admin/plastic-seed/index/index.tsx'))['default']>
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
    'auth/_components/password-field': ExtractProps<(typeof import('../../inertia/pages/auth/_components/password-field.tsx'))['default']>
    'auth/login': ExtractProps<(typeof import('../../inertia/pages/auth/login.tsx'))['default']>
    'errors/not-found': ExtractProps<(typeof import('../../inertia/pages/errors/not-found.tsx'))['default']>
    'errors/server-error': ExtractProps<(typeof import('../../inertia/pages/errors/server-error.tsx'))['default']>
    'errors/unauthenticated': ExtractProps<(typeof import('../../inertia/pages/errors/unauthenticated.tsx'))['default']>
    'errors/unauthorized': ExtractProps<(typeof import('../../inertia/pages/errors/unauthorized.tsx'))['default']>
    'home': ExtractProps<(typeof import('../../inertia/pages/home.tsx'))['default']>
  }
}
