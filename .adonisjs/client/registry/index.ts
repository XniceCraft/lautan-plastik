/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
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
    pattern: '/',
    tokens: [[0,"/"]],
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
  'session.destroy': {
    methods: ["POST"],
    pattern: '/logout',
    tokens: [[0,"logout"]],
    types: placeholder as Registry['session.destroy']['types'],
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
