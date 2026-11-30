/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { controllers } from '#generated/controllers'
import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router.get('login', [controllers.Session, 'create']).as('auth.login')
    router.post('login', [controllers.Session, 'store']).as('auth.login.store')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/', [controllers.admin.Dashboard, 'index']).as('admin.dashboard')

    router
      .group(() => {
        router.get('/', [controllers.admin.Purchases, 'index']).as('admin.purchases.index')

        router.get('/create', [controllers.admin.Purchases, 'create']).as('admin.purchases.create')
        router.post('/create', [controllers.admin.Purchases, 'store']).as('admin.purchases.store')
      })
      .prefix('/purchases')

    router
      .group(() => {
        router.get('/', [controllers.admin.Purchases, 'index']).as('admin.sells.index')

        router.get('/create', [controllers.admin.Purchases, 'create']).as('admin.sells.create')
        router.post('/create', [controllers.admin.Purchases, 'store']).as('admin.sells.store')
      })
      .prefix('/sells')

    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
