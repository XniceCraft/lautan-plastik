/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  drive: {
    fs: {
      serve: typeof routes['drive.fs.serve']
    }
  }
  home: typeof routes['home']
  public: {
    sales: {
      id: typeof routes['public.sales.id']
      en: typeof routes['public.sales.en']
    }
    suppliers: {
      id: typeof routes['public.suppliers.id']
      en: typeof routes['public.suppliers.en']
    }
    inquiries: {
      store: typeof routes['public.inquiries.store']
    }
  }
  auth: {
    login: typeof routes['auth.login'] & {
      store: typeof routes['auth.login.store']
    }
    logout: typeof routes['auth.logout']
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
    products: {
      index: typeof routes['admin.products.index']
      create: typeof routes['admin.products.create']
      store: typeof routes['admin.products.store']
      edit: typeof routes['admin.products.edit']
      update: typeof routes['admin.products.update']
      destroy: typeof routes['admin.products.destroy']
    }
    acceptedPlastics: {
      index: typeof routes['admin.accepted-plastics.index']
      create: typeof routes['admin.accepted-plastics.create']
      store: typeof routes['admin.accepted-plastics.store']
      edit: typeof routes['admin.accepted-plastics.edit']
      update: typeof routes['admin.accepted-plastics.update']
      destroy: typeof routes['admin.accepted-plastics.destroy']
    }
    inquiries: {
      index: typeof routes['admin.inquiries.index']
      store: typeof routes['admin.inquiries.store']
      update: typeof routes['admin.inquiries.update']
      destroy: typeof routes['admin.inquiries.destroy']
    }
    siteSettings: {
      index: typeof routes['admin.site-settings.index']
      update: typeof routes['admin.site-settings.update']
    }
  }
}
