/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'drive.fs.serve': {
    methods: ["GET","HEAD"],
    pattern: '/uploads/*',
    tokens: [[0,"uploads"],[2,"*"]],
    types: placeholder as Registry['drive.fs.serve']['types'],
  },
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [[0,"/"]],
    types: placeholder as Registry['home']['types'],
  },
  'public.sales.id': {
    methods: ["GET","HEAD"],
    pattern: '/id',
    tokens: [[0,"id"]],
    types: placeholder as Registry['public.sales.id']['types'],
  },
  'public.sales.en': {
    methods: ["GET","HEAD"],
    pattern: '/en',
    tokens: [[0,"en"]],
    types: placeholder as Registry['public.sales.en']['types'],
  },
  'public.suppliers.id': {
    methods: ["GET","HEAD"],
    pattern: '/id/pemasok',
    tokens: [[0,"id"],[0,"pemasok"]],
    types: placeholder as Registry['public.suppliers.id']['types'],
  },
  'public.suppliers.en': {
    methods: ["GET","HEAD"],
    pattern: '/en/suppliers',
    tokens: [[0,"en"],[0,"suppliers"]],
    types: placeholder as Registry['public.suppliers.en']['types'],
  },
  'public.inquiries.store': {
    methods: ["POST"],
    pattern: '/:locale/inquiries',
    tokens: [[1,"locale"],[0,"inquiries"]],
    types: placeholder as Registry['public.inquiries.store']['types'],
  },
  'auth.login': {
    methods: ["GET","HEAD"],
    pattern: '/login',
    tokens: [[0,"login"]],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.login.store': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [[0,"login"]],
    types: placeholder as Registry['auth.login.store']['types'],
  },
  'admin.dashboard': {
    methods: ["GET","HEAD"],
    pattern: '/admin',
    tokens: [[0,"admin"]],
    types: placeholder as Registry['admin.dashboard']['types'],
  },
  'admin.purchases.index': {
    methods: ["GET","HEAD"],
    pattern: '/purchases',
    tokens: [[0,"purchases"]],
    types: placeholder as Registry['admin.purchases.index']['types'],
  },
  'admin.purchases.create': {
    methods: ["GET","HEAD"],
    pattern: '/purchases/create',
    tokens: [[0,"purchases"],[0,"create"]],
    types: placeholder as Registry['admin.purchases.create']['types'],
  },
  'admin.purchases.store': {
    methods: ["POST"],
    pattern: '/purchases',
    tokens: [[0,"purchases"]],
    types: placeholder as Registry['admin.purchases.store']['types'],
  },
  'admin.purchases.edit': {
    methods: ["GET","HEAD"],
    pattern: '/purchases/:id',
    tokens: [[0,"purchases"],[1,"id"]],
    types: placeholder as Registry['admin.purchases.edit']['types'],
  },
  'admin.purchases.update': {
    methods: ["PUT"],
    pattern: '/purchases/:id',
    tokens: [[0,"purchases"],[1,"id"]],
    types: placeholder as Registry['admin.purchases.update']['types'],
  },
  'admin.purchases.destroy': {
    methods: ["DELETE"],
    pattern: '/purchases/:id',
    tokens: [[0,"purchases"],[1,"id"]],
    types: placeholder as Registry['admin.purchases.destroy']['types'],
  },
  'admin.purchases.print': {
    methods: ["GET","HEAD"],
    pattern: '/purchases/print/:id',
    tokens: [[0,"purchases"],[0,"print"],[1,"id"]],
    types: placeholder as Registry['admin.purchases.print']['types'],
  },
  'admin.sales.index': {
    methods: ["GET","HEAD"],
    pattern: '/sales',
    tokens: [[0,"sales"]],
    types: placeholder as Registry['admin.sales.index']['types'],
  },
  'admin.sales.create': {
    methods: ["GET","HEAD"],
    pattern: '/sales/create',
    tokens: [[0,"sales"],[0,"create"]],
    types: placeholder as Registry['admin.sales.create']['types'],
  },
  'admin.sales.store': {
    methods: ["POST"],
    pattern: '/sales',
    tokens: [[0,"sales"]],
    types: placeholder as Registry['admin.sales.store']['types'],
  },
  'admin.sales.edit': {
    methods: ["GET","HEAD"],
    pattern: '/sales/:id',
    tokens: [[0,"sales"],[1,"id"]],
    types: placeholder as Registry['admin.sales.edit']['types'],
  },
  'admin.sales.update': {
    methods: ["PUT"],
    pattern: '/sales/:id',
    tokens: [[0,"sales"],[1,"id"]],
    types: placeholder as Registry['admin.sales.update']['types'],
  },
  'admin.sales.destroy': {
    methods: ["DELETE"],
    pattern: '/sales/:id',
    tokens: [[0,"sales"],[1,"id"]],
    types: placeholder as Registry['admin.sales.destroy']['types'],
  },
  'admin.sales.print': {
    methods: ["GET","HEAD"],
    pattern: '/sales/print/:id',
    tokens: [[0,"sales"],[0,"print"],[1,"id"]],
    types: placeholder as Registry['admin.sales.print']['types'],
  },
  'admin.plastic-seed.index': {
    methods: ["GET","HEAD"],
    pattern: '/plastic-seeds',
    tokens: [[0,"plastic-seeds"]],
    types: placeholder as Registry['admin.plastic-seed.index']['types'],
  },
  'admin.plastic-seed.store': {
    methods: ["POST"],
    pattern: '/plastic-seeds',
    tokens: [[0,"plastic-seeds"]],
    types: placeholder as Registry['admin.plastic-seed.store']['types'],
  },
  'admin.plastic-seed.update': {
    methods: ["PUT"],
    pattern: '/plastic-seeds/:id',
    tokens: [[0,"plastic-seeds"],[1,"id"]],
    types: placeholder as Registry['admin.plastic-seed.update']['types'],
  },
  'admin.plastic-seed.destroy': {
    methods: ["DELETE"],
    pattern: '/plastic-seeds/:id',
    tokens: [[0,"plastic-seeds"],[1,"id"]],
    types: placeholder as Registry['admin.plastic-seed.destroy']['types'],
  },
  'admin.products.index': {
    methods: ["GET","HEAD"],
    pattern: '/products',
    tokens: [[0,"products"]],
    types: placeholder as Registry['admin.products.index']['types'],
  },
  'admin.products.create': {
    methods: ["GET","HEAD"],
    pattern: '/products/create',
    tokens: [[0,"products"],[0,"create"]],
    types: placeholder as Registry['admin.products.create']['types'],
  },
  'admin.products.store': {
    methods: ["POST"],
    pattern: '/products',
    tokens: [[0,"products"]],
    types: placeholder as Registry['admin.products.store']['types'],
  },
  'admin.products.edit': {
    methods: ["GET","HEAD"],
    pattern: '/products/:id',
    tokens: [[0,"products"],[1,"id"]],
    types: placeholder as Registry['admin.products.edit']['types'],
  },
  'admin.products.update': {
    methods: ["PUT"],
    pattern: '/products/:id',
    tokens: [[0,"products"],[1,"id"]],
    types: placeholder as Registry['admin.products.update']['types'],
  },
  'admin.products.destroy': {
    methods: ["DELETE"],
    pattern: '/products/:id',
    tokens: [[0,"products"],[1,"id"]],
    types: placeholder as Registry['admin.products.destroy']['types'],
  },
  'admin.accepted-plastics.index': {
    methods: ["GET","HEAD"],
    pattern: '/accepted-plastics',
    tokens: [[0,"accepted-plastics"]],
    types: placeholder as Registry['admin.accepted-plastics.index']['types'],
  },
  'admin.accepted-plastics.create': {
    methods: ["GET","HEAD"],
    pattern: '/accepted-plastics/create',
    tokens: [[0,"accepted-plastics"],[0,"create"]],
    types: placeholder as Registry['admin.accepted-plastics.create']['types'],
  },
  'admin.accepted-plastics.store': {
    methods: ["POST"],
    pattern: '/accepted-plastics',
    tokens: [[0,"accepted-plastics"]],
    types: placeholder as Registry['admin.accepted-plastics.store']['types'],
  },
  'admin.accepted-plastics.edit': {
    methods: ["GET","HEAD"],
    pattern: '/accepted-plastics/:id',
    tokens: [[0,"accepted-plastics"],[1,"id"]],
    types: placeholder as Registry['admin.accepted-plastics.edit']['types'],
  },
  'admin.accepted-plastics.update': {
    methods: ["PUT"],
    pattern: '/accepted-plastics/:id',
    tokens: [[0,"accepted-plastics"],[1,"id"]],
    types: placeholder as Registry['admin.accepted-plastics.update']['types'],
  },
  'admin.accepted-plastics.destroy': {
    methods: ["DELETE"],
    pattern: '/accepted-plastics/:id',
    tokens: [[0,"accepted-plastics"],[1,"id"]],
    types: placeholder as Registry['admin.accepted-plastics.destroy']['types'],
  },
  'admin.inquiries.index': {
    methods: ["GET","HEAD"],
    pattern: '/inquiries',
    tokens: [[0,"inquiries"]],
    types: placeholder as Registry['admin.inquiries.index']['types'],
  },
  'admin.inquiries.store': {
    methods: ["POST"],
    pattern: '/inquiries',
    tokens: [[0,"inquiries"]],
    types: placeholder as Registry['admin.inquiries.store']['types'],
  },
  'admin.inquiries.update': {
    methods: ["PUT"],
    pattern: '/inquiries/:id',
    tokens: [[0,"inquiries"],[1,"id"]],
    types: placeholder as Registry['admin.inquiries.update']['types'],
  },
  'admin.inquiries.destroy': {
    methods: ["DELETE"],
    pattern: '/inquiries/:id',
    tokens: [[0,"inquiries"],[1,"id"]],
    types: placeholder as Registry['admin.inquiries.destroy']['types'],
  },
  'admin.site-settings.index': {
    methods: ["GET","HEAD"],
    pattern: '/site-settings',
    tokens: [[0,"site-settings"]],
    types: placeholder as Registry['admin.site-settings.index']['types'],
  },
  'admin.site-settings.update': {
    methods: ["PUT"],
    pattern: '/site-settings',
    tokens: [[0,"site-settings"]],
    types: placeholder as Registry['admin.site-settings.update']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/logout',
    tokens: [[0,"logout"]],
    types: placeholder as Registry['auth.logout']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
