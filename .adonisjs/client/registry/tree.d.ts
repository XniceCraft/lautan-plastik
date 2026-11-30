/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login'] & {
      store: typeof routes['auth.login.store']
    }
  }
  admin: {
    dashboard: typeof routes['admin.dashboard']
    purchases: {
      index: typeof routes['admin.purchases.index']
      create: typeof routes['admin.purchases.create']
      store: typeof routes['admin.purchases.store']
    }
    sales: {
      index: typeof routes['admin.sales.index']
      create: typeof routes['admin.sales.create']
      store: typeof routes['admin.sales.store']
    }
  }
  session: {
    destroy: typeof routes['session.destroy']
  }
}
