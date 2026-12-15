import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'public.sales.id': { paramsTuple?: []; params?: {} }
    'public.sales.en': { paramsTuple?: []; params?: {} }
    'public.suppliers.id': { paramsTuple?: []; params?: {} }
    'public.suppliers.en': { paramsTuple?: []; params?: {} }
    'public.inquiries.store': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.login.store': { paramsTuple?: []; params?: {} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.purchases.index': { paramsTuple?: []; params?: {} }
    'admin.purchases.create': { paramsTuple?: []; params?: {} }
    'admin.purchases.store': { paramsTuple?: []; params?: {} }
    'admin.purchases.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.purchases.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.purchases.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.purchases.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
    'admin.sales.store': { paramsTuple?: []; params?: {} }
    'admin.sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.index': { paramsTuple?: []; params?: {} }
    'admin.plastic-seed.store': { paramsTuple?: []; params?: {} }
    'admin.plastic-seed.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.index': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.store': { paramsTuple?: []; params?: {} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.index': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.create': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.store': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.index': { paramsTuple?: []; params?: {} }
    'admin.inquiries.store': { paramsTuple?: []; params?: {} }
    'admin.inquiries.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.site-settings.index': { paramsTuple?: []; params?: {} }
    'admin.site-settings.update': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'public.sales.id': { paramsTuple?: []; params?: {} }
    'public.sales.en': { paramsTuple?: []; params?: {} }
    'public.suppliers.id': { paramsTuple?: []; params?: {} }
    'public.suppliers.en': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.purchases.index': { paramsTuple?: []; params?: {} }
    'admin.purchases.create': { paramsTuple?: []; params?: {} }
    'admin.purchases.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.purchases.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
    'admin.sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.index': { paramsTuple?: []; params?: {} }
    'admin.products.index': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.index': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.create': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.index': { paramsTuple?: []; params?: {} }
    'admin.site-settings.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'drive.fs.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'public.sales.id': { paramsTuple?: []; params?: {} }
    'public.sales.en': { paramsTuple?: []; params?: {} }
    'public.suppliers.id': { paramsTuple?: []; params?: {} }
    'public.suppliers.en': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.purchases.index': { paramsTuple?: []; params?: {} }
    'admin.purchases.create': { paramsTuple?: []; params?: {} }
    'admin.purchases.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.purchases.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
    'admin.sales.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.print': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.index': { paramsTuple?: []; params?: {} }
    'admin.products.index': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.index': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.create': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.index': { paramsTuple?: []; params?: {} }
    'admin.site-settings.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'public.inquiries.store': { paramsTuple: [ParamValue]; params: {'locale': ParamValue} }
    'auth.login.store': { paramsTuple?: []; params?: {} }
    'admin.purchases.store': { paramsTuple?: []; params?: {} }
    'admin.sales.store': { paramsTuple?: []; params?: {} }
    'admin.plastic-seed.store': { paramsTuple?: []; params?: {} }
    'admin.products.store': { paramsTuple?: []; params?: {} }
    'admin.accepted-plastics.store': { paramsTuple?: []; params?: {} }
    'admin.inquiries.store': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'admin.purchases.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.site-settings.update': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'admin.purchases.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accepted-plastics.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.inquiries.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}