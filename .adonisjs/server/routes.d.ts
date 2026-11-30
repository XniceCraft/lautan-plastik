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
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
    'admin.sales.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.purchases.index': { paramsTuple?: []; params?: {} }
    'admin.purchases.create': { paramsTuple?: []; params?: {} }
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'admin.dashboard': { paramsTuple?: []; params?: {} }
    'admin.purchases.index': { paramsTuple?: []; params?: {} }
    'admin.purchases.create': { paramsTuple?: []; params?: {} }
    'admin.sales.index': { paramsTuple?: []; params?: {} }
    'admin.sales.create': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.login.store': { paramsTuple?: []; params?: {} }
    'admin.purchases.store': { paramsTuple?: []; params?: {} }
    'admin.sales.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}