import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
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
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
  GET: {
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
  }
  HEAD: {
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
  }
  POST: {
    'auth.login.store': { paramsTuple?: []; params?: {} }
    'admin.purchases.store': { paramsTuple?: []; params?: {} }
    'admin.sales.store': { paramsTuple?: []; params?: {} }
    'admin.plastic-seed.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'admin.purchases.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'admin.purchases.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.sales.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.plastic-seed.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}