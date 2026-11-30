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
    pattern: '/purchases/create',
    tokens: [[0,"purchases"],[0,"create"]],
    types: placeholder as Registry['admin.purchases.store']['types'],
  },
  'admin.sells.index': {
    methods: ["GET","HEAD"],
    pattern: '/sells',
    tokens: [[0,"sells"]],
    types: placeholder as Registry['admin.sells.index']['types'],
  },
  'admin.sells.create': {
    methods: ["GET","HEAD"],
    pattern: '/sells/create',
    tokens: [[0,"sells"],[0,"create"]],
    types: placeholder as Registry['admin.sells.create']['types'],
  },
  'admin.sells.store': {
    methods: ["POST"],
    pattern: '/sells/create',
    tokens: [[0,"sells"],[0,"create"]],
    types: placeholder as Registry['admin.sells.store']['types'],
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
