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
      edit: typeof routes['admin.purchases.edit']
      update: typeof routes['admin.purchases.update']
      destroy: typeof routes['admin.purchases.destroy']
      print: typeof routes['admin.purchases.print']
    }
    sales: {
      index: typeof routes['admin.sales.index']
      create: typeof routes['admin.sales.create']
      store: typeof routes['admin.sales.store']
      edit: typeof routes['admin.sales.edit']
      update: typeof routes['admin.sales.update']
      destroy: typeof routes['admin.sales.destroy']
      print: typeof routes['admin.sales.print']
    }
    plasticSeed: {
      index: typeof routes['admin.plastic-seed.index']
      store: typeof routes['admin.plastic-seed.store']
      update: typeof routes['admin.plastic-seed.update']
      destroy: typeof routes['admin.plastic-seed.destroy']
    }
  }
  session: {
    destroy: typeof routes['session.destroy']
  }
}
